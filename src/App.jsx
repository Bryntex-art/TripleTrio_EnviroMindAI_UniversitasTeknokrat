import React, { useState } from 'react';
import { Shield, Brain, Activity, Globe, Leaf, ArrowRight, Menu, X } from 'lucide-react';

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [subscribed, setSubscribed] = useState(false);
  const [email, setEmail] = useState('');

  const activeProjects = [
    { id: 1, country: "Indonesia", tech: "AI Deforestation Drone", impact: "94% Accuracy" },
    { id: 2, country: "Brazil", tech: "IoT Amazon Climate Sensor", impact: "Real-time Alert" },
    { id: 3, country: "Kenya", tech: "Predictive Water Grid AI", impact: "12K People Helped" },
  ];

  const handleSubscribe = (e) => {
    e.preventDefault();
    if(email) setSubscribed(true);
  };

  return (
    <div className="min-h-screen font-sans bg-slate-900 text-slate-100 selection:bg-emerald-500 selection:text-slate-900">
      {/* NAVBAR */}
      <nav className="border-b border-slate-800 bg-slate-900/80 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-2">
              <Leaf className="h-6 w-6 text-emerald-400" />
              <span className="text-xl font-bold bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">EnviroMind AI</span>
            </div>
            <div className="hidden md:flex space-x-8 text-sm font-medium text-slate-300">
              <a href="#home" className="hover:text-emerald-400 transition">Home</a>
              <a href="#tech" className="hover:text-emerald-400 transition">Technology</a>
              <a href="#dashboard" className="hover:text-emerald-400 transition">Live Impact</a>
              <a href="#join" className="hover:text-emerald-400 transition">Join Movement</a>
            </div>
            <div className="md:hidden">
              <button onClick={() => setIsMenuOpen(!isMenuOpen)}>
                {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>
        </div>
        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-slate-900 border-b border-slate-800 px-4 py-4 space-y-3">
            <a href="#home" className="block text-slate-300" onClick={() => setIsMenuOpen(false)}>Home</a>
            <a href="#tech" className="block text-slate-300" onClick={() => setIsMenuOpen(false)}>Technology</a>
            <a href="#dashboard" className="block text-slate-300" onClick={() => setIsMenuOpen(false)}>Live Impact</a>
            <a href="#join" className="block text-slate-300" onClick={() => setIsMenuOpen(false)}>Join Movement</a>
          </div>
        )}
      </nav>

      {/* HERO SECTION */}
      <section id="home" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32 text-center">
        <span className="px-3 py-1 text-xs font-semibold text-emerald-400 bg-emerald-400/10 rounded-full border border-emerald-400/20">
          Next-Gen Tech for Global Challenges
        </span>
        <h1 className="mt-6 text-4xl sm:text-6xl font-extrabold tracking-tight text-white max-w-3xl mx-auto leading-tight">
          Sustain the Planet Using <span className="bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">Artificial Intelligence</span>
        </h1>
        <p className="mt-6 text-lg text-slate-400 max-w-xl mx-auto">
          Menyatukan kekuatan AI Generatif dan IoT untuk memantau, memprediksi, dan menghentikan kerusakan lingkungan global secara real-time.
        </p>
        <div className="mt-10 flex justify-center gap-4">
          <a href="#dashboard" className="px-6 py-3 bg-emerald-500 hover:bg-emerald-600 text-slate-900 font-semibold rounded-lg transition flex items-center gap-2">
            Lihat Dashboard <ArrowRight className="h-4 w-4" />
          </a>
          <a href="#tech" className="px-6 py-3 bg-slate-800 hover:bg-slate-700 text-white font-semibold rounded-lg transition">
            Pelajari Teknologi
          </a>
        </div>
      </section>

      {/* FEATURE SECTION */}
      <section id="tech" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 border-t border-slate-800">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold text-white">Teknologi Generasi Mendatang Kami</h2>
          <p className="text-slate-400 mt-2">Bagaimana inovasi digital memecahkan krisis iklim nyata.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
          <div className="bg-slate-800/40 p-6 rounded-xl border border-slate-700/50 hover:border-emerald-500/50 transition">
            <Brain className="h-10 w-10 text-emerald-400 mb-4" />
            <h3 className="text-xl font-bold mb-2 text-white">Predictive Climate AI</h3>
            <p className="text-slate-400 text-sm">Algoritma deep learning yang memproyeksikan area rawan kebakaran hutan 7 hari sebelum terjadi.</p>
          </div>
          <div className="bg-slate-800/40 p-6 rounded-xl border border-slate-700/50 hover:border-emerald-500/50 transition">
            <Activity className="h-10 w-10 text-cyan-400 mb-4" />
            <h3 className="text-xl font-bold mb-2 text-white">IoT Swarm Drones</h3>
            <p className="text-slate-400 text-sm">Kombinasi drone pintar untuk reboisasi otomatis berkecepatan tinggi di lahan kritis gundul.</p>
          </div>
          <div className="bg-slate-800/40 p-6 rounded-xl border border-slate-700/50 hover:border-emerald-500/50 transition">
            <Shield className="h-10 w-10 text-purple-400 mb-4" />
            <h3 className="text-xl font-bold mb-2 text-white">Carbon Ledger Security</h3>
            <p className="text-slate-400 text-sm">Pencatatan emisi karbon industri transparan menggunakan teknologi penyimpanan terdesentralisasi.</p>
          </div>
        </div>
      </section>

      {/* DASHBOARD SECTION */}
      <section id="dashboard" className="bg-slate-800/30 py-20 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-center">
            <div className="lg:col-span-1">
              <h2 className="text-3xl font-bold text-white">Global AI Deployment Live Monitor</h2>
              <p className="text-slate-400 mt-4 text-sm leading-relaxed">
                Ini adalah visualisasi data semi-dinamis dari proyek teknologi aktif yang tersebar di seluruh dunia untuk menanggulangi pemanasan global.
              </p>
            </div>
            <div className="lg:col-span-2 overflow-x-auto">
              <table className="w-full text-left border-collapse bg-slate-900 rounded-xl overflow-hidden border border-slate-800">
                <thead>
                  <tr className="bg-slate-800/80 text-slate-300 text-xs uppercase tracking-wider">
                    <th className="p-4">Lokasi/Negara</th>
                    <th className="p-4">Teknologi Diimplementasikan</th>
                    <th className="p-4">Metrik Dampak</th>
                  </tr>
                </thead>
                <tbody className="text-sm text-slate-400 divide-y divide-slate-800">
                  {activeProjects.map((project) => (
                    <tr key={project.id} className="hover:bg-slate-800/30 transition">
                      <td className="p-4 font-semibold text-white flex items-center gap-2">
                        <Globe className="h-4 w-4 text-emerald-400" /> {project.country}
                      </td>
                      <td className="p-4 text-slate-300">{project.tech}</td>
                      <td className="p-4"><span className="px-2 py-1 text-xs rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">{project.impact}</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* FORM INTERACTIVE SECTION */}
      <section id="join" className="max-w-4xl mx-auto px-4 py-20 text-center">
        <div className="bg-gradient-to-b from-slate-800 to-slate-900 p-8 sm:p-12 rounded-2xl border border-slate-700/60">
          <h2 className="text-2xl sm:text-3xl font-bold text-white">Ingin Berkolaborasi Bersama Kami?</h2>
          <p className="text-slate-400 mt-2 text-sm">Dapatkan update berkala mengenai riset teknologi global challenge langsung di email-mu.</p>
          
          {!subscribed ? (
            <form onSubmit={handleSubscribe} className="mt-8 flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <input 
                type="email" 
                required
                placeholder="Masukkan email kampus / organisasi" 
                className="px-4 py-3 bg-slate-950 border border-slate-700 rounded-lg text-white focus:outline-none focus:border-emerald-500 flex-grow text-sm"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              <button type="submit" className="px-6 py-3 bg-emerald-500 hover:bg-emerald-600 text-slate-900 font-semibold rounded-lg text-sm transition shrink-0">
                Daftar Gerakan
              </button>
            </form>
          ) : (
            <div className="mt-8 p-4 bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 rounded-lg text-sm font-medium">
              🎉 Terima kasih! Kamu telah terdaftar dalam sistem informasi EnviroMind AI.
            </div>
          )}
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-slate-800 bg-slate-950 py-8 text-center text-xs text-slate-500">
        <p>&copy; 2026 EnviroMind AI. Dikembangkan untuk Kompetisi Desain Web Universitas Teknokrat Indonesia.</p>
      </footer>
    </div>
  );
}