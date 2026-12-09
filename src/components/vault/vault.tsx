import { isUnlocked } from "@/lib/vault";
import { UnlockForm } from "./unlock-form";

/** Renders children only for visitors who unlocked with CASE_PASSWORD. */
export async function Vault({ project, children }: { project: string; children: React.ReactNode }) {
  if (await isUnlocked()) return <>{children}</>;
  return (
    <section className="vault wrap">
      <div className="vcard">
        <div className="vlock" aria-hidden="true">🔒</div>
        <div className="lab">Full version · real screens</div>
        <h1>The unblurred <em>{project}.</em></h1>
        <p className="body">This version shows the real product, shared with ZingHR&apos;s permission. It&apos;s password protected to keep it out of search engines and public links.</p>
        <UnlockForm project={project} />
        <p className="vask">No password? <a href="mailto:tanuja375@gmail.com?subject=Password%20for%20the%20full%20case%20study">Ask me</a> and I&apos;ll send it over.</p>
      </div>
    </section>
  );
}

/** Image served from /private through the gated route, never from /public. */
export function VaultImage({ slug, file, alt }: { slug: string; file: string; alt: string }) {
  // eslint-disable-next-line @next/next/no-img-element
  return <img className="vimg" src={`/api/vault/${slug}/${file}`} alt={alt} loading="lazy" />;
}
