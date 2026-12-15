import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import SiteShell from "@/components/site-shell";
import CollectorAuthForm from "@/components/collector-auth-form";
import { ArrowRight, ArrowUpRight, Boxes, CircleUserRound, FileDown, Heart, LibraryBig, Search, Shield, Trophy, Users, UsersRound } from "lucide-react";

type Collection = { name: string; year: string; sport: string; publisher: string; cards: string; color: string; slug: string };

// Collection records, player records, notices, and checklist rows will be rendered
// from the catalogue. Keep the UI empty until real records are connected.
const updates: { date: string; title: string; text: string; category: "DATABASE" | "TCGNOW" }[] = [];
const collections: Collection[] = [];
const cards: { serial: string; name: string; team: string; type: string; rarity: string; playerType: string }[] = [];

const toolCards = [
  { icon: LibraryBig, title: "Collection archive", text: "Browse collections, editions and checklists.", href: "/collections", color: "#d51f35" },
  { icon: UsersRound, title: "Player database", text: "Explore player profiles, history and card appearances.", href: "/players", color: "#ef5964" },
  { icon: Users, title: "Teams & leagues", text: "Follow clubs, franchises, competitions and seasons.", href: "/teams", color: "#991b2a" },
  { icon: Boxes, title: "Collection compare", text: "Find shared players and year-to-year changes.", href: "/compare", color: "#d51f35" },
  { icon: Search, title: "Topps Now", text: "Search individual releases by sport and year.", href: "/topps-now", color: "#ef5964" },
  { icon: CircleUserRound, title: "Your collection", text: "Track cards and completed sets in your account.", href: "/account", color: "#991b2a" },
  { icon: FileDown, title: "Binder covers", text: "Preview and download collection covers.", href: "/collections", color: "#d51f35" },
  { icon: Trophy, title: "Collector leaderboard", text: "A future community feature, currently archived.", href: "/leaderboard", color: "#ef5964", archived: true },
];

function PageHero({ eyebrow, title, text }: { eyebrow: string; title: string; text: string }) {
  return <section className="page-hero"><div className="page-wrap"><div className="eyebrow"><i/> {eyebrow}</div><h1>{title}</h1><p>{text}</p></div></section>;
}

function EmptyState({ children }: { children: ReactNode }) {
  return <div className="archive-note" role="status">{children}</div>;
}

function CollectionCard({ item }: { item: Collection }) {
  return <Link className="collection-card" href={`/collections/${item.slug}`}><div className="collection-art" style={{ "--art": item.color } as CSSProperties}><strong>{item.name}</strong></div><div className="collection-info"><small>{item.sport} · {item.publisher} · {item.year}</small><h3>{item.name}</h3><p>{item.cards}</p><div className="collection-meta"><span>Collection overview + checklist</span><span>Explore →</span></div></div></Link>;
}

