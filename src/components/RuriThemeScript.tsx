export function RuriThemeScript() {
  const code = `
    (function() {
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      const theme = localStorage.getItem('theme') || (prefersDark ? 'dark' : 'light');
      document.documentElement.setAttribute('data-theme', theme);
    })();
  `
  return <script dangerouslySetInnerHTML={{ __html: code }} />
}
