import Link from "next/link";
import { VaultImage } from "@/components/vault/vault";
import { RrPrototype } from "@/components/vault/rr-prototype";

// Full, real-screens version of Rewards & Recognition (behind the vault).
// Screens are from the R&R Figma file; names and photos in them are placeholder data.

const S = "rewards-and-recognition";

function Fig({ file, alt, cap, wide }: { file: string; alt: string; cap: React.ReactNode; wide?: boolean }) {
  return (
    <figure className={`vfig reveal${wide ? " wide" : ""}`}>
      <VaultImage slug={S} file={`${file}.webp`} alt={alt} />
      <figcaption className="shot-cap">{cap}</figcaption>
    </figure>
  );
}

export default function RewardsFull() {
  return (
    <>
      <header className="head wrap">
        <div className="eyebrow">Case study · ZingHR · Rewards &amp; Recognition · full version</div>
        <h1>From diary <br />to <em>dashboard.</em></h1>
        <p className="lede">The same story as the public case study, this time with the real screens. Shared with ZingHR&apos;s permission. Names and photos are placeholder data.</p>
        <dl className="meta">
          <div><dt>Role</dt><dd>UX designer, sole designer</dd></div>
          <div><dt>Timeline</dt><dd>1.5 months, alongside a parallel project</dd></div>
          <div><dt>Platform</dt><dd>B2B SaaS, desktop web</dd></div>
          <div><dt>In this version</dt><dd>A clickable tour and 12 real screens</dd></div>
        </dl>
        <p className="nda">Please don&apos;t share these screens. <Link href="/work/rewards-and-recognition">Read the public version</Link> for the full narrative and the interactive models.</p>
      </header>

      <section className="s wrap" aria-labelledby="f-try">
        <div className="narrow">
          <div className="lab">Start here · a 60-second tour</div>
          <h2 id="f-try">Click through the core loop: <em>schedule, nominate, approve, celebrate.</em></h2>
          <p className="body">Four roles, one award, start to finish. It&apos;s a simplified version of the real product, enough to feel how the pieces connect. The real screens follow below.</p>
        </div>
        <RrPrototype />
      </section>

      <section className="s wrap" aria-labelledby="f-diary">
        <div className="narrow">
          <div className="lab">01 · The diary, replaced</div>
          <h2 id="f-diary">One admin&apos;s memory became <em>a calendar anyone can read.</em></h2>
          <p className="body">The admin ran 500 employees, 5 regions and 5 award types from his phone calendar and a paper diary. The Award Calendar puts every nomination window, approval and declaration in one shared place, with reminders, so the system no longer depends on one person.</p>
        </div>
        <Fig wide file="calendar" alt="The Award Calendar in week view, showing when nominations begin and end and when awards are approved and declared" cap="The Award Calendar, week view. Nomination start and end, approval and declaration each get their own colour and a reminder." />
      </section>

      <section className="s wrap" aria-labelledby="f-setup">
        <div className="narrow">
          <div className="lab">02 · Setting up an award</div>
          <h2 id="f-setup">Five steps. <em>The same five, every time.</em></h2>
          <p className="body">Every award type, from a monthly nomination to a tenure milestone, is set up with the same stepper: name, type and details, who nominates, who approves, who gets told. Budgets stay visible while you configure, so an admin never commits money the company doesn&apos;t have.</p>
        </div>
        <div className="vpair">
          <Fig file="create-early" alt="Early version of the Create Nomination Award screen with a settings list on the left" cap={<><b>Before the pivot.</b> A settings list on the left, and the award went straight from details to nominations.</>} />
          <Fig file="create-after" alt="Later version of the Nomination Configuration screen with a role-based navigation and a Nominators step" cap={<><b>After the pivot.</b> Navigation follows what each role does (create, nominate, approve, configure), and a Nominators step decides who can nominate.</>} />
        </div>
        <div className="vpair">
          <Fig file="criteria" alt="Nomination criteria: only one per department, diversity, location restricted" cap="Nomination rules are toggles, not a policy document: one per department, diversity, location restricted." />
          <Fig file="tenure" alt="Tenure configuration listing upcoming five-year work anniversaries" cap="Tenure awards trigger themselves from joining dates. The admin only sees who is coming up." />
        </div>
      </section>

      <section className="s wrap" aria-labelledby="f-jury">
        <div className="narrow">
          <div className="lab">03 · The jury model, in the product</div>
          <h2 id="f-jury">Nominators shortlist. <em>Approvers decide.</em></h2>
          <p className="body">The jury model from the public case study, as built. A higher-level nominator sees every L1 nomination with its comments and supporting files, picks a winner choice and passes it up. The approver gets the full context on one panel, with three clear exits: reject, shortlist or approve.</p>
        </div>
        <div className="vpair">
          <Fig file="l2-nominator" alt="An L2 nominator reviewing three L1 nominations for Employee of the Month" cap="An L2 nominator sees all L1 forms for the award, with comments and supporting data, and records a winner choice." />
          <Fig file="nominee" alt="Nominee details panel with reason for nomination, comments, supporting files and approve, shortlist and reject actions" cap="The approver&apos;s view of one nominee: points, recognition history, the reason, the comments and the evidence." />
        </div>
      </section>

      <section className="s wrap" aria-labelledby="f-roles">
        <div className="narrow">
          <div className="lab">04 · One module, five views</div>
          <h2 id="f-roles">Each role sees <em>its own job.</em></h2>
          <p className="body">A department head needs pending approvals and deadlines. A CHRO needs spend across the company. Same data, different first screens.</p>
        </div>
        <Fig wide file="dept-head" alt="Department head dashboard with pending approvals, previous winners, rankings, budget and calendar" cap="Department head: pending approvals with deadlines first, then winners, rankings, budget and the calendar." />
        <Fig wide file="chro" alt="CHRO dashboard with winners, budget by department, leaderboard, pending nominations and a full award calendar" cap="CHRO: winners across the company, budget by department, the leaderboard, pending nominations and the whole year&apos;s calendar." />
        <Fig wide file="budget" alt="Budget management table and chart, with the list of all awards and their budgets" cap="Budget management: what each award type has, has spent and has left." />
      </section>

      <section className="s wrap" aria-labelledby="f-employee">
        <div className="narrow">
          <div className="lab">05 · The employee side</div>
          <h2 id="f-employee">Recognition that <em>people can see.</em></h2>
          <p className="body">Before, awards felt arbitrary because nobody saw how they happened. Now recognition shows up where employees already look: their home dashboard, a public activity feed and a leaderboard. Anyone can give a badge in four fields.</p>
        </div>
        <div className="vpair">
          <Fig file="home" alt="Employee home dashboard with a Rewards card and the latest recognition activity" cap="The Rewards card and the Latest RNR Activities feed sit on every employee&apos;s home dashboard." />
          <Fig file="give-award" alt="Give an award panel with badge picker, category, award, recipient and reason" cap="Giving an award: pick a badge, a category, a person and a reason." />
        </div>
      </section>

      <section className="wrap fv-end" aria-label="Where to next">
        <p className="fv-end-line">That&apos;s the product. <em>The thinking behind it lives in the case study:</em> the jury model, the group logic you can play with, and the ideas that didn&apos;t make it.</p>
        <div className="fv-end-actions">
          <Link className="btn-link ghost" href="/work/rewards-and-recognition">← Back to the case study</Link>
          <Link className="btn-link" href="/work/myrcloud">Next: MyRCloud →</Link>
        </div>
      </section>
    </>
  );
}
