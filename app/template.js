// Re-mounts on every navigation, so the CSS entrance replays for each page.
// Plain CSS keeps the content visible even if JavaScript fails.
export default function Template({ children }) {
  return <main id="main" className="page">{children}</main>;
}
