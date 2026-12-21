import Link from "next/link";

export default function Header() {
  return (
    <header className="site-header">
      <div className="topbar">
        <div className="topbar-inner">
          <Link href="/" className="logo">
            andreaslorgen<span>.com</span>
          </Link>
          <span className="tagline">a place for essays</span>
        </div>
      </div>
      <nav className="navbar">
        <div className="navbar-inner">
          <Link href="/">Home</Link> | <Link href="/#essays">Essays</Link> |{" "}
          <Link href="/#music">Music</Link> |{" "}
          <Link href="/#philosophy">Philosophy</Link> |{" "}
          <Link href="/#favorites">Favorites</Link> |{" "}
          <a href="mailto:aclorgen@gmail.com">Contact</a>
        </div>
      </nav>
    </header>
  );
}
