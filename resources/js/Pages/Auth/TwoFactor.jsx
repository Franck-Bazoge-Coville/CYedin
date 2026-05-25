import InputError from '@/Components/UI/InputError';
import TextInput from '@/Components/UI/TextInput';
import { Head, Link, useForm, usePage } from '@inertiajs/react';

export default function TwoFactor({ email }) {
    const { status } = usePage().props;

    const { data, setData, post, processing, errors } = useForm({ code: '' });

    function submit(e) {
        e.preventDefault();
        post(route('2fa.store'));
    }

    return (
        <div className="min-h-screen flex items-center justify-center font-mono text-slate-900 px-4 py-24"
             style={{
                 background: '#f5f0e8',
                 backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 27px, rgba(148,163,184,0.12) 28px), repeating-linear-gradient(90deg, transparent, transparent 27px, rgba(148,163,184,0.12) 28px)'
             }}>
            <Head title="Vérification — CYedin" />

            {/* Perforations top */}
            <div className="fixed top-0 left-0 w-full z-[100] h-[18px] bg-slate-800"
                 style={{ backgroundImage: 'repeating-linear-gradient(90deg, transparent, transparent 20px, #f5f0e8 20px, #f5f0e8 26px, transparent 26px, transparent 46px)' }} />

            {/* Perforations bas */}
            <div className="fixed bottom-0 left-0 w-full z-[100] h-[18px] bg-slate-800"
                 style={{ backgroundImage: 'repeating-linear-gradient(90deg, transparent, transparent 20px, #f5f0e8 20px, #f5f0e8 26px, transparent 26px, transparent 46px)' }} />

            <div className="w-full max-w-md">

                {/* Logo */}
                <div className="flex items-center gap-3 mb-8">
                    <div className="w-10 h-10 border-2 border-blue-600 flex items-center justify-center bg-blue-600 rotate-[-2deg]"
                         style={{ boxShadow: '2px 2px 0 #10b981' }}>
                        <span className="text-white font-black text-xs tracking-tighter">CY</span>
                    </div>
                    <div>
                        <span className="font-black tracking-widest uppercase text-lg leading-none text-slate-900">
                            CY<span className="text-blue-600">EDIN</span>
                        </span>
                        <div className="text-[9px] text-slate-400 tracking-[0.3em] uppercase">v2.0.26</div>
                    </div>
                </div>

                {/* Numéro de dossier */}
                <div className="text-[9px] text-slate-400 tracking-[0.4em] uppercase mb-8 flex items-center gap-3">
                    <span>FORM. N° 2026-2FA-01</span>
                    <span className="flex-1 border-t border-dashed border-slate-300" />
                    <span>{new Date().toLocaleDateString('fr-FR')}</span>
                </div>

                {/* Tampon titre */}
                <div className="mb-6">
                    <div className="inline-block mb-4">
                        <div className="px-4 py-2 border-2 border-slate-800 rotate-[-1deg] bg-slate-900"
                             style={{ boxShadow: '3px 3px 0 #2563eb' }}>
                            <span className="text-[11px] font-black text-white uppercase tracking-[0.35em]">
                                Vérification 2 étapes
                            </span>
                        </div>
                    </div>

                    {/* Description style encart "Objet :" */}
                    <div className="border border-dashed border-slate-400 p-4 bg-white/50 relative"
                         style={{ boxShadow: 'inset 0 0 0 1px rgba(148,163,184,0.15)' }}>
                        <div className="absolute -top-2.5 left-3 bg-[#f5f0e8] px-2 text-[9px] font-black text-slate-500 uppercase tracking-widest">
                            Objet
                        </div>
                        <p className="text-xs text-slate-600 leading-loose">
                            Un code à 6 chiffres a été envoyé à{' '}
                            <span className="font-black text-slate-900 border-b border-dashed border-slate-400">{email}</span>.
                            {' '}Saisissez-le ci-dessous pour accéder à votre espace.
                        </p>
                    </div>
                </div>

                {/* Message status */}
                {status && (
                    <div className="mb-5 px-4 py-3 border border-dashed border-emerald-500 bg-emerald-50/80 text-[10px] font-black text-emerald-700 uppercase tracking-wider"
                         style={{ boxShadow: '2px 2px 0 #6ee7b7' }}>
                        ✓ {status}
                    </div>
                )}

                {/* Cadre formulaire */}
                <div className="border-2 border-slate-300 bg-white/70 p-6 mb-5"
                     style={{ boxShadow: '4px 4px 0 #94a3b8' }}>

                    <div className="text-[9px] font-black text-slate-400 uppercase tracking-[0.4em] border-b border-dashed border-slate-200 pb-3 mb-5">
                        § Code de vérification — 6 chiffres
                    </div>

                    <form onSubmit={submit} className="space-y-5">
                        <div>
                            <label className="block text-[10px] font-black uppercase tracking-widest text-slate-500 mb-3">
                                [01] Code reçu par e-mail
                            </label>

                            <TextInput
                                id="code"
                                type="text"
                                name="code"
                                value={data.code}
                                className="w-full px-4 py-4 text-center text-3xl font-black bg-[#f5f0e8] border-2 border-dashed border-slate-400 text-slate-900 focus:outline-none focus:border-blue-500 focus:bg-white transition-all placeholder-slate-300"
                                style={{ letterSpacing: '0.6em' }}
                                maxLength={6}
                                placeholder="000000"
                                isFocused={true}
                                onChange={e => setData('code', e.target.value.replace(/\D/g, ''))}
                            />

                            {/* Barre de progression 6 segments */}
                            <div className="flex gap-1 mt-2">
                                {Array.from({ length: 6 }).map((_, i) => (
                                    <div key={i}
                                         className={`h-1 flex-1 transition-all duration-200 ${i < data.code.length ? 'bg-blue-600' : 'bg-slate-200'}`} />
                                ))}
                            </div>

                            <InputError message={errors.code} className="mt-2 text-[10px] font-black text-red-500 uppercase tracking-wider" />
                        </div>

                        <button
                            type="submit"
                            disabled={processing || data.code.length !== 6}
                            className="w-full py-4 bg-blue-600 text-white font-black text-xs uppercase tracking-widest border-2 border-blue-700 hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-3 group"
                            style={{ boxShadow: (processing || data.code.length !== 6) ? 'none' : '4px 4px 0 #10b981' }}
                        >
                            {processing ? (
                                <>
                                    <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"/>
                                    </svg>
                                    Vérification…
                                </>
                            ) : (
                                <>
                                    <span className="text-emerald-300">▶</span>
                                    Valider le code
                                    <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                                    </svg>
                                </>
                            )}
                        </button>
                    </form>
                </div>

                {/* Liens secondaires */}
                <div className="flex flex-col items-center gap-3">
                    <div className="flex items-center gap-1 w-full">
                        {Array.from({ length: 36 }).map((_, i) => (
                            <div key={i} className="flex-none w-1 h-1 rounded-full bg-slate-300" />
                        ))}
                    </div>

                    <Link
                        href={route('2fa.resend')}
                        method="post"
                        as="button"
                        className="text-[10px] font-black text-blue-600 hover:text-blue-800 uppercase tracking-[0.4em] transition border-b border-dashed border-blue-300 hover:border-blue-600 pb-0.5"
                    >
                        ↺ Renvoyer un code
                    </Link>

                    <Link
                        href={route('login')}
                        className="text-[10px] font-black text-slate-400 hover:text-slate-600 uppercase tracking-[0.4em] transition"
                    >
                        ← Retour à la connexion
                    </Link>
                </div>

                {/* Footer */}
                <div className="mt-12 flex items-center gap-3">
                    <div className="flex-1 border-t border-dashed border-slate-300" />
                    <div className="text-[9px] font-black text-slate-300 uppercase tracking-widest">
                        CYedin © 2026 — CY Tech
                    </div>
                    <div className="flex-1 border-t border-dashed border-slate-300" />
                </div>
            </div>
        </div>
    );
}