import { Dakar } from './Dakar'
import { useEffect, useRef, useState } from 'react'
import { listings, type Listing } from './content/listings'
import { siteContent as agence } from './content/siteContent'

function Logo() {
  return <a className="logo" href="#/" aria-label={agence.name + ' — Accueil'}>
    <svg aria-hidden="true" viewBox="0 0 40 40" width="42" height="42" fill="none" stroke="currentColor" strokeWidth="2.5">
      <path d="M4 34V16L20 4l16 12v18H25V18H15v16Z"/><path d="M1 23L20 10l19 13"/>
    </svg><span>Immo LOGEMENT <b>Rassoul</b></span>
  </a>
}

function Recherche({ params = new URLSearchParams() }) {
  const [type, setType] = useState(params.get('type') || '')
  const [city, setCity] = useState(params.get('city') || '')
  const [beds, setBeds] = useState(params.get('beds') || '')
  const query = new URLSearchParams(Object.entries({type, city, beds}).filter(([,v]) => v)).toString()
  const suffix = query ? '?' + query : ''
  useEffect(() => {
    history.replaceState(null, '', '#/properties' + suffix)
  }, [suffix])

  const normaliser = (s: string) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/œ/g,'oe').replace(/[-\s]/g,'')
  const results = listings.filter(b =>
    (!type || b.location === (type === 'rent')) &&
    normaliser(b.quartier + ' ' + b.ville).includes(normaliser(city)) &&
    b.chambres >= Number(beds))

  return <>
    <form className="catalogue-controls" onSubmit={e => e.preventDefault()}>
      <label><span>Projet</span>
        <select value={type} onChange={e => {setType(e.target.value)}}>
          <option value="">Achat ou location</option><option value="sale">Acheter</option><option value="rent">Louer</option>
        </select>
      </label>
      <label><span>Ville ou quartier</span>
        <input placeholder="Dakar, Mermoz…" value={city} onChange={e => setCity(e.target.value)}/>
      </label>
      <label><span>Chambres</span>
        <select value={beds} onChange={e => setBeds(e.target.value)}>
          <option value="">Toutes</option>{[1,2,3,4,5].map(n => <option key={n} value={n}>{n} et plus</option>)}
        </select>
      </label>

    </form>

      <div className="results-meta"><strong role="status">{results.length} bien{results.length === 1 ? '' : 's'}</strong>
        <button onClick={() => {setType(''); setCity(''); setBeds('')}}>Effacer les filtres</button>
      </div>
      {results.length ? <Grille biens={results} suffix={suffix}/> : <p>Aucun bien ne correspond à votre recherche. Essayez un autre quartier ou réduisez le nombre de chambres.</p>}
  </>
}

const photosBiens: Record<string, {src: string; alt: string}> = {
  'almadies': {src: './almadies.png', alt: 'Villa avec véranda et piscine aux Almadies'},
  'sacre-coeur': {src: './sacre-coeur.png', alt: 'Salon lumineux du duplex avec escalier à Sacré-Cœur'},
  'ouakam': {src: './ouakam.png', alt: 'Balcon avec vue sur les toits à Ouakam'},
  'ngor': {src: './ngor.png', alt: 'Séjour avec cuisine ouverte à Ngor'},
  'fann': {src: './fann.png', alt: 'Patio arboré de la villa à Fann Résidence'},
  'liberte': {src: './liberte.png', alt: 'Salle à manger familiale à Liberté 6'},
  'yoff': {src: './yoff.png', alt: 'Séjour en étage à Yoff'},
  'mamelles': {src: './mamelles.png', alt: 'Coin repas sur le toit-terrasse aux Mamelles'},
  'diamalaye': {src: './diamalaye.png', alt: 'Cour avec cuisine extérieure à Diamalaye'},
  mermoz: {src: './dakar.png', alt: 'Séjour ouvert sur une terrasse ombragée à Mermoz'},
  saly: {src: './saly.png', alt: 'Villa de plain-pied avec piscine à Saly'},
  thies: {src: './thies.png', alt: 'Maison familiale avec jardin à Thiès'},
}

function Illustration({bien}: {bien: Listing}) {
  const photo = photosBiens[bien.slug]
  return <div className={'listing-visual accent-' + bien.accent}>
    <span className="visual-tag">{bien.location ? 'À louer' : 'À vendre'}</span>
    {photo ? <img src={photo.src} alt={photo.alt} loading="lazy" width="1280" height="720"/>
      : <Dakar variant={listings.indexOf(bien)+1}/>}
  </div>
}

function Infos({bien: b}: {bien: Listing}) {
  return <>
    <p>{b.quartier}, {b.ville}</p>
    <div className="facts"><span>{b.chambres} ch.</span><span>{b.bains} sdb</span><span>{b.surface} m²</span></div>
  </>
}

function Grille({biens, suffix = ''}: {biens: Listing[], suffix?: string}) {
  return <div className="listing-grid">{biens.map(b => <a key={b.slug} className="listing-card" href={'#/properties/' + b.slug + suffix}>
    <Illustration bien={b}/>
    <div className="listing-card-body"><h3>{b.titre}</h3><Infos bien={b}/></div>
  </a>)}</div>
}

function Photos() {
  return <div className="photos">
    <img src="./facade.jpg" alt="Façade éclairée d’une maison à étages avec balcons" loading="lazy"/>
    <img src="./piscine.jpg" alt="Cour avec piscine et terrasse aménagée" loading="lazy"/>
  </div>
}

