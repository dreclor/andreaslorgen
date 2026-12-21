import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Header from "../components/Header";
import { formatDate, getEssay, getEssays } from "@/lib/essays";

export const dynamicParams = false;

export function generateStaticParams() {
  return getEssays().map((e) => ({ slug: e.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const essay = await getEssay(slug);
  return { title: essay ? `${essay.title} · Andreas Lorgen` : "Andreas Lorgen" };
}

export default async function EssayPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const essay = await getEssay(slug);
  if (!essay) notFound();

  return (
    <>
      <Header />
      <div className="essay-crumb">
        <Link href="/">&larr; back to Andreas&apos;s profile</Link>
      </div>
      <article className="essay">
        <h1>{essay.title}</h1>
        <p className="essay-meta">
          {formatDate(essay.date)} &middot; by{" "}
          <Link href="/">Andreas Lorgen</Link>
        </p>
        <div className="essay-body" dangerouslySetInnerHTML={{ __html: essay.html }} />
        {essay.thanks && (
          <p className="essay-thanks">
            <b>Thanks</b> to {essay.thanks} for reading drafts of this.
          </p>
        )}
      </article>
      <footer className="site-footer">
        <Link href="/">andreaslorgen.com</Link> |{" "}
        <a href="mailto:aclorgen@gmail.com">Contact</a>
      </footer>
    </>
  );
}
