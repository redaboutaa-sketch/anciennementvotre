import { useRef, useState, type CSSProperties, type PointerEvent as ReactPointerEvent } from 'react';
import { Link } from '@tanstack/react-router';
import { Armchair, BedDouble, BookOpen, Camera, ChevronLeft, ChevronRight, Clock, Coins, Disc3, Flashlight, Frame, Gem, Hand, Lightbulb, Medal, Stamp, Utensils, Warehouse, Watch, Wine, Wrench, type LucideIcon } from 'lucide-react';
import { familyById, objectFamilies } from '@/lib/catalogue';
import etalObjets from '@/assets/etal-objets.png.asset.json';

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));

function FamilyTabs({ selected, onSelect }: { selected: string; onSelect: (id: string) => void }) {
  return <div className="av-family-tabs" role="group" aria-label="Famille d’objets">{objectFamilies.map((family) => <button type="button" key={family.id} aria-pressed={selected === family.id} onClick={() => onSelect(family.id)}>{family.name}</button>)}</div>;
}

/* ---------- Rachat : le plateau ---------- */

const trayHome: Record<string, { x: number; y: number; r: number }> = {
  montres: { x: 25, y: 27, r: 3 }, argenterie: { x: 42, y: 30, r: -3 }, porcelaine: { x: 60, y: 26, r: 2 }, bijoux: { x: 9, y: 30, r: -4 },
  tableaux: { x: 15, y: 73, r: 4 }, monnaies: { x: 33, y: 72, r: -4 }, sculptures: { x: 51, y: 75, r: 2 }, curiosites: { x: 67, y: 70, r: -5 },
};
const DROP = { x: 86, y: 50 };

export function TrayExplorer() {
  const tray = useRef<HTMLDivElement>(null);
  const drag = useRef<{ id: string; startX: number; startY: number; moved: boolean } | null>(null);
  const skipClick = useRef(false);
  const [positions, setPositions] = useState<Record<string, { x: number; y: number }>>({});
  const [dragging, setDragging] = useState<string | null>(null);
  const [selected, setSelected] = useState<string | null>(null);
  const family = selected ? familyById(selected) : null;

  function pick(id: string) {
    setSelected(id);
    setPositions({ [id]: DROP });
  }
  function onDown(event: ReactPointerEvent<HTMLButtonElement>, id: string) {
    if (event.pointerType === 'mouse' && event.button !== 0) return;
    if (window.matchMedia('(max-width: 760px)').matches) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    drag.current = { id, startX: event.clientX, startY: event.clientY, moved: false };
  }
  function onMove(event: ReactPointerEvent<HTMLButtonElement>) {
    const current = drag.current;
    const box = tray.current?.getBoundingClientRect();
    if (!current || !box) return;
    if (!current.moved && Math.hypot(event.clientX - current.startX, event.clientY - current.startY) < 6) return;
    current.moved = true;
    setDragging(current.id);
    setPositions((previous) => ({ ...previous, [current.id]: { x: clamp(((event.clientX - box.left) / box.width) * 100, 6, 94), y: clamp(((event.clientY - box.top) / box.height) * 100, 14, 86) } }));
  }
  function onUp(event: ReactPointerEvent<HTMLButtonElement>) {
    const current = drag.current;
    const box = tray.current?.getBoundingClientRect();
    drag.current = null;
    setDragging(null);
    if (!current?.moved || !box) return;
    skipClick.current = true;
    const dx = event.clientX - (box.left + (DROP.x / 100) * box.width);
    const dy = event.clientY - (box.top + (DROP.y / 100) * box.height);
    if (Math.hypot(dx, dy) < box.height * 0.36) pick(current.id);
    else if (selected === current.id) setSelected(null);
  }

  return (
    <section className="av-section av-tray-section">
      <h2>Sur le plateau, <em>ce que nous rachetons</em></h2>
      <p>Huit familles d’objets anciens. Prenez-en un, posez-le ailleurs, choisissez-le pour voir ce que nous rachetons dans cette famille.</p>
      <div className={`av-tray${selected ? ' has-choice' : ''}`} ref={tray}>
        <div className="av-tray-drop" style={{ left: `${DROP.x}%`, top: `${DROP.y}%` }} aria-hidden="true"><Hand size={18} /><span>Posez ici l’objet qui ressemble au vôtre</span></div>
        {objectFamilies.map((item) => {
          const home = trayHome[item.id]!;
          const position = positions[item.id] ?? home;
          return (
            <button
              type="button"
              key={item.id}
              className={`av-tray-card${dragging === item.id ? ' is-dragging' : ''}${selected === item.id ? ' is-chosen' : ''}`}
              style={{ left: `${position.x}%`, top: `${position.y}%`, '--tilt': `${selected === item.id ? 0 : home.r}deg` } as CSSProperties}
              aria-pressed={selected === item.id}
              aria-label={`Choisir : ${item.name}`}
              onPointerDown={(event) => onDown(event, item.id)}
              onPointerMove={onMove}
              onPointerUp={onUp}
              onPointerCancel={onUp}
              onClick={() => { if (skipClick.current) { skipClick.current = false; return; } pick(item.id); }}
            >
              <img src={item.image} alt="" width={402} height={402} draggable={false} loading="lazy" />
              <span>{item.name}</span>
            </button>
          );
        })}
      </div>
      <div className="av-tray-detail" aria-live="polite">
        {family ? <>
          <img src={family.image} alt={family.name} width={402} height={402} loading="lazy" />
          <div>
            <h3>{family.name}</h3>
            <p>{family.buys}</p>
            <ul>{family.chips.map((chip) => <li key={chip}>{chip}</li>)}</ul>
            <div className="av-tray-actions">
              <Link to="/rachat-antiquites" hash="demande" className="av-gold-button"><Camera size={15} /> Envoyer des photos</Link>
              <Link to="/objets-recherches" search={{ q: '', famille: family.id }}>Voir la famille <ChevronRight size={14} /></Link>
              <button type="button" onClick={() => { setSelected(null); setPositions({}); }}>Reposer l’objet</button>
            </div>
          </div>
        </> : <p className="av-tray-empty">Aucun objet choisi pour l’instant : cliquez sur une carte ou glissez-la dans le cercle.</p>}
      </div>
    </section>
  );
}

