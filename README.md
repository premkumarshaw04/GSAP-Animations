# 🎬 GSAP-Animations

> A collection of GSAP animation projects, experiments, and learning exercises.

![GSAP](https://img.shields.io/badge/GSAP-3.13.0-88CE02?style=for-the-badge&logo=greensock&logoColor=white)
![HTML](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)

---

## 📌 About This Repository

This repository contains all the **GSAP animation projects and lecture exercises** built while learning the GreenSock Animation Platform (GSAP) from scratch.

Each lecture folder covers specific GSAP concepts — from basic animations to scroll-triggered effects and real-world project builds.

---

## 📁 Repository Structure

| Folder | Topic | Key Concepts |
|--------|-------|-------------|
| `Lecture 1` | GSAP Basics | `gsap.to()`, `gsap.from()`, `stagger`, `repeat`, Timeline |
| `Lecture 2` | ScrollTrigger | `markers`, `start`, `end`, `scrub`, `pin` |
| `Lecture 3` | SVG & Mouse Events | SVG Path, Bezier Curves, `mousemove`, `mouseleave` |
| `Lecture 4 - Project 1` | Custom Cursor | Custom cursor, `mouseenter`, `mouseleave`, `scale`, `attr` |
| `Lecture 5 - Project 2` | Animated Navbar | Timeline, `tl.play()`, `tl.reverse()`, sidebar animation |
| `Lecture 6 - Project 3` | Text Split Animation | `split("")`, `innerHTML`, `stagger`, text reveal effect |
| `Lecture 7 - Project 4` | Marquee Animation | `wheel` event, `deltaY`, `repeat:-1`, `ease:"none"` |
| `Lecture 8 - Project 5` | Animated Marketing Website | ScrollTrigger + Timeline, named labels, `scrub` |

---

## 🛠️ Technologies Used

- **GSAP 3.13.0** — GreenSock Animation Platform
- **ScrollTrigger** — GSAP Plugin for scroll-based animations
- **HTML5** — Structure
- **CSS3** — Styling & Layout
- **JavaScript (Vanilla)** — Logic & DOM manipulation
- **Remix Icon** — Icon library
- **SVG** — Scalable Vector Graphics for path animations

---

## 🚀 Projects Built

### Project 1 — Custom Cursor
- A custom animated cursor that follows the mouse
- Expands and shows **"View More"** text on image hover
- Built using `mousemove`, `mouseenter`, `gsap.to()`

### Project 2 — Animated Navbar
- A sidebar menu that slides in from the right on click
- Menu items animate one by one using `stagger`
- Closes smoothly using `tl.reverse()`

### Project 3 — Text Split Animation
- Splits heading text into individual letter spans
- First half animates left → right, second half right → left
- Creates a **center outward** text reveal effect

### Project 4 — Marquee Animation
- Infinite scrolling ticker that reacts to mouse scroll direction
- Scroll down → ticker moves left | Scroll up → ticker moves right
- Arrow icon rotates based on direction

### Project 5 — Animated Marketing Website
- Full multi-section website with scroll-triggered animations
- Cards fly in from opposite sides simultaneously
- Hero section animates sequentially using GSAP Timeline

---

## 🧠 Key GSAP Concepts Learned

- `gsap.to()` / `gsap.from()` / `gsap.fromTo()`
- **Timeline** — sequencing animations
- `stagger` — cascading delays between multiple elements
- `repeat` & `yoyo` — looping animations
- **ScrollTrigger** — `trigger`, `start`, `end`, `scrub`, `pin`
- `attr` — animating SVG attributes
- **Easing** — `power3.out`, `elastic.out`, `bounce.out`, `ease:"none"`
- Named timeline labels for simultaneous animations
- `tl.play()`, `tl.pause()`, `tl.reverse()`

---

## ⚙️ How to Run

1. Clone the repository:
```bash
git clone https://github.com/premkumarshaw04/GSAP-Animations.git
```

2. Open any lecture folder

3. Open `index.html` in your browser

> No installation or build tools required — all libraries are loaded via CDN.

---

## 📚 Resources Used

- [GSAP Official Docs](https://gsap.com/docs/v3/)
- [GSAP Ease Visualizer](https://gsap.com/docs/v3/Eases)
- [MDN SVG Path](https://developer.mozilla.org/en-US/docs/Web/SVG/Tutorial/Paths)
- [Remix Icon](https://remixicon.com/)
- [Unsplash](https://unsplash.com/) & [Pexels](https://pexels.com/) — Free Images

---

## 👨‍💻 Author

**Prem Kumar Shaw**
- GitHub: [@premkumarshaw04](https://github.com/premkumarshaw04)

---

⭐ If you found this helpful, consider giving the repo a **star**!
