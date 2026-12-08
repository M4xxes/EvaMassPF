import { ArrowRight } from 'lucide-react'
import Picture from '../media/Picture.jsx'
import { clean, t } from '../../lib/content.js'

/**
 * Carte d'un site externe (ex. Evastre Photographie) : grande capture du site, titre,
 * une ligne de description et un bouton « Voir le site → » (nouvel onglet).
 * Données : Réglages du site → Page « Pro / Perso » → Autres sites.
 */
export default function SiteCard({ site }) {
  const image = clean(site.image)
  return (
    <a
      href={site.url}
      target="_blank"
      rel="noopener noreferrer"
      className="group grid overflow-hidden rounded-sm border border-line bg-surface transition duration-500 ease-cine hover:-translate-y-1 hover:shadow-[0_24px_60px_-24px_rgba(0,0,0,0.45)] md:grid-cols-[3fr_2fr]"
    >
      <div className="relative aspect-[16/10] overflow-hidden bg-bg md:aspect-auto md:min-h-[22rem]">
        {image ? (
          <Picture
            src={image}
            alt={clean(site.image_alt) || `Aperçu du site ${site.titre}`}
            sizes="(min-width: 768px) 60vw, 100vw"
            className="absolute inset-0"
            imgClassName="h-full w-full object-cover object-top transition duration-[1.4s] ease-cine group-hover:scale-[1.05]"
          />
        ) : (
          // TODO: ajouter une capture du site (champ « Image » dans le CMS)
          <span aria-hidden="true" className="absolute inset-0 grid place-items-center p-6 text-center font-serif text-[clamp(2.5rem,5vw,4.5rem)] text-muted">
            {site.titre}
          </span>
        )}
      </div>
      <div className="flex flex-col justify-between gap-8 p-6 md:p-10">
        <div>
          <p className="label mb-4">{t.site_web}</p>
          <h3 className="text-[clamp(2.2rem,4vw,3.6rem)] transition-colors duration-500 group-hover:text-accent">{site.titre}</h3>
          {clean(site.description) && <p className="mt-4 max-w-[36ch] text-muted">{site.description}</p>}
        </div>
        <span className="inline-flex min-h-11 w-fit items-center gap-3 rounded-full bg-fg px-6 py-3 font-mono text-[12px] uppercase tracking-label text-bg transition group-hover:bg-accent">
          {t.voir_site}
          <ArrowRight aria-hidden="true" className="h-4 w-4 transition group-hover:translate-x-1" />
          <span className="sr-only">{t.nouvel_onglet}</span>
        </span>
      </div>
    </a>
  )
}
