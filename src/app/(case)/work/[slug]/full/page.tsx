import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CaseShell } from "@/components/case-2027/chrome";
import { Vault } from "@/components/vault/vault";
import { FULL_CASES } from "@/content/vault";

export const dynamic = "force-dynamic";

export function generateStaticParams() {
  return [];
}

export async function generateMetadata({ params }: PageProps<"/work/[slug]/full">): Promise<Metadata> {
  const c = FULL_CASES[(await params).slug];
  return { title: c ? `${c.title} (full version)` : "Not found", robots: { index: false, follow: false } };
}

export default async function FullCase({ params, searchParams }: PageProps<"/work/[slug]/full">) {
  const { slug } = await params;
  const c = FULL_CASES[slug];
  const link = (await searchParams).link;
  const notice = typeof link === "string" ? link : undefined;
  if (!c) notFound();
  const Body = c.Body;
  return (
    <CaseShell>
      <Vault project={c.title} slug={slug} notice={notice}>
        <Body />
      </Vault>
    </CaseShell>
  );
}
