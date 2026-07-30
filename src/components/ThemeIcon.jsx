/**
 * ThemeIcon — the sun/moon glyphs for every theme-toggle button.
 *
 * Renders BOTH icons; CSS (.theme-icon-dark / .theme-icon-light) shows the
 * right one for the active theme, so a single markup works everywhere:
 *   - dark theme  → sun  (tap to go light)
 *   - light theme → moon (tap to go dark)
 *
 * Clean line icons using currentColor, so they inherit the button's text
 * colour in both themes. Replaces the previous ☀️/🌙 emoji.
 */

function SunIcon() {
  return (
    <svg
      className="theme-glyph"
      viewBox="0 0 24 24"
      width="18"
      height="18"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="4.2" />
      <line x1="12" y1="2.5" x2="12" y2="5" />
      <line x1="12" y1="19" x2="12" y2="21.5" />
      <line x1="2.5" y1="12" x2="5" y2="12" />
      <line x1="19" y1="12" x2="21.5" y2="12" />
      <line x1="5.2" y1="5.2" x2="6.9" y2="6.9" />
      <line x1="17.1" y1="17.1" x2="18.8" y2="18.8" />
      <line x1="5.2" y1="18.8" x2="6.9" y2="17.1" />
      <line x1="17.1" y1="6.9" x2="18.8" y2="5.2" />
    </svg>
  );
}

function MoonIcon() {
  return (
    <svg
      className="theme-glyph"
      viewBox="0 0 24 24"
      width="18"
      height="18"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M20 14.5A8 8 0 1 1 9.5 4a6.2 6.2 0 0 0 10.5 10.5Z" />
    </svg>
  );
}

export default function ThemeIcon() {
  return (
    <>
      <span className="theme-icon-dark" aria-hidden="true"><SunIcon /></span>
      <span className="theme-icon-light" aria-hidden="true"><MoonIcon /></span>
    </>
  );
}
