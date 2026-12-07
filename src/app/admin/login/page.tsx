"use client";
import { FormEvent, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  async function submit(e: FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const { error } = await createClient().auth.signInWithPassword({ email, password });
      if (error) throw error;
      router.push("/admin");
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Login gagal. Periksa email dan password.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="adm-login">
      <form onSubmit={submit} className="adm-form" style={{ gap: 0 }}>
        <Link href="/" className="adm-link">← Kembali ke portfolio</Link>
        <h1>Masuk<span>.</span></h1>
        <p className="adm-sub">Kelola projek dan sertifikat yang tampil di website.</p>

        <label className="adm-field" style={{ marginTop: 26 }}>
          <span>Email</span>
          <input required type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} className="adm-input" />
        </label>
        <label className="adm-field" style={{ marginTop: 16 }}>
          <span>Password</span>
          <input required type="password" autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} className="adm-input" />
        </label>

        {error && <p className="adm-msg err" style={{ marginTop: 16 }} role="alert">{error}</p>}
        <button disabled={loading} className="adm-btn" style={{ marginTop: 24 }}>
          {loading ? "Memproses..." : "Masuk ke dashboard"}
        </button>
      </form>
    </main>
  );
}