import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Header from "../components/Header";
import LockedEssay from "../components/LockedEssay";
import { formatDate, getEssay, getEssays } from "@/lib/essays";
import { getLockedEssay, getLockedSlugs } from "@/lib/locked";

export const dynamicParams = false;

export function generateStaticParams() {
  const slugs = new Set([...getEssays().map((e) => e.slug), ...getLockedSlugs()]);
  return [...slugs].map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  if (getLockedEssay(slug)) {
    return {
      title: "Private essay · Andreas Lorgen",
      robots: { index: false, follow: false },
    };
  }
  const essay = await getEssay(slug);
  return { title: essay ? `${essay.title} · Andreas Lorgen` : "Andreas Lorgen" };
}

export default async function EssayPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const locked = getLockedEssay(slug);
  const essay = locked ? null : await getEssay(slug);
  if (!locked && !essay) notFound();

  return (
    <>
      <Header />
      <div className="essay-crumb">
        <Link href="/">&larr; back to my profile</Link>
      </div>
      {locked ? (
        <LockedEssay essay={locked} />
      ) : (
        essay && (
          <article className="essay">
            <h1>{essay.title}</h1>
            <p className="essay-meta">
              {formatDate(essay.date)} &middot; by <Link href="/">Andreas Lorgen</Link>
            </p>
            <div className="essay-body" dangerouslySetInnerHTML={{ __html: essay.html }} />
            {essay.thanks && (
              <p className="essay-thanks">
                <b>Thanks</b> to {essay.thanks} for reading drafts of this.
              </p>
            )}
          </article>
        )
      )}
      <footer className="site-footer">
        <Link href="/">andreaslorgen.com</Link> |{" "}
        <a href="mailto:aclorgen@gmail.com">Contact</a>
      </footer>
    </>
  );
}
