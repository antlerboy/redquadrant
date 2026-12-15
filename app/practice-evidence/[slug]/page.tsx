import Link from "next/link";
import { notFound } from "next/navigation";
import { groups, records } from "../cases";
import styles from "../practice.module.css";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;

export function generateStaticParams() {
  return records.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const item = records.find(record => record.slug === slug);
  return { title: item?.title, description: item?.brief, alternates: { canonical: `/practice-evidence/${slug}/` } };
}

export default async function EvidenceRecord({ params }: Props) {
  const { slug } = await params;
  const item = records.find(record => record.slug === slug);
  if (!item) notFound();
  const group = groups.find(group => group.id === item.group)!;
  return (
    <article className={`site-frame offer-page ${styles.story}`}>
      <nav aria-label="Breadcrumb">
        <Link href="/practice-evidence/">Evidence from practice</Link>
        <span aria-hidden="true"> / </span>
        <Link href={`/practice-evidence/#${group.id}`}>{group.title}</Link>
      </nav>
      <h1>{item.title}</h1>
      <p className={styles.byline}>{[item.status, item.period].filter(Boolean).join(" · ")}</p>
      <p className="offer-lead">{item.situation}</p>
      <p>{item.intervention}</p>
      <p>{item.result}</p>
      {item.limit && <p>{item.limit}</p>}
      {item.publications.length > 0 && (
        <section className={styles.sources}>
          <h2>{item.publications.length === 1 ? "Published account" : "Reports and further reading"}</h2>
          <ul>
            {item.publications.map(({ label, href }) => <li key={href}><a href={href}>{label}</a></li>)}
          </ul>
        </section>
      )}
      <p><Link href={item.related}>{item.relatedLabel}</Link> · <Link href={`/practice-evidence/#${group.id}`}>More case studies in this area</Link></p>
      <p className={styles.note}><a href="/downloads/practice-evidence-working-note.txt" download>Download the case working note</a> · <a href={`mailto:operations@redquadrant.com?subject=${encodeURIComponent(item.title)}`}>Offer a correction or follow-up</a></p>
    </article>
  );
}
