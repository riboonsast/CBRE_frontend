import { Link } from "react-router-dom";

export function NotFoundPage() {
  return (
    <main className="content-page page-container">
      <p className="eyebrow">404 · Page not found</p>
      <h1>We couldn’t find that page.</h1>
      <p className="page-description">
        The page may have moved, or the address may be incorrect.
      </p>
      <Link className="button" to="/">
        Return to home
      </Link>
    </main>
  );
}
