---
title: Online courses with MemberPress
description: "Selling courses: one-time or subscription access, the MemberPress Courses add-on, lessons released over time, quizzes and certificates."
covers: [sites, courses, lms, lessons, drip, quizzes, certificates]
verified_against: "MemberPress 1.14.5"
updated: 2026-12-30
---

# Online courses

An expert sells courses: video or text lessons, worksheets, quizzes, sometimes a certificate. Visitors want to know **what they'll learn, from whom, how long it takes and what it costs.** Students want to **pick up where they left off.**

## Ask the person first

1. One course or several? Sold one by one, as a bundle, or as a subscription to all?
2. One payment for lifetime access, a payment plan, or monthly?
3. All lessons at once, or released over weeks?
4. Quizzes, assignments or certificates?
5. Where are the videos hosted? (Not in the WordPress media library: use a video host.)
6. A free preview lesson?

## Pages

| Page | Purpose | Closed? |
|---|---|---|
| Home | Who it's for, the courses, the teacher | Open |
| Course sales page | Outcomes, curriculum, price, refund policy | Open |
| Courses | The course and its lessons | Members of that course |
| Free lesson | A sample | Open |
| About | The teacher | Open |
| Account, Login, Thank You | MemberPress's pages | Never close with a rule |

## MemberPress setup

- **Courses:** the MemberPress **Courses** add-on. On a course's **Curriculum** tab, **Add section**, then add lessons, quizzes or assignments in each section; the **Resources** and **Certificate** tabs hold downloads and a certificate. Check which add-ons the owner's plan includes. Docs: [Creating courses](https://memberpress.com/docs/creating-memberpress-courses/).
- **Memberships:** one membership per course for one-time sales, or one subscription that a rule lets into every course. A payment plan is a recurring membership with **Limit Payment Cycles** set. [core/memberships-and-pricing.md](../core/memberships-and-pricing.md)
- **Rules:** close each course to its membership. Lessons released over time use the rule's timed release (drip). [core/access-rules.md](../core/access-rules.md)
- **Files:** worksheets and downloads need their own protection; a closed lesson doesn't close an uploaded file's direct address.
- **Emails:** welcome email with the first lesson's link; reminders for payment plans. [core/emails.md](../core/emails.md)

## Common mistakes

- Videos hosted in the media library, where the file's address opens for anyone.
- A course membership that renews monthly when the owner meant one payment.
- Lessons released by drip from the wrong date: test as a new student and as one who joined a month ago.

## Launch checklist

- [ ] Buy each course in test mode; the student lands in the course
- [ ] A lesson tested as a visitor, a student and a student of a different course
- [ ] Progress and quiz results saved for a test student
- [ ] Everything in [core/going-live.md](../core/going-live.md)
