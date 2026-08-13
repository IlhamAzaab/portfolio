---
title: "I blew through my database egress tier. Here's what 91% of the traffic was."
description: "Meezo hit its 5 GB monthly egress limit and I had no idea what was generating it. The audit found three patterns — and none of them were the ones I'd have guessed."
date: "2026-05-30"
tags: ["PostgreSQL", "Performance", "Supabase", "Meezo"]
---

The email said I'd used 5.0 GB of egress for the month. The tier limit is 5 GB.

Meezo has around 300 monthly active users. Three hundred people, mostly ordering food a few times a week, do not naturally generate five gigabytes of database traffic. Something was reading far more than it needed to, over and over.

I spent a weekend instrumenting rather than guessing, and the breakdown surprised me.

## Pattern 1: polling loops that never stopped

The order-tracking screen refreshed every 2 seconds. The driver's available-jobs list refreshed every 5. Both did so whether or not anything had changed, and both did so whether or not the app was in the foreground.

Individually those are small queries. But a customer watching their order for 25 minutes is 750 requests. A driver with the app open through an eight-hour shift is roughly 5,800. Multiply by every active user and polling alone accounted for the single largest slice.

The fix was to move both to realtime subscriptions — Supabase Realtime for database change events, Socket.IO for driver position fan-out. A subscription transfers data when something *happens* rather than when a timer fires. For a screen that changes four times over 25 minutes, that's four payloads instead of 750.

## Pattern 2: `SELECT *` on tables I'd grown

There were **43** of them.

`SELECT *` is harmless when a table has six narrow columns. It becomes expensive when that table has grown a `metadata` JSONB blob, a base64 thumbnail fallback, an audit trail column, and a delivery-proof image URL — and you're pulling all of it to render a list that shows a name and a price.

Replacing them with explicit column projections was mechanical, unglamorous, and the highest ratio of egress saved to thought required of anything in the audit. Most list endpoints dropped 60–80% of their payload without a single behavioural change.

The broader point: `SELECT *` doesn't have a fixed cost. It has whatever cost the table has grown to since you wrote it. It's a bill that increases silently as your schema matures.

## Pattern 3: N+1, but over the network

The classic shape. Fetch 30 orders, then fetch each order's items, then fetch each item's food record. Thirty orders became sixty-one round trips, each carrying its own row overhead.

In a monolith with a local database, N+1 is a latency problem. When your database is a network hop away and you're billed for bytes out, N+1 is *also* a cost problem — and the per-response overhead means the byte cost grows faster than the query count suggests.

These became joins and batched `IN` queries.

## What the numbers looked like

Together these three patterns accounted for about **91%** of measured egress. The fix plan projected monthly usage dropping from 5.0 GB to roughly 1.2 GB — a ~75% reduction — with no feature removed and no user-visible change except that order tracking now updates instantly instead of within two seconds.

I want to be careful with that number: it's a projection derived from the measured traffic mix, not a post-fix reading. The honest version of this story is that I measured the problem precisely and modelled the fix; the confirmation comes from next month's dashboard.

## The thing I actually changed

Not any single query. What changed is that **egress is now a number I look at.**

Before this, I had opinions about performance — latency, render time, bundle size — and no opinion at all about bytes leaving the database, because nothing had ever made me have one. It was invisible until it was a hard limit and a service interruption.

Now, "what does this cost per user per day?" is a question I ask while writing the endpoint. Same as I'd ask about the index. It turns out that a lot of production engineering is just adding one more number to the set of numbers you're willing to be responsible for.
