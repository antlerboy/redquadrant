import type { Metadata } from 'next';
import { consultingOffers } from '../content/consulting-offers';
import publishedTerms from '../content/consulting-offers/published-terms.json';
import { serviceChangeOffers } from './service-change/offers';
export { consultingOffers };
export type ConsultingOffer = (typeof consultingOffers)[number];
const preservedLiveTargets:Record<string,{h1:string;canonicalPath:string}>={'resource-optimisation':{h1:'Resource Optimisation',canonicalPath:'/resource-optimisation/'}};
export function relatedTarget(slug:string){return consultingOffers.find(p=>p.slug===slug)||preservedLiveTargets[slug];}
export const familyNames: Record<string,string> = {
  commissioning:'Commissioning, social care, and public value',
  governance:'Governance, boards, and difficult judgement',
  transformation:'Transformation under pressure',
};
export function offerByCanonical(canonical:string) {return consultingOffers.find(p=>p.canonicalPath===canonical);}
export function metadataForOffer(page:ConsultingOffer):Metadata {
  const url='https://redquadrant.com'+page.canonicalPath;
  return {title:{absolute:page.title},description:page.description,alternates:{canonical:url},
    robots:{index:true,follow:true,googleBot:{index:true,follow:true}},
    openGraph:{type:'website',title:page.title,description:page.description,url}};
}
export function enquiryFor(page:ConsultingOffer){
  const native=serviceChangeOffers.find(p=>p.slug===page.slug);
  const email=page.id==='t07'?'david.mason@publicservicetransformation.org':native?.contact||(page.id==='t08'||page.id==='t09'?publishedTerms[page.id].contactHref.slice('mailto:'.length).split('?')[0]:'benjamin.taylor@redquadrant.com');
  const body=['About this service: https://redquadrant.com'+page.canonicalPath,'','The decision we need to make:','','The service or work affected:','','The decision date and current stage:','','The sponsor and relevant decision owners:','','Evidence or previous work available:','','Please keep personal case records and confidential provider material out of this initial email.'].join(String.fromCharCode(10));
  const revised=new Set(['c02','c04','c10','c29','g08','t06','t25']);
  const label=page.id==='t07'?'Discuss a sponsored team with the PSTA':revised.has(page.id)?'Discuss the decision and scope with RedQuadrant':page.id==='t08'||page.id==='t09'?publishedTerms[page.id].contactLabel:'Discuss this work with Benjamin';
  return {email,href:'mailto:'+email+'?subject='+encodeURIComponent(page.h1)+'&body='+encodeURIComponent(body),label};
}
export function providerFor(page:ConsultingOffer){return page.id==='t07'?{name:'the Public Service Transformation Academy',url:'https://publicservicetransformation.org/'}:{name:'RedQuadrant',url:'https://redquadrant.com/'};}
export function sourceLabel(url:string){
  const source=new URL(url);
  const referenceNames:Record<string,string>={
  "/commissioning/": "RedQuadrant: commissioning capability",
  "/relational-commissioning/": "RedQuadrant: relational commissioning",
  "/system-leadership/": "RedQuadrant: system leadership",
  "/resource-optimisation/": "RedQuadrant: Resource Optimisation",
  "/lgrhub/": "RedQuadrant: LGR hub",
  "/practice-evidence/": "RedQuadrant: evidence from practice",
  "/service-change/ai-enabled-service-change/": "RedQuadrant: AI-enabled service change",
  "/publications/major-report/state-care/2025-2026/asc": "CQC State of Care 2025/26: adult social care",
  "/publications/major-report/state-care/2025-2026/asc/fragmentation": "CQC: fragmentation in community adult social care",
  "/publications/major-report/state-care/2025-2026/asc/pressures": "CQC: pressures on the adult social care market",
  "/reports/local-government-financial-sustainability-2025/": "NAO: local government financial sustainability",
  "/government/publications/neighbourhood-health-framework/neighbourhood-health-framework": "Neighbourhood Health Framework",
  "/guidance/local-government-reorganisation-list-of-programme-announcements": "MHCLG: current LGR programme announcements",
  "/government/publications/the-magenta-book/magenta-book-central-government-guidance-on-evaluation-html": "HM Treasury: Magenta Book 2026",
  "/government/publications/ai-playbook-for-the-uk-government/artificial-intelligence-playbook-for-the-uk-government-html": "Government AI Playbook",
  "/government/publications/care-act-statutory-guidance/care-and-support-statutory-guidance": "Care and Support Statutory Guidance: England"
};
  if(referenceNames[source.pathname])return referenceNames[source.pathname];
  const known=consultingOffers.find(p=>p.canonicalPath===source.pathname);
  if(known)return known.h1;
  const leaf=source.pathname.split('/').filter(Boolean).at(-1)||source.hostname;
  return leaf.replace(/[-_]/g,' ').replace(/^./,c=>c.toUpperCase())+' – '+source.hostname;
}