/* ---------- Estimation : la loupe ---------- */

export function LoupeExplorer() {
  const [selected, setSelected] = useState('bijoux');
  const [zoom, setZoom] = useState(2.5);
  const [lens, setLens] = useState({ x: 50, y: 50 });
  const [point, setPoint] = useState(0);
  const family = familyById(selected);

  function change(id: string) {
    const next = familyById(id);
    setSelected(id);
    setPoint(0);
    setLens({ x: next.points[0]!.x, y: next.points[0]!.y });
  }
  function follow(event: ReactPointerEvent<HTMLDivElement>) {
    const box = event.currentTarget.getBoundingClientRect();
    setLens({ x: clamp(((event.clientX - box.left) / box.width) * 100, 0, 100), y: clamp(((event.clientY - box.top) / box.height) * 100, 0, 100) });
  }
  function aim(index: number) {
    const target = family.points[index]!;
    setPoint(index);
    setLens({ x: target.x, y: target.y });
  }

  return (
    <section className="av-section av-dark av-explorer av-estimation">
      <h2>Votre objet <em>à la loupe</em></h2>
      <p>Choisissez une famille, promenez la loupe sur l’objet et réglez le grossissement : voici les détails que nous regardons, et les photos qui nous aident à le faire à distance.</p>
      <FamilyTabs selected={selected} onSelect={change} />
      <div className="av-explorer-body">
        <div className="av-loupe-stage" onPointerMove={follow} onPointerDown={follow} style={{ '--lx': lens.x, '--ly': lens.y, '--zoom': zoom } as CSSProperties}>
          <img src={family.image} alt={family.name} width={402} height={402} draggable={false} />
          <div className="av-loupe-lens" aria-hidden="true"><img src={family.image} alt="" draggable={false} /></div>
          {family.points.map((item, index) => <button type="button" key={item.label} className="av-loupe-point" style={{ left: `${item.x}%`, top: `${item.y}%` }} aria-pressed={point === index} aria-label={`Placer la loupe sur : ${item.label}`} onClick={(event) => { event.stopPropagation(); aim(index); }} onPointerDown={(event) => event.stopPropagation()}>{index + 1}</button>)}
          <span className="av-stage-label">{family.name}</span>
        </div>
        <div className="av-object-detail">
          <h3>{family.name}</h3>
          <p>{family.short}</p>
          <label className="av-zoom">Grossissement <span>× {zoom.toFixed(1)}</span><input aria-label="Grossissement de la loupe" type="range" min="1.5" max="4" step="0.1" value={zoom} onChange={(event) => setZoom(Number(event.target.value))} /></label>
          <ol className="av-loupe-list">{family.points.map((item, index) => <li key={item.label}><button type="button" aria-pressed={point === index} onClick={() => aim(index)}><b>{index + 1}</b>{item.label}</button></li>)}</ol>
          <div><strong>Ce que nous regardons</strong><p>{family.examine}</p></div>
          <div><strong>Les photos à nous envoyer</strong><p>{family.photos}</p></div>
          <Link to="/estimation-gratuite" hash="demande" className="av-gold-button"><Camera size={15} /> Envoyer ces photos</Link>
        </div>
      </div>
    </section>
  );
}

/* ---------- Succession : la maison à la lampe torche ---------- */

