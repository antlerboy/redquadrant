import Link from "next/link";
import { latestItems } from "../latest-data";

export function LatestPanel({ heading = "h2" }: { heading?: "h1" | "h2" }) {
  const Heading = heading;
  const ItemHeading = heading === "h1" ? "h2" : "h3";
  return (
    <section className="latest-panel" aria-labelledby="latest-heading">
      <div className="latest-panel-heading">
        <div>
          <Heading id="latest-heading">News and reading</Heading>
        </div>
        <p><Link href="/insights/">More articles and practice notes</Link></p>
      </div>
      <div className="latest-grid">
        {latestItems.map(item => (
          <article key={item.href}>
            <p className="latest-source">{item.source}</p>
            <ItemHeading><Link href={item.href}>{item.title}</Link></ItemHeading>
            <p>{item.summary}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
