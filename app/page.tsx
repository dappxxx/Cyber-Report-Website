import CyberBackground from "@/components/cyber-background"
import {
  ShieldAlert,
  Users,
  HardDrive,
  ShieldCheck,
  Lock,
  AlertTriangle,
  Terminal,
  Info,
  ExternalLink,
} from "lucide-react"
import Image from "next/image"

export default function CaseStudyPage() {
  return (
    <main className="relative min-h-screen selection:bg-green-500/30">
      <CyberBackground />

      <div className="max-w-6xl mx-auto px-6 py-16 lg:py-24 space-y-32">
        {/* Header Section */}
        <header className="text-center space-y-6">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-green-500/40 bg-green-500/10 text-green-400 text-xs font-mono tracking-widest animate-pulse">
            <ShieldAlert size={14} />
            RESTRICTED ACCESS // CASE STUDY #2023-KPU-DB
          </div>
          <h1 className="text-5xl md:text-7xl font-bold tracking-tighter text-balance">
            Laporan Kebocoran <br />
            <span className="text-green-500 bg-clip-text text-transparent bg-gradient-to-b from-green-400 to-green-700">
              204 Juta Data
            </span>{" "}
            DPT KPU RI
          </h1>
          <p className="text-zinc-400 max-w-3xl mx-auto text-lg md:text-xl leading-relaxed">
            Analisis mendalam mengenai insiden pencurian kredensial dan eksfiltrasi database pemilih nasional Indonesia
            yang terjadi pada November 2023.
          </p>
        </header>

        {/* 1. Form of Attack */}
        <section className="grid lg:grid-cols-5 gap-12 items-center">
          <div className="lg:col-span-3 space-y-8">
            <div className="flex items-center gap-4">
              <div className="p-3 rounded-lg bg-zinc-900 border border-zinc-800 shadow-[0_0_15px_rgba(34,197,94,0.1)]">
                <Terminal className="text-green-500" size={28} />
              </div>
              <h2 className="text-3xl font-bold tracking-tight">1. Bentuk Serangan</h2>
            </div>

            <div className="space-y-6 border-l-2 border-green-500/30 pl-8 ml-6">
              <div className="space-y-2">
                <h3 className="text-green-500 font-mono text-sm uppercase tracking-widest">Aktor Ancaman</h3>
                <p className="text-2xl font-semibold text-zinc-100 italic">"Jimbo" (Threat Actor)</p>
              </div>
              <div className="space-y-2">
                <h3 className="text-green-500 font-mono text-sm uppercase tracking-widest">Jenis Serangan</h3>
                <p className="text-zinc-300 text-lg">Credential Theft & Mass Data Exfiltration</p>
              </div>
              <div className="space-y-3">
                <h3 className="text-green-500 font-mono text-sm uppercase tracking-widest">Metode Serangan</h3>
                <ul className="grid gap-4 text-zinc-400">
                  <li className="flex gap-3">
                    <span className="text-green-500">▶</span>
                    <span>
                      Pelaku mendapatkan akses login Admin ke dashboard domain KPU (
                      <code className="text-green-400 bg-green-500/10 px-1.5 py-0.5 rounded">sidalih.kpu.go.id</code>).
                    </span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-green-500">▶</span>
                    <span>
                      Serangan awal melalui Phishing atau Malware pada perangkat pegawai untuk mencuri kredensial.
                    </span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-green-500">▶</span>
                    <span>Berhasil masuk sebagai pengguna sah dan mengunduh database penuh dalam format .sql.</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className="lg:col-span-2 space-y-4">
            <div className="relative group">
              <div className="absolute -inset-1 bg-gradient-to-r from-green-500 to-emerald-800 rounded-xl blur opacity-20 group-hover:opacity-40 transition duration-1000"></div>
              <div className="relative bg-black border border-zinc-800 rounded-xl overflow-hidden shadow-2xl">
                <div className="flex items-center justify-between px-4 py-2 border-b border-zinc-800 bg-zinc-900/50">
                  <div className="flex gap-1.5">
                    <div className="w-2.5 h-2.5 rounded-full bg-red-500/50" />
                    <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/50" />
                    <div className="w-2.5 h-2.5 rounded-full bg-green-500/50" />
                  </div>
                  <span className="text-[10px] font-mono text-zinc-500 tracking-tighter">BREACHFORUMS_LEAK.PNG</span>
                </div>
                <Image
                  src="/images/proof.png"
                  alt="Bukti Kebocoran Data Jimbo"
                  width={600}
                  height={450}
                  className="w-full h-auto grayscale group-hover:grayscale-0 transition-all duration-700 scale-100 group-hover:scale-[1.02]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60" />
                <div className="absolute bottom-4 left-4 right-4">
                  <div className="flex items-center gap-2 text-[10px] font-mono text-green-500/80 bg-black/80 px-2 py-1 rounded backdrop-blur-sm border border-green-500/20 w-fit">
                    <ExternalLink size={10} />
                    SOURCE: BREACHFORUMS.IS/USER-JIMBO
                  </div>
                </div>
              </div>
            </div>
            <p className="text-xs text-center text-zinc-500 font-mono italic">
              " Pelaku membagikan tangkapan layar (screenshot) halaman dashboard admin KPU dan sampel 500.000 data di forum BreachForums sebelum menjual total 204 juta data seharga 2 BTC (sekitar Rp 1,2 Miliar saat itu)"
            </p>
          </div>
        </section>

        {/* 2. Impact */}
        <section className="space-y-12">
          <div className="flex flex-col items-center text-center space-y-4">
            <div className="p-3 rounded-full bg-red-500/10 border border-red-500/30">
              <AlertTriangle className="text-red-500" size={32} />
            </div>
            <h2 className="text-3xl font-bold tracking-tight">2. Dampak Kerugian</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: Users,
                title: "Privasi & Keamanan Individu",
                desc: "Data NIK, KK, Nama, hingga Kode TPS bocor. Menjadi target empuk kejahatan Identity Theft, penipuan sosial (Social Engineering), dan pinjaman online ilegal.",
                color: "red",
              },
              {
                icon: ShieldAlert,
                title: "Integritas Pemilu 2024",
                desc: "Menimbulkan ketidakpercayaan publik terhadap sistem penghitungan suara (Sirekap) karena database pemilih dianggap sudah dikompromikan.",
                color: "orange",
              },
              {
                icon: HardDrive,
                title: "Kedaulatan & Reputasi Digital",
                desc: "Menunjukkan lemahnya perlindungan data nasional di mata internasional, berdampak pada kredibilitas sistem keamanan siber pemerintah.",
                color: "red",
              },
            ].map((item, i) => (
              <div
                key={i}
                className="group relative p-8 rounded-2xl bg-zinc-900/40 border border-zinc-800 hover:border-red-500/50 transition-all duration-300 overflow-hidden"
              >
                <div className="absolute top-0 right-0 p-4 opacity-5">
                  <item.icon size={120} />
                </div>
                <div className="relative space-y-4">
                  <item.icon className="text-red-500 group-hover:scale-110 transition-transform" size={40} />
                  <h3 className="text-xl font-bold text-zinc-100">{item.title}</h3>
                  <p className="text-zinc-400 text-sm leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 3. Root Cause */}
        <section className="relative overflow-hidden bg-zinc-900/60 border border-zinc-800 rounded-3xl p-8 md:p-16">
          <div className="absolute top-0 right-0 w-64 h-64 bg-yellow-500/5 blur-[100px] rounded-full" />

          <div className="relative space-y-12">
            <div className="flex items-center gap-4">
              <div className="p-3 rounded-lg bg-zinc-950 border border-zinc-800">
                <Info className="text-yellow-500" size={28} />
              </div>
              <h2 className="text-3xl font-bold tracking-tight">3. Penyebab (Root Cause)</h2>
            </div>

            <div className="grid md:grid-cols-2 gap-x-16 gap-y-12">
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-yellow-500" />
                  <h4 className="text-yellow-500 font-mono font-bold text-xs uppercase tracking-widest">
                    Lemahnya IAM
                  </h4>
                </div>
                <h5 className="text-lg font-bold text-zinc-100">Identity & Access Management</h5>
                <p className="text-zinc-400 text-sm leading-relaxed">
                  Akun level "Admin" nasional diduga tidak dilindungi oleh Multi-Factor Authentication (MFA) yang kuat.
                  Kebocoran password tunggal langsung memberikan akses penuh ke jutaan data.
                </p>
              </div>

              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-yellow-500" />
                  <h4 className="text-yellow-500 font-mono font-bold text-xs uppercase tracking-widest">
                    No Encryption
                  </h4>
                </div>
                <h5 className="text-lg font-bold text-zinc-100">Data at Rest Vulnerability</h5>
                <p className="text-zinc-400 text-sm leading-relaxed">
                  NIK dan No. KK disimpan dalam format plain text atau enkripsi lemah. Saat database berhasil
                  diekstraksi, informasi sensitif langsung terbaca tanpa memerlukan kunci dekripsi.
                </p>
              </div>

              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-yellow-500" />
                  <h4 className="text-yellow-500 font-mono font-bold text-xs uppercase tracking-widest">
                    Endpoint Breach
                  </h4>
                </div>
                <h5 className="text-lg font-bold text-zinc-100">Compromised Admin Device</h5>
                <p className="text-zinc-400 text-sm leading-relaxed">
                  Kemungkinan besar perangkat admin terinfeksi malware (Infostealer), sehingga kredensial login atau
                  session token dapat dicuri meskipun password telah diganti secara berkala.
                </p>
              </div>

              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-yellow-500" />
                  <h4 className="text-yellow-500 font-mono font-bold text-xs uppercase tracking-widest">
                    CSPM Failure
                  </h4>
                </div>
                <h5 className="text-lg font-bold text-zinc-100">Cloud Security Monitoring</h5>
                <p className="text-zinc-400 text-sm leading-relaxed">
                  Gagal mendeteksi aktivitas anomali di mana satu akun admin melakukan pengunduhan data masif dalam
                  waktu singkat (Bulk Data Download Detection).
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 4. Mitigation */}
        <section className="space-y-12">
          <div className="flex items-center gap-4">
            <div className="p-3 rounded-lg bg-green-500/10 border border-green-500/30">
              <ShieldCheck className="text-green-500" size={28} />
            </div>
            <h2 className="text-3xl font-bold tracking-tight">4. Mitigasi & Pencegahan</h2>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {[
              {
                icon: Lock,
                title: "Wajib MFA/2FA Hardware",
                desc: "Mewajibkan verifikasi ganda menggunakan hardware token atau aplikasi authenticator (bukan SMS) untuk semua akses kritis dashboard.",
              },
              {
                icon: ShieldCheck,
                title: "Encryption & Data Masking",
                desc: "Mengenkripsi NIK/KK di database (at rest) dan menerapkan masking pada UI dashboard sehingga data tidak terlihat utuh oleh admin sekalipun.",
              },
              {
                icon: Terminal,
                title: "Rate Limiting & WAF Rules",
                desc: "Menerapkan aturan pada Web Application Firewall untuk memblokir unduhan data dalam jumlah massal yang tidak wajar dari satu sesi.",
              },
              {
                icon: Users,
                title: "Principle of Least Privilege",
                desc: "Segmentasi hak akses per wilayah atau kebutuhan. Tidak ada satu akun yang memiliki akses baca nasional secara default.",
              },
            ].map((item, i) => (
              <div
                key={i}
                className="flex gap-6 p-8 rounded-2xl bg-zinc-950 border border-zinc-800 hover:border-green-500/40 transition-all group"
              >
                <div className="shrink-0 p-4 rounded-xl bg-zinc-900 border border-zinc-800 group-hover:bg-green-500/10 group-hover:border-green-500/30 transition-colors">
                  <item.icon className="text-green-500" size={24} />
                </div>
                <div className="space-y-2">
                  <h4 className="text-xl font-bold text-zinc-100">{item.title}</h4>
                  <p className="text-zinc-400 text-sm leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Footer / Analyst Note */}
        <footer className="pt-24 border-t border-zinc-900 space-y-8">
          <div className="bg-zinc-950/80 border border-zinc-800 p-8 rounded-2xl backdrop-blur-md">
            <div className="flex items-start gap-4">
              <div className="p-2 rounded bg-blue-500/10 border border-blue-500/20 mt-1">
                <Info className="text-blue-500" size={20} />
              </div>
              <div className="space-y-4">
                <h4 className="text-lg font-bold text-zinc-100 tracking-tight">
                  Catatan Analis: Shared Responsibility Model
                </h4>
                <p className="text-sm text-zinc-400 leading-relaxed italic">
                  Dalam arsitektur Cloud Computing, penyedia layanan (Cloud Provider) menjamin keamanan infrastruktur
                  fisik. Namun, <strong>keamanan data dan manajemen akses identitas</strong> adalah tanggung jawab penuh
                  penyewa (KPU). Insiden ini merupakan kegagalan pada lapisan tata kelola akses dan perlindungan data di
                  tingkat aplikasi.
                </p>
              </div>
            </div>
          </div>
          <div className="text-center">
            <p className="text-[10px] font-mono text-zinc-600 tracking-[0.2em] uppercase">
              End of Report // Cyber Security Case Study Series 2025
            </p>
          </div>
        </footer>
      </div>
    </main>
  )
}