export function HomePage() {
  return <SiteShell><main>
    <section className="hero"><div className="hero-inner"><div className="eyebrow"><i/> THE COLLECTOR’S SPORTS ARCHIVE</div><h1>Every card has<br/><em>a story.</em></h1><p className="hero-copy">A growing home for trading card collections, the players behind them, and the details collectors care about.</p><div className="hero-actions"><Link className="button-primary" href="/collections">Explore collections <ArrowRight size={15}/></Link><Link className="button-secondary" href="/players">Meet the players</Link></div></div></section>
    <section className="section page-wrap"><div className="section-heading"><div><div className="section-label">The notice board</div><h2>Fresh from the archive</h2></div><p>Database additions and corrections, plus the latest TCGNow changes.</p></div><div className="notice-grid">{(["DATABASE", "TCGNOW"] as const).map(category => <article className={`notice-panel${category === "TCGNOW" ? " dark" : ""}`} key={category}><h3><span className="status-dot"/> {category === "DATABASE" ? "Database updates" : "TCGNow updates"}</h3>{updates.filter(update => update.category === category).map(update => <div className="notice-row" key={update.title}><span className="notice-date">{update.date}</span><div><strong>{update.title}</strong><p>{update.text}</p></div></div>)}{updates.every(update => update.category !== category) && <p className="empty-copy">No updates published yet.</p>}</article>)}</div></section>
    <section className="section page-wrap" style={{ paddingTop: 4 }}><div className="section-heading"><div><div className="section-label">Make yourself at home</div><h2>Tools for every collector</h2></div><p>Start with the cards, follow a player’s career, or compare collections.</p></div><div className="tools-grid">{toolCards.map(({ icon: Icon, title, text, href, color, archived }) => <Link className="tool-card" style={{ "--card-accent": color } as CSSProperties} href={href} key={title}><Icon className="tool-icon" size={22}/><ArrowUpRight className="tool-arrow" size={16}/><div><h3>{title}{archived && <span className="pill" style={{ marginLeft: 8 }}>Archived</span>}</h3><p>{text}</p></div></Link>)}</div></section>
    <section className="section"><div className="page-wrap"><div className="section-heading"><div><div className="section-label">Browse the archive</div><h2>Start with a collection</h2></div><Link className="button-primary" href="/collections">All collections <ArrowRight size={15}/></Link></div>{collections.length ? <div className="card-grid">{collections.slice(0, 3).map(item => <CollectionCard item={item} key={item.slug}/>)}</div> : <EmptyState>No collections have been added to the catalogue yet.</EmptyState>}</div></section>
    <section className="section page-wrap"><div className="detail-grid"><article className="detail-card"><div className="section-label">About TCGNow</div><h2 style={{ fontSize: 28, letterSpacing: "-.04em" }}>A living archive for collectors.</h2><p style={{ color: "var(--muted)", lineHeight: 1.7 }}>Explore collections, checklists, binder covers, players, teams and competitions in one place.</p><Link className="button-primary" href="/about">About the project <ArrowRight size={15}/></Link></article><article className="detail-card"><Heart size={20}/><h2 style={{ fontSize: 21, marginTop: 18 }}>Keep track of your collection.</h2><p style={{ color: "var(--muted)", lineHeight: 1.6 }}>Create an account to track cards you own and the sets you’ve completed.</p><Link className="button-primary" href="/account">Create your account <ArrowRight size={15}/></Link></article></div></section>
  </main></SiteShell>;
}

export function CollectionsPage() {
  return <SiteShell><main><PageHero eyebrow="The archive" title="Find your collection." text="Browse trading card collections by sport, publisher and release year."/><section className="section page-wrap"><div className="filter-bar"><input placeholder="Search by collection, year or player…" aria-label="Search collections"/><select aria-label="Sport"><option>All sports</option><option>Cricket</option><option>Football</option><option>WWE</option></select><select aria-label="Publisher"><option>All publishers</option><option>Topps</option><option>Panini</option></select><select aria-label="Collection type"><option>All collection types</option><option>Cricket Attax</option><option>Match Attax</option><option>Slam Attax</option><option>Other collections</option></select></div><div className="section-heading"><div><div className="section-label">All sports</div><h2>Collections, by release year</h2></div><span className="pill">Oldest first</span></div>{collections.length ? <div className="card-grid">{collections.map(item => <CollectionCard item={item} key={item.slug}/>)}</div> : <EmptyState>No collections have been added to the catalogue yet.</EmptyState>}</section></main></SiteShell>;
}

export function CollectionPage({ slug }: { slug?: string }) {
  const item = collections.find(collection => collection.slug === slug);
  if (!item) return <SiteShell><main><PageHero eyebrow="Collection" title="Collection not found." text="This collection is not in the catalogue yet."/><section className="section page-wrap"><EmptyState>Once a collection is added, its details, binder materials and checklist will appear here.</EmptyState><Link className="button-primary" style={{ marginTop: 18 }} href="/collections">Browse collections <ArrowRight size={15}/></Link></section></main></SiteShell>;
  const binderPdf = undefined;
  return <SiteShell><main><PageHero eyebrow={`${item.publisher} · ${item.sport} · ${item.year}`} title={item.name} text="Collection information, binder materials and checklist."/><section className="section page-wrap"><div className="section-jump"><a href="#about">Collection details</a><a href="#covers">Binder covers</a><a href="#checklist">Card checklist</a><a href="#notes">Edition notes</a></div><div id="about" className="detail-grid"><article className="detail-card"><div className="section-label">At a glance</div><h2>{item.name}</h2><div className="detail-list"><div><small>Release year</small><strong>{item.year}</strong></div><div><small>Publisher</small><strong>{item.publisher}</strong></div><div><small>Sport</small><strong>{item.sport}</strong></div><div><small>Competition</small><strong>{item.cards}</strong></div></div></article><article className="detail-card" id="covers"><div className="section-label">Collector materials</div><h2>Binder covers</h2><p style={{ color: "var(--muted)", lineHeight: 1.6 }}>Download available binder cover files.</p>{binderPdf ? <a className="button-primary" href={binderPdf} download><FileDown size={15}/> Download PDF</a> : <EmptyState>No binder cover files have been added.</EmptyState>}</article></div><div id="checklist" className="section" style={{ paddingBottom: 0 }}><div className="section-heading"><div><div className="section-label">The checklist</div><h2>Cards in this collection</h2></div></div>{cards.length ? <div className="table-wrap"><table className="card-table"><thead><tr><th>Serial</th><th>Card / player</th><th>Team</th><th>Type</th><th>Rarity</th><th>Player type</th></tr></thead><tbody>{cards.map(card => <tr key={card.serial}><td>{card.serial}</td><td><Link href={`/cards/${encodeURIComponent(card.name.toLowerCase().replaceAll(" ", "-"))}`}>{card.name}</Link></td><td>{card.team}</td><td>{card.type}</td><td>{card.rarity}</td><td>{card.playerType}</td></tr>)}</tbody></table></div> : <EmptyState>No checklist cards have been added for this collection.</EmptyState>}<p id="notes" style={{ marginTop: 14, color: "var(--muted)", fontSize: 11 }}>Collection notes will appear here when documented.</p></div></section></main></SiteShell>;
}

