export type Project = {
  id: string; title: string; description: string; category: string;
  tech: string[]; image_url: string | null; demo_url: string | null; repo_url: string | null;
};
export type Certificate = {
  id: string; title: string; issuer: string; issued_at: string;
  image_url: string | null; credential_url: string | null;
};

export const sampleProjects: Project[] = [
  { id: "p1", title: "CLIPFORGE", description: "Eksplorasi aplikasi berbasis AI untuk membantu proses analisis dan pengolahan konten video.", category: "Web App", tech: ["Next.js", "Python", "AI"], image_url: null, demo_url: null, repo_url: null },
  { id: "p2", title: "Network Lab", description: "Dokumentasi simulasi dan eksperimen jaringan komputer sebagai ruang belajar konfigurasi jaringan.", category: "Networking", tech: ["Networking", "Cisco", "TCP/IP"], image_url: null, demo_url: null, repo_url: null },
  { id: "p3", title: "Personal Portfolio", description: "Website portofolio responsif untuk menampilkan profil, perjalanan pendidikan, projek, dan sertifikat.", category: "Web Design", tech: ["Next.js", "Tailwind CSS"], image_url: null, demo_url: null, repo_url: null }
];
export const sampleCertificates: Certificate[] = [
  { id: "c1", title: "Sertifikat Pelatihan / Workshop", issuer: "Penyelenggara kegiatan", issued_at: "2026", image_url: null, credential_url: null },
  { id: "c2", title: "Sertifikat Kompetensi", issuer: "Lembaga penerbit", issued_at: "2025", image_url: null, credential_url: null }
];