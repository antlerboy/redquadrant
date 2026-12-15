import { CaseLinks, PracticeCases } from '../practice-evidence/PracticeCases';
import Link from 'next/link';
import {RelatedCases} from '../governance/RelatedCases';
import {familyNames,enquiryFor,providerFor,sourceLabel,relatedTarget,type ConsultingOffer as Offer} from '../consulting-offers';
import {PublishedOfferTerms,NativeServiceTools} from './PublishedOfferTerms';
import {EnquiryBrief} from '../service-change/EnquiryBrief';
import styles from './ConsultingOffer.module.css';
function List({items}:{items:string[]}){return <ul>{items.map(text=><li key={text}>{text}</li>)}</ul>;}
export function ConsultingOfferPage({page}:{page:Offer}){
  const enquiry=enquiryFor(page),provider=providerFor(page);
  const hasExample = ['day-opportunities-commissioning-review', 'commissioning-operating-model', 'adult-social-care-market-position', 'commissioning-specification-co-design'].includes(page.slug);
  const schema={'@context':'https://schema.org','@type':'Service',name:page.h1,description:page.answer,url:'https://redquadrant.com'+page.canonicalPath,provider:{'@type':'Organization',name:provider.name,url:provider.url}};
  return <article className={'site-frame '+styles.page}>
    <nav aria-label='Breadcrumb'><Link href='/services/'>Services</Link><span aria-hidden='true'> / </span><Link href='/services/find-what-you-need/'>Find support</Link></nav>
    <p className={styles.family}>{familyNames[page.family]}</p><h1>{page.h1}</h1>
    <p className={styles.lead}>{page.answer}</p><p><strong>For:</strong> {page.audience}</p>
    <p><a className='rq-button' href={enquiry.href}>{enquiry.label}</a></p>
    {(page.slug==='governance-and-judgement'||page.slug==='board-effectiveness-through-live-work')&&<p><Link href="/governance/">Independent board reviews and governance case studies</Link></p>}
    <PublishedOfferTerms page={page}/>
    <section><h2>When this work is useful</h2><p>{page.trigger}</p><List items={page.symptoms}/></section>
    <section><h2>The initial commission</h2><List items={page.initialWork}/></section>
    <section><h2>What you receive</h2><List items={page.outputs}/></section>
    <section><h2>What you can decide</h2><p>{page.decision}</p></section>
    <section><h2>What your organisation contributes</h2><List items={page.clientContribution}/></section>
    <section><h2>The full engagement</h2><p>{page.engagement}</p></section>
    <section><h2>What follows if needed</h2><p>{page.followOn}</p></section>
    <section><h2>Our approach and related work</h2><p>{page.proof.text}</p><ul>{page.proof.sourceUrls.map(url=><li key={url}><a href={url}>{sourceLabel(url)}</a></li>)}</ul></section>
    {hasExample ? <CaseLinks path={page.canonicalPath} /> : <PracticeCases path={page.canonicalPath} />}
    <RelatedCases slug={page.slug}/>
    <NativeServiceTools page={page}/>
    <EnquiryBrief title={page.h1} contact={enquiry.email} sourceUrl={'https://redquadrant.com'+page.canonicalPath}/>
    <section><h2>Discuss scope and the buying route</h2><p>We agree the scope, fee, dates, and responsibilities before work begins.</p><p><a href={enquiry.href}>{enquiry.label}</a></p>{page.id!=='t07'&&<p>RedQuadrant is listed on <a href='https://www.espo.org/consultancy-services-664-25.html'>ESPO Consultancy Services 664_25</a>. Confirm the relevant category, supplier scope, and call-off requirements for your purchase. <Link href='/frameworks/'>Review procurement guidance</Link>.</p>}{page.id==='t07'&&<p>The Public Service Transformation Academy leads this learning offer. Confirm its contracting and procurement arrangements separately.</p>}</section>
    <section><h2>Questions before commissioning</h2>{page.faqs.map(f=><div className={styles.faq} key={f.question}><h3>{f.question}</h3><p>{f.answer}</p></div>)}</section>
    <section><h2>Related services</h2><ul>{page.relatedSlugs.map(slug=>{const target=relatedTarget(slug);return target?<li key={slug}><Link href={target.canonicalPath}>{target.h1}</Link></li>:null;})}</ul></section>
    <script type='application/ld+json' dangerouslySetInnerHTML={{__html:JSON.stringify(schema).replace(/</g,String.fromCharCode(92)+'u003c')}}/>
  </article>;
}
