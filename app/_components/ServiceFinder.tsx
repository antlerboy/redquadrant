'use client';
import {useMemo,useState} from 'react';
import Link from 'next/link';
import styles from './ConsultingOffer.module.css';
type Item={slug:string;family:string;title:string;summary:string;url:string;searchText:string};
const families:Record<string,string>={commissioning:'Commissioning, social care, and public value',governance:'Governance, boards, and difficult judgement',transformation:'Transformation under pressure'};
export function ServiceFinder({items}:{items:Item[]}){
  const [query,setQuery]=useState(''),[family,setFamily]=useState('all');
  const matching=useMemo(()=>{const words=query.trim().toLowerCase().split(/\s+/).filter(Boolean);return items.filter(item=>(family==='all'||item.family===family)&&words.every(word=>item.searchText.toLowerCase().includes(word)));},[items,query,family]);
  return <div className={styles.finder}>
    <label htmlFor='support-search'>What do you need to decide or change?<input id='support-search' type='search' value={query} onChange={event=>setQuery(event.target.value)} placeholder='Search by problem, service, or decision'/></label>
    <fieldset><legend>Choose a service area</legend><label><input type='radio' name='service-area' value='all' checked={family==='all'} onChange={()=>setFamily('all')}/>All services</label>{Object.entries(families).map(([key,label])=><label key={key}><input type='radio' name='service-area' value={key} checked={family===key} onChange={()=>setFamily(key)}/>{label}</label>)}</fieldset>
    <p role='status' aria-live='polite'>{matching.length?'Select a service to see the work and next step.':'Try another search or choose a broader service area.'}</p>
    {Object.entries(families).map(([key,label])=>{const entries=matching.filter(item=>item.family===key);return entries.length?<section key={key}><h3>{label}</h3><div className={styles.grid}>{entries.map(item=><article key={item.slug}><h4><Link href={item.url}>{item.title}</Link></h4><p>{item.summary}</p></article>)}</div></section>:null;})}
  </div>;
}
