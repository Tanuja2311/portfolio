import { isUnlocked } from "@/lib/vault";
import { UnlockForm } from "./unlock-form";

/** Renders children only for visitors who unlocked with CASE_PASSWORD. */
export async function Vault({ project, slug, expired, children }: { project: string; slug: string; expired?: boolean; children: React.ReactNode }) {
  if (await isUnlocked()) return <>{children}</>;
  return (
    <section className="vault wrap">
      <div className="vcard">
        <div className="vlock" aria-hidden="true">🔒</div>
        <div className="lab">Full version · real screens</div>
        <h1>The unblurred <em>{project}.</em></h1>
        {expired && <p className="verr" role="alert">That link has expired. Pop your email in again for a fresh one.</p>}
        <p className="body">This version shows the real product, shared with ZingHR&apos;s permission. Leave your email and I&apos;ll send you a personal link to it.</p>
        <UnlockForm project={project} slug={slug} />
      </div>
    </section>
  );
}

/** Image served from /private through the gated route, never from /public. */
export function VaultImage({ slug, file, alt }: { slug: string; file: string; alt: string }) {
  // eslint-disable-next-line @next/next/no-img-element
  return <img className="vimg" src={`/api/vault/${slug}/${file}`} alt={alt} loading="lazy" />;
}
