import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="footer">
      <div className="footer-grid">
        <div>
          <h2>Holy Family Syro-Malabar Catholic Church</h2>
          <p>Serving the Syro-Malabar Catholic community in Phoenix, Arizona.</p>
        </div>
        <div>
          <h3>Visit</h3>
          <p>3221 N 24th Street<br />Phoenix, AZ 85016</p>
        </div>
        <div>
          <h3>Contact</h3>
          <p>623-328-5784<br /><a href="mailto:info@syromalabaraz.org">info@syromalabaraz.org</a></p>
        </div>
        <div>
          <h3>Explore</h3>
          <Link href="/about">About Us</Link>
          <Link href="/services">Services</Link>
          <Link href="/catechism">Catechism</Link>
        </div>
      </div>
      <div className="copyright">
        <p>&copy; 2026 Holy Family Syro-Malabar Catholic Church.</p>
      </div>
    </footer>
  );
}
