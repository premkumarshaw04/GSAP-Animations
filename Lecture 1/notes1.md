# Lecture 1: Master GSAP Animations — Basics

## What is GSAP?

**GSAP** stands for **GreenSock Animation Platform**.

It is a **JavaScript library** used to create smooth, powerful animations on websites and web applications.

Think of it like this:

> CSS animations are like a bicycle — simple and limited.
> GSAP is like a sports car — fast, smooth, and gives you full control.

GSAP was created by **GreenSock** and has been around since **2008**. It works in all modern browsers and is trusted by companies like Google, Apple, Netflix, and many more.

---

## What Can GSAP Animate?

GSAP can animate almost **anything** on a webpage:

- HTML elements (divs, buttons, images, text)
- CSS properties (width, height, color, opacity, transform)
- SVG elements
- Canvas elements
- JavaScript objects (even custom values)

---

## Why Use GSAP?

### 1. 🚀 Performance
GSAP is **extremely fast**. It is optimized to run at **60fps (frames per second)**, which means animations look buttery smooth. It even outperforms CSS animations in many cases.

### 2. 🎯 Precise Control
You get full control over:
- **Duration** — how long the animation takes
- **Delay** — when it starts
- **Easing** — how it speeds up or slows down
- **Repeat** — how many times it plays
- **Direction** — forward, backward, or yoyo (back and forth)

### 3. 🌐 Cross-Browser Compatible
GSAP handles all the browser differences internally. You write one code, and it works everywhere.

### 4. 📦 Modular (Plugins Available)
GSAP has powerful **plugins** that extend its abilities:

| Plugin | Purpose |
|--------|---------|
| `ScrollTrigger` | Trigger animations on scroll |
| `Draggable` | Make elements draggable |
| `MorphSVG` | Morph one SVG shape into another |
| `TextPlugin` | Animate text character by character |
| `MotionPathPlugin` | Move elements along a path |

### 5. ✅ Simple Syntax
GSAP is easy to read and write. Even complex animations require very little code.

```js
gsap.to(".box", { x: 200, duration: 1 });
```
That one line moves an element 200px to the right in 1 second.

### 6. 🔄 Timeline Control
GSAP allows you to **sequence multiple animations** using a Timeline — animations play one after another or overlap in any way you want.

---

## GSAP vs CSS Animations — Quick Comparison

| Feature | CSS Animation | GSAP |
|--------|--------------|------|
| Performance | Good | Excellent |
| Control | Limited | Full control |
| Browser support | Good | Excellent |
| Complex sequences | Hard | Very easy |
| JS integration | Hard | Native |
| Plugins | None | Many |

---

## Where is GSAP Used?

- **Landing pages** — smooth scroll animations
- **Portfolio websites** — eye-catching effects
- **Games** — character and UI animations
- **Data dashboards** — animated charts
- **Mobile apps (React Native)** — UI transitions
- **Ads and banners** — motion graphics

---

## How to Include GSAP in Your Project

### Method 1: GSAP CDN

## What is a CDN?

**CDN** stands for **Content Delivery Network**.

It is a way to **include a library directly in your project via a link** — without downloading or installing anything.

---

## GSAP CDN Link

```html
<script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/gsap.min.js"></script>
```

Just paste this `<script>` tag in your HTML file — and GSAP is ready to use.

---

## Why Use CDN?

- ✅ **No installation needed** — no npm, no setup
- ✅ **Fast** — CDN servers are globally distributed, so the file loads quickly
- ✅ **Beginner friendly** — just one line and you're ready
- ✅ **Always available** — hosted online, no local file needed

### Method 2: npm (For React / Node projects)
```bash
npm install gsap
```
Then import it:
```js
import gsap from "gsap";
```

---

## Your First GSAP Animation

**HTML:**
```html
<div class="box"></div>
```

**CSS:**
```css
.box {
  width: 100px;
  height: 100px;
  background-color: tomato;
}
```

**JavaScript (GSAP):**
```js
gsap.to(".box", {
  x: 300,        // move 300px to the right
  duration: 2,   // takes 2 seconds
  ease: "bounce.out"  // bounces at the end
});
```

**What happens:** The red box smoothly slides 300px to the right and bounces at the end — all in 2 seconds.

---

## Key Terms to Remember

| Term | Meaning |
|------|---------|
| `gsap.to()` | Animate FROM current state TO new state |
| `gsap.from()` | Animate FROM a new state TO current state |
| `gsap.fromTo()` | Define both start and end states |
| `duration` | How long the animation runs (in seconds) |
| `ease` | The acceleration/deceleration style |
| `delay` | Wait before starting (in seconds) |

