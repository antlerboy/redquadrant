import {offerByCanonical,metadataForOffer} from '../consulting-offers';
import {ConsultingOfferPage} from '../_components/ConsultingOffer';
const offer=offerByCanonical('/customer-led-transformation/')!;
export const metadata=metadataForOffer(offer);
export default function Page(){return <ConsultingOfferPage page={offer}/>;}
