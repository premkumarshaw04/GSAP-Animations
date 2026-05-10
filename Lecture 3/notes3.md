# Lecture 3: SVG animation with GSAP
# SVG & Image in Web Development

---

## 1. What is SVG?

**SVG** stands for **Scalable Vector Graphics**.

It is a way to define graphics/shapes using **code (XML/HTML tags)** instead of pixels.

```html
<!-- A simple SVG circle drawn with code -->
<svg width="100" height="100">
  <circle cx="50" cy="50" r="40" fill="tomato" />
</svg>
```

> SVG is not a photo — it is a **shape drawn with math**, so it never loses quality no matter how big or small you make it.

---

## 2. Why Use SVG?

- ✅ **Scalable** — looks sharp at any size (small icon or giant banner)
- ✅ **Animatable** — you can animate SVG with GSAP or CSS
- ✅ **Lightweight** — file size is very small compared to images
- ✅ **Editable** — you can change colors, size, shape directly in code
- ✅ **No pixelation** — never blurs or breaks on zoom

---

## 3. What is an Image (`<img>`)?

An **image** (`<img>`) is a file made of **pixels** (JPG, PNG, WEBP etc.).

```html
<img src="photo.jpg" alt="A photo" />
```

> Every image is a fixed grid of colored dots (pixels). When you zoom in too much — it gets blurry.

---

## 4. Difference Between SVG and Image

| Feature | SVG | Image (`<img>`) |
|---------|-----|----------------|
| Made of | Math / shapes (vectors) | Pixels |
| Scales without blur | ✅ Yes | ❌ No (gets pixelated) |
| File size | Very small | Can be large |
| Animation | ✅ Easy with GSAP/CSS | ❌ Not possible |
| Edit in code | ✅ Yes (change color, size) | ❌ No |
| Best for | Icons, logos, illustrations | Photos, real images |
| Browser renders | As code | As a static file |

---

## 5. Why SVG is Better than Image (for graphics)

### ❌ Image gets blurry on zoom:
```html
<!-- This PNG logo gets pixelated on retina/large screens -->
<img src="logo.png" width="500" />
```

### ✅ SVG stays sharp at any size:
```html
<!-- This SVG logo looks perfect at any size -->
<svg width="500" height="500">
  <rect x="50" y="50" width="400" height="300" fill="royalblue" rx="20"/>
  <text x="250" y="220" font-size="48" fill="white" text-anchor="middle">Logo</text>
</svg>
```

### ✅ SVG can be animated with GSAP:
```js
// You can animate SVG elements directly
gsap.to("circle", {
  scale: 2,
  fill: "blue",
  duration: 1
});
```

> You **cannot** do this with a `.jpg` or `.png` image.

---

## Quick Summary

| | SVG | Image |
|--|-----|-------|
| Quality on resize | Always sharp | Gets blurry |
| Animation | Yes | No |
| Use for | Icons, logos, graphics | Photos |
| File size | Small | Larger |

---
---
# SVG Path & Curves (MDN Style)


## 1. MDN — What is the Usage?

**MDN (Mozilla Developer Network)** is the official documentation website for web technologies like HTML, CSS, JavaScript, and SVG.

For SVG Paths, MDN is used as a **reference** to understand:
- What commands are available
- How curves are drawn
- What each parameter means

> Think of MDN like the **official manual** — whenever you're confused about any SVG property, MDN explains it clearly with examples.

