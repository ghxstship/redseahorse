import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "L-Acoustics DJ | Case Study",
  description: "L-Acoustics DJ at III Points, Miami, the first US festival deployment of L-Acoustics' spatial audio system for DJs, on the S3QU3NC3 stage at Mana Wynwood, October 2025.",
  keywords: ["L-Acoustics DJ", "spatial audio festival", "S3QU3NC3 stage", "III Points Miami", "immersive audio implementation", "L-ISA", "event technology implementation"],
  alternates: { canonical: "https://www.ghxstship.yachts/work/l-acoustics-dj" },
  openGraph: {"siteName": "GHXSTSHIP", "type": "website", "locale": "en_US", "images": [{"url": "https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?w=1200&h=630&fit=crop&crop=entropy&q=80&auto=format", "width": 1200, "height": 630, "alt": "Audio control surface in a live sound control room"}]},
  twitter: {"card": "summary_large_image", "images": ["https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?w=1200&h=630&fit=crop&crop=entropy&q=80&auto=format"]},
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
  <p className="kicker">Case Study · Technology Implementation</p>
  <h1 className="page-h1">L-Acoustics DJ.</h1>
  <p className="lede">The first US festival deployment of L-Acoustics DJ, real-time spatial audio on the S3QU3NC3 stage at III Points, Mana Wynwood, October 2025.</p>
  <div className="meta-tags">
    <span className="tag tag-neutral">Client · L-Acoustics · III Points</span>
    <span className="tag tag-neutral">Venue · III Points</span>
    <span className="tag tag-neutral">Miami</span>
    <span className="tag tag-neutral">2025–present</span>
    <span className="tag tag-outline">Technology &amp; Systems Engineering, Experiential Design &amp; Production</span>
  </div>
  <figure className="hero-fig grayscale">
    <img src="https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?w=1600&q=80&auto=format&fit=crop" alt="Audio control surface in a live sound control room" width="1600" height="900"/>
  </figure>
</section>

<div className="band" style={{marginTop: 'clamp(32px,5vw,56px)'}}><div className="wrap facts-in">
  <div className="stat"><div className="v" style={{fontSize: 'clamp(19px,2vw,24px)'}}>17–18 October 2025</div><div className="k">Dates</div></div>
  <div className="stat"><div className="v" style={{fontSize: 'clamp(19px,2vw,24px)'}}>S3QU3NC3, 90 × 90 ft, two levels</div><div className="k">Stage</div></div>
  <div className="stat"><div className="v" style={{fontSize: 'clamp(19px,2vw,24px)'}}>Eight hangs of L2D in 8.1</div><div className="k">Main system</div></div>
  <div className="stat"><div className="v" style={{fontSize: 'clamp(19px,2vw,24px)'}}>Four stacks of three KS28, cardioid</div><div className="k">Low end</div></div>
  <div className="stat"><div className="v" style={{fontSize: 'clamp(19px,2vw,24px)'}}>Six X12 and two KS21i</div><div className="k">Overhead</div></div>
  <div className="stat"><div className="v" style={{fontSize: 'clamp(19px,2vw,24px)'}}>200+ artists across five city blocks</div><div className="k">Festival</div></div>
</div></div>

<section className="wrap sec-pad"><div className="cs-body">

  <h2>The Challenge</h2>
  <p>III Points has treated sound system design as part of its identity for nearly a decade, running L-Acoustics on every stage for eight consecutive years. In 2024 the festival brought <strong>L-ISA</strong> to North American festival audiences on the 444 stage. For 2025 the brief went further: put <strong>L-Acoustics DJ</strong>, the first complete spatial audio system built for DJs, in front of a festival crowd for the first time in the United States.</p>
  <p>That is a different problem from hanging a bigger system. Spatial playback has to hold up across a ninety-by-ninety-foot two-level room, for artists who have never touched it, on a festival schedule that does not pause for a soundcheck.</p>

  <h2>The Approach</h2>
  <p>Technology and systems work across Advance, Procure, Install and Operate. Advance resolved the design against the structure and the schedule. Install brought up eight hangs of L2D in an 8.1 configuration, four frontal stacks of three KS28 in cardioid for low frequency control, and a ring of six coaxial X12 with two KS21i overhead for the immersive monitor mix.</p>
  <p>Operate is where the implementation is decided. The system separates a stereo mix into its elements in real time and hands an artist spatial control over them, so the work is as much artist enablement as it is rigging: a default spatialisation mode carried performers who did not want to drive it live, and the ones who did got the room.</p>
  <div className="pull"><p>Not listening to music. Being inside it.</p></div>

  <h2>The Result</h2>
  <p>The live-sound trades picked it up: <strong>FOH</strong> and <strong>Mix</strong> both carried it, alongside AVNation and USITT. So did the artists who played it. Kujo, one of the DJs selected for the system, walked through the preparation and the in-set decisions with Magnetic Magazine afterwards.</p>
  <p>III Points returns in 2026, and the open question the trades keep asking is the useful one: which stage adopts spatial audio next, and whether the format travels beyond electronic music.</p>

  <h2>The Credits</h2>
  <p><strong>Client</strong> L-Acoustics · III Points · <strong>Venue</strong> S3QU3NC3 stage, Mana Wynwood · <strong>Year</strong> 2025–present · <strong>Services</strong> Technology &amp; Systems Engineering, Experiential Design &amp; Production.</p>