---

## Summary

- GSAP = JavaScript animation library, fast and powerful
- It animates HTML, CSS, SVG, Canvas, and JS objects
- Better than CSS animations for complex, controlled animations
- Easy syntax, cross-browser, great performance
- Used by top companies worldwide
- Comes with powerful plugins like ScrollTrigger

---

# GSAP — `gsap.to()`, `gsap.from()`, Stagger & Repeat

---

## 1. `gsap.to()`

`gsap.to()` animates an element **from its current state → to a new state**.

The element starts where it already is, and moves to the values you define.

```js
gsap.to(".box", {
  x: 300,        // move 300px to the right
  duration: 2    // takes 2 seconds
});
```

> The box is at position 0 → it moves TO position 300.

---

## 2. `gsap.from()`

`gsap.from()` animates an element **from a new state → to its current state**.

The element starts from the values you define, and comes back to where it already is.

```js
gsap.from(".box", {
  x: -300,       // starts 300px to the left
  duration: 2    // takes 2 seconds
});
```

> The box starts FROM position -300 → it comes back to its original position 0.

---

## Difference Between `gsap.to()` and `gsap.from()`

| | `gsap.to()` | `gsap.from()` |
|---|---|---|
| **Start point** | Current position | Values you define |
| **End point** | Values you define | Current position |
| **Use case** | Move element away | Bring element in |
| **Common use** | Exit animations | Entrance animations |

### Simple way to remember:
- `gsap.to()` → element **goes away** from where it is
- `gsap.from()` → element **comes in** from somewhere else

---

## 3. Stagger Property

**Stagger** is used when you have **multiple elements** and you want them to animate **one after another** with a small delay between each — instead of all at the same time.

### Without Stagger — all boxes animate together:
```js
gsap.from(".box", {
  opacity: 0,
  y: -50,
  duration: 1
});
```

### With Stagger — boxes animate one by one:
```js
gsap.from(".box", {
  opacity: 0,
  y: -50,
  duration: 1,
  stagger: 0.3   // each box starts 0.3 seconds after the previous one
});
```

> If you have 4 boxes:
> - Box 1 starts at 0s
> - Box 2 starts at 0.3s
> - Box 3 starts at 0.6s
> - Box 4 starts at 0.9s

### Stagger with more options:
```js
gsap.from(".box", {
  opacity: 0,
  duration: 1,
  stagger: {
    amount: 1.5,      // total time spread across all elements
    from: "end"       // start animation from the last element
  }
});
```

| `from` value | Meaning |
|---|---|
| `"start"` | Animate from first element (default) |
| `"end"` | Animate from last element |
| `"center"` | Animate from the middle outward |
| `"random"` | Animate in random order |

---

## 4. Repeat Property

**Repeat** tells GSAP how many times to **replay the animation** after it finishes.

```js
gsap.to(".box", {
  x: 300,
  duration: 1,
  repeat: 3      // plays 3 more times after the first = 4 total plays
});
```

### Repeat values:
| Value | Meaning |
|---|---|
| `repeat: 2` | Plays 2 more times (3 total) |
| `repeat: -1` | Loops **forever** |

### Repeat with `yoyo`:
`yoyo: true` makes the animation **play forward, then backward**, then forward again — like a yoyo.

```js
gsap.to(".box", {
  x: 300,
  duration: 1,
  repeat: -1,    // loops forever
  yoyo: true     // goes forward then backward
});
```

### Repeat with `repeatDelay`:
Adds a **pause between each repeat**.

```js
gsap.to(".box", {
  x: 300,
  duration: 1,
  repeat: -1,
  repeatDelay: 0.5   // waits 0.5 seconds before repeating
});
```

---

## Quick Summary

| Property | What it does |
|---|---|
| `gsap.to()` | Animates FROM current state TO new values |
| `gsap.from()` | Animates FROM new values TO current state |
| `stagger` | Delays animation between multiple elements |
| `repeat` | Replays the animation (use `-1` for infinite) |
| `yoyo` | Plays animation forward then backward |
| `repeatDelay` | Adds pause between each repeat |

---

# Web Animations — Basics & Libraries

---

## 1. What is Animation?

Animation is the process of making elements on a webpage **move, change, or transition** over time.

In simple terms:

> Animation = **Element + Change + Time**

For example:
- A button that **grows** when you hover on it
- A text that **fades in** when the page loads
- A box that **slides** from left to right

In web development, animations are created using:
- **CSS** (basic animations)
- **JavaScript** (advanced/controlled animations)
- **Libraries** like GSAP, Locomotive.js, Swiper.js (powerful and easy)