export function CardPage({ name }: { name?: string }) {
  return <SiteShell><main><PageHero eyebrow="Card details" title={name ?? "Card not found."} text={name ? "Card details and player information." : "This card is not in the catalogue yet."}/><section className="section page-wrap"><EmptyState>No card record is available.</EmptyState><Link className="button-primary" style={{ marginTop: 18 }} href="/collections">Browse collections <ArrowRight size={15}/></Link></section></main></SiteShell>;
}

export function DirectoryPage({ kind = "Players" }: { kind?: string }) {
  const players = kind === "Players";
  return <SiteShell><main><PageHero eyebrow="Sports database" title={players ? "Players, beyond the cards." : "Teams, seasons and leagues."} text={players ? "Explore player profiles whether or not they appear in a collection." : "Browse teams and competitions independently from the trading card catalogue."}/><section className="section page-wrap"><div className="filter-bar"><input placeholder={players ? "Search players…" : "Search teams or leagues…"}/><select><option>All sports</option><option>Cricket</option><option>Football</option><option>WWE</option></select><select><option>All activity statuses</option><option>Active</option><option>Retired</option></select><button className="button-primary" type="button">Search</button></div><EmptyState>No {players ? "player" : "team"} profiles have been added yet.</EmptyState>{!players && <div className="detail-card" style={{ marginTop: 18 }}><div className="section-label">Browse competitions</div><div className="section-jump"><Link href="/teams/ipl">IPL</Link><Link href="/teams/the-hundred">The Hundred</Link><Link href="/teams/bbl">Big Bash League</Link><Link href="/teams/football">Football leagues</Link></div></div>}</section></main></SiteShell>;
}

export function ComparePage() {
  return <SiteShell><main><PageHero eyebrow="Compare collections" title="Spot the changes." text="Compare collections to find shared players, new arrivals, team changes and edition differences."/><section className="section page-wrap"><div className="detail-card"><div className="form-grid"><div className="form-field"><label htmlFor="compare-a">Collection A</label><select id="compare-a"><option value="">Choose a collection</option></select></div><div className="form-field"><label htmlFor="compare-b">Collection B</label><select id="compare-b"><option value="">Choose a collection</option></select></div><div className="form-field"><label htmlFor="compare-by">Compare by</label><select id="compare-by"><option>Players</option><option>Teams</option><option>Card type</option><option>Subcollection</option></select></div><div className="form-field"><label htmlFor="compare-edition">Edition</label><select id="compare-edition"><option value="">All editions</option></select></div><div className="full-span"><button className="button-primary" type="button" disabled>Compare collections <ArrowRight size={15}/></button></div></div></div><div className="section-heading" style={{ marginTop: 32 }}><div><div className="section-label">Comparison</div><h2>What changed?</h2></div></div><EmptyState>Add collections to the catalogue before comparing them.</EmptyState></section></main></SiteShell>;
}

