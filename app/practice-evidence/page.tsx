import Link from "next/link";
import { groups, records, casePath } from "./cases";
import styles from "./practice.module.css";

export const metadata = {
  title: "Evidence from practice",
  description: "RedQuadrant case studies and published reports on commissioning, public services, organisational change, and governance.",
  alternates: { canonical: "/practice-evidence/" },
};

export default function EvidenceIndex() {
  return (
    <article className={`site-frame offer-page ${styles.index}`}>
      <h1>Evidence from practice</h1>
      <p className="offer-lead">What clients asked us to do, what we found, and what happened afterwards. Where a council, government department, or partner has published the work, you can read the original report alongside the case study.</p>
      <nav aria-label="Case studies by subject" className={styles.topics}>
        <ul>
          {groups.map(group => <li key={group.id}><a href={`#${group.id}`}>{group.title}</a></li>)}
          <li><Link href="/governance/">Board effectiveness and governance</Link></li>
        </ul>
      </nav>
      {groups.map(group => (
        <section key={group.id} aria-labelledby={group.id}>
          <h2 id={group.id}>{group.title}</h2>
          <div className={styles.list}>
            {records.filter(item => item.group === group.id).map(item => (
              <article key={item.slug}>
                <h3><Link href={casePath(item)}>{item.title}</Link></h3>
                <p>{item.brief}</p>
              </article>
            ))}
          </div>
        </section>
      ))}
      <section>
        <h2>Board effectiveness and governance</h2>
        <p><Link href="/governance/">Read the case studies and published reports</Link> on independent board reviews, council-owned companies, partnerships, and oversight of public services.</p>
      </section>
      <section>
        <h2>Working with the evidence</h2>
        <p><a href="/downloads/practice-evidence-working-note.txt" download>Download the case working note</a> or <a href="/records/practice-evidence.json">read the structured service case records</a>. You can reuse the working note. Individual sources have their own permissions.</p>
        <p><Link href="/service-change/">Discuss service change support</Link> · <a href="mailto:operations@redquadrant.com?subject=Practice%20evidence%20correction">Send a correction or later evidence</a></p>
      </section>
    </article>
  );
}
