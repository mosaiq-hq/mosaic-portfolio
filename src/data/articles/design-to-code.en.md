At 1031 pixels, everything worked perfectly.

At 649 pixels, everything worked perfectly, too.

But at 711 pixels, one of the navigation links decided to move onto a second line, disrupting the entire header layout!

![MOSAIC header at three different viewport widths](responsive-header-breakpoints "A layout issue that only appeared at intermediate viewport widths.")

In the context of a software project, this might seem like a relatively insignificant problem. For me, however, it was a small example of one of the biggest lessons I learned while building MOSAIC.

**Designing a website and building a website that actually works are two very different experiences.**

## A Picture That Had to Become Reality

At the beginning of the project, I thought the hardest part would be coming up with a design I was happy with. I imagined that once I had chosen the colors, illustrations, and page layouts, turning them into code would be relatively straightforward.

Gradually, however, I realized that unlike a static image, a website would not always be viewed at the same dimensions, with the same content, or under the same conditions in which I had designed it.

Visitors could resize their screens, switch languages, change the theme, or even prefer not to see any animations at all.

My design had to accommodate all of these possibilities.

At some point, I stopped seeing design as a phase that ended before development began. Many of MOSAIC's design decisions only started taking shape once we began writing code.

## Different Cards, One Component

One of my favorite aspects of designing MOSAIC was its colorful cards.

I wanted each card to have its own visual personality. Some were green, some blue, and others burgundy, with different content and purposes.

But did each of these cards really need its own separate component?

This was where one of React's fundamental concepts became much more meaningful to me: reusability.

Instead of creating a new structure for every visual variation, we tried to express those differences through the properties of a shared component.

I found this approach particularly interesting because what appeared to the user as a collection of different cards could still have a consistent, organized structure in the code.

> The variety users see in the interface shouldn't turn into unnecessary complexity and repetition in the code.

This became one of the things I enjoyed most about development: finding ways to give myself more creative freedom without making the code harder to maintain.

## One Website or Four?

MOSAIC supports two languages and two themes.

These two seemingly simple features create four different ways to experience the website.

Persian light, Persian dark, English light, and English dark.

Now add different screen sizes to the equation.

Sometimes, a layout looked perfectly fine in English, but switching to Persian meant that differences in text length or direction forced me to reconsider the design.

Building a bilingual website wasn't simply about having a translation for every sentence. Text direction, typography, spacing, and even the direction in which certain elements moved became important considerations.

This experience taught me to think less about how a component looked in a particular state and more about how it behaved under different conditions.

Perhaps that is the difference between designing a page and designing a user interface.

## When Beauty Comes at a Cost

One of the parts of MOSAIC I was most excited to work on was its intro animation.

Alireza suggested the original idea, and I enjoyed experimenting with its colors, illustrations, and different visual forms.

However, the same animation that looked beautiful on a laptop created a completely different experience on mobile.

The video was horizontal, while the phone screen was vertical. As the camera moved closer to the windows, the areas above and below the video remained static, breaking the feeling of a full-screen animation.

At the same time, as we added more visual details, file size and loading speed became increasingly important concerns.

Not long before this project, my only criterion for choosing between two versions of an animation would probably have been which one looked better.

This time, I had to ask myself another question:

**Is the experience I've created for the user worth the cost it asks them to bear?**

Throughout the development of MOSAIC, we repeatedly returned to image optimization, video compression, and website performance testing.

We didn't want to make the website faster by removing all the details we loved. At the same time, we didn't want its visual appeal to come at the expense of usability.

Finding a balance between these two priorities became an important part of my experience building MOSAIC.

## Someone Who Saw Things Differently

Before this project, I generally preferred working on my own.

When you work alone, you don't need to coordinate every decision with someone else. You can take an idea from your mind and put it directly into practice.

But there is a downside: you tend to see the product only from your own perspective.

While building MOSAIC, there were many occasions when I was completely satisfied with how something looked, only for Alireza to point out something during a code review that I hadn't considered while implementing it.

Sometimes, the same result could be achieved with simpler code. Other times, a problem only became apparent under conditions different from the ones I had tested.

In return, when reviewing different parts of the website, I approached decisions from the perspective of design and user experience.

I came to appreciate the difference between our perspectives.

Gradually, I realized that one of the greatest advantages of teamwork isn't simply that the workload is divided between two people. It's that the product is seen, questioned, and refined through two different perspectives.

> Sometimes, to see what you've built more clearly, you need another pair of eyes.

## Something That Wasn't in the Original Design

If I were to start building MOSAIC again today, I would probably make many of my decisions differently.

I would turn my designs into code sooner, test them under different conditions earlier, and make greater use of other people's perspectives to improve them.

But perhaps the value of this project lies precisely in the decisions I would now make differently.

MOSAIC was supposed to be an opportunity to apply what I had learned throughout the bootcamp. Instead, it became one of the most important parts of my learning experience.

While building it, more than the appearance of a website changed. My understanding of design, development, and collaboration changed, too.

**And none of those changes were part of MOSAIC's original design.**