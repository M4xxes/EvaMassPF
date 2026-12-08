import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import Picture from './Picture.jsx'
import SocialIcon from '../ui/SocialIcon.jsx'
import { clean, t } from '../../lib/content.js'

/**
 * Identifiant (URN) d'un post LinkedIn, pour l'embed officiel.
 * - champ « urn » s'il est rempli (ex. urn:li:share:7123… copié depuis « … » → « Intégrer ce post ») ;
 * - sinon déduit de l'URL du post : « …-activity-7506019236025339904-Ky1l » → urn:li:activity:7506019236025339904.
 */
export function urnLinkedIn(post) {
  // TODO: si l'URL du post ne contient pas « activity-… », coller l'URN du post LinkedIn
  // dans le champ « URN » (CMS → Projets → Posts LinkedIn), ex. urn:li:share:7123456789012345678
  const urn = clean(post.urn)
  if (urn) return urn.startsWith('urn:li:') ? urn : `urn:li:activity:${urn}`
  const m = String(post.url || '').match(/(?:activity|share|ugcPost)[-:](\d{15,})/)
  return m ? `urn:li:activity:${m[1]}` : ''
}

/** Carte de prévisualisation maison (quand aucun embed n'est possible) : logo, image, extrait, date, bouton. */
function CarteRepli({ post }) {
  return (
    <div className="flex h-full flex-col overflow-hidden rounded-sm border border-line bg-surface">
      {clean(post.image) && (
        <div className="relative aspect-[1.91/1] overflow-hidden">
          <Picture src={post.image} alt={clean(post.titre) || t.publications_linkedin} sizes="(min-width: 768px) 45vw, 100vw" className="absolute inset-0" imgClassName="h-full w-full object-cover" />
        </div>
      )}
      <div className="flex flex-1 flex-col gap-4 p-6">
        <SocialIcon name="linkedin" className="h-7 w-8 text-[#0A66C2]" />
        {clean(post.titre) && <p className="font-serif text-2xl leading-tight">{post.titre}</p>}
        {clean(post.extrait) && <p className="text-muted">{post.extrait}</p>}
        {clean(post.date) && <p className="label">{post.date}</p>}
      </div>
    </div>
  )
}

/**
 * Post LinkedIn : embed officiel ou carte de repli.
 * L'iframe (et les cookies de LinkedIn) n'est chargée qu'après une première interaction
 * (défilement, souris, toucher, clavier) et lorsque le post approche de l'écran :
 * l'affichage initial de la page n'est pas ralenti par LinkedIn.
 */
export default function LinkedInEmbed({ post, hauteur = 640 }) {
  const urn = urnLinkedIn(post)
  const url = clean(post.url) || (urn ? `https://www.linkedin.com/feed/update/${urn}/` : '')
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!urn || !el) return
    let proche = false
    let interaction = false
    const evenements = ['scroll', 'pointermove', 'pointerdown', 'touchstart', 'keydown']
    const verifier = () => {
      if (proche && interaction) {
        setVisible(true)
        nettoyer()
      }
    }
    const surInteraction = () => {
      interaction = true
      verifier()
    }
    const io = 'IntersectionObserver' in window
      ? new IntersectionObserver(([e]) => {
          proche = e.isIntersecting
          verifier()
        }, { rootMargin: '200px 0px' })
      : null
    function nettoyer() {
      io?.disconnect()
      evenements.forEach((ev) => window.removeEventListener(ev, surInteraction))
    }
    if (io) io.observe(el)
    else proche = true
    evenements.forEach((ev) => window.addEventListener(ev, surInteraction, { passive: true }))
    return nettoyer
  }, [urn])

  return (
    <figure className="flex h-full flex-col">
      {urn ? (
        <div ref={ref} className="overflow-hidden rounded-sm border border-line bg-white" style={{ minHeight: hauteur }}>
          {visible ? (
            <iframe
              src={`https://www.linkedin.com/embed/feed/update/${urn}`}
              title={clean(post.titre) || `${t.publications_linkedin} — ${urn}`}
              loading="lazy"
              height={hauteur}
              className="block w-full"
              allowFullScreen
            />
          ) : (
            // Emplacement réservé (même hauteur) en attendant le chargement
            <div className="grid place-items-center" style={{ height: hauteur }} aria-hidden="true">
              <SocialIcon name="linkedin" className="h-10 w-12 text-[#0A66C2] opacity-40" />
            </div>
          )}
        </div>
      ) : (
        <CarteRepli post={post} />
      )}
      {url && (
        <figcaption className="mt-4">
          <a href={url} target="_blank" rel="noopener noreferrer" className="label link-underline inline-flex items-center gap-2 hover:text-accent">
            {t.voir_post_linkedin} <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
            <span className="sr-only">{t.nouvel_onglet}</span>
          </a>
        </figcaption>
      )}
    </figure>
  )
}
