import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Salvage City Supper Club | Case Study",
  description: "Salvage City Supper Club, a post-apocalyptic immersive dinner show inside EDC Las Vegas: a 60-minute, five-course seated experience with a dozen performers, run inside a working festival footprint.",
  keywords: ["premium hospitality case study", "festival hospitality production", "immersive dinner show", "EDC Las Vegas", "Nomads Land", "supper club production"],
  alternates: { canonical: "https://www.ghxstship.yachts/work/salvage-city-supper-club" },
  openGraph: {"siteName": "GHXSTSHIP", "type": "website", "locale": "en_US", "images": [{"url": "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1200&h=630&fit=crop&crop=entropy&q=80&auto=format", "width": 1200, "height": 630, "alt": "Supper club table set for service"}]},
  twitter: {"card": "summary_large_image", "images": ["https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1200&h=630&fit=crop&crop=entropy&q=80&auto=format"]},
};

export default function Page() {
  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: `
  /* page-specific layout only; every component comes from modernist.css */
  .meta-tags { display: flex; gap: 8px; flex-wrap: wrap; margin: 18px 0 0; }
  .hero-fig { aspect-ratio: 16 / 9; overflow: hidden; border: 1px solid var(--color-divider); margin-top: clamp(24px, 4vw, 40px); }
  .hero-fig img { width: 100%; height: 100%; object-fit: cover; }
  .facts-in { display: grid; grid-template-columns: repeat(3, 1fr); gap: 24px 32px; padding-block: clamp(28px, 4vw, 44px); }
  @media (max-width: 720px) { .facts-in { grid-template-columns: repeat(2, 1fr); } }
  @media (max-width: 480px) { .facts-in { grid-template-columns: 1fr; } }
  .cs-body { max-width: 55rem; }
  .cs-body h2 { font-size: clamp(24px, 3vw, 34px); margin-top: clamp(32px, 5vw, 56px); }
  .cs-body p { font-size: 1.067rem; line-height: 1.7; color: color-mix(in srgb, var(--color-text) 78%, transparent); max-width: 68ch; }
  .cs-body strong { color: var(--color-text); }
  .pull { border-left: 4px solid var(--color-accent); padding-left: 20px; margin: clamp(24px, 4vw, 36px) 0; }
  .pull p { font-family: var(--font-heading); font-weight: 800; font-size: clamp(19px, 2.4vw, 26px); line-height: 1.2; text-transform: uppercase; color: var(--color-text); margin: 0; max-width: 34ch; }
  .press-rows { margin-top: clamp(20px, 3vw, 28px); }
  .press-rows .row-line { text-decoration: none; color: inherit; }
  .press-rows .row-line:hover .row-title { color: var(--color-accent-700); }
  .more-grid { margin-top: clamp(24px, 4vw, 36px); }
` }} />
      


<main id="main">

<section className="wrap" style={{paddingBlock: 'clamp(36px,5vw,64px) 0'}}>
  <p className="kicker">Case Study · Premium Hospitality</p>
  <h1 className="page-h1">Salvage City Supper Club.</h1>
  <p className="lede">A five-course, sixty-minute immersive dinner show running inside a working festival footprint at EDC Las Vegas, installed, run, and struck on the festival&#x27;s clock.</p>
  <div className="meta-tags">
    <span className="tag tag-neutral">Client · Insomniac</span>
    <span className="tag tag-neutral">Venue · EDC Las Vegas</span>
    <span className="tag tag-neutral">Las Vegas</span>
    <span className="tag tag-neutral">2025–26</span>
    <span className="tag tag-outline">Experiential Design &amp; Production, Venue &amp; Site Operations</span>
  </div>
  <figure className="hero-fig grayscale">
    <img src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1600&q=80&auto=format&fit=crop" alt="Supper club table set for service" width="1600" height="900"/>
  </figure>
</section>

