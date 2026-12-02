import Link from 'next/link';
import {buyerOffers} from '../buyer-offers';
import {serviceChangeOffers} from '../service-change/offers';
import terms from '../../content/consulting-offers/published-terms.json';
import type {ConsultingOffer} from '../consulting-offers';
export function PublishedOfferTerms({page}:{page:ConsultingOffer}){
  const buyer=buyerOffers.find(p=>p.slug===page.slug);
  const service=serviceChangeOffers.find(p=>p.slug===page.slug);
  if(buyer)return <section aria-labelledby='starting-point-title'>
    <h2 id='starting-point-title'>{buyer.entryTitle}{page.id==='t01'?' – a separate entry offer':''}</h2>
    <p className='offer-lead'>{buyer.entryFee}</p><p>{buyer.entryScope}</p>
    <p>Guide fees assume remote preparation and one UK working session. Travel and venue costs are agreed separately. We confirm the total price and deliverables before you commission work.</p>
    {page.id==='t01'&&<p>This work-and-capacity entry offer is separate from transformation delivery design. Confirm team coverage, workshop arrangements, travel, and implementation in the written proposal. The guide fee does not price the mandate-design commission described here.</p>}
    <p><Link href={buyer.entryUrl}>{buyer.entryLabel}</Link></p>
  </section>;
  if(service)return <section aria-labelledby='project-scope-title'><h2 id='project-scope-title'>Project scope</h2>{service.sections.map(([heading,text])=><div key={heading}><h3>{heading}</h3><p>{text}</p></div>)}</section>;
  if(page.id==='t08'||page.id==='t09'){const entry=terms[page.id];return <section aria-labelledby='scope-fees-title'><h2 id='scope-fees-title'>{entry.heading}</h2><p>{entry.text}</p></section>;}
  return null;
}
export function NativeServiceTools({page}:{page:ConsultingOffer}){
  const service=serviceChangeOffers.find(p=>p.slug===page.slug);
  if(service)return <>
    <section><h2>Sample project document</h2><p><a href={'/downloads/'+service.slug+'-sample-outline.txt'} download>Download the project document outline</a>.</p><p><Link href='/practice-evidence/' prefetch={false}>Read sourced accounts of related work</Link>.</p></section>
    <p><a href={service.related}>{service.relatedLabel}</a></p>
  </>;
  if(page.id==='t02')return <section><h2>Service change support</h2>{serviceChangeOffers.map(offer=><div key={offer.slug}><h3><Link href={'/service-change/'+offer.slug+'/'}>{offer.title}</Link></h3><p>{offer.summary}</p><p>{offer.sections[1][1]}</p></div>)}</section>;
  return null;
}
