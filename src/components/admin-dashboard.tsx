"use client";
import { useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Plus, Trash2, LogOut, ArrowLeft, Upload, Pencil, Check, X, Award } from "lucide-react";

type Tab = "projects" | "certificates";
type Item = { id: string; title: string; image_url: string | null; [key: string]: any };

const BUCKET = "portfolio-assets";
const MAX_MB = 5;
const ALLOWED = ["image/jpeg", "image/png", "image/webp"];

const emptyForm = {
  title: "", description: "", category: "Web App", tech: "", demo: "", repo: "",
  issuer: "", issuedAt: String(new Date().getFullYear()), credential: "",
};

export default function AdminDashboard({
  email, initialProjects, initialCertificates,
}: { email: string; initialProjects: Item[]; initialCertificates: Item[] }) {
  const [tab, setTab] = useState<Tab>("projects");
  const [projects, setProjects] = useState(initialProjects);
  const [certificates, setCertificates] = useState(initialCertificates);
  const [form, setForm] = useState(emptyForm);
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [editing, setEditing] = useState<Item | null>(null);
  const [message, setMessage] = useState<{ text: string; error?: boolean } | null>(null);
  const [busy, setBusy] = useState(false);
  const router = useRouter();
  const supabase = createClient();

  const isProject = tab === "projects";
  const items = isProject ? projects : certificates;
  const set = (k: keyof typeof emptyForm) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  function reset() {
    setForm(emptyForm); setFile(null); setPreview(null); setEditing(null);
  }
  function switchTab(t: Tab) { setTab(t); reset(); setMessage(null); }

  function pickFile(f: File | null) {
    if (!f) return;
    if (!ALLOWED.includes(f.type)) return setMessage({ text: "Format harus JPG, PNG, atau WEBP.", error: true });
    if (f.size > MAX_MB * 1024 * 1024) return setMessage({ text: `Ukuran gambar maksimal ${MAX_MB} MB.`, error: true });
    setMessage(null); setFile(f); setPreview(URL.createObjectURL(f));
  }

  async function uploadImage() {
    if (!file) return null;
    const safe = file.name.replace(/[^a-zA-Z0-9.-]/g, "-");
    const path = `${tab}/${Date.now()}-${safe}`;
    const { error } = await supabase.storage.from(BUCKET).upload(path, file, { upsert: false, contentType: file.type });
    if (error) throw error;
    return supabase.storage.from(BUCKET).getPublicUrl(path).data.publicUrl;
  }
  async function removeStored(url: string | null) {
    const path = url?.split(`/${BUCKET}/`)[1];
    if (path) await supabase.storage.from(BUCKET).remove([path]);
  }

  function startEdit(item: Item) {
    setEditing(item); setFile(null); setPreview(item.image_url); setMessage(null);
    setForm(isProject
      ? { ...emptyForm, title: item.title, description: item.description ?? "", category: item.category ?? "", tech: (item.tech ?? []).join(", "), demo: item.demo_url ?? "", repo: item.repo_url ?? "" }
      : { ...emptyForm, title: item.title, issuer: item.issuer ?? "", issuedAt: item.issued_at ?? "", credential: item.credential_url ?? "" });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  async function save(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true); setMessage(null);
    try {
      const uploaded = await uploadImage();
      const image_url = uploaded ?? editing?.image_url ?? null;
      const table = tab;
      const payload = isProject
        ? { title: form.title, description: form.description, category: form.category,
            tech: form.tech.split(",").map((x) => x.trim()).filter(Boolean),
            demo_url: form.demo || null, repo_url: form.repo || null, image_url }
        : { title: form.title, issuer: form.issuer, issued_at: form.issuedAt,
            credential_url: form.credential || null, image_url };

      const q = editing
        ? (supabase.from(table) as any).update(payload).eq("id", editing.id).select().single()
        : (supabase.from(table) as any).insert(payload).select().single();
      const { data, error } = await q;
      if (error) throw error;

      if (editing && uploaded) await removeStored(editing.image_url);
      const upsert = (list: Item[]) => editing ? list.map((x) => (x.id === data.id ? data : x)) : [data, ...list];
      isProject ? setProjects(upsert) : setCertificates(upsert);

      setMessage({ text: editing ? "Perubahan disimpan." : "Konten ditambahkan dan sudah tampil di website." });
      reset(); router.refresh();
    } catch (err: any) {
      setMessage({ text: err?.message ?? "Gagal menyimpan. Periksa koneksi dan konfigurasi Supabase.", error: true });
    } finally { setBusy(false); }
  }

  async function remove(item: Item) {
    if (!confirm(`Hapus "${item.title}"? Tindakan ini tidak bisa dibatalkan.`)) return;
    const { error } = await supabase.from(tab).delete().eq("id", item.id);
    if (error) return setMessage({ text: error.message, error: true });
    await removeStored(item.image_url);
    isProject ? setProjects((l) => l.filter((x) => x.id !== item.id)) : setCertificates((l) => l.filter((x) => x.id !== item.id));
    if (editing?.id === item.id) reset();
    setMessage({ text: "Konten dihapus." }); router.refresh();
  }

  async function logout() {
    await supabase.auth.signOut(); router.push("/admin/login"); router.refresh();
  }

  const noun = isProject ? "projek" : "sertifikat";
  return (
    <>
      <header className="adm-bar">
        <div className="adm-bar-in">
          <div className="adm-brand">CINDE<small>PANEL KONTEN</small></div>
          <div className="adm-bar-actions">
            <span className="adm-email">{email}</span>
            <Link href="/" className="adm-link"><ArrowLeft size={14} /> Lihat website</Link>
            <button onClick={logout} className="adm-link"><LogOut size={14} /> Keluar</button>
          </div>
        </div>
      </header>

      <main className="adm-wrap">
        <div className="adm-head">
          <h1 className="adm-title">Kelola konten<span>.</span></h1>
          <div className="adm-tabs" role="tablist">
            <button role="tab" aria-selected={isProject} className="adm-tab" onClick={() => switchTab("projects")}>Projek ({projects.length})</button>
            <button role="tab" aria-selected={!isProject} className="adm-tab" onClick={() => switchTab("certificates")}>Sertifikat ({certificates.length})</button>
          </div>
        </div>

        <div className="adm-grid">
          <section className="adm-card">
            <h2>{editing ? `Edit ${noun}` : `Tambah ${noun}`}</h2>
            <p className="adm-sub">{editing ? "Kosongkan gambar jika tidak ingin menggantinya." : "Setelah disimpan, konten langsung muncul di halaman utama."}</p>

            <form onSubmit={save} className="adm-form">
              <label className="adm-field"><span>Judul</span>
                <input required value={form.title} onChange={set("title")} className="adm-input" placeholder={isProject ? "Nama projek" : "Nama sertifikat"} /></label>

              {isProject ? <>
                <label className="adm-field"><span>Deskripsi</span>
                  <textarea value={form.description} onChange={set("description")} className="adm-input" placeholder="Apa yang dibuat, dan apa peranmu?" /></label>
                <label className="adm-field"><span>Kategori <em>(jadi tombol filter di website)</em></span>
                  <input value={form.category} onChange={set("category")} className="adm-input" placeholder="Web App, Networking, Web Design" /></label>
                <label className="adm-field"><span>Teknologi <em>(pisahkan dengan koma)</em></span>
                  <input value={form.tech} onChange={set("tech")} className="adm-input" placeholder="Next.js, TypeScript, Supabase" /></label>
                <label className="adm-field"><span>Link demo <em>(opsional)</em></span>
                  <input type="url" value={form.demo} onChange={set("demo")} className="adm-input" placeholder="https://" /></label>
                <label className="adm-field"><span>Link repository <em>(opsional)</em></span>
                  <input type="url" value={form.repo} onChange={set("repo")} className="adm-input" placeholder="https://github.com/" /></label>
              </> : <>
                <label className="adm-field"><span>Penerbit</span>
                  <input required value={form.issuer} onChange={set("issuer")} className="adm-input" placeholder="Nama lembaga" /></label>
                <label className="adm-field"><span>Tahun terbit</span>
                  <input value={form.issuedAt} onChange={set("issuedAt")} className="adm-input" /></label>
                <label className="adm-field"><span>Link verifikasi <em>(opsional)</em></span>
                  <input type="url" value={form.credential} onChange={set("credential")} className="adm-input" placeholder="https://" /></label>
              </>}

              <div className="adm-field"><span>{isProject ? "Gambar cover" : "Gambar sertifikat"} <em>(JPG, PNG, WEBP, maks {MAX_MB} MB)</em></span>
                <label className="adm-drop">
                  <span className="adm-thumb" style={preview ? { backgroundImage: `url(${preview})` } : undefined}>{!preview && <Upload size={18} />}</span>
                  {file ? file.name : preview ? "Klik untuk mengganti gambar" : "Klik untuk memilih gambar"}
                  <input type="file" accept={ALLOWED.join(",")} onChange={(e) => pickFile(e.target.files?.[0] ?? null)} />
                </label>
              </div>

              {message && <p className={`adm-msg ${message.error ? "err" : ""}`} role={message.error ? "alert" : "status"}>{message.text}</p>}

              <div className="adm-row">
                <button disabled={busy} className="adm-btn">
                  {busy ? "Menyimpan..." : editing ? <><Check size={16} /> Simpan perubahan</> : <><Plus size={16} /> Terbitkan</>}
                </button>
                {editing && <button type="button" onClick={reset} className="adm-btn ghost"><X size={15} /> Batal</button>}
              </div>
            </form>
          </section>

          <section className="adm-card">
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12 }}>
              <h2>{isProject ? "Projek di website" : "Sertifikat di website"}</h2>
              <span className="adm-count">{items.length} item</span>
            </div>
            <div className="adm-list">
              {items.map((item) => (
                <div key={item.id} className={`adm-item ${editing?.id === item.id ? "editing" : ""}`}>
                  <span className="adm-thumb" style={item.image_url ? { backgroundImage: `url(${item.image_url})` } : undefined}>{!item.image_url && <Award size={18} />}</span>
                  <div className="adm-item-text">
                    <b>{item.title}</b>
                    <small>{isProject ? [item.category, ...(item.tech ?? [])].filter(Boolean).join(" Â· ") : `${item.issuer} Â· ${item.issued_at}`}</small>
                  </div>
                  <button onClick={() => startEdit(item)} aria-label={`Edit ${item.title}`} className="adm-icon"><Pencil size={15} /></button>
                  <button onClick={() => remove(item)} aria-label={`Hapus ${item.title}`} className="adm-icon del"><Trash2 size={15} /></button>
                </div>
              ))}
              {items.length === 0 && <p className="adm-empty">Belum ada {noun}. Isi formulir di samping untuk menambahkan yang pertama.</p>}
            </div>
          </section>
        </div>
      </main>
    </>
  );
}
