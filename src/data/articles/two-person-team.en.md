If you could choose between a two-person team and a four-person team for a software project, the four-person team would probably look like the sensible choice on paper.

Twice the people, twice the capacity?

Building Mosaic gave us a chance to reconsider that equation.

## 14 hours and 59 minutes

I made Mosaic’s first commit at 9:46 a.m. on November 25, 2026.

![Alireza Arabshahi’s commit cbbdc0a initializes the React, TypeScript, and Vite project](first-commit "Mosaic’s first commit marked the start of development.")

At 12:45 a.m. the next day, Baran committed the documentation for the initial UI foundation.

![Baran’s commit 33bc8a3 updates the documentation for the UI foundation](ui-foundation "The commit documenting the initial UI foundation.")

Between those two commits, we set up the project infrastructure, routing, an initial test, CI, the design system, shared components, and a first version of the homepage.

Less than 15 hours after the first commit, the first version of Mosaic had taken shape.

With AI now part of software development, building an initial version that quickly isn’t necessarily remarkable.

What interests me more is that early screenshot.

Looking at it today, we can recognize much of Mosaic’s visual identity, from the palette and card structure to the homepage layout and even the tagline.

The product was still taking shape, but its identity was already visible in those first few hours.

![The early Mosaic homepage with the Different pieces. One vision. tagline and colorful cards](mosaic-then "Mosaic in its first hours of development.")

![The current Mosaic homepage with the same tagline and visual palette](mosaic-now "The current Mosaic homepage.")

## Fred Brooks, half a century ago

In 1975, Fred Brooks described what came to be known as Brooks’ Law in The Mythical Man-Month.

> Adding manpower to a late software project makes it later.

One reason is the cost of communication and coordination among team members.

The number of potential communication channels in a team is given by N(N−1)/2.

**C = N(N−1)/2**

![Two nodes joined by one edge compared with four nodes joined by six edges](communication-channels "Two-person team: 1 communication channel. Four-person team: 6 potential communication channels.")

A two-person team has one communication channel. A four-person team has six, and an eight-person team has twenty-eight.

**Doubling a two-person team multiplies its potential communication channels by six.**

Six times as many potential channels doesn’t necessarily mean six times the actual coordination time or cost.

An increase in production capacity doesn’t necessarily produce a proportional increase in productivity.

Coordination may matter even more in the age of AI. As writing code gets faster, the quality of a team’s decisions and how well its members coordinate matter more.

**AI has lowered the cost of writing code, but it hasn’t eliminated the cost of reaching agreement.**

## Complementing each other

Mosaic’s commit history shows how we divided the work.

I focused on technical infrastructure, architecture, and development workflows. Baran focused on the design system, visual identity, and UI foundation.

![The Git graph shows Alireza’s infrastructure commits and Baran’s design and UI commits](git-history "How we divided responsibilities in Mosaic’s early commits.")

Each person’s work gave the other a foundation to build on.

As a team of two, we could make decisions, exchange feedback, and adjust our direction with relatively low communication overhead.

A well-structured large team can be far more productive than a small one.

Our experience showed that a smaller team can have an advantage when its members bring complementary skills and share a vision.

## Different pieces, one vision

From Mosaic’s first version, the homepage carried this tagline:

> Different pieces. One vision.

At the time, we might not have expected it to describe our way of working as well as our visual identity.

In the end, a team’s value depends on the quality of the picture its pieces make together.

Just like a mosaic.
