# Lecture 8: Animated Marketing Website — Complex Parts Explained

---

## Complex Part 1 — `@font-face` (Custom Font)

```css
@font-face {
    font-family: china;
    src: url(./3856NeueMachina.ttf);
}
```

- `@font-face` lets you load a **custom font** from your local project files
- `font-family: china` → gives it a name you can use anywhere in CSS
- `src: url(...)` → path to the font file (`.ttf` format here)
- Used as: `font-family: china;` on headings

> **Interview point:** `@font-face` is how you use fonts that are NOT available on Google Fonts — you host the font file yourself and reference it.

---

## Complex Part 2 — `min-height: 100vh` on `section`

```css
section {
    position: relative;
    min-height: 100vh;
}
```

- `height: 100vh` = fixed height — content that overflows gets clipped
- `min-height: 100vh` = **at least** 100vh tall, but **grows** if content needs more space
- Used here because sections have varying content — some may need more than 100vh

> **Rule to remember:** Use `min-height` instead of `height` when the section content might overflow.

---

## Complex Part 3 — `position: absolute` on `.center_part2 img`

```css
.center_part2 {
    width: 55%;
    position: relative; /* parent */
}
.center_part2 img {
    height: 100%;
    position: absolute;
    right: 3vw; /* child */
}
```

- `.center_part2` is the **positioning parent** (`position: relative`)
- The `img` inside is `position: absolute` — taken out of flow and placed precisely
- `right: 3vw` pushes it 3vw from the right edge of the parent
- This allows the image to **overflow slightly** beyond the container for a dynamic layout

---

## Complex Part 4 — `object-fit: contain` on logo images

```css
.section1bottom img {
    width: 200px;
    height: 150px;
    object-fit: contain;
    display: block;
}
```

- All logos have **different aspect ratios** — forcing them to same width/height would distort them
- `object-fit: contain` → scales the image to **fit within** the box without cropping or stretching
- `display: block` → removes the default **inline gap** (tiny whitespace) that appears under inline images

> **Interview point:** `object-fit: contain` = fit without crop. `object-fit: cover` = fill with crop.

---

## Complex Part 5 — `box-shadow: 0px 15px 0px black` on `.elem`

```css
.elem {
    box-shadow: 0px 15px 0px black;
}
```

| Value | Meaning |
|-------|---------|
| `0px` | No horizontal shadow |
| `15px` | 15px downward shadow |
| `0px` | No blur (sharp shadow) |
| `black` | Shadow color |

- Zero blur = **hard, sharp shadow** — gives a bold cartoon/comic style look
- This is a design choice — makes cards look like they're **lifted off the page**

---

## Complex Part 6 — Multiple Classes on `.elem` for Targeted Styling

```html
<div class="elem line1 left"> ... </div>
<div class="elem black line1 right"> ... </div>
<div class="elem black line2 left"> ... </div>
<div class="elem line2 right"> ... </div>
```

```css
.black {
    background-color: black;
}
.line1 .elemPart1 h4 {
    color: white;
}
```

- Each card has **multiple classes** — `elem` (base styles) + `black` (dark bg) + `line1/line2` (row) + `left/right` (position)
- This allows very **specific CSS targeting** without extra IDs
- Also used in JS to animate specific cards:

```js
tl2.from(".elem.line1.left", { x: -300 ... }) // targets only this specific card
```

> **Interview point:** Chaining class selectors (`.elem.line1.left`) targets elements that have **all three classes simultaneously** — not just any one of them.

---

## Complex Part 7 — Timeline `-=0.7` Position Parameter

```js
tl.from(".center_part2 img", {
    opacity: 0,
    duration: 0.5,
    x: 200
}, "-=0.7") // Important
```

- By default, each `tl.from()` starts **after the previous one ends**
- `"-=0.7"` tells GSAP: start this animation **0.7 seconds before the previous one ends**
- This creates an **overlap** — the hero image starts sliding in while the button is still animating
- Result: the page feels **faster and more dynamic**, not sluggish

> **Interview point:** `"-=0.5"` = overlap by 0.5s. `"+=0.5"` = add 0.5s gap after. These are timeline position parameters.

---

## Complex Part 8 — ScrollTrigger on Timeline (`page2Animation`)

```js
var tl2 = gsap.timeline({
    scrollTrigger: {
        trigger: ".section2",
        scroller: "body",
        start: "top 75%",
        end: "top -50",
        scrub: 2
    }
})
```

- The **entire timeline** is controlled by scroll — not just one animation
- `trigger: ".section2"` → animations start when section2 enters viewport
- `start: "top 75%"` → when top of section2 hits 75% down the viewport
- `end: "top -50"` → when top of section2 is 50px above the viewport top
- `scrub: 2` → animations are **tied to scroll** with a 2 second smooth lag

> Attaching `scrollTrigger` to the **timeline object** (not individual animations) controls the **entire sequence** with one scroll trigger.

---

## Complex Part 9 — Named Position Labels (`"anim1"`, `"anim2"`)

```js
tl2.from(".elem.line1.left",  { x: -300, duration: 1 }, "anim1")
tl2.from(".elem.line1.right", { x: 300,  duration: 1 }, "anim1")

tl2.from(".elem.line2.left",  { x: -300, duration: 1 }, "anim2")
tl2.from(".elem.line2.right", { x: 300,  duration: 1 }, "anim2")
```

- `"anim1"` is a **label** — both animations with the same label start **at the same time**
- `line1.left` slides in from left AND `line1.right` slides in from right — simultaneously
- Same for `line2` with label `"anim2"`
- This creates a **symmetric card reveal** — both cards fly in from opposite sides together

> **Interview point:** Named labels in GSAP timeline (`"anim1"`) = both animations start at the exact same point in the timeline. Any string works as a label.

---

## Complex Part 10 — `scroller: "body"`

```js
scrollTrigger: {
    trigger: ".section2",
    scroller: "body",
    ...
}
```

- `scroller` tells ScrollTrigger **which element is doing the scrolling**
- By default GSAP assumes the **window** is scrolling
- When using smooth scroll libraries like Locomotive.js, the scroller changes — so you explicitly pass `"body"` or the scroll container
- Here it's set to `"body"` to be explicit and avoid conflicts

---

## Quick Summary — Interview Points

| Concept | What to Remember |
|---------|-----------------|
| `@font-face` | Load custom local font files into CSS |
| `min-height: 100vh` | Section grows with content — doesn't clip overflow |
| `object-fit: contain` | Fit logo inside box without stretch or crop |
| `display: block` on img | Removes inline gap under images |
| `box-shadow: 0 15px 0 black` | Hard sharp shadow — zero blur = cartoon style |
| Multiple classes on `.elem` | Enables precise CSS and JS targeting |
| `"-=0.7"` in timeline | Overlap animations — starts 0.7s before previous ends |
| ScrollTrigger on timeline | Controls entire animation sequence with one scroll trigger |
| Named labels `"anim1"` | Two animations with same label start simultaneously |
| `scroller: "body"` | Explicitly tells ScrollTrigger which element scrolls |