type Find = { label: string; icon: LucideIcon };
const rooms: { id: string; name: string; icon: LucideIcon; text: string; families: string[]; finds: Find[] }[] = [
  { id: 'grenier', name: 'Grenier', icon: Warehouse, text: 'Cartons, malles et étagères : jouets anciens, cadres, vieux appareils et papiers de famille.', families: ['monnaies', 'tableaux', 'curiosites'], finds: [{ label: 'Jouets en tôle', icon: Coins }, { label: 'Cadres', icon: Frame }, { label: 'Phonographe', icon: Disc3 }] },
  { id: 'chambre', name: 'Chambre', icon: BedDouble, text: 'Tiroirs, boîtes et tables de nuit : bijoux, montres de poche et petites pièces à mettre de côté.', families: ['bijoux', 'montres', 'monnaies'], finds: [{ label: 'Bijoux', icon: Gem }, { label: 'Montre de poche', icon: Watch }, { label: 'Pièces', icon: Coins }] },
  { id: 'bureau', name: 'Bureau', icon: BookOpen, text: 'Albums, tiroirs et vitrines : timbres, appareils photo, gravures et médailles.', families: ['monnaies', 'curiosites', 'tableaux'], finds: [{ label: 'Timbres', icon: Stamp }, { label: 'Appareil photo', icon: Camera }, { label: 'Gravures', icon: Frame }] },
  { id: 'salon', name: 'Salon', icon: Armchair, text: 'Les murs et la cheminée : tableaux, miroirs anciens, pendules de cheminée, bronzes et statuettes.', families: ['tableaux', 'montres', 'sculptures'], finds: [{ label: 'Tableau', icon: Frame }, { label: 'Pendule', icon: Clock }, { label: 'Bronze', icon: Medal }] },
  { id: 'salle', name: 'Salle à manger', icon: Utensils, text: 'Buffets et vaisseliers : ménagères, plats en argent, services en porcelaine et verres en cristal.', families: ['argenterie', 'porcelaine'], finds: [{ label: 'Ménagère', icon: Utensils }, { label: 'Cristal', icon: Wine }] },
  { id: 'cave', name: 'Cave et garage', icon: Wrench, text: 'Établis et étagères : outillage ancien, luminaires, objets techniques et pièces vintage.', families: ['curiosites'], finds: [{ label: 'Outils anciens', icon: Wrench }, { label: 'Luminaire', icon: Lightbulb }] },
];
const totalFinds = rooms.reduce((sum, room) => sum + room.finds.length, 0);

export function HouseExplorer() {
  const [selected, setSelected] = useState('salon');
  const [found, setFound] = useState<string[]>([]);
  const [torch, setTorch] = useState<{ x: number; y: number } | null>(null);
  const room = rooms.find((item) => item.id === selected) ?? rooms[3]!;
  const reveal = (keys: string[]) => setFound((previous) => { const fresh = keys.filter((key) => !previous.includes(key)); return fresh.length ? [...previous, ...fresh] : previous; });
  const openRoom = (id: string) => { setSelected(id); reveal(rooms.find((item) => item.id === id)!.finds.map((find) => `${id}-${find.label}`)); };

  return (
    <section className="av-section av-dark av-house">
      <h2>La maison, <em>pièce par pièce</em></h2>
      <p>Avant de vider un logement, voici où regarder. Promenez la lampe torche dans la maison : les objets à mettre de côté pour une estimation ne sont pas toujours les plus visibles.</p>
      <div className="av-house-body">
        <div
          className={`av-house-plan${torch ? ' has-torch' : ''}`}
          role="group"
          aria-label="Pièces de la maison"
          style={torch ? ({ '--tx': `${torch.x}px`, '--ty': `${torch.y}px` } as CSSProperties) : undefined}
          onPointerMove={(event) => { if (event.pointerType !== 'mouse') return; const box = event.currentTarget.getBoundingClientRect(); setTorch({ x: event.clientX - box.left, y: event.clientY - box.top }); }}
          onPointerLeave={() => setTorch(null)}
        >
          {rooms.map((item) => (
            <button type="button" key={item.id} className={`av-room av-room-${item.id}`} aria-pressed={selected === item.id} aria-label={`Éclairer : ${item.name}`} onClick={() => openRoom(item.id)} onFocus={() => setSelected(item.id)} onPointerEnter={(event) => { if (event.pointerType === 'mouse') setSelected(item.id); }}>
              <span className="av-room-finds">
                {item.finds.map((find) => {
                  const key = `${item.id}-${find.label}`;
                  return <span key={key} className={found.includes(key) ? 'is-found' : ''} onPointerEnter={() => reveal([key])}><find.icon size={30} strokeWidth={1.3} /><small>{find.label}</small></span>;
                })}
              </span>
              <span className="av-room-name"><item.icon size={15} /> {item.name}</span>
            </button>
          ))}
          <span className="av-torch" aria-hidden="true"><Flashlight size={34} strokeWidth={1.4} /></span>
        </div>
        <aside aria-live="polite">
          <span className="av-house-eyebrow"><BookOpen size={14} /> Où regarder</span>
          <h3>{room.name}</h3>
          <p>{room.text}</p>
          <div>{room.families.map((id) => { const family = familyById(id); return <Link key={id} to="/objets-recherches" search={{ q: '', famille: id }}><img src={family.image} alt="" width={26} height={26} loading="lazy" />{family.name}</Link>; })}</div>
          <p className="av-house-count"><strong>{found.length} / {totalFinds}</strong> trouvailles éclairées{found.length === totalFinds ? ' : la maison est passée en revue.' : ''}</p>
          {found.length > 0 && <button type="button" className="av-house-reset" onClick={() => setFound([])}>Éteindre la lampe</button>}
        </aside>
      </div>
    </section>
  );
}

