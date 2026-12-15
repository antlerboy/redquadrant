import { PracticeCases } from "../practice-evidence/PracticeCases";
import Link from "next/link";

export const metadata = {
  title: "Adult social care",
  description: "We work with councils on the support adults receive at home and in residential care, how it is arranged, and what it costs.",
  alternates: { canonical: "/adult-social-care/" },
};

export default function Page() {
  return (
    <article className="site-frame offer-page">
      <h1>Adult social care</h1>
      <p className="offer-lead">We work with councils on the support adults receive at home and in residential care, how it is arranged, and what it costs.</p>
      <p>We examined the cost of care in <Link href="/practice-evidence/sefton-cost-of-care/">Sefton</Link>, Halton, and <Link href="/practice-evidence/cheshire-east-care-fees/">Cheshire East</Link>.</p>
      <PracticeCases path="/adult-social-care/" />
      <ul>
        <li><Link href="/services#adult-social-care">Adult social care projects</Link></li>
      </ul>
      <p><a href="mailto:frank.curran@redquadrant.com">Email Frank Curran</a> about this work.</p>
      <p><Link href="/frameworks/">Procurement frameworks</Link> · <Link href="/toolshed/">RedQuadrant Tool Shed</Link></p>
    </article>
  );
}