---

## 2. Benefits of Using Animations

### 🎯 Better User Experience (UX)
Animations make the website feel **alive and interactive**. Users enjoy using it more.

### 👁️ Grabs Attention
Motion naturally catches the human eye. Animations help **highlight important content**.

### 🧭 Guides the User
Animations can **guide users** where to look or what to do next — like an arrow sliding in or a button pulsing.

### 💼 Looks Professional
A well-animated website looks **polished and modern**, building trust with visitors.

### 📖 Explains Complex Things
Animations can **show how something works** better than plain text — like an animated diagram.

### ⚡ Smooth Transitions
Instead of sudden page jumps, animations create **smooth transitions** between sections or pages.

### 📱 Better Feedback
When a user clicks a button and it animates — they **know their action worked**. This is called UI feedback.

---

## 3. What is a Library?

A **library** is a collection of pre-written code that someone else has already built for you.

Instead of writing everything from scratch, you just **use the library** and call its functions.

> Think of it like a **toolbox** 🧰
> You don't build a hammer yourself — you just pick it up and use it.

### Without a Library:
```js
// Manually moving an element with JS — complex and messy
let box = document.querySelector(".box");
let pos = 0;
let interval = setInterval(() => {
  if (pos >= 300) {
    clearInterval(interval);
  } else {
    pos++;
    box.style.left = pos + "px";
  }
}, 5);
```

### With a Library (GSAP):
```js
// Same result — just one clean line
gsap.to(".box", { x: 300, duration: 1 });
```

Libraries **save time**, reduce bugs, and handle complex things (like browser compatibility) automatically.

---

## 4. Locomotive.js — Brief Overview

**Locomotive Scroll** is a JavaScript library that adds **smooth scrolling** and **scroll-based animations** to your website.

### What it does:
- Makes the page scroll **silky smooth** (like a native app)
- Lets you trigger animations **based on scroll position**
- Supports **parallax effects** (elements move at different speeds while scrolling)

### Simple Example:
```html
<!-- Include Locomotive CSS -->
<link rel="stylesheet" href="locomotive-scroll.css">

<!-- Your scrollable container -->
<div data-scroll-container>
  <section data-scroll-section>
    <h1 data-scroll data-scroll-speed="2">I move slower while scrolling!</h1>
  </section>
</div>

<!-- Include Locomotive JS -->
<script src="locomotive-scroll.js"></script>
<script>
  const scroll = new LocomotiveScroll({
    el: document.querySelector('[data-scroll-container]'),
    smooth: true  // enables smooth scrolling
  });
</script>
```

### Key Attributes:
| Attribute | What it does |
|-----------|-------------|
| `data-scroll-container` | Wraps the entire scrollable area |
| `data-scroll-section` | Marks each section |
| `data-scroll` | Marks elements to animate on scroll |
| `data-scroll-speed` | Controls parallax speed (+ or -) |

> 💡 **In short:** Locomotive.js = Smooth scrolling + Parallax effects

---

## 5. Swiper.js — Brief Overview

**Swiper.js** is a JavaScript library used to create **sliders, carousels, and touch-friendly slideshows**.

### What it does:
- Creates **image sliders / carousels**
- Works on **mobile with touch/swipe** support
- Supports **autoplay, pagination dots, navigation arrows**
- Very smooth and responsive

### Simple Example:
```html
<!-- Swiper CSS -->
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/swiper/swiper-bundle.min.css"/>

<!-- Swiper HTML Structure -->
<div class="swiper">
  <div class="swiper-wrapper">
    <div class="swiper-slide">Slide 1</div>
    <div class="swiper-slide">Slide 2</div>
    <div class="swiper-slide">Slide 3</div>
  </div>

  <!-- Navigation -->
  <div class="swiper-button-next"></div>
  <div class="swiper-button-prev"></div>

  <!-- Pagination Dots -->
  <div class="swiper-pagination"></div>
</div>

<!-- Swiper JS -->
<script src="https://cdn.jsdelivr.net/npm/swiper/swiper-bundle.min.js"></script>
<script>
  const swiper = new Swiper('.swiper', {
    loop: true,           // loops back to start
    autoplay: {
      delay: 2500,        // slide changes every 2.5 seconds
    },
    pagination: {
      el: '.swiper-pagination',
    },
    navigation: {
      nextEl: '.swiper-button-next',
      prevEl: '.swiper-button-prev',
    },
  });
</script>
```

### Key Options:
| Option | What it does |
|--------|-------------|
| `loop: true` | Slides loop back to beginning |
| `autoplay` | Slides change automatically |
| `pagination` | Shows dot indicators |
| `navigation` | Shows prev/next arrows |
| `slidesPerView` | How many slides show at once |

