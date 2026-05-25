// Pre-paint bootstrap: sets data-theme from localStorage before first paint so
// there is no flash of the wrong theme. Injected into <head> in app/layout.tsx.
const themeBootstrap = `(function(){try{var t=localStorage.getItem("theme");document.documentElement.dataset.theme=(t==="neon"||t==="light")?t:"neon";}catch(e){document.documentElement.dataset.theme="neon";}})();`;

export function ThemeBootstrap() {
  return <script dangerouslySetInnerHTML={{ __html: themeBootstrap }} />;
}
