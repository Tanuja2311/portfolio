import type { Metadata } from "next";
import Image from "next/image";
import { CaseShell, DoNotOpen, NextProject } from "@/components/case-2027/chrome";
import { DiaryHook, JuryModel, Groups } from "@/components/case-2027/rr-interactive";

const DESCRIPTION =
  "Rewards & Recognition case study by Tanuja Bodas. How one admin's 13-year diary became an award system any HR team could run.";

export const metadata: Metadata = {
  title: "Rewards & Recognition",
  description: DESCRIPTION,
  alternates: { canonical: "/work/rewards-and-recognition" },
  openGraph: { type: "article", url: "/work/rewards-and-recognition", description: DESCRIPTION },
  twitter: { card: "summary_large_image", description: DESCRIPTION },
};

export default function RewardsAndRecognition() {
  return (
    <CaseShell>
      {/* Header */}
      <header className="head wrap">
        <div className="eyebrow">Case study · ZingHR · Rewards &amp; Recognition</div>
        <h1>From diary <br />to <em>dashboard.</em></h1>
        <p className="lede">ZingHR&apos;s recognition system lived in one person&apos;s phone calendar and a paper diary. I turned it into an award module any HR team could run, without him.</p>
        <dl className="meta">
          <div><dt>Role</dt><dd>UX designer, sole designer</dd></div>
          <div><dt>Timeline</dt><dd>1.5 months, alongside a parallel project</dd></div>
          <div><dt>Platform</dt><dd>B2B SaaS, desktop web</dd></div>
          <div><dt>Company</dt><dd>ZingHR, Mumbai · HRTech</dd></div>
        </dl>
        <div className="cover">
          <Image src="/images/rewards-recognition/hero.png" alt="The Rewards and Recognition employee dashboard on a laptop" fill sizes="(max-width: 1120px) 90vw, 1000px" priority />
        </div>
        <p className="nda">Screens here are blurred or recreated. <a href="/work/rewards-and-recognition/full">See the real screens →</a> (your email gets you a personal link)</p>
      </header>

      {/* The problem */}
      <section className="s wrap" aria-labelledby="problem">
        <div className="narrow">
          <div className="lab">The problem</div>
          <h2 id="problem">A single point of failure, <em>in a diary.</em></h2>
          <p className="body">When I started researching the admin workflow, I had to push through internal resistance just to find out who the admin was. For security reasons, his identity was kept quiet. After escalating through HR and my manager, I finally met the person who had run ZingHR&apos;s internal recognition for 13 years.</p>
          <p className="pull">He opened his phone calendar and a diary. That was the system.</p>
          <p className="body">500 employees, 5 regions and 5 award types, tracked through reminders on a personal phone, notes in a physical diary, and the rest held in his memory. He said it himself: he could hold it all in his head because he was there when it was built. If he ever left, handing it over would be impossible.</p>
        </div>
        <div className="cards3">
          <div className="pcard reveal"><div className="k">For the admin</div><ul><li>No structured way to track award timelines, nomination windows, deadlines or nominators across regions</li><li>Undocumented tribal knowledge, one resignation away from collapse</li></ul></div>
          <div className="pcard reveal"><div className="k">For employees</div><ul><li>Recognition felt arbitrary because awards had no visible structure or timeline</li><li>No clarity on how awards worked, who could nominate, or when decisions were made</li></ul></div>
          <div className="pcard reveal"><div className="k">For the business</div><ul><li>Darwinbox, Keka, Zoho and GreytHR all had structured recognition</li><li>ZingHR had no formal module, a gap that showed up in enterprise sales conversations</li></ul></div>
        </div>
      </section>

      <DiaryHook />

      {/* Research */}
      <section className="s wrap" aria-labelledby="research">
        <div className="narrow">
          <div className="lab">Research</div>
          <h2 id="research">Two tracks, <em>one brief.</em></h2>
          <p className="body">The brief was to replicate how award functions work in a corporate setting, starting from scratch.</p>
          <p className="body"><strong>Primary:</strong> I tracked down and interviewed the admin, which uncovered the diary and calendar system, and mapped the workflows of all five user roles to understand what each person needed.</p>
          <p className="body"><strong>Secondary:</strong> I studied how real corporate award ceremonies and jury systems are structured, and analysed Darwinbox, Keka, Zoho and GreytHR to find existing patterns and the gaps between them.</p>
        </div>
      </section>

      {/* Decisions */}
      <section className="s wrap" aria-labelledby="decisions">
        <div className="lab">Key decisions</div>
        <h2 id="decisions">Three calls that <em>shaped it.</em></h2>

        <div className="decision reveal">
          <div>
            <div className="num">01</div>
            <h3>The Award Calendar</h3>
            <p className="body">The phone calendar and diary weren&apos;t just inconvenient tools. They were symptoms of a system with no structural home. The Award Calendar gave it one: schedule every award across every region, set nomination start and end dates, assign nominators per award and send reminders. What lived in one person&apos;s memory became configurable, visible and repeatable, so a future admin could pick it up without a single handover conversation.</p>
          </div>
          <div className="pcard"><div className="k">What it replaced</div><ul><li>Phone reminders → scheduled nomination windows</li><li>Diary notes → awards per region, visible to all admins</li><li>Memory → assigned nominators and automatic reminders</li></ul></div>
        </div>

        <div className="decision reveal">
          <div>
            <div className="num">02</div>
            <h3>The jury mental model</h3>
            <p className="body">Five award types, three levels of nominators and a CHRO as final approver could easily feel like an arbitrary permission tree. Research into real award ceremonies gave me a model people already understand. Managers, product owners and heads of product act as preliminary judges who nominate within their scope. The CHRO is the final jury who makes the call.</p>
          </div>
          <JuryModel />
        </div>

        <div className="decision reveal">
          <div>
            <div className="num">03</div>
            <h3>Group-based award configuration</h3>
            <p className="body">Simpler recognition tools tie eligibility to a flat org chart, which breaks for enterprise customers with complex hierarchies. Instead, admins create groups sliced any way they need, by location, function, team or any combination, and assign each award to one or more groups. Try it.</p>
          </div>
          <Groups />
        </div>
      </section>

      {/* Pivot */}
      <section className="s wrap" aria-labelledby="pivot">
        <div className="narrow">
          <div className="lab">Mid-project pivot</div>
          <h2 id="pivot">One person couldn&apos;t <em>be the whole jury.</em></h2>
          <p className="body">The first version gave the CHRO full control: nominating and approving every award. Midway through, the product team flagged that a single-actor flow wouldn&apos;t scale across ZingHR&apos;s varied B2B customers, many of whom needed nominations to start at team or department level. I redesigned the flow around nominators with three permission levels, each scoped to their group, and kept the CHRO as final approver. It added a whole role and a new permission layer, and it made the module genuinely configurable.</p>
        </div>
        <div className="pivot">
          <div className="flow before reveal">
            <div className="k">Before</div>
            <div className="node main">CHRO</div>
            <div className="arrow">↓</div>
            <div className="node">nominates and approves every award</div>
            <p className="why">didn&apos;t scale past one org shape</p>
          </div>
          <div className="flow reveal">
            <div className="k">After</div>
            <div className="nodes"><span className="node">Manager</span><span className="node">Product owner</span><span className="node">Head of product</span></div>
            <div className="arrow">↓ nominate within their groups</div>
            <div className="node main">CHRO</div>
            <div className="arrow">↓ final approval</div>
            <div className="node">Award</div>
          </div>
        </div>
      </section>

      {/* Solution */}
      <section className="s wrap" aria-labelledby="solution">
        <div className="lab">The solution</div>
        <h2 id="solution">Six award types, <em>five roles.</em></h2>
        <div className="chips">
          {["Nomination-based", "Value-based", "Behavioural", "Team-based", "CEO on-spot", "Tenure-based (automatic)"].map((c) => <span className="chip" key={c}>{c}</span>)}
        </div>
        <div className="roles">
          <div className="role reveal"><b>Admin</b>Badges, certificates, award types, groups, budgets and the award calendar</div>
          <div className="role reveal"><b>Employee</b>Badges received, points balance, activity feed and the leaderboard</div>
          <div className="role reveal"><b>Nominator</b>A multi-step wizard to nominate within their group scope</div>
          <div className="role reveal"><b>Department head</b>Pending approvals, team rankings, calendar and budget overview</div>
          <div className="role reveal"><b>CHRO</b>Final approval with live spend tracked against budget</div>
        </div>
        <div className="narrow" style={{ marginTop: 40 }}>
          <p className="body">Across every role: one consistent nomination and approval wizard, a badge and certificate library instead of text-only setup, Advantage Club integration so points have value outside the platform, customisable notifications at the end of every approval, and a public recognition feed that makes awards visible across the company.</p>
        </div>
      </section>

      {/* Impact */}
      <section className="s wrap" aria-labelledby="impact">
        <div className="lab">Impact</div>
        <h2 id="impact">It held up <em>under pressure.</em></h2>
        <div className="impact">
          <div className="pcard reveal"><div className="k">Adoption</div><p>Launched and adopted across ZingHR&apos;s customer base, replacing an informal mix of emojis and appreciations with a structured, auditable recognition workflow.</p></div>
          <div className="pcard reveal"><div className="k">The real test</div><p>After launch, the module was chosen as the foundation for a customised engagement with one of India&apos;s largest public sector institutions. It needed adaptations for their structure, but the core architecture, permission model and design system held.</p></div>
        </div>
      </section>

      {/* Reflection */}
      <section className="s wrap" aria-labelledby="reflection">
        <div className="narrow">
          <div className="lab">Reflection</div>
          <h2 id="reflection">The interview <em>was the project.</em></h2>
          <p className="body">What started as an attempt to understand a configuration workflow became the central insight. The diary wasn&apos;t a minor inconvenience; it was the whole system, one resignation away from collapse. The Award Calendar is the feature I&apos;m most confident had real operational impact, because it answered a documented, specific and urgent problem rather than an assumed one.</p>
          <p className="body">The jury model is the decision I&apos;m proudest of. It meant stepping outside the product to see how recognition works in the real world, then translating that into a permission structure that felt natural instead of technical.</p>
        </div>
      </section>

      <DoNotOpen
        project="Rewards & Recognition"
        slug="rewards-recognition"
        cuts={[
          { name: "The CHRO does everything", why: "One person nominating and approving every award wouldn't scale across enterprise org structures." },
          { name: "[Exploration name]", why: "[Why it got cut, in one honest line]" },
          { name: "[Exploration name]", why: "[Why it got cut, in one honest line]" },
        ]}
      />

      <NextProject href="/work/myrcloud" title="MyRCloud" />
    </CaseShell>
  );
}
