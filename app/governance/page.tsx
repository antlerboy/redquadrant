import Link from "next/link";
import { caseGroups, governanceCases } from "./cases";
import { PublicationLinks } from "./RelatedCases";
import styles from "./experience.module.css";

export const metadata = {
  title: "Board effectiveness and governance reviews",
  description: "RedQuadrant case studies and published reports on independent board effectiveness reviews, council-owned companies, partnerships, and oversight of public services.",
  alternates: { canonical: "/governance/" },
};

export default function Page() {
  return (
    <article className={`site-frame ${styles.page}`}>
      <nav aria-label="Breadcrumb"><Link href="/services/">Services</Link> / Governance</nav>
      <h1>Board effectiveness and governance reviews</h1>
      <p className={styles.lead}>RedQuadrant has carried out independent board effectiveness reviews for the Office of Rail and Road, Social Work England, UK Anti-Doping, and the Health and Safety Executive. We’ve also reviewed how councils oversee their companies and how public bodies share responsibility for services.</p>
      <p><a href="mailto:benjamin.taylor@redquadrant.com">Discuss a governance review with Benjamin Taylor</a></p>
      <nav id="cases" aria-label="Case studies by subject" className={styles.contents}>
        {caseGroups.map(group => <a key={group.id} href={`#${group.id}`}>{group.label}</a>)}
      </nav>
      {caseGroups.map(group => (
        <section key={group.id} id={group.id} aria-labelledby={`heading-${group.id}`} className={styles.group}>
          <h2 id={`heading-${group.id}`}>{group.title}</h2>
          {governanceCases.filter(item => item.group === group.id).map(item => (
            <article key={item.id} id={item.id} aria-labelledby={`title-${item.id}`} className={styles.story}>
              <header>
                <p className={styles.client}>{item.client}</p>
                <h3 id={`title-${item.id}`}>{item.title}</h3>
              </header>
              <div>
                <p>{item.brief}</p>
                <p>{item.detail}</p>
                <PublicationLinks item={item} />
              </div>
            </article>
          ))}
          <a className={styles.back} href="#cases">Back to subjects</a>
        </section>
      ))}
      <section className={styles.group} aria-labelledby="contact">
        <h2 id="contact">Discuss a governance review</h2>
        <p><a href="mailto:benjamin.taylor@redquadrant.com">Email Benjamin Taylor</a> about your board or partnership. You can also see our <Link href="/frameworks/">procurement frameworks</Link>.</p>
        <p>We help boards and partnerships work out who can make a decision and what they need to know to make it well. If a board keeps receiving the same unresolved issue, we can work with members and officers on what to delegate, what to escalate, and what to record.</p>
        <ul>
          <li><Link href="/offers/governance-and-judgement/">Board and partnership working sessions</Link></li>
          <li><Link href="/system-leadership/">Decisions across organisations</Link></li>
          <li><Link href="/toolshed/">RedQuadrant Tool Shed</Link></li>
        </ul>
      </section>
    </article>
  );
}
