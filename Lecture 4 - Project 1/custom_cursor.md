# Lecture 4: Custom Cursor — Complex Parts Explained

---

## Complex Part 1 — `position: fixed` on `#cursor`

```css
#cursor {
    position: fixed;
    z-index: 9;
}
```

### Why `position: fixed`?
- `fixed` makes the cursor div **stick to the viewport** — it doesn't move when you scroll the page
- Without `fixed`, the cursor element would scroll with the page and lose track of the actual mouse position
- `z-index: 9` makes sure the cursor stays **on top of all other elements** (except overlay which is `z-index: 10`)

---

## Complex Part 2 — `#overlay` and why it exists

```css
#overlay {
    background-color: transparent;
    height: 100%;
    width: 100%;
    position: absolute;
    z-index: 10;
}
```

### What is the problem without overlay?
- The `<img>` tag **blocks mouse events** — when mouse hovers over the image, the `mouseenter` and `mouseleave` events on `#image` don't fire properly
- The cursor also **glitches/jitters** over the image because the browser is trying to handle the image's own mouse behavior

### What does overlay solve?
- The overlay sits **on top of the image** (`z-index: 10`) with a transparent background
- It intercepts all mouse events **before they reach the image**
- This makes `mouseenter` and `mouseleave` on `#image` work smoothly
- Result: **no jitter, clean cursor behavior**

> Think of it like placing a **glass sheet** on top of the image — you can see through it, but all touches are handled by the glass, not the image.

---

## Complex Part 3 — `gsap.to(cursor, { x: dets.x, y: dets.y })`

```js
main.addEventListener("mousemove", function(dets) {
    gsap.to(cursor, {
        x: dets.x,
        y: dets.y,
        duration: 0.6
    })
})
```

### Why `gsap.to` instead of direct CSS?
- You could move the cursor instantly with `cursor.style.left = dets.x + "px"` — but it would feel **jerky and sharp**
- Using `gsap.to` with `duration: 0.6` adds a **smooth lag** — the cursor follows the mouse with a slight delay, which feels premium and intentional
- This is called a **lerp effect** (smooth follow)

### Why `x` and `y` instead of `left` and `top`?
- GSAP uses `x` and `y` which maps to CSS `transform: translateX() translateY()`
- `transform` is **GPU accelerated** → smoother performance than animating `left/top`

---

## Complex Part 4 — `scale` and `backgroundColor` on `mouseenter`

```js
imageDiv.addEventListener("mouseenter", function() {
    cursor.innerHTML = "View more"
    gsap.to(cursor, {
        scale: 4,
        backgroundColor: "#ffffff8a"
    })
})
```

### `scale: 4`
- Scales the cursor to **4x its original size** (from 10px → 40px visually)
- GSAP animates this smoothly using `transform: scale(4)`

### `backgroundColor: "#ffffff8a"`
- `#ffffff8a` is a **hex color with opacity**
- `#ffffff` = white
- `8a` = the **alpha (opacity) value** in hex → roughly 54% transparent
- This makes the expanded cursor look like a **frosted/glass button**

### `cursor.innerHTML = "View more"`
- Injects text **inside** the cursor div
- Since `#cursor` has `display: flex`, `align-items: center`, `justify-content: center` — the text appears **perfectly centered** inside the cursor
- The `font-size: 3px` on `#cursor` controls the size of this text (small so it fits inside the scaled cursor)

---

## Complex Part 5 — `mouseleave` resets cursor

```js
imageDiv.addEventListener("mouseleave", function() {
    cursor.innerHTML = ""
    gsap.to(cursor, {
        scale: 1,
        backgroundColor: "#fff"
    })
})
```

### What happens:
- `cursor.innerHTML = ""` → removes the "View more" text
- `scale: 1` → shrinks cursor back to original size
- `backgroundColor: "#fff"` → removes transparency, back to solid white
- GSAP animates all of this **smoothly** — no abrupt jump

---

## Complex Part 6 — `position: relative` on `#image`

```css
#image {
    position: relative;
}
```

- This makes `#image` the **positioning parent** for `#overlay`
- Since `#overlay` has `position: absolute`, it needs a parent with `position: relative` to anchor itself to
- Without this, `#overlay` would position itself relative to the entire page — breaking the layout

---

## Complex Part 7 — `object-fit: cover` on image

```css
#image img {
    height: 100%;
    width: 100%;
    object-fit: cover;
}
```

- The `<img>` is forced to fill the full `#image` div (30vw × 60vw)
- `object-fit: cover` makes the image **fill the space without stretching** — it crops instead
- Without it, the image would **squish or distort** to fit the container

---

## Quick Summary of Complex Parts

| Part | Why it's complex | What it does |
|------|-----------------|-------------|
| `position: fixed` on cursor | Keeps cursor on screen while scrolling |
| `#overlay` | Prevents image from blocking/jittering mouse events |
| `gsap.to` with `x, y` | Smooth lagging cursor follow using GPU-accelerated transform |
| `scale: 4` | Grows cursor smoothly on hover |
| `#ffffff8a` | White color with hex opacity (semi-transparent) |
| `innerHTML` + flex center | Injects and centers text inside cursor |
| `position: relative` on `#image` | Anchors the absolute overlay inside image div |
| `object-fit: cover` | Fills image div without distorting the photo |