<div className="band" style={{marginTop: 'clamp(32px,5vw,56px)'}}><div className="wrap facts-in">
  <div className="stat"><div className="v" style={{fontSize: 'clamp(19px,2vw,24px)'}}>60-minute seated show, five courses</div><div className="k">Format</div></div>
  <div className="stat"><div className="v" style={{fontSize: 'clamp(19px,2vw,24px)'}}>$189 per guest, inclusive</div><div className="k">Ticket</div></div>
  <div className="stat"><div className="v" style={{fontSize: 'clamp(19px,2vw,24px)'}}>A dozen performers working the room</div><div className="k">Cast</div></div>
  <div className="stat"><div className="v" style={{fontSize: 'clamp(19px,2vw,24px)'}}>Chef Matt Rolnick, Chopped champion</div><div className="k">Kitchen</div></div>
</div></div>

<section className="wrap sec-pad"><div className="cs-body">

  <h2>The Challenge</h2>
  <p>Insomniac needed a premium seated experience that could live inside <strong>EDC Las Vegas</strong> without competing with it, a fully realised world guests felt they had stumbled onto, sited in Nomads Land, inside a festival footprint with its own identity, its own technical constraints, and an audience that has seen everything.</p>
  <p>The constraints were real: a fixed footprint, a hard load-in window against the festival's own build, and a guest experience that had to stay intimate while turning over night after night.</p>

  <h2>The Approach</h2>
  <p>The full production lifecycle, Discover through Close. Discover defined the narrative world and tested it against the site. Design delivered the scenic language; Advance cleared the build against venue and fire-code requirements and locked the schedule around the festival calendar.</p>
  <p>Procure and Build fabricated a modular scenic package sized to the load-in window. Install sequenced crew and freight around live programming. Operate ran the room on service, a choreographed show moving around seated guests while five courses landed on time. Close returned the ground clean.</p>
  <div className="pull"><p>A world guests felt they&#x27;d stumbled onto, installed and run and struck on the festival&#x27;s clock.</p></div>

  <h2>The Result</h2>
  <p>The format returned to EDC Las Vegas, the clearest result an experience like this can post, and the reason the trade write-ups lead on <em>returns to</em> rather than <em>debuts at</em>.</p>
  <p>Salvage City is now a repeatable format: proof that a seated, catered, performed world can be delivered inside a live festival footprint without either one compromising the other. Attendance and sell-through figures publish here as they clear client review.</p>

  <h2>The Credits</h2>
  <p><strong>Client</strong> Insomniac · <strong>Venue</strong> Nomads Land, Las Vegas Motor Speedway · <strong>Year</strong> 2025–26 · <strong>Services</strong> Experiential Design &amp; Production, Venue &amp; Site Operations.</p>

</div></section>

<section className="band"><div className="wrap sec-pad">
  <p className="kicker">Press &amp; Media</p>
  <h2 className="sec-h2-sm">What Was Written.</h2>
  <p className="lede" style={{maxWidth: '64ch'}}>Independent coverage of the project. The public record of what was built.</p>
  <div className="press-rows">
    <a className="row-line" href="https://lasvegas.electricdaisycarnival.com/tickets/salvage-city/" target="_blank" rel="noopener"><span className="row-title">Salvage City Supper Club, EDC Las Vegas</span><span className="row-sub">Insomniac / EDC Las Vegas · primary source</span><span className="row-sub">2026</span></a>
    <a className="row-line" href="https://gayety.com/salvage-city-edc-immersive-dinner-show" target="_blank" rel="noopener"><span className="row-title">Salvage City: EDC&#x27;s Decadent Post-Apocalyptic Dinner Show</span><span className="row-sub">Gayety</span><span className="row-sub">2025</span></a>
    <a className="row-line" href="https://whatnow.com/las-vegas/restaurants/salvage-city-supper-club-returns-to-edc-las-vegas/" target="_blank" rel="noopener"><span className="row-title">Salvage City Supper Club Returns to EDC Las Vegas</span><span className="row-sub">What Now Las Vegas</span><span className="row-sub">2025</span></a>
    <a className="row-line" href="https://www.salvagecitysupperclub.com/" target="_blank" rel="noopener"><span className="row-title">Salvage City Supper Club</span><span className="row-sub">Salvage City Supper Club · primary source</span><span className="row-sub">current</span></a>
  </div>
