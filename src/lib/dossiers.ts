import { z } from 'zod';
export const kinds = { objet: 'Faire estimer un objet', lot: 'Proposer un lot à la vente', debarras: 'Demander un débarras de succession' };
export type Kind = keyof typeof kinds;
export const statuses = ['Nouveau','À examiner','Informations demandées','Rendez-vous proposé','Proposition de rachat','Terminé','Sans suite'] as const;
const text = (max: number) => z.string().trim().max(max);
export const detailSchema = z.object({ category: text(100), description: text(3000), dimensions: text(200), signature: text(200), condition: text(200), provenance: text(300), quantity: text(100), housing: text(100), access: text(1000), volume: text(200), date: text(30), address: text(300) });
export const requestSchema = z.object({ key: z.uuid(), kind: z.enum(['objet','lot','debarras']), name: text(100).min(1,'Indiquez votre nom.'), town: text(100).min(1,'Indiquez votre commune.'), phone: text(30).refine(v => !v || /^[+\d\s().-]{6,30}$/.test(v),'Vérifiez votre téléphone.'), email: text(255).refine(v => !v || z.email().safeParse(v).success,'Vérifiez votre e-mail.'), details: detailSchema, website: z.string().max(0), started: z.number() }).superRefine((v,ctx) => {
 if (!v.phone && !v.email) ctx.addIssue({code:'custom',message:'Indiquez un téléphone ou un e-mail.',path:['phone']});
 if (v.kind !== 'debarras' && (!v.details.category || !v.details.description)) ctx.addIssue({code:'custom',message:'Indiquez le type d’objet et une description.',path:['details']});
 if(v.kind === 'lot' && !v.details.quantity) ctx.addIssue({code:'custom',message:'Précisez la quantité ou choisissez « Quantité à préciser ».',path:['details']});
 if(v.kind === 'debarras' && (!v.details.housing || !v.details.access || !v.details.volume)) ctx.addIssue({code:'custom',message:'Précisez le logement, l’accès et le volume.',path:['details']});
});
export function validatePhotos(kind: Kind, files: {size:number;type:string}[]) {
 if(kind !== 'debarras' && files.length === 0) throw new Error('Ajoutez au moins une photo.');
 if(files.length > 6) throw new Error('Vous pouvez joindre jusqu’à 6 photos.');
 if(files.some(f=>f.size===0 || f.size>8*1024*1024 || !['image/jpeg','image/png','image/webp'].includes(f.type))) throw new Error('Utilisez des photos JPG, PNG ou WebP de moins de 8 Mo.');
 if(files.reduce((n,f)=>n+f.size,0)>16*1024*1024) throw new Error('Les photos ne doivent pas dépasser 16 Mo au total.');
}
export const blankDetails = {category:'',description:'',dimensions:'',signature:'',condition:'',provenance:'',quantity:'',housing:'',access:'',volume:'',date:'',address:''};
export function meta(title:string,description:string) { return {meta:[{title:`${title} — Anciennement vôtre`},{name:'description',content:description},{property:'og:title',content:`${title} — Anciennement vôtre`},{property:'og:description',content:description},{property:'og:type',content:'website'},{name:'twitter:card',content:'summary_large_image'}]}; }
