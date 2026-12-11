import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Link } from '@tanstack/react-router';
import { useServerFn } from '@tanstack/react-start';
import { useMutation } from '@tanstack/react-query';
import { ArrowLeft, ArrowRight, Camera, Check, CheckCircle2, ImagePlus, LoaderCircle, Trash2, ShieldCheck, Pencil } from 'lucide-react';
import { blankDetails, services, requestSchema, validatePhotos, photoProblem, detailError, detailLabels, photosRequired, replyOptions, estimationScopes, brocanteScopes, estimationCategories, brocanteCategories, successionTypes, UNKNOWN, TO_SPECIFY, MAX_PHOTOS, type Kind, type Details, type Reply } from '@/lib/dossiers';
import { submitRequest } from '@/lib/dossiers.functions';

function Choices({ label, options, value, onChange, multiple = false }: { label: string; options: readonly string[]; value: string; onChange: (v: string) => void; multiple?: boolean }) {
  const selected = multiple ? value.split(', ').filter(Boolean) : [value];
  return <fieldset className="choice-group"><legend>{label}</legend><div>{options.map(o => { const on = selected.includes(o); return <button type="button" key={o} aria-pressed={on} className={on ? 'chip on' : 'chip'} onClick={() => { if (!multiple) { onChange(on ? '' : o); return; } const next = on ? selected.filter(s => s !== o) : [...selected, o]; onChange(next.join(', ')); }}>{on && <Check size={14} />}{o}</button>; })}</div></fieldset>;
}