</div></section>

<section className="band"><div className="wrap sec-pad">
  <p className="kicker">More Work</p>
  <h2 className="sec-h2-sm">From the Archives.</h2>
  <div className="grid3 more-grid">
    <Link href="/work/l-acoustics-dj" className="wcard">
      <figure className="media grayscale"><img src="https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?w=800&q=80&auto=format&fit=crop" alt="Audio control surface in a live sound control room" loading="lazy" width="800" height="600"/></figure>
      <div className="body"><h3>L-Acoustics DJ</h3><p className="meta">Technology Implementation · III Points · 2025–present</p></div>
    </Link>
    <Link href="/work/black-coffee-race-track" className="wcard">
      <figure className="media grayscale"><img src="https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=800&q=80&auto=format&fit=crop" alt="Open-air crowd at a racetrack show at dusk" loading="lazy" width="800" height="600"/></figure>
      <div className="body"><h3>Black Coffee at the Race Track</h3><p className="meta">Concert &amp; Tour Production · Hialeah Park · 2026</p></div>
    </Link>
    <Link href="/work/polymarket-free-grocery-store" className="wcard">
      <figure className="media grayscale"><img src="https://images.unsplash.com/photo-1542838132-92c53300491e?w=800&q=80&auto=format&fit=crop" alt="Produce aisle stocked in a grocery store" loading="lazy" width="800" height="600"/></figure>
      <div className="body"><h3>The Polymarket</h3><p className="meta">Brand Activations · The West Village · 2026</p></div>
    </Link>
  </div>
  <p style={{marginTop: '24px'}}><Link href="/work" className="btn btn-ghost">See all the work →</Link></p>
</div></section>

<section className="band-dark close-cta"><div className="wrap">
  <p className="kicker">Ready When You Are</p>
  <h2>Build Yours <span className="a">Next.</span></h2>
  <p className="lede" style={{marginInline: 'auto'}}>Tell us what you're building. We scope it, crew it, run the nine phases, and go live, on time and on budget.</p>
  <div className="cta-row" style={{marginTop: '22px'}}>
    <Link href="/contact" className="btn btn-primary btn-lg">Start a Project</Link>
    <Link href="/work" className="btn btn-secondary btn-lg">See the Work</Link>
  </div>
</div></section>

</main>



      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: `{"@context": "https://schema.org", "@type": "CreativeWork", "name": "Salvage City Supper Club", "creator": {"@type": "Organization", "name": "GHXSTSHIP", "url": "https://www.ghxstship.yachts/"}, "about": "Premium Hospitality", "locationCreated": {"@type": "Place", "name": "EDC Las Vegas", "address": "Nomads Land, Las Vegas Motor Speedway, Las Vegas"}, "genre": "Premium Hospitality", "keywords": "premium hospitality case study, festival hospitality production, immersive dinner show, EDC Las Vegas, Nomads Land, supper club production", "url": "https://www.ghxstship.yachts/work/salvage-city-supper-club"}` }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: `{"@context": "https://schema.org", "@type": "BreadcrumbList", "itemListElement": [{"@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.ghxstship.yachts/"}, {"@type": "ListItem", "position": 2, "name": "Work", "item": "https://www.ghxstship.yachts/work"}, {"@type": "ListItem", "position": 3, "name": "Salvage City Supper Club", "item": "https://www.ghxstship.yachts/work/salvage-city-supper-club"}]}` }} />
    </>
  );
}
