import type { Metadata } from "next";
import Image from "next/image";
import { CaseCover } from "@/components/case-2027/covers";
import { CaseShell, NextProject } from "@/components/case-2027/chrome";
import { PaymentPath } from "@/components/case-2027/wren-interactive";

const DESCRIPTION =
  "Wren Gala case study by Tanuja Bodas. A luxury charity gala website designed and shipped in under two weeks using AI-assisted development.";

export const metadata: Metadata = {
  title: "The Wren Gala",
  description: DESCRIPTION,
  alternates: { canonical: "/built-with-ai/wren-gala" },
  openGraph: { type: "article", url: "/built-with-ai/wren-gala", description: DESCRIPTION },
  twitter: { card: "summary_large_image", description: DESCRIPTION },
};

const IMG = (name: string) => `/images/wren-gala/${name}`;
const LIVE = "https://wrengala.org";

function Shot({ src, alt, ratio = "16/9" }: { src: string; alt: string; ratio?: string }) {
  return <div className="shot" style={{ aspectRatio: ratio }}><Image src={IMG(src)} alt={alt} fill sizes="(max-width: 900px) 90vw, 1000px" style={{ objectFit: "contain" }} /></div>;
}

function Callout({ children }: { children: React.ReactNode }) {
  return <div className="callout"><div className="k">Design decision</div><p>{children}</p></div>;
}

const TOOLS = [
  { n: "01", name: "Figma Make", verdict: "Moved on", body: "Generated static page templates quickly. Good for layout structure and content hierarchy. Limited when it came to animation, responsiveness and interaction.", pros: ["Fast layout generation and design token fidelity", "Good starting point for structure and hierarchy"], cons: ["No animation, responsiveness or interaction support", "A starting point, not a production tool"] },
  { n: "02", name: "Lovable", verdict: "Moved on", body: "Significantly better at polished, animated output. The results felt closer to a finished product. I abandoned it because the cost model didn't make sense for a tight client budget.", pros: ["Polished, animated output that felt production-ready", "Natural language to interaction: a fast loop"], cons: ["Pricing prohibitive for the project scope"] },
  { n: "03", name: "Claude + VS Code", verdict: "Final workflow", body: "Full control over every line of code, no per-generation cost beyond the subscription, and output deployable straight to Vercel. I prompted, reviewed, iterated and shipped without hand-typing a line.", pros: ["Full control over every decision", "No per-generation cost", "Production-ready, deployable to Vercel", "Shipped in under two weeks"], cons: [] },
];