export function ToppsNowPage() {
  return <SiteShell><main><PageHero eyebrow="Topps Now" title="The moment, on a card." text="A separate home for individual Topps Now releases. Search releases by sport and year."/><section className="section page-wrap"><div className="filter-bar"><select><option value="">Choose a sport</option><option>Cricket</option><option>Football</option><option>WWE</option></select><select><option value="">Release year</option></select><input placeholder="Search player, event or release…"/><button className="button-primary" type="button" disabled>Search releases</button></div><EmptyState>No Topps Now releases have been added yet.</EmptyState></section></main></SiteShell>;
}

export function AccountPage({ settings = false }: { settings?: boolean }) {
  return <SiteShell><main><PageHero eyebrow={settings ? "Account settings" : "Collector account"} title={settings ? "Make it yours." : "Your collection, together."} text={settings ? "Control your profile, privacy choices and collection display preferences." : "Sign in to track owned cards, monitor collection progress and manage your collector profile."}/><section className="section page-wrap"><div className="detail-grid"><article className="detail-card"><div className="section-label">{settings ? "Profile" : "Welcome, collector"}</div><h2>{settings ? "Your preferences" : "Sign in or create an account"}</h2>{settings ? <p style={{ color: "var(--muted)" }}>Sign in to manage your account settings.</p> : <CollectorAuthForm/>}</article><article className="detail-card"><Shield size={23}/><h2 style={{ marginTop: 20 }}>Privacy, your choice.</h2><p style={{ color: "var(--muted)", lineHeight: 1.6 }}>Collection progress is private by default. Public sharing controls will be available when collector profiles are ready.</p><Link href="/privacy" className="button-secondary" style={{ color: "#111", borderColor: "#aaa" }}>Read privacy policy <ArrowUpRight size={14}/></Link></article></div></section></main></SiteShell>;
}

export function PrivacyPage() {
  return <SiteShell><main><PageHero eyebrow="Privacy" title="Your collection stays yours." text="How TCGNow handles accounts, collection tracking and optional public sharing."/><section className="section page-wrap"><article className="detail-card"><h2>Privacy policy</h2><p style={{ color: "var(--muted)", lineHeight: 1.7 }}>Visitors can browse public catalogue information without an account. Account and collection data is used to provide collector features. Public sharing will require an explicit choice from the collector.</p><h3 style={{ marginTop: 24 }}>Collection tracking</h3><p style={{ color: "var(--muted)", lineHeight: 1.7 }}>Owned-card lists and collection progress are associated with the collector’s account.</p><h3>Public collector directory</h3><p style={{ color: "var(--muted)", lineHeight: 1.7 }}>The public directory and leaderboard are not available yet.</p></article></section></main></SiteShell>;
}

export function AboutPage() {
  return <SiteShell><main><PageHero eyebrow="About TCGNow" title="A home for the whole hobby." text="TCGNow brings sports trading card collections and sports reference information together."/><section className="section page-wrap"><div className="detail-grid"><article className="detail-card"><h2>For collectors</h2><p style={{ color: "var(--muted)", lineHeight: 1.7 }}>Browse collection pages, checklists, editions, binder covers and printable materials. Compare players and cards across releases.</p></article><article className="detail-card"><h2>For sports fans</h2><p style={{ color: "var(--muted)", lineHeight: 1.7 }}>Explore player profiles, team histories, competitions and seasons independently from the card catalogue.</p></article></div></section></main></SiteShell>;
}

export function ArchivedPage() {
  return <SiteShell><main><PageHero eyebrow="Archived feature" title="Coming in a future phase." text="This feature is hidden while its content and rules are being planned."/><section className="section page-wrap"><EmptyState>The leaderboard is not available yet.</EmptyState><Link className="button-primary" style={{ marginTop: 18 }} href="/">Back to TCGNow <ArrowRight size={15}/></Link></section></main></SiteShell>;
}

export function EntityPage({ kind, name }: { kind: "Player" | "Team"; name: string }) {
  const players = kind === "Player";
  return <SiteShell><main><PageHero eyebrow={`${kind} profile`} title={name} text={players ? "Player profile and collection appearances." : "Team profile, seasons and collection appearances."}/><section className="section page-wrap"><EmptyState>This {kind.toLowerCase()} is not in the database yet.</EmptyState><Link className="button-primary" style={{ marginTop: 18 }} href={players ? "/players" : "/teams"}>Browse {players ? "players" : "teams"} <ArrowRight size={15}/></Link></section></main></SiteShell>;
}
