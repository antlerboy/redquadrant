import {consultingOffers} from './consulting-offers';
import evidence from "../content/practice-evidence.json";
import insights from "./insights-data.json";
import type { MetadataRoute } from "next";
import { buyerOffers } from "./buyer-offers";
import { serviceChangeOffers } from "./service-change/offers";
export const dynamic="force-static";
function previousSitemap():MetadataRoute.Sitemap { return [...["/", "/prevention/", "/total-place/", "/toolshed/", "/newsletter/", "/housing/", "/libraries/", "/service-review/", "/customer-focus/", "/leadership-360/","/system-leadership/", "/commissioning/", "/making-change-happen/", "/joinus/", "/methodology/", "/organisation-design/", "/carbonreductionplan/", "/training-and-development/", "/adult-social-care/", "/frameworks/", "/childrens-social-care/", "/designrichpictures/", "/governance/", "/transformation-and-change/", "/digital/", "/customer-led-transformation/", "/place-based-public-services/", "/people/", "/services/", "/equality-diversity-inclusion/", "/lgrhub/", "/design/rich-pictures/", "/methods/culture-and-change/"],"/systems-change/","/relational-commissioning/","/our-story/","/resource-optimisation/","/news/","/insights/",...insights.map(i=>`/insights/${i.slug}/`),"/insights/government-transformation/",...buyerOffers.map(o=>`/offers/${o.slug}/`),"/practice-evidence/",...evidence.records.map(record=>`/practice-evidence/${record.slug}/`),"/design/visual-inquiry/","/service-change/",...serviceChangeOffers.map(o=>`/service-change/${o.slug}/`)].map(path=>({url:`https://redquadrant.com${path}`})); }

export default function sitemap(){const entries=[...previousSitemap(),...consultingOffers.map(page=>({url:'https://redquadrant.com'+page.canonicalPath})),{url:'https://redquadrant.com/services/find-what-you-need/'}];return Array.from(new Map(entries.map(entry=>[entry.url,entry])).values());}
