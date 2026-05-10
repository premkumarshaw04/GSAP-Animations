# Lecture 7: Marquee Animation — Complex Parts Explained

---

## Complex Part 1 — Why Multiple `.marque` Divs?

```html
<div id="move">
    <div class="marque"> <h1>THRIVE BEYOND LIMITS</h1> <img .../> </div>
    <div class="marque"> <h1>THRIVE BEYOND LIMITS</h1> <img .../> </div>
    <div class="marque"> <h1>THRIVE BEYOND LIMITS</h1> <img .../> </div>
    <div class="marque"> <h1>THRIVE BEYOND LIMITS</h1> <img .../> </div>
    <div class="marque"> <h1>THRIVE BEYOND LIMITS</h1> <img .../> </div>
</div>
```

- A single `.marque` div is only as wide as its content
- When it moves/slides, **empty gaps** would appear on screen
- Multiple copies placed side by side **fill the entire width continuously**
- This creates the illusion of an **infinite scrolling ticker/marquee**

> Think of it like a conveyor belt — you need multiple items on it so there's no empty space visible.

---

## Complex Part 2 — `flex-shrink: 0` on `.marque`

```css
.marque {
    flex-shrink: 0;
}
```

- `#move` has `display: flex` — by default flex children **shrink to fit** the container
- `flex-shrink: 0` tells each `.marque` **do NOT shrink** — keep your full natural width
- Without this, all 5 `.marque` divs would squish together to fit inside `#move`
- With this, they **overflow outside** the container side by side — exactly what we need for the marquee effect

> **Interview point:** In a marquee/ticker layout, always use `flex-shrink: 0` on children — otherwise they compress and the infinite scroll illusion breaks.

---

## Complex Part 3 — `overflow: hidden` on `#move`

```css
#move {
    overflow: hidden;
}
```

- Since `.marque` divs extend beyond `#move` (due to `flex-shrink: 0`), they would be **visible outside the yellow bar**
- `overflow: hidden` clips everything outside `#move` — only what's inside the yellow bar is visible
- Combined with the animation, this creates a **clean scrolling band** with no overflow showing

---

## Complex Part 4 — `transform: translateX(-100%)` on `.marque`

```css
.marque {
    transform: translateX(-100%);
}
```

- This sets the **starting position** of all `.marque` divs — shifted 100% to the left
- `-100%` here means 100% of the **element's own width**
- This pre-positions all items so when the page loads, they are already offset and ready for animation
- The animation then moves them further from `-100%` to `-200%` (scroll down) or back to `0%` (scroll up)

---

## Complex Part 5 — `window.addEventListener("wheel", ...)`

```js
window.addEventListener("wheel", function(dets) { ... })
```

- `"wheel"` event fires whenever the user **scrolls with mouse wheel or trackpad**
- `dets` is the event object — contains scroll information
- `dets.deltaY` tells the **direction and speed of scroll**

| `dets.deltaY` value | Meaning |
|---------------------|---------|
| `> 0` (positive) | Scrolling **down** |
| `< 0` (negative) | Scrolling **up** |

---

## Complex Part 6 — `dets.deltaY` Direction Logic

```js
if(dets.deltaY > 0) {
    // scrolling down → move marquee left (translateX -200%)
    gsap.to(".marque", { transform: 'translateX(-200%)' ... })
    gsap.to(".marque img", { rotate: 180 })
}
else {
    // scrolling up → move marquee right (back to 0%)
    gsap.to(".marque", { transform: 'translateX(0%)' ... })
    gsap.to(".marque img", { rotate: 0 })
}
```

### Scroll Down (`deltaY > 0`):
- Moves marquee from `-100%` → `-200%` (moves **left**)
- Arrow image rotates to **180°** (points left)

### Scroll Up (`deltaY < 0`):
- Moves marquee from `-100%` → `0%` (moves **right**)
- Arrow image rotates back to **0°** (points right)

> The arrow rotation gives a visual cue of the **direction of movement** — a small but important UX detail.

---

## Complex Part 7 — `repeat: -1` and `ease: "none"`

```js
gsap.to(".marque", {
    transform: 'translateX(-200%)',
    duration: 4,
    repeat: -1,
    ease: "none"
})
```

### `repeat: -1`
- Makes the animation **loop infinitely**
- Without this, the marquee would slide once and stop

### `ease: "none"`
- The marquee moves at a **perfectly constant speed** — no acceleration or deceleration
- Any easing would make it **speed up or slow down** — breaking the smooth ticker illusion
- `ease: "none"` = `linear` — same speed throughout

> **Interview point:** For ticker/marquee animations, always use `ease: "none"` — any other easing breaks the smooth continuous scroll effect.

---

## Complex Part 8 — `padding: 5vw 0` and `vw` units

```css
#page1, #page2, #page3 {
    height: 100vh;
    padding: 5vw 0;
}
.marque h1 {
    font-size: 3vw;
}
.marque img {
    height: 3vw;
}
```

- `vw` = **viewport width** — 1vw = 1% of screen width
- Using `vw` makes the font size and image height **scale with screen size**
- On a wider screen → bigger text, on a smaller screen → smaller text
- This makes the layout **fully responsive** without media queries

---

## Quick Summary — Interview Points

| Concept | What to Remember |
|---------|-----------------|
| Multiple `.marque` divs | Prevents empty gaps — creates infinite scroll illusion |
| `flex-shrink: 0` | Prevents flex children from compressing — keeps full width |
| `overflow: hidden` on `#move` | Clips overflow — only visible inside the yellow band |
| `translateX(-100%)` | Pre-positions items offset for seamless animation |
| `wheel` event | Detects mouse scroll — `deltaY > 0` = down, `< 0` = up |
| `dets.deltaY` | Positive = scroll down, Negative = scroll up |
| `repeat: -1` | Infinite loop animation |
| `ease: "none"` | Constant speed — essential for smooth ticker effect |
| `vw` units | Responsive sizing — scales with viewport width |
| Arrow `rotate: 180` | Visual cue showing direction of marquee movement |