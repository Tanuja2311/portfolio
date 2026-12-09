import type { Metadata } from "next";
import Image from "next/image";
import { CaseShell, DoNotOpen, NextProject } from "@/components/case-2027/chrome";
import { SystemStack, TrustBadge, Overstay } from "@/components/case-2027/up-interactive";

const DESCRIPTION =
  "UrbanPark case study by Tanuja Bodas. A C2C platform where homeowners rent driveways to drivers, including a dedicated design system.";

const IMG = (name: string) => `/images/urbanpark/${name}`;
const DESIGN_SYSTEM_URL = "https://www.figma.com/design/Y5yoTcGv13iXOd46dixoFD/Design-System?node-id=3-60509&t=oNCV6QtJWAhMJjYL-1";
const PROTOTYPE_EMBED = "https://www.figma.com/embed?embed_host=share&url=https%3A%2F%2Fwww.figma.com%2Fproto%2Fp0KVUBNuejny1XyzA9srRR%2FUrbanPark%3Fnode-id%3D1-2911%26viewport%3D147%252C149%252C0.12%26scaling%3Dmin-zoom%26content-scaling%3Dfixed%26starting-point-node-id%3D1%253A2903%26page-id%3D0%253A1";

export const metadata: Metadata = {
  title: "UrbanPark",
  description: DESCRIPTION,
  alternates: { canonical: "/work/urbanpark" },
  openGraph: { type: "article", url: "/work/urbanpark", description: DESCRIPTION },
  twitter: { card: "summary_large_image", description: DESCRIPTION },
};

function Shot({ src, alt, ratio = "16/10" }: { src: string; alt: string; ratio?: string }) {
  return <div className="shot" style={{ aspectRatio: ratio }}><Image src={IMG(src)} alt={alt} fill sizes="(max-width: 900px) 90vw, 560px" /></div>;
}

