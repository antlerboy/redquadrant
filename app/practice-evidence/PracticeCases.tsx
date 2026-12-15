import Link from "next/link";
import { casePath, casesForPath } from "./cases";
import styles from "./practice.module.css";

export function CaseLinks({ path }: { path: string }) {
  const examples = casesForPath(path);
  if (!examples.length) return null;
  return (
    <div className={styles.compact}>
      <p>{examples.length === 1 ? "Case study" : "Case studies"}</p>
      <ul>{examples.map(item => <li key={item.slug}><Link href={casePath(item)}>{item.title}</Link></li>)}</ul>
    </div>
  );
}

export function PracticeCases({ path }: { path: string }) {
  const examples = casesForPath(path);
  if (!examples.length) return null;
  return (
    <section className={styles.examples} aria-labelledby="service-examples">
      <h2 id="service-examples">{examples.length === 1 ? "Case study" : "Case studies"}</h2>
      {examples.map(item => (
        <article key={item.slug}>
          <h3><Link href={casePath(item)}>{item.title}</Link></h3>
          <p>{item.brief}</p>
        </article>
      ))}
      <Link href="/practice-evidence/">Browse all case studies</Link>
    </section>
  );
}
