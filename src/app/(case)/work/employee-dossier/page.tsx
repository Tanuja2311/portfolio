import type { Metadata } from "next";
import Image from "next/image";
import { CaseShell, DoNotOpen, NextProject } from "@/components/case-2027/chrome";
import { ConfigScene, EditDemo } from "@/components/case-2027/ed-interactive";

const DESCRIPTION =
  "Employee Dossier case study by Tanuja Bodas. Redesigning ZingHR's centralized employee record for faster access and clearer navigation.";

const IMG = (name: string) => `/images/employee-dossier/${name}`;

export const metadata: Metadata = {
  title: "Employee Dossier",
  description: DESCRIPTION,
  alternates: { canonical: "/work/employee-dossier" },
  openGraph: { type: "article", url: "/work/employee-dossier", description: DESCRIPTION },
  twitter: { card: "summary_large_image", description: DESCRIPTION },
};

function Shot({ src, alt }: { src: string; alt: string }) {
  return <div className="shot"><Image src={IMG(src)} alt={alt} fill sizes="(max-width: 900px) 90vw, 560px" /></div>;
}

export default function EmployeeDossier() {
  return (
    <CaseShell>
      {/* Header */}
      <header className="head wrap">
        <div className="eyebrow">Case study · ZingHR · Employee Dossier</div>
        <h1>Four sections, <br />or <em>twenty.</em></h1>
        <p className="lede">Every ZingHR client gets the employee dossier, and every client configures it differently. I redesigned it as one scannable page that works for all of them.</p>
        <dl className="meta">
          <div><dt>Role</dt><dd>Product designer</dd></div>
          <div><dt>Duration</dt><dd>8 weeks</dd></div>
          <div><dt>Year</dt><dd>2023</dd></div>
          <div><dt>Company</dt><dd>ZingHR · HRTech</dd></div>
        </dl>
        <div className="cover">
          <Image src={IMG("hero.png")} alt="The redesigned Employee Dossier on a laptop" fill sizes="(max-width: 1120px) 90vw, 1000px" priority />
        </div>
        <p className="nda">Personal data in screens is blurred.</p>
      </header>

      {/* Challenge */}
      <section className="s wrap" aria-labelledby="challenge">
        <div className="decision" style={{ marginTop: 0 }}>
          <div>
            <div className="lab">The challenge</div>
            <h2 id="challenge">The page that proves <em>the system works.</em></h2>
            <p className="body">The dossier is one of ZingHR&apos;s most-visited modules. Every employee, manager and HR admin uses it: personal details, contacts, bank records, identity documents, family and work history all live there.</p>
            <p className="body">Years of features without a design pass had left it with two axes of tabs to learn instead of scan, scrollbars where none were needed, inconsistent underlines, and no signal for what was editable and what wasn&apos;t.</p>
          </div>
          <div>
            <Shot src="before-state.png" alt="The original Employee Dossier with vertical tabs and cluttered navigation" />
            <p className="shot-cap">Before: vertical tabs with horizontal sub-tabs nested inside.</p>
          </div>
        </div>
        <div className="narrow">
          <p className="pull">For a module HR uses in audits and employees rely on for their paycheck, distrust wasn&apos;t cosmetic. It was operational.</p>
        </div>
      </section>

      {/* The button */}
      <section className="s wrap" aria-labelledby="button">
        <div className="decision" style={{ marginTop: 0 }}>
          <div>
            <div className="lab">The telling detail</div>
            <h2 id="button">One button that <em>taught people not to trust it.</em></h2>
            <p className="body">A single &ldquo;Update details&rdquo; button sat between sections. Nobody could tell whether it saved one section or the whole page, and it asked to save even when nothing had changed. Try the before, then the after.</p>
          </div>
          <EditDemo />
        </div>
      </section>

      {/* Process */}
      <section className="s wrap" aria-labelledby="process">
        <div className="narrow">
          <div className="lab">Process</div>
          <h2 id="process">No brief. <em>Just the module.</em></h2>
          <p className="body">The only direction was &ldquo;redesign the Employee Dossier.&rdquo; No complaints, no tickets, no pain points. So I started by using it myself, methodically, noting every moment I got stuck, confused or had to guess. That audit found what was broken. It couldn&apos;t tell me what people had quietly adapted to.</p>
          <p className="body">So I interviewed coworkers, deliberately split between long-tenured employees and recent hires.</p>
        </div>
        <div className="twocol">
          <div className="pcard reveal">
            <div className="k">Long-tenured employees</div>
            <p className="body" style={{ fontSize: 15, margin: 0 }}>They&apos;d stopped noticing the quirks, so direct questions didn&apos;t work. Specific ones did. They told me what the dossier failed to do over time.</p>
            <p className="qq2">&ldquo;Do you know what this button does? Did it do what you expected?&rdquo;</p>
          </div>
          <div className="pcard reveal">
            <div className="k">Recent hires</div>
            <p className="body" style={{ fontSize: 15, margin: 0 }}>No workarounds yet, so every friction point was still visible. I gave them simple retrieval tasks and watched where they hesitated. They told me what it failed to communicate on first contact.</p>
            <p className="qq2">watch where they look first, not what they say</p>
          </div>
        </div>

        <div className="decision reveal">
          <div>
            <div className="num">First exploration</div>
            <h3>Tabs. The obvious answer.</h3>
            <p className="body">My first direction used a left navigation that expanded on hover, horizontal tabs for sub-sections, and a separate &ldquo;Update details&rdquo; per tab. It fixed the ambiguous button. Then my design manager and the implementation manager pointed out the flaw: ZingHR customises every module per client. Some need twelve sections, some four, and any section can hold custom fields. The tabs were full width with no room to grow, and a tab with one field left a whole empty page.</p>
          </div>
          <div>
            <Shot src="tabbed-exploration.png" alt="The first exploration using horizontal tabs and a left navigation" />
            <p className="shot-cap">It solved one configuration. ZingHR ships hundreds.</p>
          </div>
        </div>
      </section>

      <ConfigScene />

      {/* Reframe */}
      <section className="s wrap" aria-labelledby="reframe">
        <div className="narrow">
          <div className="lab">Final direction</div>
          <h2 id="reframe">A LinkedIn profile is <em>a dossier.</em></h2>
          <p className="body">In hindsight the connection was obvious: both are records of one person, with variable sections, each editable on its own, built to be scanned rather than read end to end. I took the idea to my design manager before going further, and she approved it.</p>
          <p className="body">One continuous page resolved everything that killed the tabs. New sections extend the page whether a client has four or twenty. A sparse section with one field sits naturally in the flow. And nobody has to switch tabs to see the whole record.</p>
          <p className="pull">LinkedIn was a structural reference, not a visual one.</p>
          <p className="body">The layout pattern transferred. The density, hierarchy and editing were designed for ZingHR&apos;s content, configurations and permissions.</p>
        </div>
      </section>

      {/* Solution */}
      <section className="s wrap" aria-labelledby="solution">
        <div className="lab">The solution</div>
        <h2 id="solution">Everything on one page, <em>tabs as shortcuts.</em></h2>
        <div className="narrow"><p className="body">Tabs across the top became anchor links that scroll to each section instead of swapping views, and they reflect whatever sections each client has configured.</p></div>

        <div className="decision reveal">
          <div>
            <h3>A header that starts conversations</h3>
            <p className="body">Photo, name, designation, ID, status, a profile completion bar and last login, with the reporting manager, team and a shareable QR code on the right. I also brought a summary of performance rating and reward badges into the header, which used to live in a separate module, so a manager opening a profile before a review sees the context without leaving the page.</p>
          </div>
          <Shot src="profile-header.png" alt="The profile header with photo, designation, rating, QR code and organisational context" />
        </div>

        <div className="decision reveal">
          <div>
            <h3>Present or absent, never locked</h3>
            <p className="body">Each editable section has a pencil that opens a side drawer, with a snackbar on save. Read-only sections simply have no pencil: no disabled state, no lock, no tooltip. We expected a lock on someone&apos;s own profile to make them think something was wrong. Sections with several entries, like bank accounts and contacts, use badges for type and primary, plus an add action.</p>
          </div>
          <Shot src="bank-family.png" alt="Bank details with account type badges and family members as cards" />
        </div>

        <div className="decision reveal">
          <div>
            <h3>Two languages, both visible</h3>
            <p className="body">Several clients need records in English and a regional language. A language toggle would have been simpler to build, but it would always hide one of them, and auditors needed both at once. So each field stacks English above the regional language, and the layout stays the same whether a client turns it on or not.</p>
          </div>
          <Shot src="bilingual-display.png" alt="A field shown in English with the Hindi equivalent stacked below" />
        </div>

        <div className="decision reveal">
          <div>
            <h3>A sidebar that stays</h3>
            <p className="body">Skills, career highlights and languages sit in a persistent right column, because a manager in a staffing conversation needs that context visible while scrolling through employment history.</p>
          </div>
          <Shot src="sidebar.png" alt="The right sidebar with skills, career highlights and language proficiency" />
        </div>
      </section>

      {/* Impact */}
      <section className="s wrap" aria-labelledby="impact">
        <div className="lab">Impact</div>
        <h2 id="impact">Shipped to <em>every client.</em></h2>
        <div className="impact">
          <div className="pcard reveal"><div className="k">Default, everywhere</div><p>The dossier ships in every ZingHR account regardless of plan or size, so it had to work for a 50-person startup and a 5,000-person enterprise, for four sections and fifteen, for employees and auditors.</p></div>
          <div className="pcard reveal"><div className="k">Still standing</div><p>The long-scroll layout, configurable sections and per-section editing have been the module&apos;s foundation since launch. No structural redesign has followed.</p></div>
        </div>
      </section>

      {/* Reflection */}
      <section className="s wrap" aria-labelledby="reflection">
        <div className="narrow">
          <div className="lab">Reflection</div>
          <h2 id="reflection">Platform design isn&apos;t <em>product design.</em></h2>
          <p className="body">A layout that works for one client&apos;s configuration can break for another&apos;s. The tabs were a good solution for a product and a bad one for a platform where every deployment looks different. That was the most transferable lesson here.</p>
          <p className="body">Next time I&apos;d push for structured usability testing with real client users after launch, not just reviews before it. And I&apos;d formalise the patterns this introduced, the section card with a pencil, the primary badges, bilingual stacking and the sidebar, into a library other modules could use. I documented the designs but never made them a system.</p>
        </div>
      </section>

      <DoNotOpen
        project="Employee Dossier"
        slug="employee-dossier"
        cuts={[
          { name: "Tabbed navigation", why: "Great for one client. Broke for every configuration ZingHR actually ships.", visual: <span style={{ position: "relative", display: "block", width: "100%", aspectRatio: "16/10" }}><Image src={IMG("tabbed-exploration.png")} alt="" fill sizes="300px" style={{ objectFit: "cover" }} /></span> },
          { name: "A lock on read-only sections", why: "A lock on your own profile looks like something's wrong. No pencil says enough." },
          { name: "A language toggle", why: "It always hid one language. Auditors needed both at once." },
        ]}
      />

      <NextProject href="/work/urbanpark" title="UrbanPark" />
    </CaseShell>
  );
}