🔗 Reference: [MDN SVG Path](https://developer.mozilla.org/en-US/docs/Web/SVG/Tutorial/Paths)

---

## 2. What is a Path?

A `<path>` is an SVG element used to draw **any shape** — lines, curves, complex illustrations — using a set of commands inside the `d` attribute.

```html
<path d="..." stroke="white" fill="transparent" />
```

### Two Types of Path Commands:

#### Type 1 — Straight / Linear Commands
These draw **straight lines** between points.

| Command | What it does |
|---------|-------------|
| `M x y` | Move to a point (no drawing) |
| `L x y` | Draw a straight line to a point |
| `H x` | Horizontal line |
| `V y` | Vertical line |
| `Z` | Close the path |

```html
<!-- Straight line from left to right -->
<path d="M 10 100 L 500 100" stroke="white" fill="transparent" />
```

#### Type 2 — Curve Commands
These draw **curved lines** between points using control points.

| Command | What it does |
|---------|-------------|
| `Q` | Quadratic Bezier Curve (1 control point) |
| `C` | Cubic Bezier Curve (2 control points) |
| `A` | Arc curve |

---

## 3. What is a Curve?

A **curve** in SVG is a smooth, bent line between two points.

Instead of going straight from A to B, it **bends** based on one or more **control points**.

> A control point is like a **magnet** — it pulls the line toward itself, creating a curve.

---

## 4. Quadratic Curve (`Q`)

Uses **1 control point** to bend the line.

### Syntax:
```
Q cx cy, x y
```

| Part | Meaning |
|------|---------|
| `cx cy` | Control point (pulls the curve) |
| `x y` | End point |

```html
<svg width="1000" height="200">
  <path
    d="M 10 100 Q 500 10 990 100"
    stroke="white"
    fill="transparent" />
</svg>
```

> Starts at (10, 100) → control point pulls UP to (500, 10) → ends at (990, 100)
> Result: a smooth upward curve

---

## 5. Cubic Curve (`C`)

Uses **2 control points** — one near the start and one near the end — giving more control over the shape of the curve.

### Syntax:
```
C cx1 cy1, cx2 cy2, x y
```

| Part | Meaning |
|------|---------|
| `cx1 cy1` | First control point (near start) |
| `cx2 cy2` | Second control point (near end) |
| `x y` | End point |

```html
<svg width="1000" height="200">
  <path
    d="M 10 100 C 200 10, 800 10, 990 100"
    stroke="white"
    fill="transparent" />
</svg>
```

> More refined curve — both sides of the curve are independently controlled

---

## 6. Bezier Curve — Two Types

A **Bezier Curve** is a mathematically smooth curve defined by control points. SVG uses two types:

### Type 1 — Quadratic Bezier
- **1 control point**
- Simpler curve
- Both sides of the curve bend the same way

```
M startX startY   Q controlX controlY   endX endY
```

```html
<path d="M 10 100 Q 500 10 990 100" stroke="white" fill="transparent"/>
```

---

### Type 2 — Cubic Bezier
- **2 control points**
- More complex and flexible curve
- Each side of the curve can bend differently (like an S-curve)

```
M startX startY   C cx1 cy1, cx2 cy2   endX endY
```

```html
<path d="M 10 100 C 100 10, 900 190, 990 100" stroke="white" fill="transparent"/>
```

### Quick Comparison:

| | Quadratic (`Q`) | Cubic (`C`) |
|--|----------------|-------------|
| Control points | 1 | 2 |
| Curve complexity | Simple | Complex / S-shape |
| Flexibility | Less | More |
| Use case | Simple arcs | Complex paths |

---

## 7. Code Explanation

```html
<path
  d="M 10 100 Q 500 100 990 100"
  stroke="white"
  fill="transparent" />
```

### Breaking it down:

| Part | Meaning |
|------|---------|
| `<path` | SVG path element |
| `d="..."` | Drawing instructions |
| `M 10 100` | **Move** pen to point (10, 100) — left side, middle height |
| `Q` | **Quadratic Bezier Curve** command |
| `500 100` | **Control point** at (500, 100) — center, same height |
| `990 100` | **End point** at (990, 100) — right side, same height |
| `stroke="white"` | Line color is white |
| `fill="transparent"` | No fill — only the line is visible |

### What does this draw?

Since **all three points are at y=100** (same vertical level), the control point does **not pull the line up or down** — so this draws a **straight horizontal line** from left to right.

> To make it curve, move the control point UP or DOWN:

```html
<!-- This actually curves upward -->
<path
  d="M 10 100 Q 500 10 990 100"
  stroke="white"
  fill="transparent" />
```

> Now control point is at y=10 (near top) — the line bends **upward** in the middle.

---

## Quick Summary

| Topic | One Line |
|-------|---------|
| MDN | Official web documentation reference |
| `<path>` | SVG element to draw any shape using commands |
| Straight path | Uses `M`, `L`, `H`, `V`, `Z` |
| Curve path | Uses `Q`, `C`, `A` |
| Curve | A bent line controlled by control points |
| Quadratic (`Q`) | 1 control point — simple curve |
| Cubic (`C`) | 2 control points — complex/S-curve |
| Bezier | Mathematical smooth curve using control points |

---
---

# `dets` Parameter & Mouse Events in JavaScript


## 1. What is the `dets` Parameter in an Event Listener?

When you add an **event listener** in JavaScript, the callback function automatically receives an object as its first argument. This object contains **all the details about the event that just happened**.

This object is commonly named `e`, `event`, or `dets` (short for **details**) — the name doesn't matter, it's just a variable name.

```js
element.addEventListener("click", function(dets) {
  console.log(dets);  // logs the entire event object
});
```

> `dets` is just a **nickname** for the event object. You can name it anything.

---

## 2. What Does `dets` Represent?

`dets` (the event object) represents **everything about the event** that occurred — who triggered it, where, when, and how.

```js
document.addEventListener("mousemove", function(dets) {
  console.log(dets.clientX);  // X position of mouse on screen
  console.log(dets.clientY);  // Y position of mouse on screen
});
```

### Common Properties inside `dets`:

| Property | What it gives you |
|----------|------------------|
| `dets.clientX` | Mouse X position from left of **viewport** |
| `dets.clientY` | Mouse Y position from top of **viewport** |
| `dets.pageX` | Mouse X position from left of **entire page** |
| `dets.pageY` | Mouse Y position from top of **entire page** |
| `dets.target` | The element that was clicked/hovered |
| `dets.type` | Type of event (`"click"`, `"mousemove"` etc.) |
| `dets.key` | Key pressed (for keyboard events) |

---

## 3. Mouse Events

Mouse events are triggered by **mouse actions** on the page.

---

### `click`
Fires when the user **clicks** on an element.

```js
document.addEventListener("click", function(dets) {
  console.log("Clicked at:", dets.clientX, dets.clientY);
});
```

---

### `mousemove`
Fires **continuously** as the mouse moves across the page.

```js
document.addEventListener("mousemove", function(dets) {
  console.log(dets.clientX, dets.clientY);
});
```

> Most used for **cursor animations** and **parallax effects**.

---

### `mouseenter`
Fires when the mouse **enters** an element.

```js
let box = document.querySelector(".box");

box.addEventListener("mouseenter", function(dets) {
  console.log("Mouse entered the box");
});
```

---

### `mouseleave`
Fires when the mouse **leaves** an element.

```js
box.addEventListener("mouseleave", function(dets) {
  console.log("Mouse left the box");
});
```

---

### `mousedown`
Fires when the mouse **button is pressed down**.

```js
document.addEventListener("mousedown", function(dets) {
  console.log("Mouse button pressed");
});
```

---

### `mouseup`
Fires when the mouse **button is released**.

```js
document.addEventListener("mouseup", function(dets) {
  console.log("Mouse button released");
});
```

---

## 4. Real Example — Move an Element with Mouse

```html
<div class="cursor"></div>
```

```css
.cursor {
  width: 20px;
  height: 20px;
  background: white;
  border-radius: 50%;
  position: fixed;
  pointer-events: none;
}
```

```js
document.addEventListener("mousemove", function(dets) {
  document.querySelector(".cursor").style.left = dets.clientX + "px";
  document.querySelector(".cursor").style.top = dets.clientY + "px";
});
```

> `dets.clientX` and `dets.clientY` give the exact mouse position — the cursor div follows the mouse.

---

## Quick Summary

| Topic | One Line |
|-------|---------|
| `dets` | Variable name for the event object passed automatically |
| `dets.clientX/Y` | Mouse position relative to the viewport |
| `dets.target` | The element that triggered the event |
| `click` | Fires on mouse click |
| `mousemove` | Fires continuously as mouse moves |
| `mouseenter` | Fires when mouse enters an element |
| `mouseleave` | Fires when mouse leaves an element |
| `mousedown` | Fires when mouse button is pressed |
| `mouseup` | Fires when mouse button is released |

---
---

# Code Explanation — SVG String Animation with GSAP

---

## Full Code

```js
string.addEventListener("mousemove", function(dets) {
    path = `M 10 100 Q ${dets.x} ${dets.y} 990 100`

    gsap.to("svg path", {
        attr: { d: path },
        duration: 0.2,
        ease: "power3.out"
    })
})

string.addEventListener("mouseleave", function() {
    gsap.to("svg path", {
        attr: { d: finalPath },
        duration: 1.5,
        ease: "elastic.out(1,0.2)"
    })
})
```

---

## Block 1 — `mousemove` Event

```js
string.addEventListener("mousemove", function(dets) {
    path = `M 10 100 Q ${dets.x} ${dets.y} 990 100`

    gsap.to("svg path", {
        attr: { d: path },
        duration: 0.2,
        ease: "power3.out"
    })
})
```

### What is happening line by line:

---

### `string.addEventListener("mousemove", function(dets)`
- `string` → the HTML element (the SVG path line) the user hovers over
- `"mousemove"` → fires continuously as mouse moves over `string`
- `dets` → the event object — contains mouse position details

---

### `path = \`M 10 100 Q ${dets.x} ${dets.y} 990 100\``

This is a **Template Literal** (backtick string) that **dynamically updates** the SVG path value based on mouse position.

| Part | Meaning |
|------|---------|
| `M 10 100` | Start point — fixed at left side |
| `Q` | Quadratic Bezier Curve command |
| `${dets.x}` | Control point X — follows mouse horizontally |
| `${dets.y}` | Control point Y — follows mouse vertically |
| `990 100` | End point — fixed at right side |

> Every time the mouse moves, `dets.x` and `dets.y` update — so the **control point of the curve follows the mouse**, making the string bend toward the cursor.

---

### `gsap.to("svg path", { attr: { d: path } })`

- `gsap.to("svg path")` → targets the `<path>` element inside the SVG
- `attr: { d: path }` → **`attr`** is a special GSAP property used to animate **SVG attributes**. Here it updates the `d` attribute of the path with the new curve value
- `duration: 0.2` → animation happens very fast (0.2 seconds) — so it feels **responsive** to mouse movement
- `ease: "power3.out"` → the curve snaps quickly then slows down slightly at the end

> **`attr`** is used because `d` is an SVG attribute — not a CSS property. GSAP's `attr` lets you animate any HTML/SVG attribute directly.

---

## Block 2 — `mouseleave` Event

```js
string.addEventListener("mouseleave", function() {
    gsap.to("svg path", {
        attr: { d: finalPath },
        duration: 1.5,
        ease: "elastic.out(1,0.2)"
    })
})
```

### What is happening line by line:

---

### `string.addEventListener("mouseleave", function()`
- Fires **once** when the mouse leaves the `string` element
- No `dets` needed here — we don't need mouse position

---

### `attr: { d: finalPath }`
- `finalPath` → the **original straight path** value (defined earlier in the code)
- When mouse leaves, the path `d` value is reset back to `finalPath` — the straight horizontal line

---

### `duration: 1.5`
- Takes **1.5 seconds** to go back — slower than the mousemove animation
- This makes the snap-back feel **dramatic and satisfying**

---

### `ease: "elastic.out(1, 0.2)"`
This is a special GSAP easing that makes the string **snap back like a rubber band**.

| Part | Meaning |
|------|---------|
| `elastic.out` | Overshoots the end point and bounces back |
| `1` | Amplitude — how much it overshoots (1 = normal) |
| `0.2` | Period — how fast the bouncing oscillates (lower = slower wobble) |

> This gives the feel of a **real elastic string snapping back** after being pulled.

---

## What the Full Code Does Together

1. User moves mouse over the SVG string
2. The path's control point **follows the mouse** → string bends like a real string being pulled
3. User moves mouse away
4. The string **snaps back** to its original straight position with an elastic bounce effect

> Result: A **realistic interactive string** that bends on hover and snaps back on leave.

---

## Keywords Summary

| Keyword | What it does |
|---------|-------------|
| `addEventListener` | Listens for a specific event on an element |
| `mousemove` | Fires continuously as mouse moves |
| `mouseleave` | Fires once when mouse leaves the element |
| `dets.x` | Current X position of the mouse |
| `dets.y` | Current Y position of the mouse |
| Template Literal (`` ` `` ) | Lets you inject variables into a string |
| `${...}` | Inserts a variable value inside a template literal |
| `gsap.to()` | Animates element to new values |
| `attr` | GSAP property to animate SVG/HTML attributes |
| `d` | The SVG path drawing instructions attribute |
| `duration` | How long the animation takes |
| `ease` | Controls the acceleration style of animation |
| `power3.out` | Fast start, slows at end |
| `elastic.out` | Overshoots and bounces like a rubber band |
| `finalPath` | The original straight path value |

---
---
# GSAP Easing

---

## What is Easing?

**Easing** controls **how an animation accelerates and decelerates** over time.

Without easing, animations move at a **constant speed** — which looks robotic and unnatural.
With easing, animations **speed up, slow down, bounce, or snap** — which feels natural and alive.

> Think of it like a car:
> - No easing = car moves at the same speed the whole time
> - With easing = car accelerates, cruises, then brakes smoothly

---

## Types of Easing in GSAP

Every ease has **3 directions**:

| Direction | Meaning |
|-----------|---------|
| `.in` | Starts slow, ends fast |
| `.out` | Starts fast, ends slow |
| `.inOut` | Starts slow, speeds up in middle, ends slow |

---

## 1. `power` Eases
The most basic and commonly used eases. Higher the number = more dramatic effect.

```js
ease: "power1.out"   // subtle
ease: "power2.out"   // medium
ease: "power3.out"   // strong
ease: "power4.out"   // very strong
```

```js
gsap.to(".box", { x: 400, duration: 1, ease: "power3.out" })
// Moves fast at start, slows down smoothly at end
```

---

## 2. `bounce` Ease
The element **bounces** at the end like a ball dropping on the floor.

```js
ease: "bounce.out"   // bounces at end
ease: "bounce.in"    // bounces at start
```

```js
gsap.to(".box", { y: 300, duration: 1.5, ease: "bounce.out" })
// Box falls and bounces at the bottom
```

---

## 3. `elastic` Ease
The element **overshoots** the target and snaps back like a rubber band.

```js
ease: "elastic.out(amplitude, period)"
```

| Parameter | Meaning |
|-----------|---------|
| `amplitude` | How far it overshoots (default: 1) |
| `period` | How fast it oscillates — lower = slower wobble (default: 0.3) |

```js
gsap.to(".box", { x: 400, duration: 1.5, ease: "elastic.out(1, 0.3)" })
// Box slides and wobbles like a rubber band at the end
```

---

## 4. `back` Ease
The element **goes slightly past** the target then comes back — like it overshot and corrected.

```js
ease: "back.out(1.7)"   // overshoots by factor of 1.7
ease: "back.in(2)"      // pulls back before starting
```

```js
gsap.to(".box", { x: 400, duration: 1, ease: "back.out(1.7)" })
// Box slides and slightly overshoots, then settles
```

---

## 5. `sine` Ease
Very **smooth and gentle** easing — follows a sine wave curve.

```js
ease: "sine.out"
ease: "sine.inOut"
```

```js
gsap.to(".box", { x: 400, duration: 1, ease: "sine.inOut" })
// Very smooth, gentle acceleration and deceleration
```

---

## 6. `expo` Ease
**Extremely dramatic** — starts very slow or ends very fast.

```js
ease: "expo.out"   // explosive start, very slow end
ease: "expo.in"    // very slow start, explosive end
```

```js
gsap.to(".box", { x: 400, duration: 1, ease: "expo.out" })
// Very fast at start, almost stops at end
```

---

## 7. `circ` Ease
Follows a **circular curve** — similar to expo but slightly softer.

```js
ease: "circ.out"
ease: "circ.inOut"
```

---

## 8. `none` / `linear`
**No easing** — constant speed throughout.

```js
ease: "none"
// or
ease: "linear"
```

```js
gsap.to(".box", { x: 400, duration: 1, ease: "none" })
// Moves at exact same speed from start to end
```

---

## Quick Comparison

| Ease | Feel |
|------|------|
| `power1-4` | Natural slowdown — most commonly used |
| `bounce` | Ball bouncing effect |
| `elastic` | Rubber band / spring effect |
| `back` | Slight overshoot then settle |
| `sine` | Very gentle and smooth |
| `expo` | Very dramatic, sharp |
| `circ` | Circular curve, softer than expo |
| `none` | Robotic, constant speed |

---

## GSAP Ease Visualizer

> 🔗 You can visually see all eases here:
> **https://gsap.com/docs/v3/Eases**

Hover over any ease on that page to see exactly how it moves — very helpful when choosing the right feel for your animation.

---

## Quick Summary

- Easing = how animation **speeds up or slows down**
- `.in` = slow start | `.out` = slow end | `.inOut` = slow both sides
- `power3.out` → most common, natural feel
- `elastic.out` → rubber band snap
- `bounce.out` → ball bounce
- `back.out` → slight overshoot
- `none` → constant speed, no easing