export default function WrenGala() {
  return (
    <CaseShell>
      <header className="head wrap">
        <div className="eyebrow">Case study · The Wren Gala · Designed and built</div>
        <h1>An invitation, <em>not a brochure.</em></h1>
        <p className="lede">A luxury charity gala website for a historic London church&apos;s New York fundraiser, designed and shipped in under two weeks with AI-assisted development.</p>
        <dl className="meta">
          <div><dt>Role</dt><dd>Lead designer and developer</dd></div>
          <div><dt>Timeline</dt><dd>Under 2 weeks</dd></div>
          <div><dt>Year</dt><dd>2026</dd></div>
          <div><dt>Outcome</dt><dd>300 tickets sold through Stripe</dd></div>
        </dl>
        <div className="btnrow">
          <a className="btn-link" href={LIVE} target="_blank" rel="noopener noreferrer">View the live site ↗</a>
        </div>
        <CaseCover kind="wren" />
      </header>

      <section className="s wrap" aria-labelledby="w-context">
        <div className="narrow">
          <div className="lab">Context</div>
          <h2 id="w-context">Sell the prestige. <em>Then sell the ticket.</em></h2>
          <p className="body">St James&apos;s Church in Piccadilly, London, hosts an annual charity gala in New York City. For the 2026 event it needed a dedicated website that could do two things at once: sell the prestige of the evening and convert visitors into ticket buyers.</p>
          <p className="body">The church&apos;s own website served parish communications well but wasn&apos;t built for event marketing. A gala in this category needs a specific register: formal typography, restrained colour, generous whitespace and a sense of occasion. The site had to feel like an invitation, not a brochure.</p>
          <p className="body">Four pages: a homepage anchoring the event&apos;s identity, a Changemaker Cohort page for the honourees, a Story of St James page connecting history to mission, and a Tickets page with a purchase flow. The constraint was time: all of it in under two weeks.</p>
          <p className="body">My role went beyond the screens: visual direction, content strategy, AI tool evaluation, payment infrastructure, data handling, email workflows and client communication. I also mentored a junior designer, who built one page under my guidance.</p>
        </div>
        <div className="reveal" style={{ marginTop: "6vh" }}>
          <Shot src="context-before-after.png" alt="Side by side: the existing church website and the Wren Gala homepage" ratio="16/10" />
          <p className="shot-cap">Before and after: the parish site, and the gala site.</p>
        </div>
      </section>

      <section className="s wrap" aria-labelledby="w-process">
        <div className="lab">Process</div>
        <h2 id="w-process">Five decisions, <em>made fast.</em></h2>

        <div className="decision reveal">
          <div>
            <div className="num">01</div>
            <h3>Visual direction</h3>
            <p className="body">Luxury without excess. The event sits alongside museum galas and foundation dinners, not tech launches. That meant a palette of deep burgundy and champagne, serif headlines, a clean sans-serif for body text, and imagery treated with restraint rather than spectacle.</p>
            <p className="body">I set the direction with a mood board and rapid iteration directly in the browser rather than days in Figma. The client saw real pages, not static comps, from day one.</p>
            <Callout>Designing in the browser removed the handoff gap. Every review happened on a live URL, so feedback was immediate and specific: the client reacted to real behaviour, not a flat mockup.</Callout>
          </div>
          <Shot src="visual-direction.png" alt="Style tile: burgundy, deep wine, deep maroon and champagne beige palette, serif and sans-serif type, mood references and design principles" />
        </div>

        <div className="reveal" style={{ marginTop: "12vh" }}>
          <div className="num">02</div>
          <h3>Three AI tools, <em>each for a reason</em></h3>
          <p className="body narrow">This project became a case study in AI-assisted design and development. I used three tools across the timeline, each with clear trade-offs.</p>
          <div className="cards3 tools">
            {TOOLS.map((t) => (
              <div key={t.name} className={`pcard${t.cons.length ? "" : " final"}`}>
                <div className="k">{t.n} · {t.verdict}</div>
                <h4>{t.name}</h4>
                <p>{t.body}</p>
                <ul className="pc">
                  {t.pros.map((x) => <li key={x} className="pro">{x}</li>)}
                  {t.cons.map((x) => <li key={x} className="con">{x}</li>)}
                </ul>
              </div>
            ))}
          </div>
          <div className="narrow"><Callout>Evaluating tools wasn&apos;t about finding the cheapest one. It was about knowing what each optimises for: Figma Make for speed of static output, Lovable for visual polish, Claude for control and depth of iteration. Knowing when to switch is itself a design skill.</Callout></div>
        </div>

        <div className="decision reveal">
          <div>
            <div className="num">03</div>
            <h3>Content strategy</h3>
            <p className="body">A gala website isn&apos;t an information site. It&apos;s a persuasion tool, and every page has one job: the homepage builds anticipation, the Changemaker page creates emotional investment, the Story page lends historical weight, and the Tickets page removes friction from the purchase.</p>
            <p className="body">One principle shaped the hierarchy: every scroll should move the visitor closer to a ticket. The homepage leads with prestige, not logistics. The Tickets page strips away everything not needed to complete the purchase.</p>
          </div>
          <Shot src="content-hierarchy.png" alt="Content hierarchy: the four-page flow from homepage to ticket purchase" />
        </div>

        <div className="narrow reveal" style={{ marginTop: "12vh" }}>
          <div className="num">04</div>
          <h3>Mentoring through the process</h3>
          <p className="body">I mentored a junior designer through the project. Rather than handing over isolated tasks, I built the mentorship around the AI workflow itself: how I evaluated tools, wrote prompts, reviewed output and made iteration calls. Then they built one page of the site under my guidance.</p>
          <p className="body">The lesson: AI tools don&apos;t replace design judgement. They compress execution. Decisions about hierarchy, content structure, interaction and responsive behaviour still need a designer who knows why they matter.</p>
        </div>

        <div className="decision reveal">
          <div>
            <div className="num">05</div>
            <h3>Payment platform: <em>evaluate, adopt, hit a limit, switch</em></h3>
            <p className="body">The ticket flow went through its own evaluation, separate from the build tools. Four platforms, each dropped for a specific, defensible reason. Step through them.</p>
            <Callout>The move to Stripe resolved every constraint at once: visual control, guest data captured and held by Stripe rather than by me, and a seamless checkout. St James then emailed attendees for guest counts and dietary needs.</Callout>
          </div>
          <PaymentPath />
        </div>
        <div className="reveal" style={{ marginTop: "6vh" }}>
          <Shot src="payment-comparison.png" alt="The Givebutter embed next to the custom Stripe checkout" />
          <p className="shot-cap">The Givebutter embed against the site, and the Stripe checkout that replaced it.</p>
        </div>
      </section>

      <section className="s wrap" aria-labelledby="w-solution">
        <div className="lab">Solution</div>
        <h2 id="w-solution">Four pages, <em>four jobs.</em></h2>
        <p className="body narrow">The visual language holds through every surface: deep burgundy, champagne accents, serif display type and generous whitespace that signals occasion rather than urgency.</p>

        <div className="decision reveal">
          <div>
            <div className="num">Page 01</div>
            <h3>Homepage</h3>
            <p className="body">The first viewport sets the identity: a full-bleed image, the gala name in a serif headline, the date and venue, and a single call to action. No navigation clutter above the fold. Atmosphere first, logistics second. Below it, the mission, a preview of the cohort and a second ticket call to action, alternating image-heavy and text-heavy sections.</p>
            <Callout>One call to action in the hero, on purpose. Event sites often front-load navigation, sponsor logos and secondary links. A gala at this level should feel like a welcome, not a pitch.</Callout>
          </div>
          <Shot src="homepage-desktop-mobile.png" alt="The Wren Gala homepage on desktop and mobile" />
        </div>

        <div className="decision reveal">
          <div>
            <div className="num">Page 02</div>
            <h3>Changemaker Cohort</h3>
            <p className="body">Profiles of the people being honoured: portrait, name, title and a short narrative, in a grid that goes from three columns on desktop to one on mobile. Each profile connects that person&apos;s work to the church&apos;s mission. The page isn&apos;t a directory; it&apos;s an argument for why attending is a way of taking part.</p>
            <Callout>One consistent card template rather than bespoke layouts. Faster to produce and update, and the consistency signals institutional seriousness.</Callout>
          </div>
          <Shot src="changemaker-page.png" alt="The Changemaker Cohort page with profile cards" />
        </div>

        <div className="decision reveal">
          <div>
            <div className="num">Page 03</div>
            <h3>Story of St James</h3>
            <p className="body">The 2026 gala, tied to 340 years of history: founding, restoration, community programmes and international philanthropy, in order. Large section breaks, archival imagery and pull quotes, paced slower than the homepage. A visitor here is already interested; the goal is commitment, not urgency.</p>
            <Callout>A linear narrative rather than tabs or accordions. The story gains power from continuity; collapsing it into sections would break the sense of unfolding history.</Callout>
          </div>
          <Shot src="story-page.png" alt="The Story of St James page as a scrolling narrative" />
        </div>

        <div className="decision reveal">
          <div>
            <div className="num">Page 04</div>
            <h3>Tickets and checkout</h3>
            <p className="body">Where the whole persuasion arc resolves into action. Ticket tiers, one outcome. No sidebar, no footer links, no related content. Minimal fields, inline errors, immediate confirmation. It went through more iteration than any other page because of the payment changes.</p>
            <Callout>Every link that isn&apos;t &ldquo;complete your purchase&rdquo; is an exit. The deeper call was rejecting a working integration, Givebutter, because it broke brand coherence. A luxury event can&apos;t end in a generic checkout.</Callout>
          </div>
          <Shot src="tickets-page.png" alt="The Tickets page with ticket tiers" />
        </div>
      </section>

      <section className="s wrap" aria-label="Client testimonial">
        <figure className="quote reveal">
          <blockquote>
            <p>Tanuja has an exceptional eye for design and created a website that is both elegant and intuitive, perfectly capturing the feel of our event. Beyond the aesthetics, she also brought the technical expertise needed to seamlessly integrate our Stripe payment system, making the entire donor and ticket purchasing experience effortless.</p>
            <p>Throughout the project, we went through many rounds of feedback and refinements, and Tanuja was consistently patient, thoughtful, and incredibly responsive. She listened carefully to every comment, offered practical solutions, and approached each revision with professionalism and grace.</p>
          </blockquote>
          <figcaption><a href="https://www.linkedin.com/in/anna-auchter-08487616b/" target="_blank" rel="noopener noreferrer">Anna Auchter</a>, Fundraising Officer, St James&apos;s Piccadilly</figcaption>
        </figure>
      </section>

      <section className="s wrap" aria-labelledby="w-reflection">
        <div className="narrow">
          <div className="lab">Reflection</div>
          <h2 id="w-reflection">Speed is <em>a design decision.</em></h2>
          <p className="body"><strong>AI tools aren&apos;t interchangeable.</strong> Each optimises for a different kind of output. The skill is judging fit quickly instead of forcing one tool to work. The project worked because I switched at the right moments.</p>
          <p className="body"><strong>Speed is a design decision.</strong> Shipping in under two weeks wasn&apos;t cutting corners. AI compressed the build so I could spend the time on design thinking, content strategy and client alignment.</p>
          <p className="body"><strong>Prompting is a design skill.</strong> Output quality tracks input clarity: knowing what you want, understanding constraints, communicating trade-offs.</p>
          <p className="body"><strong>What I&apos;d do differently:</strong> pick the tool up front. On a project with the same deadline I&apos;d go straight to Claude and VS Code. And I&apos;d set up analytics from launch: I know the Stripe flow sold 300 tickets, but not how visitors moved through the site on the way.</p>
          <div className="btnrow"><a className="btn-link ghost" href={LIVE} target="_blank" rel="noopener noreferrer">wrengala.org ↗</a></div>
        </div>
      </section>

      <NextProject href="/work/rewards-and-recognition" title="Rewards & Recognition" />
    </CaseShell>
  );
}