export function RequestForm({ kind, onBack }: { kind: Kind; onBack: () => void }) {
  const [step, setStep] = useState(0);
  const [details, setDetails] = useState<Details>({ ...blankDetails });
  const [contact, setContact] = useState({ name: '', town: '', phone: '', email: '' });
  const [reply, setReply] = useState<Reply | ''>('');
  const [files, setFiles] = useState<File[]>([]);
  const [previews, setPreviews] = useState<string[]>([]);
  const [error, setError] = useState('');
  const [reference, setReference] = useState('');
  const key = useRef(''); const honeypot = useRef<HTMLInputElement>(null);
  useEffect(() => { key.current = crypto.randomUUID(); }, []);
  useEffect(() => { const urls = files.map(f => URL.createObjectURL(f)); setPreviews(urls); return () => urls.forEach(u => URL.revokeObjectURL(u)); }, [files]);
  const submit = useServerFn(submitRequest);
  const mutation = useMutation({ mutationFn: submit, onSuccess: data => setReference(data.reference), onError: e => setError(e instanceof Error && e.message.length < 200 ? e.message : 'L’envoi a échoué. Votre saisie est conservée : réessayez.') });
  const set = (name: keyof Details) => (v: string) => setDetails(d => ({ ...d, [name]: v }));
  const input = (name: keyof Details, label: string, opts: { optional?: boolean; type?: string; area?: boolean; placeholder?: string } = {}) => <label className="field" key={name}>{label}{opts.optional && <span className="optional">Facultatif</span>}{opts.area ? <textarea rows={4} value={details[name]} maxLength={3000} placeholder={opts.placeholder} onChange={e => set(name)(e.target.value)} /> : <input type={opts.type ?? 'text'} value={details[name] === UNKNOWN || details[name] === TO_SPECIFY ? '' : details[name]} disabled={details[name] === UNKNOWN || details[name] === TO_SPECIFY} maxLength={300} placeholder={opts.placeholder} onChange={e => set(name)(e.target.value)} />}</label>;
  const unsure = (name: keyof Details, label: string) => <label className="checkbox"><input type="checkbox" checked={details[name] === label} onChange={e => set(name)(e.target.checked ? label : '')} /> {label}</label>;
  const go = (n: number) => { setError(''); setStep(n); window.scrollTo({ top: 0, behavior: 'smooth' }); };
  function next() {
    if (step === 0) { const err = detailError(kind, details, contact.town); if (err) { setError(err); return; } }
    if (step === 1) { try { validatePhotos(kind, files); } catch (e) { setError((e as Error).message); return; } }
    go(step + 1);
  }
  function addFiles(list: FileList | null) {
    if (!list) return;
    const ok: File[] = []; const problems: string[] = [];
    for (const f of Array.from(list)) { const p = photoProblem(f); if (p) problems.push(`« ${f.name} » ${p}`); else ok.push(f); }
    let merged = [...files, ...ok];
    if (merged.length > MAX_PHOTOS) { problems.push(`Seules ${MAX_PHOTOS} photos peuvent être jointes : les dernières n’ont pas été ajoutées.`); merged = merged.slice(0, MAX_PHOTOS); }
    setFiles(merged); setError(problems.join(' '));
  }
  function send() {
    if (mutation.isPending) return;
    setError('');
    const payload = { key: key.current, kind, ...contact, reply, details, website: honeypot.current?.value ?? '' };
    const result = requestSchema.safeParse(payload);
    if (!result.success) { setError(result.error.issues[0]?.message ?? 'Vérifiez vos informations.'); return; }
    try { validatePhotos(kind, files); } catch (e) { setError((e as Error).message); return; }
    const form = new FormData(); form.set('payload', JSON.stringify(result.data)); files.forEach(f => form.append('photos', f));
    mutation.mutate({ data: form });
  }
  if (reference) return <section className="form-panel confirmation"><CheckCircle2 size={48} /><p className="eyebrow">MERCI POUR VOTRE CONFIANCE</p><h1>Votre demande a bien été reçue</h1><p>Notre équipe étudie votre dossier et vous répondra par {reply ? replyOptions[reply] : 'le moyen indiqué'}.</p><div className="reference">Votre référence <strong>{reference}</strong></div><p className="small">Conservez cette référence pour nos prochains échanges.</p><button className="primary-button" onClick={onBack}>Retour à l’accueil <ArrowRight size={17} /></button></section>;

  const filled = Object.entries(details).filter(([, v]) => v);
  const Recap = ({ title, to, children }: { title: string; to: number; children: ReactNode }) => <div className="recap-block"><div className="recap-head"><h3>{title}</h3><button type="button" className="text-button" onClick={() => go(to)} aria-label={`Modifier : ${title}`}><Pencil size={14} /> Modifier</button></div>{children}</div>;

  return <section className="form-panel">
    <button className="text-button" onClick={onBack}><ArrowLeft size={16} /> Tous les services</button>
    <p className="eyebrow">VOTRE DEMANDE, EN QUELQUES MINUTES</p>
    <h1>{services[kind].label}</h1>
    <div className="steps">{['Votre demande', 'Vos photos', 'Vos coordonnées'].map((s, i) => <div className={step === i ? 'active' : step > i ? 'done' : ''} key={s}><span>{step > i ? <Check size={14} /> : i + 1}</span>{s}</div>)}</div>
    <div className="form-body">
      {step === 0 && <>
        <h2>Votre demande</h2><p className="small">{services[kind].text}</p>
        {kind === 'estimation' && <><Choices label="Il s’agit de" options={estimationScopes} value={details.scope} onChange={set('scope')} /><Choices label="Catégories" options={estimationCategories} value={details.categories} onChange={set('categories')} multiple />{input('description', 'Courte description', { area: true, placeholder: 'Ce que vous savez de son histoire, ses particularités…' })}<details className="optional-details"><summary>Ajouter des précisions facultatives</summary><div className="form-grid">{input('dimensions', 'Dimensions', { optional: true })}{input('signature', 'Signature ou poinçon', { optional: true })}{input('provenance', 'Provenance', { optional: true })}</div></details></>}
        {kind === 'rachat' && <>{input('category', 'Que souhaitez-vous vendre ?', { placeholder: 'Ex. : une commode ancienne, un tableau…' })}{input('quantity', 'Quantité approximative', { placeholder: 'Ex. : 1 pièce, une dizaine…' })}{input('description', 'Courte description', { area: true, placeholder: 'État, époque, histoire de l’objet…' })}{input('price', 'Prix souhaité', { optional: true })}</>}
        {kind === 'brocante' && <><Choices label="Il s’agit de" options={brocanteScopes} value={details.scope} onChange={set('scope')} /><Choices label="Catégories (plusieurs choix possibles)" options={brocanteCategories} value={details.categories} onChange={set('categories')} multiple />{input('quantity', 'Quantité approximative')}{unsure('quantity', TO_SPECIFY)}{input('description', 'Courte description', { area: true, optional: true })}</>}
        {kind === 'succession' && <><Choices label="Prestation souhaitée" options={successionTypes} value={details.successionType} onChange={set('successionType')} /><label className="field">Type de logement<select value={details.housing} onChange={e => set('housing')(e.target.value)}><option value="">Sélectionnez</option>{['Maison', 'Appartement', 'Cave ou grenier', 'Garage ou dépendance', 'Autre'].map(s => <option key={s}>{s}</option>)}</select></label><label className="field">Commune<input value={contact.town} maxLength={100} onChange={e => setContact({ ...contact, town: e.target.value })} /></label>{input('rooms', 'Pièces concernées', { placeholder: 'Ex. : salon, chambres, grenier…' })}{input('volume', 'Volume approximatif', { placeholder: 'Ex. : 3 pièces meublées' })}{unsure('volume', UNKNOWN)}{input('access', 'Accès (étage, ascenseur, stationnement…)')}{unsure('access', UNKNOWN)}{input('address', 'Adresse complète', { optional: true })}{input('date', 'Date souhaitée', { optional: true, type: 'date' })}</>}
      </>}
      {step === 1 && <>
        <h2>Vos photos</h2>
        <p className="small">{photosRequired(kind) ? 'Prenez une vue d’ensemble et ajoutez, si possible, un détail de la signature, du poinçon ou d’un défaut.' : 'Les photos sont facultatives. Des vues d’ensemble des pièces nous aideront à préparer notre visite.'}</p>
        <div className="upload-area"><ImagePlus size={32} /><h3>Ajoutez vos photos</h3><p>JPG, PNG ou WebP · 8 Mo par photo<br />6 photos maximum · 16 Mo au total</p><div className="upload-actions"><label className="primary-button"><Camera size={17} /> Prendre une photo<input aria-label="Prendre une photo" type="file" accept="image/jpeg,image/png,image/webp" capture="environment" onChange={e => { addFiles(e.target.files); e.target.value = ''; }} /></label><label className="secondary-button">Choisir dans la galerie<input aria-label="Choisir dans la galerie" type="file" accept="image/jpeg,image/png,image/webp" multiple onChange={e => { addFiles(e.target.files); e.target.value = ''; }} /></label></div></div>
        <div className="photo-grid">{previews.map((url, i) => <div key={url}><img src={url} alt={`Photo ${i + 1}`} /><button aria-label={`Supprimer la photo ${i + 1}`} onClick={() => setFiles(files.filter((_, j) => i !== j))}><Trash2 size={16} /></button></div>)}</div>
      </>}
      {step === 2 && <>
        <h2>Vos coordonnées</h2>
        <div className="form-grid"><label className="field">Nom<input autoComplete="name" maxLength={100} value={contact.name} onChange={e => setContact({ ...contact, name: e.target.value })} /></label>{kind !== 'succession' && <label className="field">Commune<input autoComplete="address-level2" maxLength={100} value={contact.town} onChange={e => setContact({ ...contact, town: e.target.value })} /></label>}</div>
        <Choices label="Comment préférez-vous recevoir notre réponse ?" options={Object.values(replyOptions)} value={reply ? replyOptions[reply] : ''} onChange={v => setReply((Object.entries(replyOptions).find(([, l]) => l === v)?.[0] as Reply | undefined) ?? '')} />
        {(reply === 'whatsapp' || reply === 'phone') && <label className="field">{reply === 'whatsapp' ? 'Numéro WhatsApp' : 'Téléphone'}<input type="tel" autoComplete="tel" maxLength={30} value={contact.phone} onChange={e => setContact({ ...contact, phone: e.target.value })} /></label>}
        {reply === 'email' && <label className="field">E-mail<input type="email" autoComplete="email" maxLength={255} value={contact.email} onChange={e => setContact({ ...contact, email: e.target.value })} /></label>}
        <input className="honeypot" ref={honeypot} name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />
        <div className="recap"><p className="eyebrow">RÉCAPITULATIF AVANT ENVOI</p>
          <Recap title={services[kind].label} to={0}><dl>{filled.map(([k, v]) => <div key={k}><dt>{detailLabels[k]}</dt><dd>{v}</dd></div>)}</dl></Recap>
          <Recap title={`${files.length} photo${files.length > 1 ? 's' : ''}`} to={1}>{previews.length ? <div className="recap-photos">{previews.map((u, i) => <img key={u} src={u} alt={`Aperçu ${i + 1}`} />)}</div> : <p className="small">Aucune photo jointe.</p>}</Recap>
        </div>
        <div className="privacy-note"><ShieldCheck size={20} /><p>Vos coordonnées et vos photos servent uniquement à traiter votre demande par notre équipe. Aucune estimation automatique : un membre de l’équipe vous répond. <Link to="/confidentialite">Politique de confidentialité</Link></p></div>
      </>}
      {error && <p role="alert" className="form-error">{error}</p>}
      <div className="form-actions">{step > 0 ? <button className="text-button" disabled={mutation.isPending} onClick={() => go(step - 1)}><ArrowLeft size={16} /> Précédent</button> : <span className="small">Premier avis gratuit</span>}{step < 2 ? <button className="primary-button" onClick={next}>Continuer <ArrowRight size={18} /></button> : <button className="primary-button" disabled={mutation.isPending} onClick={send}>{mutation.isPending ? <><LoaderCircle className="spin" size={18} /> Envoi en cours…</> : <>Envoyer ma demande <ArrowRight size={18} /></>}</button>}</div>
    </div>
  </section>;
}
