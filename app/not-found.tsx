import Link from "next/link";

export default function NotFound() {
  return (
    <main className="not-found">
      <h1>Page not found</h1>
      <p>The requested page is not part of this website.</p>
      <Link className="button" href="/">Return Home</Link>
    </main>
  );
}
