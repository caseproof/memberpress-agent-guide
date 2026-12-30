---
title: Coaching with MemberPress
description: "A coaching business: programs sold as memberships, client areas, sessions and bookings, and the CoachKit add-on."
covers: [sites, coaching, programs, clients, bookings, coachkit]
verified_against: "MemberPress 1.14.5"
updated: 2026-12-30
---

# Coaching

A coach sells programs: group or one-to-one, with sessions, materials and check-ins. Visitors want to know **who the coach helps, how it works, what results to expect and what it costs.** Clients want **their next session and their materials** in one place.

## Ask the person first

1. One-to-one, group, or both? A fixed program (eight weeks) or ongoing?
2. One payment, a payment plan, or monthly?
3. How are sessions booked: a booking tool they already use, or on the site?
4. What do clients get between sessions: materials, recordings, a community, messages?
5. Do clients apply first (a discovery call) before they can buy?

## Pages

| Page | Purpose | Closed? |
|---|---|---|
| Home | Who the coach helps, results, a call to book or join | Open |
| Programs | Each program, its length, price and what's included | Open |
| Apply or book a call | Discovery call | Open |
| Client area | Materials, recordings, next session | Members of that program |
| Testimonials | Results from real clients, with their permission | Open |
| Account, Login, Thank You | MemberPress's pages | Never close with a rule |

## MemberPress setup

- **CoachKit:** MemberPress's coaching add-on. A **Program** has **cohorts** (groups of clients enrolled in it; at least one is required), **milestones** and **habits**. Check the owner's plan includes it, and leave `/coaching` out of page caching. [core/page-caching.md](../core/page-caching.md). Docs: [CoachKit programs](https://memberpress.com/docs/creating-coaching-programs-with-coachkit/).
- **Memberships:** one per program. Fixed programs: one payment, or a payment plan with **Limit Payment Cycles**. Ongoing coaching: recurring monthly. [core/memberships-and-pricing.md](../core/memberships-and-pricing.md)
- **Application first:** keep the program's sign-up link off the public pages and send it after the call, or keep the program closed until the coach approves the client.
- **Rules:** close each client area to its program. [core/access-rules.md](../core/access-rules.md)
- **Bookings:** embed the coach's booking tool in the client area, or use a booking plugin.

## Common mistakes

- Testimonials with results the coach can't support, or without the client's permission.
- One-to-one session links visible to every client of the program.
- A payment plan that keeps charging after the program ends: set the payment limit.

## Launch checklist

- [ ] Buy each program in test mode, including a payment plan
- [ ] Client area tested as a visitor, a client and a client of another program
- [ ] Booking works from the client area
- [ ] Everything in [core/going-live.md](../core/going-live.md)