function Accueil() {
  const rating = agence.googleRating
  const video = useRef<HTMLVideoElement>(null)
  const [playing, setPlaying] = useState(false)
  const [failed, setFailed] = useState(false)
  useEffect(() => {
    const clip = video.current!
    const motion = matchMedia('(prefers-reduced-motion: reduce)')
    const sync = () => {
      if (motion.matches) clip.pause()
      else clip.play().catch(() => setPlaying(false))
    }
    sync()
    motion.addEventListener('change', sync)
    return () => motion.removeEventListener('change', sync)
  }, [])
  return <main className="home">
    <section className="hero-home">
      <video ref={video} muted playsInline loop aria-hidden="true" poster="./piscine.jpg"
        src="./visite.mp4" onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)}
        onError={() => setFailed(true)}/>
      <div className="hero-copy">
        <p className="eyebrow">Immobilier à Dakar</p>
        <h1>Trouvez votre <em>chez-vous.</em></h1>
        <a href="#/properties">Découvrir nos biens →</a>
      </div>
      {!failed && <button className="playback" aria-label={playing ? 'Mettre la vidéo en pause' : 'Lire la vidéo'}
        onClick={() => playing ? video.current?.pause() : video.current?.play().catch(() => setFailed(true))}>
        {playing ? 'Ⅱ' : '▶'}
      </button>}
    </section>
    <section className="intro">
      <Photos/>
      <div><h2>{agence.name}</h2>
        <p>Basée à Mermoz, notre agence vous accompagne pour acheter, louer ou vendre un bien à Dakar et au Sénégal.</p>
        <a className="text-link" href="#/contact">Nous contacter →</a>
      </div>
    </section>
    <section className="google-reviews">
      <div>
        <h2>Avis Google</h2>
        <p><span className="stars" aria-hidden="true">{"★".repeat(Math.round(rating.score))}</span> <strong>{rating.score.toFixed(1).replace(".", ",")} / 5</strong> · {rating.count} avis</p>
      </div>
      <a className="text-link" href={rating.url} target="_blank" rel="noopener noreferrer">
        Lire les avis sur Google Maps ↗
      </a>
    </section>
  </main>
}

function Detail({slug, query}: {slug: string, query: string}) {
  const b = listings.find(item => item.slug === slug)
  return <main className="detail-page">
    <a className="back-link" href={'#/properties' + (query ? '?' + query : '')}>← Retour aux résultats</a>
    {!b ? <h1>Bien introuvable</h1> : <div className="detail-grid">
      <Illustration bien={b}/>
      <div className="detail-copy"><p className="eyebrow">Annonce fictive</p>
        <h1>{b.titre}</h1><Infos bien={b}/>
        <p>{b.description}</p><a className="primary-button" href="#/contact">Parler de mon projet →</a>
      </div>
    </div>}
  </main>
}

function Agence({page}: {page: string}) {
  const vente = page === 'sell'
  const whatsapp = new URL(agence.whatsappHref)
  if (vente) whatsapp.searchParams.set('text', 'Bonjour, je souhaite vendre mon bien. Voici le quartier et la surface : ')
  return <main className="properties-page agence">
    <p className="eyebrow">{agence.name}</p>
    <h1>{vente ? 'Vendre mon bien' : page === 'contact' ? 'Nous contacter' : 'Notre agence'}</h1>
    <p>{vente ? 'Indiquez le quartier et la surface dans votre message.' : agence.description}</p>
    {page !== 'contact' && !vente && <Photos/>}
    <p>{agence.location}</p>
    <a className="primary-button" href={whatsapp.href}>Écrire sur WhatsApp ↗</a>
    <p><a href={agence.phoneHref}>Appeler le {agence.phoneDisplay}</a></p>
    <a href={agence.emailHref}>{agence.email}</a>
  </main>
}

export default function App() {
  const [hash, setHash] = useState(window.location.hash)
  useEffect(() => {
    const change = () => {setHash(window.location.hash); window.scrollTo(0,0)}
    window.addEventListener('hashchange', change)
    return () => window.removeEventListener('hashchange', change)
  }, [])
  const [path, query = ''] = hash.slice(2).split('?')
  useEffect(() => {
    const heading = document.querySelector('h1')
    document.title = (heading?.textContent || 'Immobilier à Dakar') + ' | ' + agence.name
    if (hash && heading) {
      heading.tabIndex = -1
      heading.focus({preventScroll:true})
    }
  }, [hash])
  const params = new URLSearchParams(query)
  if (path === 'buy' || path === 'rent') params.set('type', path === 'buy' ? 'sale' : 'rent')
  return <>
    <header className="site-header"><Logo/><nav aria-label="Navigation principale">
      <a aria-current={path.startsWith('properties') ? 'page' : undefined} href="#/properties">Nos biens</a><a aria-current={path.startsWith('sell') ? 'page' : undefined} href="#/sell">Vendre</a><a aria-current={path.startsWith('about') ? 'page' : undefined} href="#/about">L’agence</a>
      <a aria-current={path === 'contact' ? 'page' : undefined} className="header-cta" href="#/contact">Contact ↗</a>
    </nav></header>
    {path.startsWith('properties/') ? <Detail slug={path.slice(11)} query={query}/> :
      ['properties','buy','rent'].includes(path) ? <main className="properties-page">
        <p className="eyebrow">Catalogue de démonstration · Annonces fictives</p>
        <h1>Nos biens au <em>Sénégal</em></h1><Recherche key={hash} params={params}/>
      </main> : ['contact','sell','about','a-propos'].includes(path) ? <Agence page={path}/> : <Accueil/>}
    <footer><div><Logo/><p>{agence.location}</p></div>
      <div className="footer-links"><a href={agence.phoneHref}>{agence.phoneDisplay}</a><a href={agence.emailHref}>{agence.email}</a></div>
      <small>© {new Date().getFullYear()} {agence.name} · Annonces fictives</small>
    </footer>
  </>
}
