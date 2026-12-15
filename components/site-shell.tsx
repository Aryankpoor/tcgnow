import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowDown, ArrowUpRight, Search, Sparkles } from "lucide-react";

function PublisherMenu({ publisher }: { publisher: string }) {
  return <div className="nav-menu">
    <small>Choose a sport</small>
    <Link href={`/collections?publisher=${publisher.toLowerCase()}&sport=cricket`}>Cricket <span>›</span></Link>
    <Link href={`/collections?publisher=${publisher.toLowerCase()}&sport=football`}>Football <span>›</span></Link>
    <Link href={`/collections?publisher=${publisher.toLowerCase()}&sport=wwe`}>WWE / Slam Attax <span>›</span></Link>
    {publisher === "Topps" && <><small>Topps sections</small><Link href="/topps-now">Topps Now</Link><Link href="/collections">Other Topps collections</Link></>}
    {publisher === "Panini" && <div className="archive-note" style={{margin:8,fontSize:11}}>Panini catalogue is archived for a future release.</div>}
  </div>;
}

export function SiteHeader() {
  return <>
    <div className="announcement"><Sparkles size={12}/> Collector-built archive · free to explore <Sparkles size={12}/></div>
    <header className="navbar">
      <div className="nav-main">
        <Link className="brand" href="/"><span className="brand-mark">T</span><span>TCG<span style={{color:"var(--brand-blue)"}}>NOW</span></span></Link>
        <nav className="nav-links" aria-label="Main navigation">
          <div className="nav-item"><Link className="nav-link" href="/collections">Topps <ArrowDown size={13}/></Link><PublisherMenu publisher="Topps"/></div>
          <div className="nav-item"><Link className="nav-link" href="/collections?publisher=panini">Panini <ArrowDown size={13}/></Link><PublisherMenu publisher="Panini"/></div>
          <Link className="nav-link" href="/players">Players</Link>
          <Link className="nav-link" href="/teams">Teams</Link>
          <Link className="nav-link" href="/compare">Compare</Link>
        </nav>
        <form className="nav-search" action="/collections"><Search size={15}/><input aria-label="Search collections" name="q" placeholder="Search collections…"/><button className="sr-only" type="submit">Search</button></form>
        <Link className="account-link" href="/account">Log in / Join</Link>
      </div>
      <nav className="mobile-nav" aria-label="Mobile navigation"><Link href="/collections">Topps collections</Link><Link href="/topps-now">Topps Now</Link><Link href="/players">Players</Link><Link href="/teams">Teams</Link><Link href="/compare">Compare</Link><Link href="/account">Account</Link></nav>
    </header>
  </>;
}

export function SiteFooter() {
  return <footer className="site-footer"><div className="page-wrap footer-inner"><p><b>TCGNOW</b> · The collector’s archive, still growing.</p><div className="footer-links"><Link href="/about">About</Link><Link href="/privacy">Privacy</Link><Link href="/settings">Settings</Link><Link href="/account">Your collection</Link><a href="#top">Back to top <ArrowUpRight size={12}/></a></div></div></footer>;
}

export default function SiteShell({ children }: { children: ReactNode }) {
  return <div id="top" className="site-shell"><SiteHeader/>{children}<SiteFooter/></div>;
}
