import Checkbox from '@/Components/UI/Checkbox';
import InputError from '@/Components/UI/InputError';
import InputLabel from '@/Components/UI/InputLabel';
import TextInput from '@/Components/UI/TextInput';
import { Head, Link, useForm } from '@inertiajs/react';

export default function Login({ status, canResetPassword }) {
    const { data, setData, post, processing, errors, reset } = useForm({
        email: '',
        mot_de_passe: '',
        remember: false,
    });

    const submit = (e) => {
        e.preventDefault();
        post(route('login'), {
            onFinish: () => reset('mot_de_passe'),
        });
    };

    return (
        <div className="min-h-screen flex font-mono text-slate-900"
             style={{ background: '#f5f0e8' }}>
            <Head title="Connexion — CYedin" />

            {/* Perforations top */}
            <div className="fixed top-0 left-0 w-full z-[100] flex h-[18px] bg-slate-800"
                 style={{ backgroundImage: 'repeating-linear-gradient(90deg, transparent, transparent 20px, #f5f0e8 20px, #f5f0e8 26px, transparent 26px, transparent 46px)' }} />

            {/* --- Panneau gauche décoratif --- */}
            <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden flex-col justify-between p-16 bg-slate-900 border-r-4 border-blue-600"
                 style={{ borderRightColor: '#2563eb', boxShadow: '4px 0 0 #10b981' }}>

                {/* Grille décorative style papier millimétré */}
                <div className="absolute inset-0 opacity-[0.07]"
                     style={{
                         backgroundImage: 'linear-gradient(rgba(255,255,255,.8) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.8) 1px, transparent 1px)',
                         backgroundSize: '28px 28px'
                     }} />

                {/* Numéros de lignes façon éditeur */}
                <div className="absolute left-0 top-0 bottom-0 w-10 border-r border-dashed border-white/10 flex flex-col pt-16 gap-0">
                    {Array.from({ length: 40 }).map((_, i) => (
                        <div key={i} className="text-[8px] text-white/15 font-black text-right pr-2 leading-[1.85rem]">
                            {String(i + 1).padStart(2, '0')}
                        </div>
                    ))}
                </div>

                {/* Logo */}
                <div className="relative flex items-center gap-3 z-10 pl-10">
                    <div className="w-10 h-10 border-2 border-blue-400 flex items-center justify-center bg-blue-600 rotate-[-2deg]"
                         style={{ boxShadow: '2px 2px 0 #10b981' }}>
                        <span className="text-white font-black text-xs tracking-tighter">CY</span>
                    </div>
                    <div>
                        <span className="text-white font-black tracking-widest uppercase text-lg leading-none">
                            CY<span className="text-blue-400">EDIN</span>
                        </span>
                        <div className="text-[9px] text-slate-500 tracking-[0.3em] uppercase">v2.0.26</div>
                    </div>
                </div>

                {/* Bloc texte central */}
                <div className="relative z-10 pl-10">
                    <div className="inline-block mb-8">
                        <div className="px-3 py-1.5 border border-dashed border-emerald-500/50"
                             style={{ boxShadow: '2px 2px 0 rgba(16,185,129,0.3)' }}>
                            <span className="text-[9px] font-black text-emerald-400 uppercase tracking-[0.4em]">
                                ◆ Plateforme Officielle CY Tech ◆
                            </span>
                        </div>
                    </div>

                    <h2 className="text-5xl font-black text-white leading-tight mb-6 uppercase tracking-tight">
                        Votre espace<br />
                        <span className="text-blue-400">professionnel</span><br />
                        <span className="text-slate-500">vous attend.</span>
                    </h2>

                    {/* Ligne dashed séparatrice */}
                    <div className="flex items-center gap-2 mb-5">
                        {Array.from({ length: 24 }).map((_, i) => (
                            <div key={i} className="w-1.5 h-1.5 rounded-full bg-slate-600" />
                        ))}
                    </div>

                    <p className="text-slate-400 text-sm leading-loose max-w-sm border-l-2 border-dashed border-slate-700 pl-4">
                        Centralisez vos stages, suivez vos validations et accédez à l'ensemble de vos documents depuis un seul endroit.
                    </p>
                </div>

                {/* Stats bas style fiche */}
                <div className="relative z-10 pl-10">
                    <div className="text-[9px] text-slate-600 font-black uppercase tracking-[0.4em] mb-4">
                        — Indicateurs 2026 —
                    </div>
                    <div className="grid grid-cols-3 border border-dashed border-slate-700 divide-x divide-dashed divide-slate-700">
                        {[
                            { n: '1 200+', l: 'Étudiants',        idx: 'A' },
                            { n: '350+',   l: 'Entreprises',      idx: 'B' },
                            { n: '900+',   l: 'Stages archivés',  idx: 'C' },
                        ].map((s, i) => (
                            <div key={i} className="p-4 text-center">
                                <div className="text-[8px] text-slate-600 font-black tracking-widest mb-1">[{s.idx}]</div>
                                <div className="text-xl font-black text-white">{s.n}</div>
                                <div className="text-[10px] font-bold text-slate-500 mt-0.5 uppercase tracking-wider">{s.l}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* --- Panneau droit : formulaire --- */}
            <div className="w-full lg:w-1/2 flex items-center justify-center px-6 py-24 relative"
                 style={{
                     background: '#f5f0e8',
                     backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 27px, rgba(148,163,184,0.12) 28px), repeating-linear-gradient(90deg, transparent, transparent 27px, rgba(148,163,184,0.12) 28px)'
                 }}>

                <div className="relative w-full max-w-md">

                    {/* Numéro de dossier */}
                    <div className="text-[9px] text-slate-400 tracking-[0.4em] uppercase mb-8 flex items-center gap-3">
                        <span>FORM. N° 2026-LOGIN-01</span>
                        <span className="flex-1 border-t border-dashed border-slate-300" />
                        <span>{new Date().toLocaleDateString('fr-FR')}</span>
                    </div>

                    {/* Logo mobile uniquement */}
                    <div className="flex lg:hidden items-center gap-3 mb-10">
                        <div className="w-9 h-9 border-2 border-blue-600 flex items-center justify-center bg-blue-600 rotate-[-2deg]"
                             style={{ boxShadow: '2px 2px 0 #10b981' }}>
                            <span className="text-white font-black text-[10px]">CY</span>
                        </div>
                        <span className="font-black tracking-widest uppercase text-lg text-slate-900">
                            CY<span className="text-blue-600">EDIN</span>
                        </span>
                    </div>

                    {/* En-tête formulaire */}
                    <div className="mb-8">
                        {/* Tampon titre */}
                        <div className="inline-block mb-4">
                            <div className="px-4 py-2 border-2 border-slate-800 rotate-[-1deg] bg-slate-900"
                                 style={{ boxShadow: '3px 3px 0 #2563eb' }}>
                                <span className="text-[11px] font-black text-white uppercase tracking-[0.35em]">
                                    Connexion
                                </span>
                            </div>
                        </div>
                        <p className="text-xs text-slate-500 font-black uppercase tracking-widest mt-3">
                            Accès espace CY Tech — Identifiez-vous
                        </p>
                    </div>

                    <form onSubmit={submit}>
                    {/* Message status */}
                    {status && (
                        <div className="mb-6 px-4 py-3 border border-dashed border-emerald-500 bg-emerald-50/80 text-xs font-bold text-emerald-700 uppercase tracking-wider"
                             style={{ boxShadow: '2px 2px 0 #6ee7b7' }}>
                            ✓ {status}
                        </div>
                    )}

                    {/* Formulaire dans un "cadre document" */}
                    <div className="border-2 border-slate-300 bg-white/70 p-6 space-y-5"
                         style={{ boxShadow: '4px 4px 0 #94a3b8' }}>

                        {/* Label entête cadre */}
                        <div className="text-[9px] font-black text-slate-400 uppercase tracking-[0.4em] border-b border-dashed border-slate-200 pb-3 -mt-1">
                            § Renseignements obligatoires
                        </div>

                        {/* Email */}
                        <div>
                            <InputLabel
                                htmlFor="email"
                                value="[01] Adresse e-mail"
                                className="block text-[10px] font-black uppercase tracking-widest text-slate-500 mb-2"
                            />
                            <TextInput
                                id="email"
                                type="email"
                                name="email"
                                value={data.email}
                                className="w-full px-4 py-3 bg-[#f5f0e8] border border-dashed border-slate-400 text-slate-900 text-sm font-mono placeholder-slate-300 focus:outline-none focus:border-blue-500 focus:bg-white transition-all"
                                autoComplete="username"
                                isFocused={true}
                                placeholder="prenom.nom@cytech.fr"
                                onChange={(e) => setData('email', e.target.value)}
                            />
                            <InputError message={errors.email} className="mt-1.5 text-[10px] font-black text-red-500 uppercase tracking-wider" />
                        </div>

                        {/* Mot de passe */}
                        <div>
                            <div className="flex items-center justify-between mb-2">
                                <InputLabel
                                    htmlFor="password"
                                    value="[02] Mot de passe"
                                    className="text-[10px] font-black uppercase tracking-widest text-slate-500"
                                />
                                {canResetPassword && (
                                    <Link
                                        href={route('password.request')}
                                        className="text-[10px] font-black text-blue-600 hover:text-blue-800 uppercase tracking-wider transition border-b border-dashed border-blue-300"
                                    >
                                        Oublié ?
                                    </Link>
                                )}
                            </div>
                            <TextInput
                                id="password"
                                type="password"
                                name="mot_de_passe"
                                value={data.mot_de_passe}
                                className="w-full px-4 py-3 bg-[#f5f0e8] border border-dashed border-slate-400 text-slate-900 text-sm font-mono placeholder-slate-300 focus:outline-none focus:border-blue-500 focus:bg-white transition-all"
                                autoComplete="current-password"
                                placeholder="••••••••"
                                onChange={(e) => setData('mot_de_passe', e.target.value)}
                            />
                            <InputError message={errors.password} className="mt-1.5 text-[10px] font-black text-red-500 uppercase tracking-wider" />
                        </div>

                        {/* Se souvenir */}
                        <div className="flex items-center gap-2.5 pt-1">
                            <Checkbox
                                id="remember"
                                name="remember"
                                checked={data.remember}
                                onChange={(e) => setData('remember', e.target.checked)}
                                className="w-4 h-4 border-2 border-slate-400 rounded-none text-blue-600 focus:ring-blue-500"
                            />
                            <label htmlFor="remember" className="text-xs font-black text-slate-500 cursor-pointer select-none uppercase tracking-widest">
                                □ Se souvenir de moi
                            </label>
                        </div>
                    </div>

                    {/* Bouton CTA */}
                    <button
                        type="submit"
                        disabled={processing}
                        className="mt-5 w-full py-4 bg-blue-600 text-white font-black text-xs uppercase tracking-widest border-2 border-blue-700 hover:bg-blue-700 transition-colors disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-3 group"
                        style={{ boxShadow: processing ? 'none' : '4px 4px 0 #10b981' }}
                    >
                        {processing ? (
                            <>
                                <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"/>
                                </svg>
                                Connexion en cours…
                            </>
                        ) : (
                            <>
                                <span className="text-emerald-300">▶</span>
                                Valider et accéder
                                <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M17 8l4 4m0 0l-4 4m4-4H3"/>
                                </svg>
                            </>
                        )}
                    </button>

                    </form>

                    {/* Retour accueil */}
                    <div className="mt-6 text-center">
                        <Link
                            href="/"
                            className="text-[10px] font-black text-slate-400 hover:text-blue-600 uppercase tracking-[0.4em] transition border-b border-dashed border-slate-300 hover:border-blue-400 pb-0.5"
                        >
                            ← Retour à l'accueil
                        </Link>
                    </div>

                    {/* Footer */}
                    <div className="mt-14 flex items-center gap-3">
                        <div className="flex-1 border-t border-dashed border-slate-300" />
                        <div className="text-[9px] font-black text-slate-300 uppercase tracking-widest">
                            CYedin © 2026 — CY Tech
                        </div>
                        <div className="flex-1 border-t border-dashed border-slate-300" />
                    </div>
                </div>
            </div>

            {/* Perforations bas */}
            <div className="fixed bottom-0 left-0 w-full h-[18px] bg-slate-800 z-[100]"
                 style={{ backgroundImage: 'repeating-linear-gradient(90deg, transparent, transparent 20px, #f5f0e8 20px, #f5f0e8 26px, transparent 26px, transparent 46px)' }} />
        </div>
    );
}