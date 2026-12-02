import {notFound} from 'next/navigation';
import {consultingOffers,offerByCanonical,metadataForOffer} from '../../consulting-offers';
import {ConsultingOfferPage} from '../../_components/ConsultingOffer';
type Props={params:Promise<{slug:string}>};
export const dynamicParams=false;
export function generateStaticParams(){return consultingOffers.filter(p=>p.canonicalPath.startsWith('/offers/')).map(p=>({slug:p.canonicalPath.split('/').filter(Boolean).at(-1)!}));}
export async function generateMetadata({params}:Props){const {slug}=await params;const page=offerByCanonical('/offers/'+slug+'/');return page?metadataForOffer(page):{};}
export default async function Page({params}:Props){const {slug}=await params;const page=offerByCanonical('/offers/'+slug+'/');if(!page)notFound();return <ConsultingOfferPage page={page}/>;}
