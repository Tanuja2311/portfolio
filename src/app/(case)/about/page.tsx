import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CaseShell } from "@/components/case-2027/chrome";

const DESCRIPTION =
  "About Tanuja Bodas. Senior product designer and builder with 3.5 years at ZingHR, specializing in enterprise B2B design and design systems, who also builds and ships her own code. Based in India, open to work and available to join immediately.";

export const metadata: Metadata = {
  title: "About",
  description: DESCRIPTION,
  alternates: { canonical: "/about" },
  openGraph: { type: "website", url: "/about", description: DESCRIPTION },
  twitter: { card: "summary_large_image", description: DESCRIPTION },
};

const EXPERIENCE = [
  { place: "TRIIBE", role: "Product designer", when: "Mar 2025 to now", now: true, body: "Mentoring designers, managing client stakeholders, and leading design for the annual Wren Gala project for American Friends of St James.", href: "/built-with-ai/wren-gala", link: "The Wren Gala" },
  { place: "ZingHR", role: "UX designer", when: "Jan 2020 to Aug 2023", body: "Sole designer on the Rewards & Recognition module and Employee Dossier, part of the 3 modules I designed that reached 166K+ users. Built the component library and design system for the HR platform.", href: "/work/rewards-and-recognition", link: "Rewards & Recognition" },
];

const EDUCATION = [
  { place: "Thomas Jefferson University, Philadelphia", what: "MS, User Experience and Interaction Design", when: "2025" },
  { place: "Somaiya Vidyavihar University, Mumbai", what: "MCA, Master of Computer Applications", when: "2020" },
];

const PHOTOS = [
  { n: 1, alt: "Snow-capped Himalayan peaks rising above the clouds" },
  { n: 2, alt: "A city skyline at night, lit up across the water" },
  { n: 3, alt: "Snowy mountains above a pine forest under a clear sky" },
  { n: 4, alt: "A beach and the sea, seen from under a café awning" },
  { n: 5, alt: "An evening at the river ghats in India, lit up at night" },
];

export default function About() {
  return (
    <CaseShell>
      <header className="head wrap about-head">
        <div>
          <div className="eyebrow">About</div>
          <h1>I design products. <em>I also build them.</em></h1>
          <p className="lede">I&apos;m Tanuja, a product designer who&apos;s spent the last few years making enterprise software feel less like enterprise software.</p>
          <ul className="facts">
            <li><b>2</b> master&apos;s: MCA + MS UX</li>
            <li>Philadelphia → India</li>
            <li>Designs in Figma, ships in code</li>
          </ul>
        </div>
        <figure className="about-portrait">
          <Image src="/images/about/portrait.jpeg" alt="Tanuja in her graduation cap and gown" fill sizes="(max-width: 900px) 70vw, 360px" priority />
          <figcaption className="hand">TJU, Philadelphia. class of &apos;25</figcaption>
        </figure>
      </header>

      <section className="s wrap" aria-labelledby="a-how">
        <div className="narrow">
          <div className="lab">How I work</div>
          <h2 id="a-how">Messy operational reality <em>needs a system.</em></h2>
          <p className="body">At ZingHR, I found an admin running a 500-person recognition system out of a phone calendar and a diary. I turned that into a structured platform that scaled across regions, roles and award types. That&apos;s the kind of problem I gravitate toward: messy operational reality that needs a system, not just a screen.</p>
          <p className="body">I work where research, systems thinking and craft meet. I&apos;ve designed enterprise HR modules used by 166K+ people, designed consumer mobile apps from scratch, and shipped websites built with AI tooling. And because I came to design from code, what I design is what gets built: no handoff gap.</p>
        </div>
      </section>

      <section className="s wrap" aria-labelledby="a-exp">
        <div className="lab">Experience</div>
        <h2 id="a-exp">Where I&apos;ve <em>worked.</em></h2>
        <div className="rows">
          {EXPERIENCE.map((e) => (
            <div className="row reveal" key={e.place}>
              <div className="when">{e.when}</div>
              <div>
                <h3>{e.place} {e.now && <span className="now">Currently here</span>}</h3>
                <div className="sub">{e.role}</div>
                <p className="body">{e.body}</p>
                <Link className="more" href={e.href}>See {e.link} →</Link>
              </div>
            </div>
          ))}
        </div>

        <div className="lab" style={{ marginTop: "10vh" }}>Education</div>
        <div className="rows">
          {EDUCATION.map((e) => (
            <div className="row reveal" key={e.place}>
              <div className="when">{e.when}</div>
              <div>
                <h3>{e.what}</h3>
                <div className="sub">{e.place}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="s wrap" aria-labelledby="a-beyond">
        <div className="narrow">
          <div className="lab">Beyond work</div>
          <h2 id="a-beyond">Usually somewhere <em>with a view.</em></h2>
          <p className="body">When I&apos;m not designing, I&apos;m probably planning my next trip, watching an F1 race with way too much emotional investment, or somewhere with a good view and bad cell service.</p>
        </div>
        <div className="photos">
          {PHOTOS.map((p, i) => (
            <figure className="reveal" key={p.n} style={{ ["--r" as string]: `${[-2, 1.5, -1, 2, -1.5][i]}deg` } as React.CSSProperties}>
              <Image src={`/images/about/personal-${p.n}.jpg`} alt={p.alt} fill sizes="(max-width: 700px) 45vw, 220px" />
            </figure>
          ))}
        </div>
      </section>

      <section className="s wrap" aria-labelledby="a-contact">
        <div className="narrow">
          <div className="lab">Get in touch</div>
          <h2 id="a-contact">My inbox <em>is open.</em></h2>
          <p className="body">Whether it&apos;s a role, a project or just a good design conversation.</p>
          <div className="btnrow">
            <a className="btn-link" href="mailto:tanuja375@gmail.com">Send an email</a>
            <a className="btn-link ghost" href="https://www.linkedin.com/in/tanujabodas23/" target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
            <a className="btn-link ghost" href="/resume.pdf" download>Download resume ↓</a>
          </div>
        </div>
      </section>
    </CaseShell>
  );
}
