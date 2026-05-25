import { Link, Head } from '@inertiajs/react';

export default function Home() {
    return (
        <div className="min-h-screen font-mono text-slate-900 selection:bg-blue-100 selection:text-blue-900"
             style={{ background: '#f5f0e8', backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 27px, rgba(148,163,184,0.12) 28px), repeating-linear-gradient(90deg, transparent, transparent 27px, rgba(148,163,184,0.12) 28px)' }}>
            <Head title="CYedin - Portail des Stages CY Tech" />

            {/* --- Bande accent top (perforations) --- */}
            <div className="fixed top-0 left-0 w-full z-[100] flex h-[18px] bg-slate-800" style={{ backgroundImage: 'repeating-linear-gradient(90deg, transparent, transparent 20px, #f5f0e8 20px, #f5f0e8 26px, transparent 26px, transparent 46px)' }} />

            {/* --- Header Navigation --- */}
            <nav className="sticky top-[18px] z-50 w-full bg-slate-900 border-b-4 border-blue-600"
                 style={{ boxShadow: '0 4px 0 #10b981' }}>
                <div className="max-w-7xl mx-auto px-6 md:px-12 h-[64px] flex items-center justify-between">

                    <div className="flex items-center gap-3">
                        {/* Logo tampon */}
                        <div className="w-10 h-10 border-2 border-blue-400 rounded flex items-center justify-center bg-blue-600 rotate-[-2deg]"
                             style={{ boxShadow: '2px 2px 0 #10b981' }}>
                            <span className="text-white font-black text-xs tracking-tighter">CY</span>
                        </div>
                        <div>
                            <span className="text-white font-black tracking-widest uppercase text-lg leading-none">
                                CY<span className="text-blue-400">EDIN</span>
                            </span>
                            <div className="text-[9px] text-slate-400 tracking-[0.3em] uppercase">v2.0.26</div>
                        </div>
                    </div>

                    {/* Fil de perforation déco */}
                    <div className="hidden md:flex items-center gap-1 flex-1 mx-8">
                        {Array.from({length: 40}).map((_, i) => (
                            <div key={i} className="flex-1 h-px border-t border-dashed border-slate-600" />
                        ))}
                    </div>

                    <div className="hidden md:flex items-center">
                        <Link
                            href="/login"
                            className="px-5 py-2 bg-blue-600 text-white text-xs font-black uppercase tracking-widest border-2 border-blue-400 hover:bg-blue-500 transition-colors"
                            style={{ boxShadow: '3px 3px 0 #10b981' }}
                        >
                            [ Accès Portail ]
                        </Link>
                    </div>
                </div>
            </nav>

            {/* --- Contenu principal --- */}
            <main className="relative max-w-7xl mx-auto px-6 md:px-12 pt-16 pb-24">

                {/* Numéro de dossier décoratif */}
                <div className="text-[10px] text-slate-400 tracking-[0.4em] uppercase mb-8 flex items-center gap-4">
                    <span>DOSSIER N° 2026-CY-0001</span>
                    <span className="flex-1 border-t border-dashed border-slate-300" />
                    <span>DATE : {new Date().toLocaleDateString('fr-FR')}</span>
                </div>

                {/* --- Hero Grid --- */}
                <div className="grid lg:grid-cols-12 gap-12 items-start mb-20">

                    {/* Hero Text */}
                    <div className="lg:col-span-7">

                        {/* Tampon "officiel" */}
                        <div className="inline-block mb-8 relative">
                            <div className="px-4 py-2 border-2 border-blue-600 rotate-[-1deg]"
                                 style={{ boxShadow: '3px 3px 0 #2563eb' }}>
                                <span className="text-[10px] font-black text-blue-600 uppercase tracking-[0.35em]">
                                    ◆ Plateforme Officielle CY Tech ◆
                                </span>
                            </div>
                        </div>

                        {/* Titre style machine à écrire */}
                        <h1 className="font-black leading-tight mb-8" style={{ fontFamily: 'monospace' }}>
                            <span className="block text-5xl md:text-6xl text-slate-800 uppercase tracking-tight">
                                Propulsez
                            </span>
                            <span className="block text-5xl md:text-6xl uppercase tracking-tight">
                                votre{' '}
                                <span className="relative inline-block">
                                    <span className="text-blue-600">carrière</span>
                                    <div className="absolute -bottom-1 left-0 w-full h-3 bg-emerald-200 -z-10 skew-x-[-2deg]" />
                                </span>
                            </span>
                            <span className="block text-3xl md:text-4xl text-slate-500 mt-2 uppercase tracking-widest">
                                — avec CYedin.
                            </span>
                        </h1>

                        {/* Bloc description style formulaire */}
                        <div className="border border-dashed border-slate-400 p-5 mb-8 bg-white/60 relative"
                             style={{ boxShadow: 'inset 0 0 0 1px rgba(148,163,184,0.2)' }}>
                            <div className="absolute -top-2.5 left-4 bg-[#f5f0e8] px-2 text-[10px] font-black text-slate-500 uppercase tracking-widest">
                                Objet
                            </div>
                            <p className="text-sm text-slate-600 leading-loose">
                                La plateforme interne de CY Tech Pau dédiée aux stages, aux entreprises et aux tuteurs.
                                Centralisez vos documents, suivez vos validations et accédez à un écosystème pensé pour votre réussite professionnelle.
                            </p>
                        </div>

                        {/* CTA style tampon */}
                        <Link
                            href="/login"
                            className="inline-flex items-center gap-3 px-8 py-4 bg-blue-600 text-white font-black text-sm uppercase tracking-widest border-2 border-blue-700 hover:bg-blue-700 transition-colors group"
                            style={{ boxShadow: '4px 4px 0 #10b981' }}
                        >
                            <span className="text-emerald-300">▶</span>
                            Se connecter à l'espace
                            <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                            </svg>
                        </Link>
                    </div>

                    {/* Dashboard Card retro */}
                    <div className="lg:col-span-5">
                        {/* Entête de carte perforée */}
                        <div className="bg-slate-800 px-4 py-2 flex items-center justify-between border-b-2 border-blue-600">
                            <span className="text-[9px] text-slate-400 font-black tracking-widest uppercase">
                                ■■□□ Aperçu Interface ■■□□
                            </span>
                            <div className="flex gap-1.5">
                                <div className="w-2.5 h-2.5 rounded-full bg-red-400 border border-red-600" />
                                <div className="w-2.5 h-2.5 rounded-full bg-amber-400 border border-amber-600" />
                                <div className="w-2.5 h-2.5 rounded-full bg-emerald-400 border border-emerald-600" />
                            </div>
                        </div>

                        <div className="bg-white border-2 border-slate-300 border-t-0 p-6 space-y-5"
                             style={{ boxShadow: '4px 4px 0 #94a3b8' }}>

                            {/* Ligne de statut validé */}
                            <div className="flex items-center gap-3 p-3 border border-dashed border-emerald-400 bg-emerald-50/70">
                                <div className="w-10 h-10 bg-white border-2 border-emerald-300 flex items-center justify-center text-base"
                                     style={{ boxShadow: '2px 2px 0 #6ee7b7' }}>📄</div>
                                <div className="flex-1">
                                    <div className="h-2.5 w-28 bg-emerald-200 rounded-sm mb-1.5" />
                                    <div className="h-2 w-16 bg-emerald-100 rounded-sm" />
                                </div>
                                <div className="text-[9px] font-black text-emerald-800 bg-emerald-200 border border-emerald-400 px-2 py-1 uppercase tracking-widest rotate-[1deg]">
                                    VALIDÉ
                                </div>
                            </div>

                            {/* Lignes de formulaire */}
                            <div className="space-y-2.5">
                                {[100, 88, 42].map((w, i) => (
                                    <div key={i} className="flex items-center gap-2">
                                        <div className="text-[9px] text-slate-400 w-3">{i + 1}.</div>
                                        <div className="h-2 bg-slate-100 border-b border-slate-200 rounded-none flex-1" style={{ width: `${w}%` }} />
                                    </div>
                                ))}
                            </div>

                            {/* Avatars style tampon */}
                            <div className="pt-3 border-t border-dashed border-slate-200 flex justify-between items-center">
                                <span className="text-[9px] text-slate-400 uppercase tracking-widest">Signataires</span>
                                <div className="flex">
                                    {['bg-blue-100', 'bg-emerald-100', 'bg-slate-100'].map((bg, i) => (
                                        <div key={i} className={`w-8 h-8 rounded-none ${bg} border-2 border-white flex items-center justify-center text-[9px] font-black text-slate-500 ${i > 0 ? '-ml-2' : ''}`}
                                             style={{ boxShadow: '1px 1px 0 #94a3b8' }}>
                                            {i === 2 ? '+12' : ''}
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* Note bas de carte */}
                        <div className="text-[9px] text-slate-400 mt-1 text-right tracking-widest uppercase pr-1">
                            ░░ Données fictives — aperçu uniquement ░░
                        </div>
                    </div>
                </div>

                {/* --- Séparateur perforé --- */}
                <div className="flex items-center gap-0 mb-16 overflow-hidden">
                    {Array.from({length: 80}).map((_, i) => (
                        <div key={i} className="flex-none w-1.5 h-1.5 rounded-full bg-slate-300 mx-1" />
                    ))}
                </div>

                {/* --- Section Rôles (style tableau de formulaire) --- */}
                <div className="mb-16">
                    <div className="text-[10px] font-black text-slate-500 uppercase tracking-[0.4em] mb-6 flex items-center gap-3">
                        <span className="text-blue-600">§ 01</span>
                        <span className="flex-1 border-t-2 border-dashed border-slate-300" />
                        <span>Intervenants</span>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-4 border-2 border-slate-300 divide-x-2 divide-y-2 divide-slate-300 divide-dashed"
                         style={{ boxShadow: '4px 4px 0 #94a3b8' }}>
                        {[
                            { label: "Étudiants",  desc: "Suivez vos stages, déposez vos documents et accédez à vos validations.", color: "text-blue-600",   num: "01" },
                            { label: "Entreprises",desc: "Publiez vos offres et gérez vos conventions en toute simplicité.",       color: "text-emerald-600", num: "02" },
                            { label: "Tuteurs",    desc: "Accompagnez vos étudiants et validez leurs étapes clés.",                color: "text-blue-600",   num: "03" },
                            { label: "Jurys",      desc: "Consultez les dossiers et évaluez les parcours.",                       color: "text-emerald-600", num: "04" }
                        ].map((role, i) => (
                            <div key={i} className="bg-white/60 p-5 hover:bg-blue-50/50 transition-colors cursor-default">
                                <div className="text-[9px] text-slate-400 font-black tracking-widest uppercase mb-1">N°{role.num}</div>
                                <h4 className={`font-black text-sm uppercase tracking-widest mb-2 ${role.color}`}>{role.label}</h4>
                                <p className="text-xs text-slate-500 leading-relaxed">{role.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>

                {/* --- Chiffres clés style fiche signalétique --- */}
                <div>
                    <div className="text-[10px] font-black text-slate-500 uppercase tracking-[0.4em] mb-6 flex items-center gap-3">
                        <span className="text-emerald-600">§ 02</span>
                        <span className="flex-1 border-t-2 border-dashed border-slate-300" />
                        <span>Indicateurs</span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-0 border-2 border-slate-300 divide-x-2 divide-slate-300"
                         style={{ boxShadow: '4px 4px 0 #94a3b8' }}>
                        {[
                            { number: "1 200+", label: "Étudiants actifs",        index: "A" },
                            { number: "350+",   label: "Entreprises partenaires", index: "B" },
                            { number: "900+",   label: "Stages archivés",         index: "C" }
                        ].map((stat, i) => (
                            <div key={i} className="bg-white/60 p-8 text-center relative overflow-hidden group hover:bg-blue-50/50 transition-colors">
                                {/* Lettre décoration fond */}
                                <div className="absolute -right-2 -bottom-4 text-[80px] font-black text-slate-100 leading-none select-none group-hover:text-blue-50 transition-colors">
                                    {stat.index}
                                </div>
                                <div className="relative">
                                    <div className="text-[9px] font-black text-slate-400 uppercase tracking-[0.4em] mb-3">
                                        [{String(i + 1).padStart(2, '0')}]
                                    </div>
                                    <div className="text-4xl font-black text-blue-600 mb-2" style={{ fontFamily: 'monospace' }}>
                                        {stat.number}
                                    </div>
                                    <div className="text-xs font-bold text-slate-500 uppercase tracking-wider">{stat.label}</div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </main>

            {/* --- Footer --- */}
            <footer className="bg-slate-900 border-t-4 border-blue-600 mt-8" style={{ borderTopColor: '#2563eb', boxShadow: '0 -4px 0 #10b981' }}>

                {/* Bande perforations bas */}
                <div className="w-full h-[18px] bg-slate-800"
                     style={{ backgroundImage: 'repeating-linear-gradient(90deg, transparent, transparent 20px, #1e293b 20px, #1e293b 26px, transparent 26px, transparent 46px)' }} />

                <div className="max-w-7xl mx-auto px-12 py-10 flex flex-col md:flex-row justify-between items-center gap-6">
                    <div className="text-xs font-black text-white/40 uppercase tracking-widest">
                        CYedin © 2026 — CY TECH Développement Web
                    </div>
                    <div className="flex gap-2 items-center">
                        <span className="text-slate-600 text-xs">[ </span>
                        <a href="#" className="text-xs font-black text-white/35 hover:text-blue-400 uppercase tracking-widest transition">Mentions Légales</a>
                        <span className="text-slate-600 text-xs"> · </span>
                        <a href="#" className="text-xs font-black text-white/35 hover:text-emerald-400 uppercase tracking-widest transition">Confidentialité</a>
                        <span className="text-slate-600 text-xs"> ]</span>
                    </div>
                </div>
            </footer>
        </div>
    );
}