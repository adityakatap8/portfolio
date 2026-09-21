import Link from "next/link";
export function Header() {
  return <header className="site-header"><Link className="brand" href="/#about" aria-label="Aditya Katap, home">aditya<span> /</span></Link><nav aria-label="Main navigation"><Link href="/#about">About</Link><Link href="/#stack">Tech stack</Link><Link href="/#projects">Projects</Link><Link href="/#experience">Experience</Link></nav><span className="header-note">DEVELOPER PORTFOLIO</span></header>;
}
