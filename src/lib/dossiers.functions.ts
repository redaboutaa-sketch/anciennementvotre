import { createServerFn } from '@tanstack/react-start';
import { setResponseHeader } from '@tanstack/react-start/server';
import { z } from 'zod';
import { requireSupabaseAuth } from '@/integrations/supabase/auth-middleware';
import { requestSchema, validatePhotos, statuses } from './dossiers';
export const submitRequest = createServerFn({method:'POST'}).inputValidator((value: FormData) => {
 if(!(value instanceof FormData)) throw new Error('Formulaire invalide.');
 const payload = requestSchema.parse(JSON.parse(String(value.get('payload'))));
 const files = value.getAll('photos').filter((f): f is File => f instanceof File);
 validatePhotos(payload.kind,files);
 if(Date.now()-payload.started < 1500 || payload.started > Date.now()) throw new Error('Veuillez vérifier votre demande et réessayer.');
 return {payload,files};
}).handler(async ({data}) => {
 setResponseHeader('Cache-Control','no-store');
 const {supabaseAdmin} = await import('@/integrations/supabase/client.server');
 const {data:existing,error:lookupError} = await supabaseAdmin.from('requests').select('reference').eq('submission_key',data.payload.key).maybeSingle();
 if(lookupError) throw new Error('La réception est temporairement indisponible. Vos informations sont conservées.');
 if(existing) return {reference:existing.reference};
 const paths:string[]=[];
 for(const [index,file] of data.files.entries()) {
   const bytes = new Uint8Array(await file.arrayBuffer());
   const jpeg = bytes[0]===255 && bytes[1]===216 && bytes[2]===255;
   const png = bytes[0]===137 && bytes[1]===80 && bytes[2]===78 && bytes[3]===71;
   const webp = new TextDecoder().decode(bytes.slice(0,4))==='RIFF' && new TextDecoder().decode(bytes.slice(8,12))==='WEBP';
   if(!(file.type==='image/jpeg'&&jpeg || file.type==='image/png'&&png || file.type==='image/webp'&&webp)) throw new Error('Une photo n’est pas un fichier image valide.');
   const ext = file.type==='image/jpeg'?'jpg':file.type==='image/png'?'png':'webp';
   const path=`${data.payload.key}/${index}.${ext}`;
   const {error}=await supabaseAdmin.storage.from('dossier-photos').upload(path,bytes,{contentType:file.type,upsert:true});
   if(error) throw new Error('Une photo n’a pas pu être enregistrée. Réessayez sans quitter cette page.');
   paths.push(path);
 }
 const p=data.payload;
 const {data:row,error}=await supabaseAdmin.from('requests').insert({submission_key:p.key,kind:p.kind,name:p.name,town:p.town,phone:p.phone,email:p.email,details:p.details,photo_paths:paths}).select('reference').single();
 if(error) {
   const {data:retry}=await supabaseAdmin.from('requests').select('reference').eq('submission_key',p.key).maybeSingle();
   if(retry) return {reference:retry.reference};
   throw new Error('L’enregistrement a échoué. Votre saisie est conservée : réessayez.');
 }
 return {reference:row.reference};
});
export const getTeamData = createServerFn({method:'GET'}).middleware([requireSupabaseAuth]).inputValidator((value:{q?:string;kind?:string;status?:string})=>z.object({q:z.string().max(100).optional(),kind:z.string().optional(),status:z.string().optional()}).parse(value)).handler(async ({context,data})=>{
 setResponseHeader('Cache-Control','no-store');
 const {data:allowed}=await context.supabase.rpc('has_role',{_user_id:context.userId,_role:'team'});
 if(!allowed) throw new Error('Ce compte n’est pas autorisé à accéder aux dossiers.');
 let query=context.supabase.from('requests').select('id,reference,created_at,kind,name,town,status').order('created_at',{ascending:false}).limit(200);
 if(data.kind && ['objet','lot','debarras'].includes(data.kind)) query=query.eq('kind',data.kind);
 if(data.status && statuses.some(s=>s===data.status)) query=query.eq('status',data.status);
 if(data.q) {const safe=data.q.replace(/[^\p{L}\p{N}\s-]/gu,''); if(safe) query=query.or(`reference.ilike.%${safe}%,name.ilike.%${safe}%,town.ilike.%${safe}%`);}
 const {data:rows,error}=await query;
 if(error) throw new Error('Impossible de charger les dossiers.');
 return rows;
});
export const getDossier = createServerFn({method:'GET'}).middleware([requireSupabaseAuth]).inputValidator((v:{id:string})=>z.object({id:z.uuid()}).parse(v)).handler(async ({context,data})=>{
 setResponseHeader('Cache-Control','no-store');
 const {data:row,error}=await context.supabase.from('requests').select('*').eq('id',data.id).single();
 if(error) throw new Error('Dossier introuvable ou accès non autorisé.');
 const photos:string[]=[];
 for(const path of row.photo_paths) {const {data:url}=await context.supabase.storage.from('dossier-photos').createSignedUrl(path,1800); if(url) photos.push(url.signedUrl);}
 const {data:history}=await context.supabase.from('request_history').select('id,status,created_at').eq('request_id',row.id).order('created_at',{ascending:false});
 return {row,photos,history:history??[]};
});
export const updateDossier = createServerFn({method:'POST'}).middleware([requireSupabaseAuth]).inputValidator((v:{id:string;status:string;notes:string})=>z.object({id:z.uuid(),status:z.enum(statuses),notes:z.string().max(20000)}).parse(v)).handler(async ({context,data})=>{
 const {data:row,error}=await context.supabase.from('requests').update({status:data.status,notes:data.notes}).eq('id',data.id).select('id').single();
 if(error || !row) throw new Error('Modification impossible : vérifiez votre accès équipe.');
 return {ok:true};
});
