"use client";

import React, { useState } from "react";
import { createClient } from "@/lib/supabase/client";

type TabType = "projects" | "certificates";

export default function AdminDashboard({
  email,
  initialProjects = [],
  initialCertificates = [],
}: {
  email?: string;
  initialProjects?: any[];
  initialCertificates?: any[];
}) {
  const supabase = createClient();
  const [tab, setTab] = useState<TabType>("projects");
  const [projects, setProjects] = useState<any[]>(initialProjects);
  const [certificates, setCertificates] = useState<any[]>(initialCertificates);

  const [editing, setEditing] = useState<any | null>(null);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("WEB APP");
  const [tech, setTech] = useState("");
  const [demoUrl, setDemoUrl] = useState("");
  const [repoUrl, setRepoUrl] = useState("");
  const [issuer, setIssuer] = useState("");
  const [issuedAt, setIssuedAt] = useState("");
  const [credentialUrl, setCredentialUrl] = useState("");

  // State Multi-Gambar (Array URL)
  const [galleryUrls, setGalleryUrls] = useState<string[]>([]);
  const [newImgUrl, setNewImgUrl] = useState("");
  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const resetForm = () => {
    setEditing(null);
    setTitle("");
    setDescription("");
    setCategory("WEB APP");
    setTech("");
    setDemoUrl("");
    setRepoUrl("");
    setIssuer("");
    setIssuedAt("");
    setCredentialUrl("");
    setGalleryUrls([]);
    setNewImgUrl("");
    setErrorMsg(null);
  };

  const handleEdit = (item: any) => {
    setEditing(item);
    setTitle(item.title || "");
    setDescription(item.description || "");
    setCategory(item.category || "WEB APP");
    setTech(Array.isArray(item.tech) ? item.tech.join(", ") : "");
    setDemoUrl(item.demo_url || "");
    setRepoUrl(item.repo_url || "");
    setIssuer(item.issuer || "");
    setIssuedAt(item.issued_at || "");
    setCredentialUrl(item.credential_url || "");

    const existingGallery =
      Array.isArray(item.gallery_urls) && item.gallery_urls.length > 0
        ? item.gallery_urls
        : item.image_url
        ? [item.image_url]
        : [];
    setGalleryUrls(existingGallery);
    setErrorMsg(null);
  };

  // Upload Banyak File Gambar Sekaligus ke Supabase Storage
  const handleMultiFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    setUploading(true);
    setErrorMsg(null);
    const uploadedLinks: string[] = [];

    try {
      for (let i = 0; i < files.length; i++) {
        const file = files[i];
        const ext = file.name.split(".").pop() || "jpg";
        const fileName = `${tab}/${Date.now()}-${Math.random().toString(36).slice(2, 7)}.${ext}`;

        const { error: uploadError } = await supabase.storage
          .from("portfolio")
          .upload(fileName, file, { upsert: true });

        if (uploadError) throw uploadError;

        const { data: publicData } = supabase.storage
          .from("portfolio")
          .getPublicUrl(fileName);

        if (publicData?.publicUrl) {
          uploadedLinks.push(publicData.publicUrl);
        }
      }
      setGalleryUrls((prev) => [...prev, ...uploadedLinks]);
    } catch (err: any) {
      setErrorMsg(err?.message || "Gagal mengunggah gambar ke storage.");
    } finally {
      setUploading(false);
      e.target.value = "";
    }
  };

  const handleAddUrl = () => {
    if (!newImgUrl.trim()) return;
    setGalleryUrls((prev) => [...prev, newImgUrl.trim()]);
    setNewImgUrl("");
  };

  const handleRemoveImage = (index: number) => {
    setGalleryUrls((prev) => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setErrorMsg(null);

    try {
      const primaryImage = galleryUrls.length > 0 ? galleryUrls[0] : null;
      const payload =
        tab === "projects"
          ? {
              title,
              description,
              category,
              tech: tech
                .split(",")
                .map((t) => t.trim())
                .filter(Boolean),
              demo_url: demoUrl.trim() || null,
              repo_url: repoUrl.trim() || null,
              image_url: primaryImage,
              gallery_urls: galleryUrls,
            }
          : {
              title,
              issuer,
              issued_at: issuedAt,
              credential_url: credentialUrl.trim() || null,
              image_url: primaryImage,
              gallery_urls: galleryUrls,
            };

      const q = editing
        ? (supabase.from(tab) as any).update(payload).eq("id", editing.id).select().single()
        : (supabase.from(tab) as any).insert(payload).select().single();

      const { data, error } = await q;
      if (error) throw error;

      if (tab === "projects") {
        setProjects((prev) =>
          editing ? prev.map((p) => (p.id === data.id ? data : p)) : [data, ...prev]
        );
      } else {
        setCertificates((prev) =>
          editing ? prev.map((c) => (c.id === data.id ? data : c)) : [data, ...prev]
        );
      }

      resetForm();
    } catch (err: any) {
      setErrorMsg(err?.message || "Terjadi kesalahan saat menyimpan data.");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Yakin ingin menghapus item ini?")) return;
    const { error } = await (supabase.from(tab) as any).delete().eq("id", id);
    if (!error) {
      if (tab === "projects") {
        setProjects((prev) => prev.filter((p) => p.id !== id));
      } else {
        setCertificates((prev) => prev.filter((c) => c.id !== id));
      }
    }
  };

  const currentList = tab === "projects" ? projects : certificates;

  return (
    <div className="min-h-screen bg-[#0a0908] text-[#f4efe6] p-6 sm:p-10">
      <div className="max-w-5xl mx-auto space-y-8">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#c9a25d]/25 pb-5">
          <div>
            <h1 className="text-2xl font-black tracking-wider uppercase">
              Admin Dashboard <span className="text-[#c9a25d]">CINDE</span>
            </h1>
            <p className="text-xs text-[#9c9283] mt-1">
              Kelola proyek &amp; sertifikat dengan multi-gambar kolase
            </p>
          </div>

          <div className="flex items-center gap-3">
            <a
              href="/"
              className="px-4 py-2 rounded-full border border-[#c9a25d]/40 text-xs uppercase tracking-wider hover:bg-[#c9a25d] hover:text-[#0a0908] transition-colors"
            >
              Lihat Website &#8599;
            </a>
          </div>
        </div>

        {/* Switch Tab */}
        <div className="flex gap-3">
          <button
            type="button"
            onClick={() => {
              setTab("projects");
              resetForm();
            }}
            className={`px-5 py-2 rounded-full text-xs font-bold uppercase tracking-wider cursor-pointer ${
              tab === "projects"
                ? "bg-[#c9a25d] text-[#0a0908]"
                : "border border-[#c9a25d]/30 text-[#9c9283]"
            }`}
          >
            Projects ({projects.length})
          </button>
          <button
            type="button"
            onClick={() => {
              setTab("certificates");
              resetForm();
            }}
            className={`px-5 py-2 rounded-full text-xs font-bold uppercase tracking-wider cursor-pointer ${
              tab === "certificates"
                ? "bg-[#c9a25d] text-[#0a0908]"
                : "border border-[#c9a25d]/30 text-[#9c9283]"
            }`}
          >
            Certificates ({certificates.length})
          </button>
        </div>

        {/* Form Tambah / Edit */}
        <form
          onSubmit={handleSubmit}
          className="p-6 sm:p-8 rounded-2xl bg-[#110f0c] border border-[#c9a25d]/30 space-y-5"
        >
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-[#e3c27d]">
              {editing ? `Edit ${tab === "projects" ? "Proyek" : "Sertifikat"}` : `Tambah ${tab === "projects" ? "Proyek" : "Sertifikat"} Baru`}
            </h2>
            {editing && (
              <button
                type="button"
                onClick={resetForm}
                className="text-xs text-[#9c9283] hover:text-white underline cursor-pointer"
              >
                Batal Edit
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs uppercase tracking-wider text-[#9c9283] mb-1.5">
                Judul
              </label>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Contoh: CLIPFORGE"
                className="w-full px-4 py-2.5 rounded-xl bg-[#0a0908] border border-[#c9a25d]/30 text-sm focus:border-[#c9a25d] outline-none"
              />
            </div>

            {tab === "projects" ? (
              <div>
                <label className="block text-xs uppercase tracking-wider text-[#9c9283] mb-1.5">
                  Kategori
                </label>
                <input
                  type="text"
                  required
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  placeholder="WEB APP / NETWORKING / WEB DESIGN"
                  className="w-full px-4 py-2.5 rounded-xl bg-[#0a0908] border border-[#c9a25d]/30 text-sm focus:border-[#c9a25d] outline-none"
                />
              </div>
            ) : (
              <div>
                <label className="block text-xs uppercase tracking-wider text-[#9c9283] mb-1.5">
                  Penerbit (Issuer)
                </label>
                <input
                  type="text"
                  required
                  value={issuer}
                  onChange={(e) => setIssuer(e.target.value)}
                  placeholder="Nama lembaga penyelenggara"
                  className="w-full px-4 py-2.5 rounded-xl bg-[#0a0908] border border-[#c9a25d]/30 text-sm focus:border-[#c9a25d] outline-none"
                />
              </div>
            )}
          </div>

          {tab === "projects" ? (
            <>
              <div>
                <label className="block text-xs uppercase tracking-wider text-[#9c9283] mb-1.5">
                  Deskripsi Lengkap
                </label>
                <textarea
                  rows={4}
                  required
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Jelaskan fitur, teknologi, dan tujuan proyek..."
                  className="w-full px-4 py-2.5 rounded-xl bg-[#0a0908] border border-[#c9a25d]/30 text-sm focus:border-[#c9a25d] outline-none"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs uppercase tracking-wider text-[#9c9283] mb-1.5">
                    Tech Stack (pisahkan koma)
                  </label>
                  <input
                    type="text"
                    value={tech}
                    onChange={(e) => setTech(e.target.value)}
                    placeholder="Next.js, TypeScript, Tailwind"
                    className="w-full px-4 py-2.5 rounded-xl bg-[#0a0908] border border-[#c9a25d]/30 text-sm focus:border-[#c9a25d] outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-wider text-[#9c9283] mb-1.5">
                    Link Repository (GitHub)
                  </label>
                  <input
                    type="url"
                    value={repoUrl}
                    onChange={(e) => setRepoUrl(e.target.value)}
                    placeholder="https://github.com/..."
                    className="w-full px-4 py-2.5 rounded-xl bg-[#0a0908] border border-[#c9a25d]/30 text-sm focus:border-[#c9a25d] outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-wider text-[#9c9283] mb-1.5">
                    Link Live Demo (Opsional)
                  </label>
                  <input
                    type="url"
                    value={demoUrl}
                    onChange={(e) => setDemoUrl(e.target.value)}
                    placeholder="https://..."
                    className="w-full px-4 py-2.5 rounded-xl bg-[#0a0908] border border-[#c9a25d]/30 text-sm focus:border-[#c9a25d] outline-none"
                  />
                </div>
              </div>
            </>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs uppercase tracking-wider text-[#9c9283] mb-1.5">
                  Tahun / Tanggal Terbit
                </label>
                <input
                  type="text"
                  required
                  value={issuedAt}
                  onChange={(e) => setIssuedAt(e.target.value)}
                  placeholder="2025"
                  className="w-full px-4 py-2.5 rounded-xl bg-[#0a0908] border border-[#c9a25d]/30 text-sm focus:border-[#c9a25d] outline-none"
                />
              </div>
              <div>
                <label className="block text-xs uppercase tracking-wider text-[#9c9283] mb-1.5">
                  Link Kredensial / Verifikasi (Opsional)
                </label>
                <input
                  type="url"
                  value={credentialUrl}
                  onChange={(e) => setCredentialUrl(e.target.value)}
                  placeholder="https://..."
                  className="w-full px-4 py-2.5 rounded-xl bg-[#0a0908] border border-[#c9a25d]/30 text-sm focus:border-[#c9a25d] outline-none"
                />
              </div>
            </div>
          )}

          {/* SECTION MULTI-GAMBAR UNTUK KOLASE */}
          <div className="p-4 rounded-xl bg-[#0a0908] border border-[#c9a25d]/25 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[#e3c27d]">
                  Galeri Gambar ({galleryUrls.length} gambar terpilih)
                </p>
                <p className="text-[11px] text-[#9c9283]">
                  Bisa pilih banyak file sekaligus — otomatis disusun menjadi 1 kolase di halaman utama
                </p>
              </div>

              <label className="px-4 py-2 rounded-full bg-[#c9a25d]/20 border border-[#c9a25d]/60 text-xs font-semibold text-[#e3c27d] hover:bg-[#c9a25d] hover:text-[#0a0908] transition-colors cursor-pointer">
                {uploading ? "Mengunggah..." : "+ Pilih Banyak Gambar"}
                <input
                  type="file"
                  accept="image/*"
                  multiple
                  disabled={uploading}
                  onChange={handleMultiFileUpload}
                  className="hidden"
                />
              </label>
            </div>

            {/* Atau tambah lewat URL gambar */}
            <div className="flex gap-2">
              <input
                type="url"
                value={newImgUrl}
                onChange={(e) => setNewImgUrl(e.target.value)}
                placeholder="Atau tempel URL gambar lalu klik Tambah..."
                className="flex-1 px-3.5 py-2 rounded-lg bg-[#110f0c] border border-[#c9a25d]/25 text-xs outline-none focus:border-[#c9a25d]"
              />
              <button
                type="button"
                onClick={handleAddUrl}
                className="px-4 py-2 rounded-lg border border-[#c9a25d]/40 text-xs font-semibold text-[#e3c27d] hover:bg-[#c9a25d] hover:text-[#0a0908] cursor-pointer"
              >
                Tambah URL
              </button>
            </div>

            {/* Preview Thumbnail Gambar yang Terpilih */}
            {galleryUrls.length > 0 && (
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
                {galleryUrls.map((url, idx) => (
                  <div
                    key={idx}
                    className="relative group aspect-video rounded-lg overflow-hidden border border-[#c9a25d]/35 bg-black"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={url}
                      alt={`Preview ${idx + 1}`}
                      className="w-full h-full object-cover"
                    />
                    <span className="absolute top-1.5 left-1.5 px-1.5 py-0.5 rounded bg-black/80 text-[10px] text-[#e3c27d]">
                      #{idx + 1}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleRemoveImage(idx)}
                      className="absolute top-1.5 right-1.5 w-6 h-6 rounded-full bg-red-600/90 text-white text-xs flex items-center justify-center opacity-90 hover:opacity-100 cursor-pointer"
                      title="Hapus gambar ini"
                    >
                      &#10005;
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {errorMsg && (
            <div className="p-3.5 rounded-xl border border-red-500/40 bg-red-950/30 text-xs text-red-300">
              {errorMsg}
            </div>
          )}

          <button
            type="submit"
            disabled={saving || uploading}
            className="w-full py-3.5 rounded-xl bg-[#c9a25d] text-[#0a0908] text-xs font-black uppercase tracking-[0.2em] hover:bg-[#e3c27d] transition-colors cursor-pointer disabled:opacity-50"
          >
            {saving ? "Menyimpan..." : editing ? "Simpan Perubahan" : "+ Terbitkan"}
          </button>
        </form>

        {/* Daftar Item Tersimpan */}
        <div className="space-y-3">
          <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-[#9c9283]">
            Daftar Tersimpan ({currentList.length})
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {currentList.map((item) => {
              const count =
                Array.isArray(item.gallery_urls) && item.gallery_urls.length > 0
                  ? item.gallery_urls.length
                  : item.image_url
                  ? 1
                  : 0;
              return (
                <div
                  key={item.id}
                  className="p-4 rounded-xl bg-[#110f0c] border border-[#c9a25d]/25 flex items-center justify-between gap-4"
                >
                  <div className="min-w-0">
                    <p className="font-bold text-sm text-[#f4efe6] truncate">
                      {item.title}
                    </p>
                    <p className="text-xs text-[#9c9283] mt-0.5">
                      {count} gambar kolase
                    </p>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => handleEdit(item)}
                      className="px-3 py-1.5 rounded-lg border border-[#c9a25d]/40 text-xs text-[#e3c27d] hover:bg-[#c9a25d] hover:text-[#0a0908] cursor-pointer"
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDelete(item.id)}
                      className="px-3 py-1.5 rounded-lg border border-red-500/40 text-xs text-red-400 hover:bg-red-600 hover:text-white cursor-pointer"
                    >
                      Hapus
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