> 💡 **In short:** Swiper.js = Touch-friendly sliders and carousels, ready in minutes

---

## Quick Summary

| Topic | One Line |
|-------|---------|
| Animation | Making elements move/change over time |
| Benefits | Better UX, attention, guidance, professionalism |
| Library | Pre-written code you can directly use |
| Locomotive.js | Smooth scroll + parallax effects |
| Swiper.js | Touch sliders and carousels |

---
# GSAP — Timeline, Synchronous & Asynchronous

---

## 1. Synchronous vs Asynchronous

### Synchronous
Tasks run **one by one** — the next task waits for the previous one to finish.

```js
console.log("Step 1");
console.log("Step 2");
console.log("Step 3");

// Output:
// Step 1
// Step 2
// Step 3
```
> Like a queue — each person waits for the one in front to finish.

---

### Asynchronous
Tasks **don't wait** for each other — they run independently.

```js
console.log("Step 1");

setTimeout(() => {
  console.log("Step 2 (delayed)");
}, 2000);

console.log("Step 3");

// Output:
// Step 1
// Step 3
// Step 2 (delayed)  ← comes after 2 seconds
```
> Like ordering food — you place the order and do other things while food is being prepared.

---

## 2. What is GSAP Timeline?

By default, GSAP animations are **asynchronous** — if you write multiple animations, they all **start at the same time**.

```js
// ❌ All three animate at the same time — not sequential
gsap.to(".box1", { x: 300, duration: 1 });
gsap.to(".box2", { y: 200, duration: 1 });
gsap.to(".box3", { opacity: 0, duration: 1 });
```

**Timeline** solves this. It lets you **sequence animations one after another** in a controlled order.

> Timeline = a queue of animations that play in order, like a movie scene.

---

## 3. Why Use Timeline?

- ✅ Animations play **one after another** (sequentially)
- ✅ Full control over **order and timing**
- ✅ Easy to **pause, play, reverse** the whole sequence
- ✅ Clean and readable code for complex animations

---

## 4. How to Use Timeline

### Basic Syntax:
```js
let tl = gsap.timeline();

tl.to(".box1", { x: 300, duration: 1 })
  .to(".box2", { y: 200, duration: 1 })
  .to(".box3", { opacity: 0, duration: 1 });
```
> box1 animates first → then box2 → then box3. One by one.

---

### Timeline with `delay` between animations:
```js
let tl = gsap.timeline();

tl.to(".box1", { x: 300, duration: 1 })
  .to(".box2", { y: 200, duration: 1, delay: 0.5 })  // 0.5s gap before this
  .to(".box3", { opacity: 0, duration: 1 });
```

---

### Timeline with position parameter (`<`, `>`, number):
You can control **exactly when** each animation starts inside the timeline.

```js
let tl = gsap.timeline();

tl.to(".box1", { x: 300, duration: 1 })
  .to(".box2", { y: 200, duration: 1 }, "<")   // starts at same time as box1
  .to(".box3", { opacity: 0, duration: 1 }, ">") // starts after box2 ends
  .to(".box4", { scale: 2, duration: 1 }, 2);    // starts exactly at 2 seconds
```

| Position | Meaning |
|----------|---------|
| `"<"` | Start at the same time as previous animation |
| `">"` | Start after previous animation ends (default) |
| `2` | Start at exactly 2 seconds in the timeline |
| `"-=0.5"` | Start 0.5 seconds before previous ends |
| `"+=0.5"` | Start 0.5 seconds after previous ends |

---

### Timeline with `repeat` and `yoyo`:
```js
let tl = gsap.timeline({ repeat: -1, yoyo: true });

tl.to(".box1", { x: 300, duration: 1 })
  .to(".box2", { y: 200, duration: 1 });
```
> The entire sequence loops forever and plays forward then backward.

---

### Control the Timeline:
```js
let tl = gsap.timeline();

tl.to(".box", { x: 300, duration: 2 });

tl.pause();    // pause the animation
tl.play();     // play the animation
tl.reverse();  // play it backwards
tl.restart();  // start from beginning
```

---

## Quick Summary

| Topic | One Line |
|-------|---------|
| Synchronous | Tasks run one by one, each waits for the previous |
| Asynchronous | Tasks run independently, don't wait for each other |
| Timeline | A sequence of GSAP animations that play in order |
| Why Timeline | To control order, timing, and flow of animations |
| `"<"` | Overlap with previous animation |
| `">"` | Start after previous animation |
| `repeat: -1` | Loop the entire timeline forever |
