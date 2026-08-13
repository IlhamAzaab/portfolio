---
title: "The bug that silently ate my data at exactly 1,000 rows"
description: "A restaurant manager told me she could see 25 of her 31 deliveries. No error, no 500, no log line. Here's how a default row cap and a missing ORDER BY combined into the worst kind of bug."
date: "2026-07-28"
tags: ["PostgreSQL", "Supabase", "Debugging", "Production"]
---

The message came in on a Tuesday evening. A restaurant manager on Meezo said her dashboard showed 25 deliveries. She had done 31 that week and could name every one of them.

Nothing in the logs. No 500s. No failed requests. Every API call returned `200 OK` with a well-formed JSON array. The data was just… shorter than reality.

## Two bugs wearing one trench coat

The first bug is easy to state and easy to miss: **PostgREST caps every response at 1,000 rows by default, and it does not tell you.** You get a `200`, you get an array, and the array quietly stops. There is no `truncated: true` flag in the body. If you aren't reading the `Content-Range` header, you have no idea anything was withheld.

For months this was invisible, because `orders` and `deliveries` both had fewer than 1,000 rows. The bug existed the whole time; it just had nothing to bite.

The second bug is the one that made it *maddening* rather than merely wrong. My query looked roughly like this:

```sql
select * from deliveries where restaurant_id = $1;
```

No `ORDER BY`. Without one, Postgres is free to return rows in whatever order is cheapest — in practice, physical heap order. And heap order **changes when rows are updated**, because an `UPDATE` writes a new tuple version and the old one is left for vacuum.

So: the API silently returned the first 1,000 rows in an order that reshuffled every time any delivery's status changed.

## Why that combination is so hard to see

Put those two together and the symptom is this:

- The missing rows look **random**, so it doesn't look like a filter bug.
- The set of missing rows **changes between page reloads**, so it doesn't look deterministic enough to be a query bug.
- Nothing errors, so it doesn't look like a bug at all — it looks like the user is mistaken.

I spent the first hour assuming the manager had miscounted. That hour is the real lesson here. When someone who uses your product every day tells you a number is wrong, they are usually right, and you are usually the one holding the broken abstraction.

## Finding the rest of them

Once I understood the mechanism, the fix for that one endpoint took ten minutes. The interesting work was assuming it wasn't the only one.

I audited every read in the codebase against three questions:

1. Can this result set ever exceed 1,000 rows?
2. Does it have an explicit `ORDER BY` on a stable, unique column?
3. Is it paginated, or does it assume it gets everything?

That audit found **22 high-severity unbounded reads** — queries that would either already be lying or would begin lying the moment a table crossed the threshold. Several were on the admin revenue reports, which is a special kind of bad: financial numbers that are quietly wrong are worse than financial numbers that are loudly missing.

Every one of them got a bound, an explicit ordering, and pagination where the UI actually needed the full set.

## What I changed in how I work

**Order by something stable, always.** Not because you care about the order, but because "no order" means "any order", and any order means "different order later". Even for a set you're going to sort client-side, `ORDER BY id` costs nothing and removes an entire class of nondeterminism.

**Treat implicit limits as lies until proven otherwise.** Any data layer that truncates without erroring — PostgREST's 1,000 rows, DynamoDB's 1 MB page, a lot of REST APIs' default `per_page` — will eventually hand you a partial answer and let you present it as a total. Read the pagination headers or set the limit yourself.

**Set the ceiling before you hit it.** Row counts and egress are both things you can budget at build time. I now treat "what does this endpoint do at 10× current volume?" as part of writing the endpoint, not as an incident to be handled later.

The manager got her 31 deliveries back the same night. But the reason I'm still thinking about this one is that for months the system was wrong and confident about it, and every signal I had was green.
