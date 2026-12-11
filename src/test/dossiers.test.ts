import {describe,it,expect} from 'vitest';
import {requestSchema,blankDetails,validatePhotos} from '@/lib/dossiers';
const valid={key:'00000000-0000-4000-8000-000000000001',kind:'objet',name:'Client',town:'Loos',phone:'0762142467',email:'',details:{...blankDetails,category:'Vase',description:'Vase ancien'},website:'',started:1000};
describe('Règles des dossiers',()=>{
 it('exige une photo pour un objet',()=>expect(()=>validatePhotos('objet',[])).toThrow());
 it('exige une photo pour un lot',()=>expect(()=>validatePhotos('lot',[])).toThrow());
 it('autorise un débarras sans photo',()=>expect(()=>validatePhotos('debarras',[])).not.toThrow());
 it('accepte un téléphone sans e-mail',()=>expect(requestSchema.safeParse(valid).success).toBe(true));
 it('accepte un e-mail sans téléphone',()=>expect(requestSchema.safeParse({...valid,phone:'',email:'client@example.fr'}).success).toBe(true));
 it('exige au moins un moyen de contact',()=>expect(requestSchema.safeParse({...valid,phone:''}).success).toBe(false));
 it('exige le nom et la commune',()=>{expect(requestSchema.safeParse({...valid,name:''}).success).toBe(false);expect(requestSchema.safeParse({...valid,town:''}).success).toBe(false)});
 it('accepte la quantité à préciser',()=>expect(requestSchema.safeParse({...valid,kind:'lot',details:{...valid.details,quantity:'Quantité à préciser'}}).success).toBe(true));
 it('exige la quantité du lot',()=>expect(requestSchema.safeParse({...valid,kind:'lot'}).success).toBe(false));
 it('laisse facultatifs les détails de l’objet',()=>expect(requestSchema.safeParse(valid).success).toBe(true));
 it('exige accès logement et volume pour un débarras',()=>expect(requestSchema.safeParse({...valid,kind:'debarras'}).success).toBe(false));
 it('autorise un débarras sans adresse complète et date',()=>expect(requestSchema.safeParse({...valid,kind:'debarras',details:{...blankDetails,housing:'Maison',access:'Plain-pied',volume:'2 pièces'}}).success).toBe(true));
 it('refuse les formats et tailles invalides',()=>{expect(()=>validatePhotos('objet',[{size:1,type:'application/pdf'}])).toThrow();expect(()=>validatePhotos('objet',[{size:9*1024*1024,type:'image/jpeg'}])).toThrow()});
 it('refuse le champ piège rempli',()=>expect(requestSchema.safeParse({...valid,website:'spam'}).success).toBe(false));
});
