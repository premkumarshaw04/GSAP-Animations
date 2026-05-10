# Lecture 6: Text Split Animation — Complex Parts Explained

---

## Complex Part 1 — `breakTheText()` Function Logic

```js
function breakTheText() {
    var h1 = document.querySelector("h1")
    var h1Text = h1.textContent
    var splittedText = h1Text.split("")
    var halfValue = splittedText.length / 2
    var clutter = ""

    splittedText.forEach(function(elem, idx) {
        if(idx < halfValue) {
            clutter = clutter + `<span class="firstPart">${elem}</span>`
        } else {
            clutter = clutter + `<span class="secondPart">${elem}</span>`
        }
    })

    h1.innerHTML = clutter
}
```

### What is happening step by step:

**Step 1 — Get the text:**
```js
var h1Text = h1.textContent  // "sheryians"
```
- `textContent` gets the **raw text** inside the `h1` tag as a string

**Step 2 — Split into array:**
```js
var splittedText = h1Text.split("")
// ["s","h","e","r","y","i","a","n","s"]
```
- `split("")` breaks the string into an **array of individual characters**
- Empty string `""` as argument = split at every single character

**Step 3 — Find the half:**
```js
var halfValue = splittedText.length / 2  // 9/2 = 4.5
```
- `length = 9` (sheryians has 9 characters)
- `halfValue = 4.5`
- Characters with index `0,1,2,3` (idx < 4.5) → `firstPart`
- Characters with index `4,5,6,7,8` (idx >= 4.5) → `secondPart`

**Step 4 — `clutter` variable:**
```js
var clutter = ""
```
- Starts as an **empty string** — not `undefined` or `null`
- Each letter's `<span>` is **concatenated** into clutter one by one
- Using `""` prevents `undefined` from appearing in the final HTML output

**Step 5 — Inject back into h1:**
```js
h1.innerHTML = clutter
```
- Replaces the plain text `"sheryians"` with the full span-wrapped HTML string

> **Result:** `sheryians` becomes:
> ```html
> <span class="firstPart">s</span>
> <span class="firstPart">h</span>
> <span class="firstPart">e</span>
> <span class="firstPart">r</span>
> <span class="secondPart">y</span>
> <span class="secondPart">i</span>
> <span class="secondPart">a</span>
> <span class="secondPart">n</span>
> <span class="secondPart">s</span>
> ```

---

## Complex Part 2 — `forEach(elem, idx)`

```js
splittedText.forEach(function(elem, idx) { ... })
```

| Parameter | Meaning |
|-----------|---------|
| `elem` | The current character (e.g. `"s"`, `"h"`, `"e"`) |
| `idx` | The index of that character (0, 1, 2, 3...) |

- `forEach` loops through **every element** of the array
- `idx` is used to check if the character belongs to the **first half or second half**

---

## Complex Part 3 — Template Literal inside forEach

```js
clutter = clutter + `<span class="firstPart">${elem}</span>`
```

- **Template literal** (backticks) lets you inject `elem` directly into the HTML string
- `${elem}` = the actual character like `"s"`, `"h"` etc.
- Each iteration **adds one more span** to the clutter string
- At the end, clutter = the full HTML with all letters wrapped in spans

---

## Complex Part 4 — `overflow: hidden` on `h1`

```css
h1 {
    overflow: hidden;
}
```

### Why is this important?
- Each letter starts at `y: 80` (80px below its position) and animates upward
- Without `overflow: hidden`, you would **see the letters coming up from below** the heading — breaking the visual effect
- With `overflow: hidden`, anything outside the `h1` boundary is **invisible** — so letters appear to rise from inside the text, not from below it

> This is the classic **text reveal effect** — letters hidden below, slide up into view.

---

## Complex Part 5 — `display: inline-block` on `h1 span`

```css
h1 span {
    display: inline-block;
}
```

### Why `inline-block`?
- By default `<span>` is an **inline** element
- Inline elements **cannot be transformed** — `y`, `x`, `scale` etc. won't work on them
- `inline-block` makes them behave like blocks **without breaking the text flow**
- Now GSAP can apply `y: 80` (translateY) on each span individually

> **Interview point:** GSAP transform properties like `x`, `y`, `scale` only work on **block or inline-block** elements — never on pure inline elements.

---

## Complex Part 6 — Negative Stagger on `secondPart`

```js
// firstPart — normal stagger (left to right)
gsap.from("h1 .firstPart", {
    y: 80,
    duration: 0.6,
    delay: 0.5,
    stagger: 0.15,
    opacity: 0
})

// secondPart — reverse stagger (right to left)
gsap.from("h1 .secondPart", {
    y: 80,
    duration: 0.6,
    delay: 0.5,
    stagger: -0.15,
    opacity: 0
})
```

### What does negative stagger do?
- `stagger: 0.15` → animates elements **first to last** (left to right)
- `stagger: -0.15` → animates elements **last to first** (right to left)

### Why split into firstPart and secondPart?
- `firstPart` (s, h, e, r) animates **left to right** — outward from center
- `secondPart` (y, i, a, n, s) animates **right to left** — outward from center
- Together they create a **"spreading outward from center"** text reveal effect

> Without splitting, you couldn't animate the two halves in opposite directions.

---

## Quick Summary — Interview Points

| Concept | What to Remember |
|---------|-----------------|
| `textContent` | Gets raw text of an element as a string |
| `split("")` | Splits string into array of individual characters |
| `clutter = ""` | Empty string prevents undefined in output |
| `forEach(elem, idx)` | Loops array — elem = value, idx = index |
| `h1.innerHTML = clutter` | Replaces plain text with span-wrapped HTML |
| `overflow: hidden` on h1 | Hides letters below — creates clean text reveal effect |
| `display: inline-block` on span | Required for GSAP transforms to work on inline elements |
| `stagger: 0.15` | Animates left to right |
| `stagger: -0.15` | Animates right to left (reverse) |
| Splitting into two halves | Allows opposite direction animation from center outward |