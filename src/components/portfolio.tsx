"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowDown, ArrowUpRight, Github, Instagram, Linkedin, Menu, X, Mail,
  ExternalLink, Network, Code2, GraduationCap, Award, Sparkles, MoveUpRight
} from "lucide-react";
import type { Certificate, Project } from "@/lib/data";

const reveal = {
  hidden: { opacity: 0, y: 34 },
  visible: { opacity: 1, y: 0, transition: { duration: .7, ease: [.22, 1, .36, 1] as const } }
};

function ProjectCollage({ images, title }: { images: string[]; title: string }) { if (!images || images.length === 0) return null; if (images.length === 1) return <img src={images[0]} alt={title} className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]" />; if (images.length === 2) return <div className="grid h-full w-full grid-cols-2 gap-1.5 bg-black/40">{images.slice(0, 2).map((src, i) => <img key={i} src={src} alt={title} className="h-full w-full object-cover" />)}</div>; if (images.length === 3) return <div className="grid h-full w-full grid-cols-3 gap-1.5 bg-black/40"><img src={images[0]} alt={title} className="col-span-2 h-full w-full object-cover" /><div className="grid grid-rows-2 gap-1.5 h-full"><img src={images[1]} alt={title} className="h-full w-full object-cover" /><img src={images[2]} alt={title} className="h-full w-full object-cover" /></div></div>; return <div className="grid h-full w-full grid-cols-2 grid-rows-2 gap-1.5 bg-black/40">{images.slice(0, 4).map((src, i) => <div key={i} className="relative h-full w-full overflow-hidden"><img src={src} alt={title} className="h-full w-full object-cover" />{i === 3 && images.length > 4 && <div className="absolute inset-0 flex items-center justify-center bg-black/70 text-sm font-bold text-[#e3c27d]">+{images.length - 4} Foto</div>}</div>)}</div>; }
export default function Portfolio({ projects, certificates }: { projects: Project[]; certificates: Certificate[] }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [filter, setFilter] = useState("Semua");
  const [activeCertificate, setActiveCertificate] = useState<Certificate | null>(null);
  const categories = useMemo(() => ["Semua", ...Array.from(new Set(projects.map(p => p.category)))], [projects]);
  const visibleProjects = projects.filter(p => filter === "Semua" || p.category === filter);
  const nav = [["About", "#about"], ["Journey", "#education"], ["Works", "#projects"], ["Awards", "#certificates"]];

  return <main className="overflow-hidden bg-[#f0efec]">
    <section className="hero-stage relative min-h-[780px] overflow-hidden bg-[#e50920] text-white">
      <div className="hero-grain absolute inset-0"/>
      <div className="hero-orbit hero-orbit-one"/>
      <div className="hero-orbit hero-orbit-two"/>
      <header className="relative z-40">
        <div className="container-wide flex h-[82px] items-center justify-between border-b border-white/20">
          <a href="#" className="text-[19px] font-black tracking-[-.07em]">CINDE<span className="text-white/55">ï¿½</span></a>
          <nav className="hidden items-center gap-9 md:flex">
            {nav.map(([label, href]) => <a key={href} href={href} className="text-[11px] font-semibold tracking-wide text-white/75 transition hover:text-white">{label}</a>)}
          </nav>
          <a href="#contact" className="hidden rounded-full bg-black px-5 py-3 text-[10px] font-bold tracking-wide transition hover:bg-white hover:text-black md:block">LET&apos;S TALK <ArrowUpRight className="ml-2 inline" size={13}/></a>
          <button className="md:hidden" aria-label="Toggle navigation" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X/> : <Menu/>}</button>
        </div>
        {menuOpen && <nav className="absolute left-0 right-0 top-[82px] z-50 flex flex-col gap-5 bg-black px-6 py-6 md:hidden">{nav.map(([label, href]) => <a key={href} href={href} onClick={() => setMenuOpen(false)}>{label}</a>)}<a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a></nav>}
      </header>

      <div className="container-wide relative z-10 grid min-h-[690px] grid-cols-1 items-center gap-5 pb-16 pt-10 lg:grid-cols-[210px_minmax(0,1fr)_230px]">
        <motion.aside initial="hidden" animate="visible" variants={reveal} className="order-2 lg:order-1 lg:self-start lg:pt-6">
          <p className="max-w-[200px] text-[13px] leading-6 text-white/75">Mahasiswa yang tertarik pada teknologi, pengembangan web, dan dunia jaringan komputer.</p>
          <div className="mt-8 border-t border-white/25 pt-5">
            <p className="text-[clamp(72px,8vw,112px)] font-black leading-[.78] tracking-[-.09em]">{String(projects.length).padStart(2,"0")}</p>
            <p className="mt-3 text-[10px] uppercase tracking-widest text-white/60">Projek</p>
          </div>
          <div className="mt-6 flex gap-7 border-t border-white/25 pt-4">
            <div><p className="text-2xl font-black tracking-tight">{String(certificates.length).padStart(2,"0")}</p><p className="mt-1 text-[9px] uppercase tracking-widest text-white/60">Sertifikat</p></div>
            <div><p className="text-2xl font-black tracking-tight">03</p><p className="mt-1 text-[9px] uppercase tracking-widest text-white/60">Fokus</p></div>
          </div>
        </motion.aside>

        <div className="relative order-1 flex min-h-[480px] items-center justify-center lg:order-2 lg:min-h-[650px]">
          <div className="hero-backword absolute left-1/2 top-[47%] -translate-x-1/2 -translate-y-1/2 select-none whitespace-nowrap text-[clamp(100px,20vw,270px)] font-black leading-none tracking-[-.12em] text-black/10">CMK</div>
          <motion.div initial={{ opacity: 0, y: 35, scale: .96 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ duration: .95, ease: [.22, 1, .36, 1] as const }} className="profile-art relative z-10 flex h-[470px] w-[min(82vw,400px)] items-end justify-center sm:h-[580px] sm:w-[400px]">
            <div className="profile-halo absolute inset-x-1 bottom-0 top-7 rounded-[48%_48%_10%_10%] border border-white/30"/>
            <div className="profile-photo-frame absolute inset-x-0 bottom-0 top-0">
              <img src="/profile-cutout-crop.png" alt="Foto profil Cinde mengenakan busana tradisional Jawa" className="profile-cutout h-full w-full object-contain object-bottom drop-shadow-[0_18px_35px_rgba(0,0,0,.75)] transition duration-700 hover:scale-[1.025]"/>
              
              
            </div>
            <div className="absolute -right-1 top-24 z-20 rotate-[7deg] rounded-full bg-[#f3e9dc] px-4 py-2 text-[9px] font-black uppercase tracking-widest text-[#171717] shadow-xl">Always learning ?</div>
            <div className="absolute -left-1 top-32 z-20 -rotate-90 text-[9px] font-bold uppercase tracking-[.3em] text-white/70">Student / Developer</div>
          </motion.div>
          
        </div>

        <motion.aside initial="hidden" animate="visible" variants={reveal} transition={{ delay: .15 }} className="order-3 hidden lg:block lg:self-start">
          <div className="mb-4 flex items-center justify-between"><span className="eyebrow text-white/70">Featured work</span><span className="text-[10px]">01&mdash;03</span></div>
          {projects[0]&&<a href="#projects" className="featured-mini group relative block overflow-hidden rounded-[20px] p-5 transition hover:-translate-x-2">
            <span className="text-[9px] uppercase tracking-widest opacity-60">{projects[0].category}</span>
            <ArrowUpRight size={18} className="absolute right-5 top-5"/>
            <p className="mt-12 text-[24px] font-black leading-[.95] tracking-[-.04em]">{projects[0].title}</p>
            <p className="mt-3 line-clamp-3 text-[11px] leading-5 opacity-65">{projects[0].description}</p>
          </a>}
          <ul className="mt-3">{projects.slice(1,3).map(p=><li key={p.id}><a href="#projects" className="group flex items-center justify-between gap-3 border-b border-white/15 py-4 transition hover:pl-2"><span><span className="block text-[9px] uppercase tracking-widest text-white/45">{p.category}</span><span className="mt-1 block text-[14px] font-black">{p.title}</span></span><ArrowUpRight size={14} className="shrink-0 text-white/50 transition group-hover:text-white"/></a></li>)}</ul>
          <a href="#projects" className="inline-flex items-center gap-2 pt-4 text-[10px] font-bold uppercase tracking-widest">All projects <MoveUpRight size={13}/></a>
        </motion.aside>
      </div>

      <div className="hero-name container-wide pointer-events-none absolute bottom-[-.08em] left-1/2 z-20 w-full -translate-x-1/2 select-none">
        <div className="flex items-end justify-between gap-4">
          <h1 className="text-[clamp(56px,11.8vw,158px)] font-black leading-[.76] tracking-[-.095em]">CINDE<br/><span className="ml-[.42em]">KALIFATUHA.</span></h1><div className="mb-3 hidden shrink-0 text-right xl:block">
            <p className="text-[9px] font-bold uppercase leading-5 tracking-[.22em] text-white/75">Student<br/>Developer<br/>Network Engineer</p>
            <a href="#about" className="pointer-events-auto mt-4 inline-flex items-center gap-2 text-[9px] font-bold uppercase tracking-widest text-white/70 hover:text-white">Scroll <ArrowDown size={13}/></a>
          </div>
          
        </div>
      </div>
      
    </section>

    <section id="about" className="section-pad relative">
      <div className="container-wide grid gap-12 lg:grid-cols-[.8fr_1.2fr]">
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={reveal}>
          <p className="eyebrow text-[#e50920]">01 / A LITTLE INTRO</p>
          <h2 className="mt-5 text-[clamp(58px,8vw,104px)] font-black leading-[.78] tracking-[-.09em]">NOT JUST<br/><span className="text-[#e50920]">A TITLE.</span></h2>
        </motion.div>
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={reveal} className="flex flex-col justify-end">
          <p className="max-w-3xl text-[clamp(23px,3vw,38px)] font-semibold leading-[1.2] tracking-[-.045em]">Saya Cinde Mas Kalifatuhayashad&apos;ain W.W. ï¿½ seorang mahasiswa yang tertarik pada teknologi, pengembangan web, dan dunia jaringan komputer.</p>
          <div className="mt-8 flex flex-wrap items-center gap-3 text-xs text-neutral-500"><span className="rounded-full border border-black/15 px-4 py-2">Curious by nature</span><span className="rounded-full border border-black/15 px-4 py-2">Builder mindset</span><span className="rounded-full border border-black/15 px-4 py-2">Open to collaborate</span></div>
        </motion.div>
      </div>
      <div className="container-wide mt-20 grid gap-3 sm:grid-cols-3">
        {[[Code2,"01","Web Development","Merancang dan membangun pengalaman digital."],[Network,"02","Network Engineering","Mempelajari infrastruktur dan konektivitas jaringan."],[Sparkles,"03","Creative Learning","Eksperimen, eksplorasi, dan pengembangan diri."]].map(([Icon,num,title,desc]:any)=><motion.div key={num} initial="hidden" whileInView="visible" viewport={{once:true}} variants={reveal} className="group border-t border-black/20 py-6 transition hover:border-[#e50920]"><div className="flex items-center justify-between"><Icon size={22}/><span className="text-[10px] text-neutral-400">{num}</span></div><h3 className="mt-9 text-xl font-black tracking-tight">{title}</h3><p className="mt-2 max-w-xs text-xs leading-6 text-neutral-500">{desc}</p></motion.div>)}
      </div>
    </section>

    <section id="education" className="dark-panel section-pad relative overflow-hidden">
      <div className="absolute -right-20 top-0 select-none text-[300px] font-black leading-none tracking-[-.12em] text-white/[.025]">02</div>
      <div className="container-wide relative">
        <div className="flex flex-wrap items-end justify-between gap-5"><div><p className="eyebrow text-[#ff5363]">02 / THE JOURNEY</p><h2 className="mt-4 text-[clamp(52px,8vw,100px)] font-black leading-[.8] tracking-[-.09em]">EDUCA<br/>TION<span className="text-[#e50920]">.</span></h2></div><p className="max-w-xs text-xs leading-6 text-white/50">Setiap tahap adalah bagian dari proses. Riwayat pendidikan ini bisa kamu sesuaikan dengan data aslimu.</p></div>
        <div className="mt-16 grid gap-0 border-t border-white/20 md:grid-cols-3">
          {[["2025 ï¿½ NOW","Perguruan Tinggi","Universitas Amikom Yogyakarta Program Studi Informatika"],["2022 ï¿½ 2025","Sekolah Menengah Atas","SMK Negeri 1 Klaten Jurusan Teknik Jaringan Komputer dan Telekomunikasi"],["2019 ï¿½ 2022","Sekolah Menengah Pertama","MTS Negeri 5 Klaten"]].map(([year,title,desc],i)=><div key={year} className="group border-b border-white/20 py-7 md:border-b-0 md:border-r md:px-6 md:first:pl-0"><span className="text-[10px] font-bold tracking-widest text-[#ff5363]">{year}</span><h3 className="mt-7 text-2xl font-black tracking-tight">{title}</h3><p className="mt-3 text-xs leading-6 text-white/45">{desc}</p><span className="mt-8 block text-3xl text-white/20 transition group-hover:text-[#ff5363]">?</span></div>)}
        </div>
        <p className="mt-4 text-[10px] text-white/35">* Informasi pendidikan masih berupa placeholder.</p>
      </div>
    </section>

    <section id="projects" className="section-pad">
      <div className="container-wide">
        <div className="flex flex-wrap items-end justify-between gap-6"><div><p className="eyebrow text-[#e50920]">03 / THINGS I&apos;VE BUILT</p><h2 className="mt-4 text-[clamp(52px,8vw,100px)] font-black leading-[.8] tracking-[-.09em]">SELECTED<br/>WORKS<span className="text-[#e50920]">.</span></h2></div><p className="max-w-xs text-xs leading-6 text-neutral-500">Ide yang berubah menjadi eksperimen, pengalaman, dan karya. Pilih kategori untuk menjelajahi projek.</p></div>
        <div className="mt-10 flex flex-wrap gap-2">{categories.map(c=><button key={c} onClick={()=>setFilter(c)} className={`rounded-full px-4 py-2 text-[10px] font-bold uppercase tracking-wider transition ${filter===c?"bg-[#e50920] text-white":"border border-black/15 hover:border-black"}`}>{c}</button>)}</div>
        <div className="mt-8 grid gap-5 md:grid-cols-2">
          {visibleProjects.map((p,i)=><motion.article key={p.id} initial="hidden" whileInView="visible" viewport={{once:true}} variants={reveal} className={`project-card group relative overflow-hidden rounded-[26px] ${i===0?"md:col-span-2":""}`}>
            <div className={`project-visual relative flex ${i===0?"min-h-[360px] md:min-h-[470px]":"min-h-[330px]"} items-end overflow-hidden bg-[#e50920] p-7 text-white`}>
              {p.image_url ? <img src={p.image_url} alt={p.title} className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105"/> : <><div className="project-lines absolute inset-0"/><div className="absolute -right-12 -top-16 h-[340px] w-[340px] rounded-full border border-white/30 transition duration-700 group-hover:scale-110"/><div className="absolute -right-2 top-0 h-[250px] w-[250px] rounded-full border border-white/25"/><span className="relative z-10 max-w-[80%] text-[clamp(50px,9vw,112px)] font-black leading-[.8] tracking-[-.09em]">{p.title}</span></>}
              <span className="absolute right-6 top-6 rounded-full border border-white/40 px-4 py-2 text-[9px] uppercase tracking-widest">{p.category}</span>
              {(p.demo_url||p.repo_url)&&<a href={p.demo_url||p.repo_url||"#"} target="_blank" rel="noreferrer" aria-label={`Buka ${p.title}`} className="absolute bottom-6 right-6 z-20 flex h-12 w-12 items-center justify-center rounded-full bg-white text-black transition duration-300 group-hover:rotate-45"><ArrowUpRight size={21}/></a>}
            </div>
            <div className="flex flex-wrap items-start justify-between gap-4 px-1 py-5"><div className="max-w-xl"><h3 className="text-2xl font-black tracking-tight">{p.title}</h3><p className="mt-2 text-xs leading-6 text-neutral-500">{p.description}</p><div className="mt-4 flex flex-wrap gap-2">{p.tech?.map(t=><span key={t} className="text-[9px] font-bold uppercase tracking-widest text-neutral-400">{t}</span>)}</div></div><div className="flex gap-3 text-xs font-bold">{p.demo_url&&<a href={p.demo_url} target="_blank" rel="noreferrer" className="hover:text-[#e50920]">Live demo ?</a>}{p.repo_url&&<a href={p.repo_url} target="_blank" rel="noreferrer" className="hover:text-[#e50920]">Source ?</a>}</div></div>
          </motion.article>)}
        </div>
      </div>
    </section>

    <section id="certificates" className="bg-[#e6e2dc] section-pad">
      <div className="container-wide">
        <div className="flex flex-wrap items-end justify-between gap-6"><div><p className="eyebrow text-[#e50920]">04 / PROOF OF PROGRESS</p><h2 className="mt-4 text-[clamp(48px,7vw,88px)] font-black leading-[.82] tracking-[-.09em]">BADGES &<br/>CERTIFICATES<span className="text-[#e50920]">.</span></h2></div><Award size={48} strokeWidth={1.1}/></div>
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {certificates.map((c,i)=><motion.button key={c.id} onClick={()=>setActiveCertificate(c)} initial="hidden" whileInView="visible" viewport={{once:true}} variants={reveal} className="certificate-card group text-left">
            <div className="relative flex aspect-[1.35/1] items-center justify-center overflow-hidden rounded-[20px] bg-[#f8f7f4] p-5 transition duration-500 group-hover:-translate-y-2 group-hover:shadow-xl">
              {c.image_url?<img src={c.image_url} alt={c.title} className="h-full w-full object-contain"/>:<div className="relative flex h-full w-full flex-col items-center justify-center border border-[#e50920]/30 p-5 text-center"><Award size={32} className="text-[#e50920]"/><p className="mt-4 text-[8px] font-bold uppercase tracking-[.3em] text-neutral-400">Certificate of achievement</p><p className="mt-3 max-w-[220px] text-lg font-black leading-tight">{c.title}</p><p className="mt-2 text-[9px] text-neutral-500">{c.issuer}</p><span className="absolute bottom-3 right-3 text-[9px] font-bold">{c.issued_at}</span></div>}
              <span className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-black text-white transition group-hover:rotate-45"><ArrowUpRight size={15}/></span>
            </div>
            <div className="flex justify-between gap-3 px-1 pt-4"><div><h3 className="text-sm font-black">{c.title}</h3><p className="mt-1 text-[10px] text-neutral-500">{c.issuer}</p></div><span className="text-[10px] text-neutral-400">{c.issued_at}</span></div>
          </motion.button>)}
        </div>
      </div>
      {activeCertificate&&<div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-5" onClick={()=>setActiveCertificate(null)}><div className="w-full max-w-2xl rounded-3xl bg-[#f4f2ef] p-6" onClick={e=>e.stopPropagation()}><div className="flex items-center justify-between"><p className="eyebrow text-[#e50920]">CERTIFICATE DETAIL</p><button onClick={()=>setActiveCertificate(null)} aria-label="Close"><X/></button></div><h3 className="mt-5 text-2xl font-black">{activeCertificate.title}</h3><p className="mt-1 text-xs text-neutral-500">{activeCertificate.issuer} ï¿½ {activeCertificate.issued_at}</p>{activeCertificate.image_url&&<img src={activeCertificate.image_url} alt={activeCertificate.title} className="mt-5 max-h-[60vh] w-full object-contain"/>}{activeCertificate.credential_url&&<a className="mt-5 inline-block text-xs font-bold text-[#e50920]" href={activeCertificate.credential_url} target="_blank" rel="noreferrer">Verify credential ?</a>}</div></div>}
    </section>

    <footer id="contact" className="relative overflow-hidden bg-[#e50920] py-20 text-white sm:py-28">
      <div className="footer-type absolute -bottom-10 -left-5 select-none text-[clamp(100px,22vw,290px)] font-black leading-none tracking-[-.12em] text-black/10">HELLO.</div>
      <div className="container-wide relative z-10">
        <p className="eyebrow text-white/65">05 / YOUR TURN</p>
        <div className="mt-7 flex flex-wrap items-end justify-between gap-10"><h2 className="text-[clamp(65px,12vw,150px)] font-black leading-[.75] tracking-[-.1em]">LET&apos;S<br/>CONNECT<span className="text-black/30">.</span></h2><div className="max-w-sm"><p className="text-sm leading-7 text-white/80">Punya ide, projek, atau kesempatan kolaborasi? Saya terbuka untuk ngobrol dan belajar hal baru bersama.</p><a href="mailto:cindecekson@gmail.com" className="mt-6 inline-flex items-center gap-3 rounded-full bg-black px-6 py-4 text-xs font-bold transition hover:bg-white hover:text-black">SAY HELLO <ArrowUpRight size={16}/></a></div></div>
        <div className="mt-20 flex flex-wrap items-center justify-between gap-5 border-t border-white/30 pt-6"><span className="text-[10px] font-black tracking-wide">CINDE MAS KALIFATUHAYASHAD&apos;AIN W.W.</span><div className="flex gap-3"><a aria-label="GitHub" href="https://github.com/Cinde12" target="_blank" rel="noreferrer" className="rounded-full border border-white/40 p-3 transition hover:bg-white hover:text-black"><Github size={16}/></a><a aria-label="Instagram" href="https://instagram.com/cndems_" target="_blank" rel="noreferrer" className="rounded-full border border-white/40 p-3 transition hover:bg-white hover:text-black"><Instagram size={16}/></a><a aria-label="LinkedIn" href="https://www.linkedin.com/in/cinde-mas-k-w-w-19a75a397" target="_blank" rel="noreferrer" className="rounded-full border border-white/40 p-3 transition hover:bg-white hover:text-black"><Linkedin size={16}/></a><a aria-label="Email" href="mailto:cindecekson@gmail.com" className="rounded-full border border-white/40 p-3 transition hover:bg-white hover:text-black"><Mail size={16}/></a></div><span className="text-[9px] uppercase tracking-widest text-white/60">ï¿½ 2026 ï¿½ Made to evolve</span></div>
      </div>
    </footer>
  </main>;
}



