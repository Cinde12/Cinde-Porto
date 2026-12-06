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
  visible: { opacity: 1, y: 0, transition: { duration: .7, ease: [.22, 1, .36, 1] } }
};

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
          <a href="#" className="text-[19px] font-black tracking-[-.07em]">CINDE<span className="text-white/55">Â®</span></a>
          <nav className="hidden items-center gap-9 md:flex">
            {nav.map(([label, href]) => <a key={href} href={href} className="text-[11px] font-semibold tracking-wide text-white/75 transition hover:text-white">{label}</a>)}
          </nav>
          <a href="#contact" className="hidden rounded-full bg-black px-5 py-3 text-[10px] font-bold tracking-wide transition hover:bg-white hover:text-black md:block">LET&apos;S TALK <ArrowUpRight className="ml-2 inline" size={13}/></a>
          <button className="md:hidden" aria-label="Toggle navigation" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X/> : <Menu/>}</button>
        </div>
        {menuOpen && <nav className="absolute left-0 right-0 top-[82px] z-50 flex flex-col gap-5 bg-black px-6 py-6 md:hidden">{nav.map(([label, href]) => <a key={href} href={href} onClick={() => setMenuOpen(false)}>{label}</a>)}<a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a></nav>}
      </header>

      <div className="container-wide relative z-10 grid min-h-[690px] grid-cols-1 items-center gap-5 pb-16 pt-10 lg:grid-cols-[190px_minmax(0,1fr)_190px]">
        <motion.aside initial="hidden" animate="visible" variants={reveal} className="order-2 grid grid-cols-3 gap-3 lg:order-1 lg:block lg:space-y-8">
          <div><p className="text-3xl font-black tracking-[-.07em] sm:text-4xl">03<span className="text-white/45">+</span></p><p className="mt-1 text-[9px] uppercase tracking-widest text-white/70">Focus Areas</p></div>
          <div><p className="text-3xl font-black tracking-[-.07em] sm:text-4xl">{String(projects.length).padStart(2,"0")}</p><p className="mt-1 text-[9px] uppercase tracking-widest text-white/70">Projects</p></div>
          <div><p className="text-3xl font-black tracking-[-.07em] sm:text-4xl">{String(certificates.length).padStart(2,"0")}</p><p className="mt-1 text-[9px] uppercase tracking-widest text-white/70">Certificates</p></div>
        </motion.aside>

        <div className="relative order-1 flex min-h-[480px] items-center justify-center lg:order-2 lg:min-h-[610px]">
          <div className="hero-backword absolute left-1/2 top-[47%] -translate-x-1/2 -translate-y-1/2 select-none whitespace-nowrap text-[clamp(100px,20vw,270px)] font-black leading-none tracking-[-.12em] text-black/10">CMK</div>
          <motion.div initial={{ opacity: 0, y: 35, scale: .96 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ duration: .95, ease: [.22, 1, .36, 1] }} className="profile-art relative z-10 flex h-[430px] w-[min(78vw,390px)] items-end justify-center sm:h-[510px] sm:w-[390px]">
            <div className="profile-halo absolute inset-x-1 bottom-0 top-7 rounded-[48%_48%_10%_10%] border border-white/30"/>
            <div className="profile-photo-frame absolute inset-x-0 bottom-0 top-0">
              <img src="/profile-cutout.png" alt="Foto profil Cinde mengenakan busana tradisional Jawa" className="profile-cutout h-full w-full object-contain object-bottom drop-shadow-[0_18px_35px_rgba(0,0,0,.75)] transition duration-700 hover:scale-[1.025]"/>
              
              <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between text-white">
                <div><p className="text-[8px] font-bold uppercase tracking-[.28em] text-white/75">Personal portfolio Â· 2026</p><p className="mt-1 text-lg font-black tracking-tight">CINDE MAS</p></div>
                <span className="mb-1 rounded-full border border-white/50 bg-black/15 px-3 py-2 text-[8px] font-bold uppercase tracking-widest backdrop-blur-md">Indonesia â†—</span>
              </div>
            </div>
            <div className="absolute -right-1 top-24 z-20 rotate-[7deg] rounded-full bg-[#f3e9dc] px-4 py-2 text-[9px] font-black uppercase tracking-widest text-[#171717] shadow-xl">Always learning â†—</div>
            <div className="absolute -left-1 top-32 z-20 -rotate-90 text-[9px] font-bold uppercase tracking-[.3em] text-white/70">Student / Developer</div>
          </motion.div>
          <div className="absolute bottom-5 left-1/2 z-20 w-[90%] -translate-x-1/2 text-center">
            <p className="eyebrow text-white/70">STUDENT Â· DEVELOPER Â· NETWORK ENGINEER</p>
          </div>
        </div>

        <motion.aside initial="hidden" animate="visible" variants={reveal} transition={{ delay: .15 }} className="order-3 hidden space-y-3 lg:block">
          <div className="mb-4 flex items-center justify-between"><span className="eyebrow text-white/70">Featured work</span><span className="text-[10px]">01â€”03</span></div>
          {projects.slice(0,3).map((p,i)=><a href="#projects" key={p.id} className={`featured-mini group block rounded-[20px] p-4 transition hover:-translate-x-2 ${i===0?"bg-white text-black":"border border-white/25 bg-white/10 text-white"}`}>
            <div className="flex items-center justify-between"><span className="text-[9px] uppercase tracking-widest opacity-60">{p.category}</span><ArrowUpRight size={14}/></div>
            <p className="mt-5 text-[15px] font-black leading-tight">{p.title}</p>
            <p className="mt-1 line-clamp-2 text-[10px] leading-4 opacity-60">{p.description}</p>
          </a>)}
          <a href="#projects" className="inline-flex items-center gap-2 pt-2 text-[10px] font-bold uppercase tracking-widest">All projects <MoveUpRight size={13}/></a>
        </motion.aside>
      </div>

      <div className="hero-name container-wide pointer-events-none absolute bottom-[-.08em] left-1/2 z-20 w-full -translate-x-1/2 select-none">
        <div className="flex items-end justify-between gap-4">
          <h1 className="text-[clamp(56px,11.8vw,158px)] font-black leading-[.76] tracking-[-.095em]">CINDE<br/><span className="ml-[.42em]">KALIFATUHA.</span></h1>
          <span className="mb-2 hidden text-right text-[9px] font-bold uppercase leading-5 tracking-[.22em] text-white/75 xl:block">Personal<br/>Portfolio<br/>Indonesia Â· 2026</span>
        </div>
      </div>
      <a href="#about" className="absolute bottom-8 right-8 z-30 hidden items-center gap-2 text-[9px] font-bold uppercase tracking-widest text-white/80 lg:flex">Scroll to explore <ArrowDown size={14}/></a>
    </section>

    <section id="about" className="section-pad relative">
      <div className="container-wide grid gap-12 lg:grid-cols-[.8fr_1.2fr]">
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={reveal}>
          <p className="eyebrow text-[#e50920]">01 / A LITTLE INTRO</p>
          <h2 className="mt-5 text-[clamp(58px,8vw,104px)] font-black leading-[.78] tracking-[-.09em]">NOT JUST<br/><span className="text-[#e50920]">A TITLE.</span></h2>
        </motion.div>
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={reveal} className="flex flex-col justify-end">
          <p className="max-w-3xl text-[clamp(23px,3vw,38px)] font-semibold leading-[1.2] tracking-[-.045em]">Saya Cinde Mas Kalifatuhayashad&apos;ain W.W. â€” seorang mahasiswa yang tertarik pada teknologi, pengembangan web, dan dunia jaringan komputer.</p>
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
          {[["2024 â€” NOW","Perguruan Tinggi","Nama universitas dan program studi"],["2021 â€” 2024","Sekolah Menengah Atas","Nama sekolah dan pencapaian"],["2018 â€” 2021","Sekolah Menengah Pertama","Nama sekolah"]].map(([year,title,desc],i)=><div key={year} className="group border-b border-white/20 py-7 md:border-b-0 md:border-r md:px-6 md:first:pl-0"><span className="text-[10px] font-bold tracking-widest text-[#ff5363]">{year}</span><h3 className="mt-7 text-2xl font-black tracking-tight">{title}</h3><p className="mt-3 text-xs leading-6 text-white/45">{desc}</p><span className="mt-8 block text-3xl text-white/20 transition group-hover:text-[#ff5363]">â†—</span></div>)}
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
              <span className="absolute bottom-6 right-6 flex h-12 w-12 items-center justify-center rounded-full bg-white text-black transition duration-300 group-hover:rotate-45"><ArrowUpRight size={21}/></span>
            </div>
            <div className="flex flex-wrap items-start justify-between gap-4 px-1 py-5"><div className="max-w-xl"><h3 className="text-2xl font-black tracking-tight">{p.title}</h3><p className="mt-2 text-xs leading-6 text-neutral-500">{p.description}</p><div className="mt-4 flex flex-wrap gap-2">{p.tech?.map(t=><span key={t} className="text-[9px] font-bold uppercase tracking-widest text-neutral-400">{t}</span>)}</div></div><div className="flex gap-3 text-xs font-bold">{p.demo_url&&<a href={p.demo_url} target="_blank" rel="noreferrer" className="hover:text-[#e50920]">Live demo â†—</a>}{p.repo_url&&<a href={p.repo_url} target="_blank" rel="noreferrer" className="hover:text-[#e50920]">Source â†—</a>}</div></div>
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
      {activeCertificate&&<div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-5" onClick={()=>setActiveCertificate(null)}><div className="w-full max-w-2xl rounded-3xl bg-[#f4f2ef] p-6" onClick={e=>e.stopPropagation()}><div className="flex items-center justify-between"><p className="eyebrow text-[#e50920]">CERTIFICATE DETAIL</p><button onClick={()=>setActiveCertificate(null)} aria-label="Close"><X/></button></div><h3 className="mt-5 text-2xl font-black">{activeCertificate.title}</h3><p className="mt-1 text-xs text-neutral-500">{activeCertificate.issuer} Â· {activeCertificate.issued_at}</p>{activeCertificate.image_url&&<img src={activeCertificate.image_url} alt={activeCertificate.title} className="mt-5 max-h-[60vh] w-full object-contain"/>}{activeCertificate.credential_url&&<a className="mt-5 inline-block text-xs font-bold text-[#e50920]" href={activeCertificate.credential_url} target="_blank" rel="noreferrer">Verify credential â†—</a>}</div></div>}
    </section>

    <footer id="contact" className="relative overflow-hidden bg-[#e50920] py-20 text-white sm:py-28">
      <div className="footer-type absolute -bottom-10 -left-5 select-none text-[clamp(100px,22vw,290px)] font-black leading-none tracking-[-.12em] text-black/10">HELLO.</div>
      <div className="container-wide relative z-10">
        <p className="eyebrow text-white/65">05 / YOUR TURN</p>
        <div className="mt-7 flex flex-wrap items-end justify-between gap-10"><h2 className="text-[clamp(65px,12vw,150px)] font-black leading-[.75] tracking-[-.1em]">LET&apos;S<br/>CONNECT<span className="text-black/30">.</span></h2><div className="max-w-sm"><p className="text-sm leading-7 text-white/80">Punya ide, projek, atau kesempatan kolaborasi? Saya terbuka untuk ngobrol dan belajar hal baru bersama.</p><a href="mailto:hello@example.com" className="mt-6 inline-flex items-center gap-3 rounded-full bg-black px-6 py-4 text-xs font-bold transition hover:bg-white hover:text-black">SAY HELLO <ArrowUpRight size={16}/></a><p className="mt-3 text-[9px] text-white/55">Ganti email contoh dengan alamat email aktif kamu.</p></div></div>
        <div className="mt-20 flex flex-wrap items-center justify-between gap-5 border-t border-white/30 pt-6"><span className="text-[10px] font-black tracking-wide">CINDE MAS KALIFATUHAYASHAD&apos;AIN W.W.</span><div className="flex gap-3"><a aria-label="GitHub" href="https://github.com" target="_blank" rel="noreferrer" className="rounded-full border border-white/40 p-3 transition hover:bg-white hover:text-black"><Github size={16}/></a><a aria-label="Instagram" href="https://instagram.com" target="_blank" rel="noreferrer" className="rounded-full border border-white/40 p-3 transition hover:bg-white hover:text-black"><Instagram size={16}/></a><a aria-label="LinkedIn" href="https://linkedin.com" target="_blank" rel="noreferrer" className="rounded-full border border-white/40 p-3 transition hover:bg-white hover:text-black"><Linkedin size={16}/></a><a aria-label="Email" href="mailto:hello@example.com" className="rounded-full border border-white/40 p-3 transition hover:bg-white hover:text-black"><Mail size={16}/></a></div><span className="text-[9px] uppercase tracking-widest text-white/60">Â© 2026 Â· Made to evolve</span></div>
      </div>
    </footer>
  </main>;
}