/* ---------- Brocante : l’étal sous le projecteur ---------- */

const stallPoints = [
  { title: 'Pendules, réveils et horloges', text: 'La marque, le mécanisme, l’état du cadran et de la sonnerie.', x: 12, y: 67 },
  { title: 'Téléphones anciens', text: 'Le modèle, la matière, le cadran et le fonctionnement.', x: 80, y: 23 },
  { title: 'Bronzes et statuettes', text: 'La signature, la fonte, le sujet et la patine.', x: 66, y: 44 },
  { title: 'Vases et objets décoratifs', text: 'Le décor, la matière, la marque et les restaurations.', x: 19, y: 27 },
  { title: 'Vieux papiers et livres', text: 'Cartes postales, reliures, affiches et petites collections.', x: 84, y: 71 },
  { title: 'Instruments et objets techniques', text: 'La marque, l’époque, la rareté et l’état des optiques.', x: 44, y: 50 },
];

export function StallExplorer() {
  const [selected, setSelected] = useState(0);
  const [spot, setSpot] = useState({ x: stallPoints[0]!.x, y: stallPoints[0]!.y });
  const point = stallPoints[selected]!;
  const go = (index: number) => { const next = (index + stallPoints.length) % stallPoints.length; setSelected(next); setSpot({ x: stallPoints[next]!.x, y: stallPoints[next]!.y }); };

  function follow(event: ReactPointerEvent<HTMLDivElement>) {
    const box = event.currentTarget.getBoundingClientRect();
    const x = clamp(((event.clientX - box.left) / box.width) * 100, 0, 100);
    const y = clamp(((event.clientY - box.top) / box.height) * 100, 0, 100);
    setSpot({ x, y });
    const ratio = box.width / box.height;
    const near = stallPoints.findIndex((item) => Math.hypot((item.x - x) * ratio, item.y - y) < 9);
    if (near >= 0) setSelected(near);
  }

  return (
    <section className="av-section av-dark av-stall">
      <h2>Un étal de brocante, <em>point par point</em></h2>
      <p>Sur un étal, tout se mélange. Promenez le projecteur, visez un objet numéroté : voici ce que nous regardons sur chacun.</p>
      <div className="av-stall-image" onPointerMove={follow} onPointerDown={follow} style={{ '--sx': `${spot.x}%`, '--sy': `${spot.y}%` } as CSSProperties}>
        <img src={etalObjets.url} alt="Étal de brocante : réveil, téléphone, bronze, vase, livres anciens et microscope" width={1536} height={1024} loading="lazy" draggable={false} />
        <span className="av-stall-shade" aria-hidden="true" />
        <div className="av-stall-nav" onPointerMove={(event) => event.stopPropagation()} onPointerDown={(event) => event.stopPropagation()}>
          <button type="button" aria-label="Objet précédent" onClick={() => go(selected - 1)}><ChevronLeft size={16} /></button>
          <span>{selected + 1} / {stallPoints.length}</span>
          <button type="button" aria-label="Objet suivant" onClick={() => go(selected + 1)}><ChevronRight size={16} /></button>
        </div>
        {stallPoints.map((item, index) => <button type="button" className="av-stall-point" key={item.title} aria-label={`Voir : ${item.title}`} aria-pressed={selected === index} onClick={() => go(index)} style={{ left: `${item.x}%`, top: `${item.y}%` }}>{index + 1}</button>)}
        <div className="av-stall-caption" aria-live="polite"><strong>{selected + 1}. {point.title}</strong><span>{point.text}</span></div>
      </div>
      <ol className="av-stall-legend">{stallPoints.map((item, index) => <li key={item.title}><button type="button" aria-pressed={selected === index} onClick={() => go(index)}><b>{index + 1}</b><span><strong>{item.title}</strong>{item.text}</span></button></li>)}</ol>
    </section>
  );
}
