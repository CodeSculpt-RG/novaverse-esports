"use client";
import { useMemo,useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { articleImageUrl, blogPath, SITE_HOST } from "@/lib/seo";
type Blog={id:string;slug:string;title:string;category:string;excerpt:string;coverImageUrl:string};
const filters=[{label:"Top stories",match:[]},{label:"EWC 2026",match:["EWC 2026"]},{label:"BGMI / PUBG",match:["BGMI / PUBG"]},{label:"VALORANT",match:["VALORANT"]},{label:"Tekken 8",match:["Fighting Games"]},{label:"EA SPORTS FC",match:["Sports Esports"]},{label:"Indian teams",match:["India","Team Profile"]}];
export function BlogGrid({blogs}:{blogs:Blog[]}){const[active,setActive]=useState("Top stories");const shown=useMemo(()=>{const f=filters.find(x=>x.label===active);return !f||!f.match.length?blogs:blogs.filter(b=>f.match.includes(b.category))},[active,blogs]);return <section className="section-padding"><div className="container-base">
<div className="mb-10 flex gap-2 overflow-x-auto pb-3 [scrollbar-width:none]" role="toolbar" aria-label="Filter stories">{filters.map(f=><button type="button" key={f.label} aria-pressed={active===f.label} onClick={()=>setActive(f.label)} className={`shrink-0 rounded-full border px-4 py-2 text-[9px] font-black uppercase tracking-[.16em] transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9DFF3F]/60 ${active===f.label?"border-[#9DFF3F] bg-[#9DFF3F] text-black shadow-[0_8px_24px_rgba(157,255,63,.14)]":"border-white/10 bg-white/[.025] text-white/50 hover:border-white/25 hover:text-white"}`}>{f.label}</button>)}</div>
{shown.length?<div key={active}><div className="grid gap-5 lg:grid-cols-[1.35fr_.65fr]"><Lead blog={shown[0]} label={active}/><div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-1">{shown.slice(1,3).map(b=><Card key={b.id} blog={b} compact/>)}{shown.length===1&&<div className="flex min-h-[250px] flex-col justify-end rounded-[24px] border border-dashed border-white/10 p-6"><p className="text-[9px] font-black uppercase tracking-[.2em] text-[#9DFF3F]">Editorial desk</p><h3 className="mt-3 font-heading text-xl font-black uppercase">More reporting is on the way.</h3></div>}</div></div>{shown.length>3&&<><div className="my-12 border-b border-white/10 pb-6"><p className="mb-2 text-[9px] font-black uppercase tracking-[.25em] text-[#9DFF3F]">{active}</p><h2 className="font-heading text-3xl font-black uppercase md:text-5xl">More stories</h2></div><div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">{shown.slice(3).map(b=><Card key={b.id} blog={b}/>)}</div></>}</div>:<div className="rounded-[24px] border border-white/10 py-20 text-center text-sm text-white/45">More coverage is loading.</div>}
</div></section>}
function Art({ url, lead = false }: { url: string; lead?: boolean }) {
  const image = new URL(articleImageUrl(url) ?? "/images/services/curated-ip.png", `https://${SITE_HOST}`);
  const local = image.hostname === SITE_HOST;
  return <Image
    src={local ? image.pathname + image.search : image.href}
    alt=""
    fill
    unoptimized={!local && image.hostname !== "images.unsplash.com"}
    sizes={lead ? "(min-width: 1024px) 65vw, 100vw" : "(min-width: 1024px) 34vw, (min-width: 768px) 50vw, 100vw"}
    className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
  />;
}
function Lead({blog,label}:{blog:Blog;label:string}){return <Link href={blogPath(blog.slug)} className="group relative flex min-h-[520px] overflow-hidden rounded-[28px] border border-white/10 hover:border-[#9DFF3F]/35"><Art url={blog.coverImageUrl} lead/><div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_10%,rgba(3,6,4,.45)_50%,rgba(3,6,4,.98))]"/><div className="relative z-10 mt-auto p-7 md:p-10"><span className="rounded-full bg-[#9DFF3F] px-3 py-1.5 text-[8px] font-black uppercase text-black">{label==="Top stories"?"Cover story":"Featured"}</span><h2 className="mt-4 max-w-[20ch] font-heading text-[clamp(2rem,5vw,4rem)] font-black uppercase leading-[.93] tracking-[-.05em]">{blog.title}</h2><p className="mt-5 max-w-[680px] text-sm leading-6 text-white/58">{blog.excerpt}</p></div></Link>}
function Card({blog,compact=false}:{blog:Blog;compact?:boolean}){return <Link href={blogPath(blog.slug)} className={`group relative flex overflow-hidden rounded-[24px] border border-white/10 bg-[#0b0f0d] transition-all hover:-translate-y-1 hover:border-[#9DFF3F]/35 ${compact?"min-h-[250px]":"min-h-[390px]"}`}><Art url={blog.coverImageUrl}/><div className="absolute inset-0 bg-[linear-gradient(180deg,transparent,rgba(3,6,4,.97))]"/><div className="relative z-10 mt-auto p-6"><p className="mb-3 text-[9px] font-black uppercase tracking-[.2em] text-[#9DFF3F]">{blog.category}</p><h3 className="font-heading text-xl font-black uppercase leading-[1.02]">{blog.title}</h3><p className="mt-3 line-clamp-2 text-xs leading-5 text-white/50">{blog.excerpt}</p></div></Link>}
