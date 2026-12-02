import type {Metadata} from 'next';
import Link from 'next/link';
import {consultingOffers} from '../../consulting-offers';
import {ServiceFinder} from '../../_components/ServiceFinder';
import styles from '../../_components/ConsultingOffer.module.css';
export const metadata:Metadata={title:{absolute:'Find the support you need | RedQuadrant'},description:'Find practical support for a public-service problem or decision. Explore commissioning, governance, and transformation work, with clear scope and next steps.',alternates:{canonical:'https://redquadrant.com/services/find-what-you-need/'},robots:{index:true,follow:true,googleBot:{index:true,follow:true}}};
export default function Page(){const items=consultingOffers.map(p=>({slug:p.slug,family:p.family,title:p.h1,summary:p.intent,url:p.canonicalPath,searchText:[p.h1,p.audience,p.intent,p.trigger,p.answer,...p.symptoms,p.id==='t10'?'waiting list waiting lists backlog queue':''].join(' ')}));return <div className={'site-frame '+styles.page}><nav aria-label='Breadcrumb'><Link href='/services/'>Services</Link></nav><h1>Find the support you need</h1><p>Start with the problem you need to understand or the decision you need to make. Each service explains the initial work, what you receive, and how to take it further.</p><section><h2>Our range of services</h2><ServiceFinder items={items}/></section></div>;}
