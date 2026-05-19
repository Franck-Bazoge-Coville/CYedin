import EtudiantLayout from '@/Layouts/EtudiantLayout';
import { Head, useForm } from '@inertiajs/react';
import { useRef, useState } from 'react';

export default function EtudiantProfil({ etudiant, status }) {
    const bioForm = useForm({ bio: etudiant?.bio ?? '' });
    const photoForm = useForm({ photo: null });
    const fileInputRef = useRef(null);
    const [photoPreview, setPhotoPreview] = useState(etudiant?.photo_profil ?? null);

    function handlePhotoChange(e) {
        const file = e.target.files[0];
        if (!file) return;
        photoForm.setData('photo', file);
        setPhotoPreview(URL.createObjectURL(file));
    }

    function submitBio(e) {
        e.preventDefault();
        bioForm.patch(route('etudiant.profil.update'));
    }

    function submitPhoto(e) {
        e.preventDefault();
        photoForm.post(route('etudiant.profil.photo'), {
            onSuccess: () => photoForm.reset('photo'),
        });
    }

    function removePhoto() {
        if (!confirm('Supprimer la photo de profil ?')) return;
        photoForm.delete(route('etudiant.profil.photo.remove'), {
            onSuccess: () => setPhotoPreview(null),
        });
    }

    const initials = `${etudiant?.prenom?.[0] ?? ''}${etudiant?.nom?.[0] ?? ''}`.toUpperCase();

    return (
        <EtudiantLayout title="Mon profil">
            <Head title="Mon profil" />

            <div className="max-w-2xl mx-auto space-y-6">

                {/* Card identité */}
                <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6">
                    <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-5">Identité</h3>

                    {/* Photo + infos */}
                    <div className="flex items-center gap-5 mb-6">
                        {/* Avatar */}
                        <div className="relative shrink-0">
                            {photoPreview ? (
                                <img
                                    src={photoPreview}
                                    alt="Photo de profil"
                                    className="w-20 h-20 rounded-2xl object-cover border-2 border-slate-100"
                                />
                            ) : (
                                <div className="w-20 h-20 rounded-2xl bg-blue-100 flex items-center justify-center text-blue-700 font-black text-2xl border-2 border-slate-100">
                                    {initials || '?'}
                                </div>
                            )}
                        </div>

                        <div className="flex-1 min-w-0">
                            <p className="font-bold text-slate-900 text-lg truncate">
                                {etudiant?.prenom} {etudiant?.nom}
                            </p>
                            <p className="text-sm text-slate-500 truncate">{etudiant?.email}</p>
                            <p className="text-xs text-slate-400 mt-1">
                                Filière&nbsp;
                                <span className="font-semibold text-blue-600">{etudiant?.filiere}</span>
                                {etudiant?.niveau_etud && (
                                    <> · Niveau {etudiant.niveau_etud}</>
                                )}
                            </p>
                        </div>
                    </div>

                    {/* Formulaire photo */}
                    <form onSubmit={submitPhoto} className="flex items-center gap-3 flex-wrap">
                        <input
                            ref={fileInputRef}
                            type="file"
                            accept="image/jpeg,image/png,image/webp"
                            className="hidden"
                            onChange={handlePhotoChange}
                        />
                        <button
                            type="button"
                            onClick={() => fileInputRef.current?.click()}
                            className="px-4 py-2 text-sm font-semibold bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl transition-colors"
                        >
                            Choisir une photo
                        </button>

                        {photoForm.data.photo && (
                            <button
                                type="submit"
                                disabled={photoForm.processing}
                                className="px-4 py-2 text-sm font-semibold bg-blue-600 hover:bg-blue-700 text-white rounded-xl transition-colors disabled:opacity-60"
                            >
                                {photoForm.processing ? 'Envoi…' : 'Enregistrer'}
                            </button>
                        )}

                        {photoPreview && !photoForm.data.photo && (
                            <button
                                type="button"
                                onClick={removePhoto}
                                disabled={photoForm.processing}
                                className="px-4 py-2 text-sm font-semibold text-red-500 hover:bg-red-50 rounded-xl transition-colors disabled:opacity-60"
                            >
                                Supprimer la photo
                            </button>
                        )}

                        {photoForm.errors.photo && (
                            <p className="w-full text-xs text-red-500">{photoForm.errors.photo}</p>
                        )}
                    </form>

                    <p className="mt-2 text-xs text-slate-400">
                        JPG, PNG ou WEBP — 2 Mo max
                    </p>
                </div>

                {/* Card bio */}
                <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6">
                    <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-5">Présentation</h3>

                    <form onSubmit={submitBio} className="space-y-4">
                        <div>
                            <label htmlFor="bio" className="block text-sm font-semibold text-slate-700 mb-1">
                                Bio
                            </label>
                            <textarea
                                id="bio"
                                rows={5}
                                maxLength={1000}
                                value={bioForm.data.bio}
                                onChange={e => bioForm.setData('bio', e.target.value)}
                                placeholder="Quelques mots sur vous, vos intérêts, vos objectifs de stage…"
                                className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm text-slate-800 placeholder-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                            />
                            <div className="flex justify-between mt-1">
                                {bioForm.errors.bio ? (
                                    <p className="text-xs text-red-500">{bioForm.errors.bio}</p>
                                ) : <span />}
                                <p className="text-xs text-slate-400">
                                    {bioForm.data.bio?.length ?? 0} / 1000
                                </p>
                            </div>
                        </div>

                        <div className="flex items-center gap-3">
                            <button
                                type="submit"
                                disabled={bioForm.processing}
                                className="px-5 py-2 text-sm font-semibold bg-blue-600 hover:bg-blue-700 text-white rounded-xl transition-colors disabled:opacity-60"
                            >
                                {bioForm.processing ? 'Enregistrement…' : 'Enregistrer'}
                            </button>

                            {status === 'profil-mis-a-jour' && (
                                <p className="text-sm text-green-600 font-medium">Profil mis à jour ✓</p>
                            )}
                            {status === 'photo-mise-a-jour' && (
                                <p className="text-sm text-green-600 font-medium">Photo mise à jour ✓</p>
                            )}
                            {status === 'photo-supprimee' && (
                                <p className="text-sm text-slate-500 font-medium">Photo supprimée</p>
                            )}
                        </div>
                    </form>
                </div>

            </div>
        </EtudiantLayout>
    );
}
