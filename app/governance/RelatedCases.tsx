import Link from "next/link";
import { casesForService, type GovernanceCase } from "./cases";
import styles from "./experience.module.css";

export function PublicationLinks({ item }: { item: GovernanceCase }) {
  if (!item.sources.length) return null;
  return (
    <ul className={styles.sources} aria-label={`Publications for ${item.client}`}>
      {item.sources.map(source => <li key={source.href}><a href={source.href}>{source.label}</a></li>)}
    </ul>
  );
}

export function RelatedCases({ slug }: { slug: string }) {
  const cases = casesForService(slug);
  if (!cases.length) return null;
  return (
    <section aria-labelledby="governance-cases">
      <h2 id="governance-cases">Related case studies</h2>
      {cases.map(item => (
        <article key={item.id} className={styles.example}>
          <h3>{item.client}</h3>
          <p><Link href={`/governance/#${item.id}`}>{item.title}</Link></p>
          <p>{item.brief}</p>
          <PublicationLinks item={item} />
        </article>
      ))}
      <p><Link href="/governance/">All board effectiveness and governance case studies</Link></p>
    </section>
  );
}