</div></section>

<section className="band"><div className="wrap sec-pad">
  <p className="kicker">Press &amp; Media</p>
  <h2 className="sec-h2-sm">What Was Written.</h2>
  <p className="lede" style={{maxWidth: '64ch'}}>Independent coverage of the project. The public record of what was built.</p>
  <div className="press-rows">
    <a className="row-line" href="https://fohonline.com/featured/l-acoustics-dj-makes-its-us-festival-debut-at-miamis-iii-points-festival/" target="_blank" rel="noopener"><span className="row-title">L-Acoustics DJ Deployed at Miami&#x27;s III Points Festival</span><span className="row-sub">FOH (Front of House)</span><span className="row-sub">2026</span></a>
    <a className="row-line" href="https://www.mixonline.com/the-wire/l-acoustics-dj-makes-its-us-festival-debut-at-miamis-iii-points" target="_blank" rel="noopener"><span className="row-title">L-Acoustics DJ Makes Its US Festival Debut at Miami&#x27;s III Points</span><span className="row-sub">Mix</span><span className="row-sub">2026</span></a>
    <a className="row-line" href="https://www.avnation.tv/2026/03/06/l-acoustics-dj-makes-its-us-festival-debut-at-miamis-iii-points/" target="_blank" rel="noopener"><span className="row-title">L-Acoustics DJ Makes U.S. Festival Debut at Miami&#x27;s III Points with Immersive Spatial Audio</span><span className="row-sub">AVNation</span><span className="row-sub">2026-03</span></a>
    <a className="row-line" href="https://www.l-acoustics.com/stories/live-sound-innovation-at-iii-points-festival-2025-in-miami/" target="_blank" rel="noopener"><span className="row-title">L-Acoustics DJ: Bringing Real-Time Spatial Audio to Miami&#x27;s III Points Festival Sound System</span><span className="row-sub">L-Acoustics · primary source</span><span className="row-sub">2025-10</span></a>
    <a className="row-line" href="https://www.l-acoustics.com/press-releases/l-acoustics-dj-makes-its-us-festival-debut-at-miamis-iii-points/" target="_blank" rel="noopener"><span className="row-title">L-Acoustics DJ Makes Its US Festival Debut at Miami&#x27;s III Points</span><span className="row-sub">L-Acoustics · primary source</span><span className="row-sub">2026</span></a>
    <a className="row-line" href="https://magneticmag.com/2025/12/kujo-interview/" target="_blank" rel="noopener"><span className="row-title">Kujo on Performing at III Points With L-Acoustics DJ</span><span className="row-sub">Magnetic Magazine</span><span className="row-sub">2025-12</span></a>
  </div>
</div></section>

<section className="band"><div className="wrap sec-pad">
  <p className="kicker">More Work</p>
  <h2 className="sec-h2-sm">From the Archives.</h2>
  <div className="grid3 more-grid">
    <Link href="/work/salvage-city-supper-club" className="wcard">
      <figure className="media grayscale"><img src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&q=80&auto=format&fit=crop" alt="Supper club table set for service" loading="lazy" width="800" height="600"/></figure>
      <div className="body"><h3>Salvage City Supper Club</h3><p className="meta">Premium Hospitality · EDC Las Vegas · 2025–26</p></div>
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



      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: `{"@context": "https://schema.org", "@type": "CreativeWork", "name": "L-Acoustics DJ", "creator": {"@type": "Organization", "name": "GHXSTSHIP", "url": "https://www.ghxstship.yachts/"}, "about": "Technology Implementation", "locationCreated": {"@type": "Place", "name": "III Points", "address": "S3QU3NC3 stage, Mana Wynwood, Miami"}, "genre": "Technology Implementation", "keywords": "L-Acoustics DJ, spatial audio festival, S3QU3NC3 stage, III Points Miami, immersive audio implementation, L-ISA, event technology implementation", "url": "https://www.ghxstship.yachts/work/l-acoustics-dj"}` }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: `{"@context": "https://schema.org", "@type": "BreadcrumbList", "itemListElement": [{"@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.ghxstship.yachts/"}, {"@type": "ListItem", "position": 2, "name": "Work", "item": "https://www.ghxstship.yachts/work"}, {"@type": "ListItem", "position": 3, "name": "L-Acoustics DJ", "item": "https://www.ghxstship.yachts/work/l-acoustics-dj"}]}` }} />
    </>
  );
}
