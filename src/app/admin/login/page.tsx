 "use client";
import { FormEvent, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function LoginPage() {
  const [email,setEmail]=useState(""); const [password,setPassword]=useState(""); const [error,setError]=useState(""); const [loading,setLoading]=useState(false);
  const router=useRouter();
  async function submit(e:FormEvent){e.preventDefault();setLoading(true);setError("");try{const {error}=await createClient().auth.signInWithPassword({email,password});if(error)throw error;router.push("/admin");router.refresh();}catch(err){setError(err instanceof Error?err.message:"Login gagal");}finally{setLoading(false);}}
  return <main className="flex min-h-screen items-center justify-center bg-[#171717] p-5 text-white"><form onSubmit={submit} className="w-full max-w-md rounded-3xl border border-white/10 bg-white/5 p-8"><Link href="/" className="text-sm text-white/60">← Kembali ke portfolio</Link><p className="eyebrow mt-10 text-[#ff5363]">PRIVATE AREA</p><h1 className="mt-3 text-4xl font-black">ADMIN LOGIN<span className="text-[#e50920]">.</span></h1><p className="mt-3 text-sm text-white/50">Masuk untuk mengelola projek dan sertifikat.</p><label className="mt-8 block text-xs font-bold">Email</label><input required type="email" value={email} onChange={e=>setEmail(e.target.value)} className="mt-2 w-full rounded-xl border border-white/15 bg-black/30 px-4 py-3 outline-none focus:border-[#e50920]"/><label className="mt-5 block text-xs font-bold">Password</label><input required type="password" value={password} onChange={e=>setPassword(e.target.value)} className="mt-2 w-full rounded-xl border border-white/15 bg-black/30 px-4 py-3 outline-none focus:border-[#e50920]"/>{error&&<p className="mt-4 text-sm text-red-400">{error}</p>}<button disabled={loading} className="mt-7 w-full rounded-xl bg-[#e50920] py-3 text-sm font-black disabled:opacity-50">{loading?"Memproses...":"Masuk Dashboard"}</button></form></main>;
}