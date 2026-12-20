import Link from "next/link";
import Icon from "./Icon";
import Logo from "./Logo";

interface NavBarProps {
  back?: { href: string; label: string };
}

export default function NavBar({ back }: NavBarProps) {
  return (
    <header className="navbar">
      <div className="navbar-inner">
        {back ? (
          <Link href={back.href} className="nav-back">
            <Icon name="chevronLeft" size={22} />
            <span>{back.label}</span>
          </Link>
        ) : (
          <Link href="/" className="nav-brand" aria-label="TokGrab, ke beranda">
            <Logo className="logo" />
          </Link>
        )}
        <nav aria-label="Utama">
          <Link href="/developer" className="nav-link">
            Developer
          </Link>
        </nav>
      </div>
    </header>
  );
}
