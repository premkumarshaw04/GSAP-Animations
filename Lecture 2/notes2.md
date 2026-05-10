# Lecture 2: GSAP ScrollTrigger

---

## 1. What is ScrollTrigger?

**ScrollTrigger** is a **GSAP Plugin** that lets you trigger animations based on the **scroll position** of the page.

In simple terms:

> Normal GSAP animations play when the page loads.
> ScrollTrigger makes animations play **when you scroll to them**.

Think of it like this:
- You scroll down → a heading flies in
- You scroll further → a box changes color
- You scroll more → an image pins and stays while content moves

---

## 2. Why Use ScrollTrigger?

- ✅ Animations feel **connected to the user's scroll**
- ✅ Makes websites look **modern and interactive**
- ✅ No need to write complex scroll event listeners manually
- ✅ Full control over **when** animation starts and ends
- ✅ Works perfectly with all GSAP animations

---

## 3. Where is ScrollTrigger Used?

- 🌐 **Portfolio websites** — elements animate as you scroll down
- 🛍️ **Product pages** — product features reveal on scroll
- 📊 **Landing pages** — sections animate in one by one
- 🎬 **Storytelling websites** — scroll controls the story
- 📱 **Agency websites** — smooth scroll-based transitions

---

## 4. How to Include ScrollTrigger

### Via CDN:
```html
<!-- First include GSAP -->
<script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/gsap.min.js"></script>

<!-- Then include ScrollTrigger plugin -->
<script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/ScrollTrigger.min.js"></script>
```

### Register the Plugin:
```js
// Always register before using
gsap.registerPlugin(ScrollTrigger);
```

---

## 5. Basic ScrollTrigger Example

```html
<div class="box"></div>
```

```css
.box {
  width: 150px;
  height: 150px;
  background: tomato;
  margin: 600px auto; /* push it down so we need to scroll */
}
```

```js
gsap.registerPlugin(ScrollTrigger);

gsap.to(".box", {
  x: 400,
  duration: 2,
  scrollTrigger: ".box"   // animation starts when .box enters the viewport
});
```

> As soon as `.box` comes into view while scrolling — it slides 400px to the right.

---

## 6. ScrollTrigger Specific Properties

For more control, pass `scrollTrigger` as an **object** with specific properties:

```js
gsap.to(".box", {
  x: 400,
  duration: 2,
  scrollTrigger: {
    trigger: ".box",      // which element triggers the animation
    markers: true,        // shows start/end markers (for debugging)
    start: "top center",  // when animation starts
    end: "top 100px",     // when animation ends
    scrub: true,          // links animation to scroll position
    pin: true             // pins the element while animating
  }
});
```

---

## 7. `markers`

`markers` is a **debugging tool**. When set to `true`, it shows visual markers on the page showing exactly **where the animation starts and ends**.

```js
scrollTrigger: {
  trigger: ".box",
  markers: true    // shows green (start) and red (end) lines on screen
}
```

> 🟢 Green line = start point
> 🔴 Red line = end point

**Always set `markers: false` or remove it before going live** — it's only for development.

---

## 8. `start` and `end`

These define **when the animation starts and stops** based on scroll position.

### Syntax:
```
"[trigger position] [viewport position]"
```

- **Trigger position** → a point on the **element** being triggered
- **Viewport position** → a point on the **screen/window**

```js
scrollTrigger: {
  trigger: ".box",
  start: "top center",   // when TOP of .box hits CENTER of viewport
  end: "bottom top",     // when BOTTOM of .box hits TOP of viewport
  markers: true
}
```

### Common Values:

| Value | Meaning |
|-------|---------|
| `"top top"` | Top of element meets top of screen |
| `"top center"` | Top of element meets center of screen |
| `"top bottom"` | Top of element meets bottom of screen |
| `"bottom top"` | Bottom of element meets top of screen |
| `"center center"` | Center of element meets center of screen |

### You can also use pixel values:
```js
start: "top 100px"   // top of element is 100px from top of viewport
end: "+=500"         // ends 500px after the start point
```

---

## 9. `scrub`

**Scrub** links the animation **directly to your scroll position**.

- Without scrub → animation plays automatically when triggered
- With scrub → animation **moves forward as you scroll down** and **backward as you scroll up**

```js
scrollTrigger: {
  trigger: ".box",
  start: "top center",
  end: "bottom top",
  scrub: true       // animation tied to scroll
}
```

### `scrub` with a number:
The number adds a **smoothing delay** (like easing for scrub).

```js
scrub: 1    // 1 second lag — feels smooth
scrub: 3    // 3 second lag — feels very smooth/slow
```

### Example — box moves as you scroll:
```js
gsap.to(".box", {
  x: 600,
  rotation: 360,
  scrollTrigger: {
    trigger: ".box",
    start: "top center",
    end: "bottom top",
    scrub: 1,
    markers: true
  }
});
```

> As you scroll down → box moves right and rotates.
> As you scroll up → box comes back to original position.

---

## 10. `pin`

**Pin** freezes/sticks an element in place **while the animation is playing**.

The page continues to scroll, but the **pinned element stays fixed** on screen until the animation is complete — then it scrolls away normally.

### Why Use Pin?
- To create **sticky section effects**
- To make content **stay on screen** while something animates inside it
- Used in storytelling, product showcases, and parallax sections

### Where is Pin Used?
- 🍎 Apple product pages (iPhone features animate while page scrolls)
- 🎬 Story-driven websites where scroll controls the narrative
- 📦 Feature showcase sections

### Basic Pin Example:
```js
gsap.to(".box", {
  x: 500,
  scrollTrigger: {
    trigger: ".box",
    start: "top top",     // pin starts when top of box hits top of screen
    end: "+=500",         // pin lasts for 500px of scrolling
    scrub: 1,
    pin: true             // box is pinned during this animation
  }
});
```

> The box sticks to the screen, slides 500px to the right as you scroll, then unpins and scrolls away.

### Pin an entire section:
```js
gsap.to(".content", {
  x: -300,
  opacity: 0,
  scrollTrigger: {
    trigger: ".section",
    start: "top top",
    end: "+=800",
    scrub: true,
    pin: ".section"    // pins the whole section
  }
});
```

---

## Full Example — All Properties Together

```html
<div class="section">
  <div class="box"></div>
</div>
```

```css
.section {
  height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
}

.box {
  width: 150px;
  height: 150px;
  background: royalblue;
}
```

```js
gsap.registerPlugin(ScrollTrigger);

gsap.to(".box", {
  x: 500,
  rotation: 360,
  scale: 1.5,
  scrollTrigger: {
    trigger: ".box",
    start: "top center",
    end: "+=600",
    scrub: 1,
    pin: true,
    markers: true
  }
});
```

> As you scroll:
> - Box sticks to screen (pin)
> - Moves right, rotates, and grows (animation tied to scroll via scrub)
> - Once done, it unpins and scrolls away

---

## Quick Summary

| Property | What it does |
|----------|-------------|
| `ScrollTrigger` | GSAP plugin to trigger animations on scroll |
| `trigger` | The element that starts the animation |
| `markers` | Shows debug lines for start and end points |
| `start` | Where the animation begins (element + viewport point) |
| `end` | Where the animation ends |
| `scrub` | Ties animation progress to scroll position |
| `scrub: 1` | Smooth scrub with 1 second lag |
| `pin` | Sticks the element on screen while animating |