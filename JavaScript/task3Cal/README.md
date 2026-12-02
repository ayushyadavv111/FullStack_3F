# 🧮 Scientific Calculator (Task 3)

A clean, modern, and beginner-friendly **Scientific Calculator** built with pure HTML5, CSS3, and Vanilla JavaScript.

---

## 🌟 Key Features

1. **Dual Mode Trigonometry (DEG / RAD)**:
   - Easily switch between Degrees (`DEG`) and Radians (`RAD`).
   - Handles exact values cleanly: $\sin(30^\circ) = 0.5$, $\cos(90^\circ) = 0$, $\tan(45^\circ) = 1$.
   - Guards against asymptotes like $\tan(90^\circ)$ showing `"Undefined"`.

2. **Advanced Scientific Operations**:
   - **Trigonometric**: `sin`, `cos`, `tan`
   - **Logarithmic**: `log` (base-10), `ln` (natural log)
   - **Powers & Roots**: $x^2$, $x^y$, $\sqrt{x}$, $1/x$
   - **Factorials**: $n!$ (e.g. $5! = 120$)
   - **Constants**: $\pi$ (Pi $\approx 3.14159$) and $e$ (Euler's number $\approx 2.71828$)
   - **Brackets & Grouping**: `(` and `)` with auto-closing bracket support.
   - **Previous Answer (`Ans`)**: Stores and injects the previous answer directly into new expressions.

3. **History Drawer**:
   - Keeps track of past calculations with timestamp order.
   - Persists in `localStorage` across page reloads.
   - Click any past result to load it right back into the calculator.

4. **Keyboard Support**:
   - Numbers `0` - `9`, `.`, `+`, `-`, `*`, `/`, `(`, `)`, `%`, `^`
   - `Enter` or `=` to calculate.
   - `Backspace` for Delete (`DEL`).
   - `Escape` or `C` for Clear (`AC`).
   - Shortcuts: `S` for `sin(`, `T` for `tan(`, `L` for `log(`.

5. **Student & Beginner-Friendly Code Architecture**:
   - Clean, well-commented functions.
   - Event delegation on keypad grid for high performance.
   - Precision cleaning (`cleanPrecision`) to prevent standard JavaScript IEEE-754 floating-point errors (such as `0.1 + 0.2 = 0.30000000000000004`).

---

## 🚀 How to Run

1. Open this folder in your file explorer:
   ```
   c:\Users\NITRO V\OneDrive\Documents\Desktop\full stack 3rd\JavaScript\task3Cal
   ```
2. Double-click `index.html` to open it in Chrome, Edge, Firefox, or any modern web browser.
3. No build tools or node packages required!

---

## 📂 Project Structure

```
task3Cal/
├── index.html     # Semantic structure and layout
├── style.css      # Modern responsive styling, glassmorphism, animations
├── script.js      # Scientific calculation engine and UI interactions
└── README.md      # Documentation and usage guide
```
