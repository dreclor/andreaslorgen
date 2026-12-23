import Link from "next/link";

export default function Header() {
  return (
    <header className="site-header">
      <div className="topbar">
        <div className="topbar-inner">
          <Link href="/" className="logo">
            andreaslorgen<span>.com</span>
          </Link>
        </div>
      </div>
      <div className="navbar" aria-hidden="true" />
    </header>
  );
}
