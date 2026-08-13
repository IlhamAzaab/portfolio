---
title: "Why my delivery app routes on foot but times on a motorbike"
description: "Sri Lankan delivery riders cut through lanes that no car routing profile will ever suggest. Running two OSRM profiles — one for distance, one for time — cut delivery distances 20–30% and made the fees honest."
date: "2026-06-15"
tags: ["OSRM", "Geospatial", "Meezo", "Architecture"]
---

Delivery fees on Meezo are distance-based. So the routing engine isn't a nice-to-have — it's the thing that decides what a customer pays. Get the distance wrong and you either overcharge every customer or eat the difference on every order.

The obvious approach is to ask a routing engine for the driving route and use its distance and its duration. That is what I did first, and it was wrong in a specific, expensive way.

## The problem with the driving profile

Meezo operates in Trincomalee. Deliveries are by motorbike, and the road network is dense with lanes, footpaths and shortcuts that a motorbike takes without a second thought.

A car routing profile refuses to use any of them. It respects one-way restrictions, avoids narrow residential lanes, and prefers the wide roads a car actually needs. So it produces a route that is perfectly correct for a car and 20–30% longer than the route the rider is actually going to take.

That gap goes straight into the customer's fee. The rider does 2.1 km; the customer is billed for 2.8 km. Multiply by 1,600 orders and it stops being a rounding error.

## The foot profile is a better model of a motorbike

The pedestrian profile has exactly the properties a motorbike has in this environment:

- It uses lanes, alleys and connecting paths.
- It ignores one-way restrictions, which a bike in a residential lane effectively does too.
- It picks the geometrically short route rather than the fast arterial route.

Feed the same two coordinates to the foot profile and the distance lands within a few percent of what the rider's odometer says.

But the foot profile's **time** is nonsense. It thinks the rider is walking at 5 km/h. A 2 km delivery comes back as a 24-minute trip when the real answer is about six minutes. And the ETA is what the customer stares at while their food gets cold.

## Two queries, deliberately

So the routing layer runs two self-hosted OSRM instances and asks each one a different question:

```
distance  ←  foot profile     (fee calculation, route extension)
duration  ←  driving profile  (customer-facing ETA)
```

Distance and time come from two different queries, on purpose. It looks wrong in a code review until you know why. There's a comment above it explaining exactly this, because I've had to explain it three times now.

The driving profile's duration isn't a perfect model of a bike either — bikes filter through traffic, so they beat car time in congestion — but it's directionally right and it's stable, which matters more for an ETA than being optimal.

## Why self-host

The other decision worth writing down: OSRM runs on my own infrastructure rather than calling a hosted directions API.

Dispatch doesn't just route once per order. It evaluates route extensions — for a driver already carrying an order, what's the marginal distance of adding this second one? That's a routing query per candidate driver per pending order, continuously. On per-request pricing, the routing bill would have scaled faster than revenue.

Self-hosting turns a variable per-order cost into a fixed container cost. It also means dispatch can be as chatty as it needs to be with the routing engine, which is what makes route-extension dispatch viable at all.

## The part I'd tell someone starting out

The general lesson isn't about OSRM. It's that routing profiles are **models of a traveller**, and the right question is never "what profile matches my vehicle's name?" It's "what profile matches how this traveller actually moves through this specific place?"

A motorbike in dense Sri Lankan towns moves like a pedestrian who is in a hurry. Once I described the problem that way, the two-profile solution was obvious. Before that, I was tuning a car.
