# Accessibility (a11y) Statement & Audit

The **Rick and Morty Multiverse Explorer** is committed to providing an inclusive user experience adhering to the **Web Content Accessibility Guidelines (WCAG) 2.1 Level AA** standards.

---

## 🎯 Compliance Checklist

### 1. Perceivable
- **Text Alternatives**: All character avatars, portal graphics, and action icons feature informative `alt` text or `aria-label` attributes.
- **Color Contrast**: All typography adheres to a minimum 4.5:1 contrast ratio against light and dark backgrounds.
- **Audio Feedback with Visual Fallback**: Sound effects are purely additive; every state change (e.g. adding to favorites, opening portals, filtering) has clear visual toast notifications and state changes.

### 2. Operable
- **Keyboard Accessible**:
  - `Skip to content` bypass link available for keyboard and screen-reader users (`Tab` on initial load).
  - All character cards are focusable (`tabIndex={0}`) and activatable via `Enter` or `Space`.
  - Modals trap focus and can be dismissed via `Escape` key.
  - Spotlight Command Palette accessible via `Ctrl+K` / `Cmd+K` from anywhere in the application.
- **Timing Adjustable**: No unskippable animations; toasts persist for 3.5 seconds and do not block interaction.

### 3. Understandable
- **Live Regions**: Character search results count is wrapped in an `aria-live="polite"` container to announce dynamically updating counts to screen-reader users without interrupting speech.
- **Consistent Navigation**: The top navigation bar, filter bar, and search inputs remain uniform across all viewports.

### 4. Robust
- **Semantic HTML5**: Native elements (`<header>`, `<main>`, `<nav>`, `<button>`, `<input>`) are used throughout instead of generic un-styled `<div>` tags.
- **ARIA States**: Buttons with toggle states utilize `aria-pressed="true|false"` and `aria-expanded` attributes.

---

## ⌨️ Keyboard Navigation Matrix

| Key Combo | Target Component | Behavior |
| :--- | :--- | :--- |
| `Tab` / `Shift + Tab` | All Elements | Cycles through focusable interactive elements |
| `Ctrl + K` / `Cmd + K` | Global | Opens the Spotlight Command Palette |
| `Escape` | Modals / Drawers | Dismisses active dialog, detail drawer, or command palette |
| `Enter` / `Space` | Cards & Buttons | Activates card selection or triggers button action |
| `ArrowUp` / `ArrowDown` | Command Palette | Cycles through command suggestions |
