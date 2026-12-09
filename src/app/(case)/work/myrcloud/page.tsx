import type { Metadata } from "next";
import Image from "next/image";
import { CaseShell, DoNotOpen, NextProject } from "@/components/case-2027/chrome";
import { Journey, MissingFlows, Priority, BrandColours, Stats } from "@/components/case-2027/myr-interactive";

const DESCRIPTION =
  "MyRCloud case study by Tanuja Bodas. Designing a multi-sided recruitment marketplace from Google Sheets to a live platform with 600+ partners.";

const PROTOTYPE_URL =
  "https://www.figma.com/proto/ApEeQPqNNnN8mU5KSkmx2p/RCloud-2.1?node-id=4627-252882&viewport=2803%2C-4877%2C0.2&t=7GwxwXsjLwJMVnFk-1&scaling=min-zoom&content-scaling=fixed&starting-point-node-id=4627%3A252882&page-id=4557%3A250094";

export const metadata: Metadata = {
  title: "MyRCloud",
  description: DESCRIPTION,
  alternates: { canonical: "/work/myrcloud" },
  openGraph: { type: "article", url: "/work/myrcloud", description: DESCRIPTION },
  twitter: { card: "summary_large_image", description: DESCRIPTION },
};

export default function MyRCloud() {
  return (
    <CaseShell>
      {/* Header */}
      <header className="head wrap">
        <div className="eyebrow">Case study · MyRCloud · Recruitment marketplace</div>
        <h1>Six roles. <br />One <em>spreadsheet.</em></h1>
        <p className="lede">A recruitment business ran entirely on Google Sheets and email. I designed the platform that replaced it: one connected system for clients, recruiting partners, candidates and the three internal teams in between.</p>
        <dl className="meta">
          <div><dt>Role</dt><dd>Solo UX designer</dd></div>
          <div><dt>Duration</dt><dd>9 months</dd></div>
          <div><dt>Year</dt><dd>2022 to 2023</dd></div>
          <div><dt>Company</dt><dd>ZingHR, technology partner for MyRCloud</dd></div>
        </dl>
        <div className="btnrow">
          <a className="btn-link" href={PROTOTYPE_URL} target="_blank" rel="noopener noreferrer">View the prototype ↗</a>
          <a className="btn-link ghost" href="https://myrcloud.com" target="_blank" rel="noopener noreferrer">myrcloud.com ↗</a>
        </div>
        <div className="cover">
          <Image src="/images/myrcloud/before-after.png" alt="Before: the Google Sheets operation. After: the MyRCloud dashboard." fill sizes="(max-width: 1120px) 90vw, 1000px" priority />
        </div>
        <p className="nda">Before and after. Select screens use demo data.</p>
      </header>

      {/* Challenge */}
      <section className="s wrap" aria-labelledby="challenge">
        <div className="narrow">
          <div className="lab">The challenge</div>
          <h2 id="challenge">Not spreadsheets in a web app. <em>A whole business, made explicit.</em></h2>
          <p className="body">MyRCloud connects corporate clients with recruiting partners who fill their open positions. When I joined, account managers tracked requisitions in spreadsheets, partner assignments went through email, and candidate progress lived in someone&apos;s head or a shared document that was always out of date.</p>
          <p className="pull">The people running it knew their workflows by heart. They had just never had to write them down.</p>
          <p className="body">The platform had to serve six user types at once, each with its own dashboard, navigation and actions, but with workflows that fed into each other.</p>
        </div>
        <div className="roles">
          <div className="role reveal"><b>Clients</b>Create requisitions and hire candidates</div>
          <div className="role reveal"><b>Recruiting partners</b>Independent recruiters and agencies who source and submit candidates</div>
          <div className="role reveal"><b>CSMs</b>Manage client relationships and oversee candidate movement</div>
          <div className="role reveal"><b>PSMs</b>Onboard, verify and manage recruiting partners</div>
          <div className="role reveal"><b>QC team</b>Screen candidates before they reach clients</div>
        </div>
        <p className="shot-cap" style={{ marginTop: 14 }}>The sixth: candidates, whose profiles and interview progress are tracked through it all.</p>
      </section>

      <Journey />

      {/* Process */}
      <section className="s wrap" aria-labelledby="process">
        <div className="lab">Process</div>
        <h2 id="process">No interviews. <em>Workshops and whiteboards.</em></h2>
        <div className="decision reveal">
          <div>
            <div className="num">01</div>
            <h3>Research by question</h3>
            <p className="body">There was no traditional research phase. I wrote the research questions and sent them to the C-suite, who came back with answers and the numbers behind them. Then came intensive workshops at the MyRCloud office, where the operations team walked me through the spreadsheets and we mapped how each persona&apos;s actions triggered work for another.</p>
            <p className="body">When gaps remained, I got on calls with the people who could answer directly. Some sessions ran four hours, with a CXO explaining a flow while I designed the screens live on screenshare.</p>
          </div>
          <div>
            <div className="shot"><Image src="/images/myrcloud/process-flow.png" alt="Flow diagram from the workshops showing how work passes between the client, the internal team and partners" fill sizes="(max-width: 900px) 90vw, 560px" /></div>
            <p className="shot-cap">One of the foundational flows mapped in the workshops.</p>
          </div>
        </div>

        <div className="reveal" style={{ marginTop: "12vh" }}>
          <div className="num" style={{ fontFamily: "var(--display)", fontWeight: 800, fontSize: 14, color: "var(--accent)", marginBottom: 10 }}>02</div>
          <h3>Uncovering missing flows</h3>
          <div className="narrow">
            <p className="body">In early workshops, partners and clients were described as if they would simply exist in the system. In real life, onboarding was informal: someone knew someone, HR handled the paperwork, and people started working. Software can&apos;t do that. So I asked one question.</p>
          </div>
          <MissingFlows />
          <div className="narrow" style={{ marginTop: 26 }}>
            <p className="body">The pattern repeated all project: questions during design kept uncovering flows the manual process had handled implicitly. It shipped six months later than planned because of that complexity. That wasn&apos;t a planning failure. It was the design process doing its job.</p>
          </div>
        </div>
      </section>

      {/* Decisions */}
      <section className="s wrap" aria-labelledby="logic">
        <div className="lab">Defining the business logic</div>
        <h2 id="logic">Every metric needed <em>a definition.</em></h2>

        <div className="decision reveal">
          <div>
            <div className="num">03</div>
            <h3>&ldquo;Priority&rdquo; is relative</h3>
            <p className="body">Stakeholders asked for a position priority view. But priority by what? Seniority of the role, how long it had been open, or how important the client was? I facilitated the conversation where the business had to resolve that ambiguity in its own operations. We settled on time: once a position has been open past a set threshold, it escalates to highest priority. Try the three definitions.</p>
          </div>
          <Priority />
        </div>

        <div className="decision reveal">
          <div>
            <div className="num">04</div>
            <h3>Pushing back on the brand colours</h3>
            <p className="body">MyRCloud&apos;s brand had three colours, red, yellow and green, and they asked for all three throughout the interface. I pushed back. Red already signals danger and yellow a warning, so using them as default colours would confuse people, and together they looked chaotic. I showed the problems and we agreed on green as the primary colour, with red and yellow kept for their usual meanings.</p>
          </div>
          <BrandColours />
        </div>
      </section>

      {/* Solution */}
      <section className="s wrap" aria-labelledby="solution">
        <div className="lab">The solution</div>
        <h2 id="solution">One system, <em>many doors in.</em></h2>

        <div className="decision reveal">
          <div>
            <h3>Create requisition</h3>
            <p className="body">The backbone of the platform. Three steps: the position itself (with a job description entered manually, parsed from an upload that fills every field, or recorded as a video), then assessments and the interview process, then one reviewable preview before it goes live. Skills are split into essential, important and good-to-have, and reordered by dragging.</p>
          </div>
          <div><div className="shot"><Image src="/images/myrcloud/create-requisition-preview.png" alt="The create requisition preview step" fill sizes="(max-width: 900px) 90vw, 560px" /></div></div>
        </div>

        <div className="decision reveal">
          <div>
            <h3>Partner pipeline</h3>
            <p className="body">Partners see published, accepted and rejected requisitions. Each accepted card carries a horizontal candidate funnel, from sourcing through every interview round to joined, with rejections split by QC or client, so partners know where every candidate stands without opening anything.</p>
          </div>
          <div><div className="shot"><Image src="/images/myrcloud/pipeline-accepted.png" alt="The partner pipeline with candidate funnels per requisition" fill sizes="(max-width: 900px) 90vw, 560px" /></div></div>
        </div>

        <div className="decision reveal">
          <div>
            <h3>Role-based dashboards</h3>
            <p className="body">Every persona gets its own dashboard, all drawing from the same data. The Head CSM sees demand, business health, supply and team productivity. A CSM sees the same minus other people&apos;s performance. Partners see potential revenue and candidate progress. Clients see interviews, time to hire and their funnel.</p>
          </div>
          <div><div className="shot"><Image src="/images/myrcloud/dashboard-priority.png" alt="A CSM dashboard showing position priority" fill sizes="(max-width: 900px) 90vw, 560px" /></div></div>
        </div>

        <div className="decision reveal">
          <div>
            <h3>No handoff, just a conference room</h3>
            <p className="body">I didn&apos;t hand off Figma files and wait for questions. I sat with the three or four developers for days at a time, explaining each flow to one while the others listened, because everything was connected. After build, I logged UI issues by flow and persona, down to hex codes, rem values and border radii, and verified every fix: over 200 issues across six sheets.</p>
          </div>
          <div><div className="shot"><Image src="/images/myrcloud/ui-issues-tracker.png" alt="The UI issues tracker spreadsheet" fill sizes="(max-width: 900px) 90vw, 560px" /></div></div>
        </div>
      </section>

      {/* Impact */}
      <section className="s wrap" aria-labelledby="impact">
        <div className="lab">Impact · launched March 2023</div>
        <h2 id="impact">From a spreadsheet <em>to a marketplace.</em></h2>
        <Stats />
        <div className="narrow" style={{ marginTop: 30 }}>
          <p className="body">MyRCloud is live at myrcloud.com. It replaced a fully manual operation with a structured workflow and real-time visibility into every candidate, for every stakeholder. It includes AI-based candidate fitment scoring, resume parsing and partner matching, and its clients include companies like Vedanta and DMart.</p>
        </div>
      </section>

      {/* Reflection */}
      <section className="s wrap" aria-labelledby="reflection">
        <div className="narrow">
          <div className="lab">Reflection</div>
          <h2 id="reflection">Enterprise design is <em>systems design.</em></h2>
          <p className="body">If I did it again, I&apos;d research how recruitment agencies work before the first workshop. I depended entirely on stakeholders for my mental model; talking to outside recruiters or studying tools like Naukri and LinkedIn Recruiter would have sharpened my questions and surfaced missing flows sooner.</p>
          <p className="body">But the habits from this project stuck: asking hard questions during design, running workshops to resolve ambiguity, and sitting with developers through the build. It taught me that enterprise software is less about visual craft and more about understanding how people, data and decisions move through an organisation.</p>
          <p className="shot-cap">Designed while I was employed at ZingHR, the technology partner for MyRCloud (Reccloud Technologies Private Limited).</p>
        </div>
      </section>

      <DoNotOpen
        project="MyRCloud"
        slug="myrcloud"
        cuts={[
          { name: "Red, yellow and green everywhere", why: "Red already means danger and yellow means warning. Every screen looked like an error." },
          { name: "Priority by seniority", why: "A senior role isn't more urgent by default. Time open was the definition the team could stand behind." },
          { name: "A three-month timeline", why: "Every question found another flow. It shipped six months later, and better for it." },
        ]}
      />

      <NextProject href="/work/employee-dossier" title="Employee Dossier" />
    </CaseShell>
  );
}