export default function UrbanPark() {
  return (
    <CaseShell>
      {/* Header */}
      <header className="head wrap">
        <div className="eyebrow">Case study · UrbanPark · MS thesis</div>
        <h1 style={{ fontSize: "clamp(46px, 6.4vw, 104px)" }}>Not afraid of empty driveways. <em>Afraid of who fills them.</em></h1>
        <p className="lede">Most driveway rental platforms optimise for bookings. UrbanPark was designed around what homeowners actually fear, with a design system built before the first screen.</p>
        <dl className="meta">
          <div><dt>Role</dt><dd>Product designer</dd></div>
          <div><dt>Context</dt><dd>Academic project · MS thesis</dd></div>
          <div><dt>Scope</dt><dd>End-to-end design and design system</dd></div>
          <div><dt>Tested with</dt><dd>5 homeowners who rent out their driveways</dd></div>
        </dl>
        <div className="btnrow">
          <a className="btn-link" href="#prototype">Try the prototype ↓</a>
          <a className="btn-link ghost" href={DESIGN_SYSTEM_URL} target="_blank" rel="noopener noreferrer">Design system in Figma ↗</a>
        </div>
        <div className="cover">
          <Image src={IMG("hero.jpg")} alt="UrbanPark screens: the homeowner dashboard, an arrival notification and the bookings list" fill sizes="(max-width: 1120px) 90vw, 1000px" priority />
        </div>
      </header>

      {/* Research */}
      <section className="s wrap" aria-labelledby="research">
        <div className="narrow">
          <div className="lab">Background and research</div>
          <h2 id="research">I started with <em>the wrong users.</em></h2>
          <p className="body">Drivers circle neighbourhoods looking for parking while driveways sit empty a few feet away. The mismatch was obvious. Why no platform had solved it wasn&apos;t.</p>
          <p className="body">I began by talking to renters and homeowners. Renters confirmed the frustration. But the homeowners had never actually rented their space, so their feedback was hypothetical. I was talking to the wrong group. That was my first pivot.</p>
          <p className="pull">I needed homeowners who had already let a stranger park on their property.</p>
          <p className="body">I recruited through Neighbor, CurbFlip, Facebook groups and Reddit, and ran 10 in-depth interviews with homeowners who had rented out their space, plus 5 with renters. From their stories came interview debriefs, affinity mapping, an end-to-end homeowner journey, and 5 Whys to trace each pain point to its root.</p>
        </div>
        <div className="decision reveal">
          <div className="cards3" style={{ gridTemplateColumns: "1fr", marginTop: 0 }}>
            <div className="pcard"><div className="k">Root cause 01</div><p className="body" style={{ fontSize: 15, margin: 0 }}><strong>No renter verification.</strong> No reliable way to confirm who was parking, or which vehicle was being left.</p></div>
            <div className="pcard"><div className="k">Root cause 02</div><p className="body" style={{ fontSize: 15, margin: 0 }}><strong>Unreliable notifications.</strong> Missed alerts meant missed bookings and overstays discovered only after damage was done.</p></div>
            <div className="pcard"><div className="k">Root cause 03</div><p className="body" style={{ fontSize: 15, margin: 0 }}><strong>No platform support.</strong> When things went wrong, homeowners handled fraud, disputes and the police alone.</p></div>
          </div>
          <div>
            <Shot src="research-5whys.jpg" alt="5 Whys analysis tracing each homeowner pain point to its root cause" ratio="4/3" />
            <p className="shot-cap">5 Whys, one column per pain point.</p>
          </div>
        </div>
      </section>

      {/* Problem */}
      <section className="s wrap" aria-labelledby="problem">
        <div className="narrow">
          <div className="lab">The problem</div>
          <h2 id="problem">The real problem <em>wasn&apos;t parking.</em></h2>
          <p className="body">Existing platforms treat driveway rentals as a listings problem. But homeowners aren&apos;t afraid of empty driveways; they&apos;re afraid of who shows up to fill them. When things go wrong, they carry the emotional, legal and logistical burden alone.</p>
          <p className="pull">How might we reduce high-risk situations for homeowners by verifying renters and vehicles before they arrive, and confirming them when they do?</p>
        </div>
      </section>

      <SystemStack />

      <section className="s wrap" aria-label="About the design system">
        <div className="narrow">
          <p className="body">Two tiers: 95 colour primitives across nine ramps, each on a consistent 10 to 100 scale, and 29 semantic tokens that alias them. Change one primitive and it carries through the whole product. I learned this method independently after ZingHR, where Figma&apos;s variables didn&apos;t yet exist at this level. UrbanPark is where I applied it properly for the first time.</p>
          <p className="shot-cap">I also built a component library at ZingHR for modules reaching 166K+ users, but that work is under NDA. UrbanPark shows how I build one from the ground up.</p>
        </div>
      </section>

      {/* Solution */}
      <section className="s wrap" aria-labelledby="solution">
        <div className="lab">The solution</div>
        <h2 id="solution">Designed for the person <em>with more to lose.</em></h2>
        <div className="narrow">
          <p className="body">Both sides use UrbanPark, but it&apos;s designed homeowner first. A bad booking affects a homeowner&apos;s property, safety and peace of mind; a bad spot is an inconvenience for a renter. The thesis scoped the homeowner persona, so the prototype and testing cover that side.</p>
        </div>

        <div className="decision reveal">
          <div>
            <div className="num">Flow 01</div>
            <h3>List your driveway</h3>
            <p className="body">Onboarding is building a listing, not filling a form: address and photos, available hours (a weekly schedule with date overrides), price, then identity verification. A listing goes live only after the ID check clears, so fake listings are stopped before a bad booking, not reported after one.</p>
            <p className="body">The pricing step shows a suggested range from nearby verified listings before asking for a number. In testing, participants used it as their reference point.</p>
          </div>
          <Shot src="homeowner-flow.jpg" alt="The four-step homeowner listing flow" />
        </div>

        <div className="decision reveal">
          <div>
            <div className="num">Flow 02</div>
            <h3>Trust, in three visible layers</h3>
            <p className="body">Identity, vehicle and property verification aren&apos;t novel on their own. The challenge was sequencing them so they didn&apos;t feel like an interrogation, and showing each side exactly what the other has verified. So the listing doesn&apos;t get one binary &ldquo;Verified&rdquo; checkmark. People trust what they understand. Compare them.</p>
          </div>
          <TrustBadge />
        </div>

        <div className="decision reveal">
          <div>
            <div className="num">Flow 03</div>
            <h3>UPark Assist: overstays without the argument</h3>
            <p className="body">Messaging covers routine handoff questions. UPark Assist handles situations with a clear resolution path, like an overstay. The homeowner doesn&apos;t decide whether to charge a penalty; they confirm what the camera saw, and the system acts. The one place a human stays in the loop is confirming the driveway is empty, because a wrong camera read is the one failure worth catching before money moves. Step through it.</p>
          </div>
          <Overstay />
        </div>

        <div className="decision reveal">
          <div>
            <div className="num">Early concepts</div>
            <h3>The renter side, sketched not tested</h3>
            <p className="body">To understand what the homeowner side had to support, I sketched map-first search filtered by price, walking distance and verification status, and a deliberately long booking confirmation that shows cancellation policy, check-in and contact before payment. Navigation opens the renter&apos;s own maps app: they already trust it, and building one would add complexity without adding trust.</p>
          </div>
          <Shot src="bookings-flow.jpg" alt="Active bookings and a renter profile" />
        </div>
      </section>

      {/* Testing + prototype */}
      <section className="s wrap" aria-labelledby="testing" id="prototype">
        <div className="decision" style={{ marginTop: 0 }}>
          <div>
            <div className="lab">Usability testing</div>
            <h2 id="testing">Tested with people <em>who&apos;ve done it.</em></h2>
            <p className="body">I tested the homeowner prototype with 5 homeowners who had real experience renting out their driveways. I later extended the overstay flow into a working prototype, with booking lookup, camera confirmation and penalty calculation, to check the logic held up outside static screens.</p>
          </div>
          <Shot src="usability-testing.jpg" alt="A remote usability testing session with a homeowner" />
        </div>
        <div className="proto">
          <iframe src={PROTOTYPE_EMBED} title="UrbanPark interactive prototype" allowFullScreen loading="lazy" />
        </div>
        <p className="shot-cap">Onboarding and camera setup, listing and pricing, bookings, UPark Assist, messaging and reviews.</p>
      </section>

      {/* Reflection */}
      <section className="s wrap" aria-labelledby="reflection">
        <div className="narrow">
          <div className="lab">Reflection</div>
          <h2 id="reflection">Personas are constraints, <em>not portraits.</em></h2>
          <p className="body">The thesis scoped the design to homeowners, but every decision still had to hold for renters. A generous cancellation policy for renters creates anxiety for homeowners; verification that reassures homeowners can feel invasive to renters. Keeping the renter in view without designing for them was the real problem.</p>
          <p className="body">Building the system before the screens changed the quality of the work. Components produce screens that read as one product. Next, I&apos;d design and test the renter side; how renters read the verification badges is the biggest open question.</p>
          <p className="body">The same discipline carried into enterprise work. HR tools are two-sided too: admins configure them and employees live with them. Rewards &amp; Recognition needed exactly that.</p>
        </div>
      </section>

      <DoNotOpen
        project="UrbanPark"
        slug="urbanpark"
        cuts={[
          { name: "Homeowners who'd never rented", why: "Their answers were hypothetical. Right question, wrong people." },
          { name: "One 'Verified' checkmark", why: "It said something was checked, not what. Three visible layers say exactly that." },
          { name: "In-app navigation", why: "Renters already trust their maps app. It added complexity, not trust." },
        ]}
      />

      <NextProject href="/work/rewards-and-recognition" title="Rewards & Recognition" />
    </CaseShell>
  );
}
