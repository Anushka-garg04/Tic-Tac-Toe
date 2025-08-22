## Tic Tac Toe (Web)

A modern, responsive Tic Tac Toe built with plain HTML, CSS, and JavaScript.

### Features
- Player name entry with keyboard support
- Scoreboard with single-line layout and truncation for long names
- Clean result panel (win/draw) with Play Again and End options
- Animated, mobile-friendly UI and accessible controls

### Run locally
Open `index.html` in your browser.

### How to play
1. Click Start and enter player names (optional).
2. X starts. Click or use Enter/Space to mark a cell.
3. When someone wins or it’s a draw, a result panel appears.
4. Choose Play Again to continue or End to return to the start panel.

### Reset
Use the Reset button under the grid to clear the current board.

### Deploy (GitHub Pages)
1. Create an empty GitHub repo (no README).
2. Push this folder:
   - `git init && git add . && git commit -m "Initial"`
   - `git branch -M main`
   - `git remote add origin https://github.com/<you>/tic-tac-toe.git`
   - `git push -u origin main`
3. In GitHub: Settings → Pages → Deploy from a branch → Branch: `main` → `/`.
4. Your site will be at `https://<you>.github.io/tic-tac-toe/`.

### Files
- `index.html` – structure and panels
- `styles.css` – theme, layout, animations
- `script.js` – game logic, state, UI wiring

### License
MIT
