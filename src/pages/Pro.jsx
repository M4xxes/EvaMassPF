import PageHeader from '../components/ui/PageHeader.jsx'
import ProjectCard from '../components/project/ProjectCard.jsx'
import SiteCard from '../components/project/SiteCard.jsx'
import Reveal from '../components/ui/Reveal.jsx'
import { t, pro, clean, experiencesPro, projetsPersonnels } from '../lib/content.js'

/**
 * Projets professionnels / personnels — une seule page, sans sous-page :
 * - « Expériences professionnelles » (#experiences) : stages, et demain CDI / CDD, au même format.
 *   Pour en ajouter une : un projet de type « Professionnel », rangé dans une catégorie
 *   de la rubrique professionnelle (Stages, ou une nouvelle catégorie « CDI »…).
 * - « Projets personnels » (#personnels) : projets de type « Personnel » + autres sites (Evastre Photographie).
 */
function Section({ id, titre, children }) {
  return (
    <section id={id} className="container-site scroll-mt-28 pt-8 md:pt-12" aria-labelledby={`titre-${id}`}>
      <Reveal as="h2" id={`titre-${id}`} className="mb-10 border-t border-line pt-8 text-[clamp(2.2rem,5vw,4rem)]">
        {titre}
      </Reveal>
      {children}
    </section>
  )
}

export default function Pro() {
  const experiences = experiencesPro()
  const personnels = projetsPersonnels()
  const sites = (pro.liens || []).filter((l) => clean(l.url))

  return (
    <>
      <PageHeader kicker={t.nav_pro} title={pro.titre} intro={clean(pro.intro)} />

      {experiences.length > 0 && (
        <Section id="experiences" titre={t.titre_experiences_pro}>
          <ul className="grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
            {experiences.map((p, i) => (
              <Reveal as="li" key={p.slug} delay={(i % 3) * 100}>
                <ProjectCard projet={p} headingLevel="h3" />
              </Reveal>
            ))}
          </ul>
        </Section>
      )}

      {(personnels.length > 0 || sites.length > 0) && (
        <Section id="personnels" titre={t.titre_projets_perso}>
          {personnels.length > 0 && (
            <ul className="mb-14 grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
              {personnels.map((p, i) => (
                <Reveal as="li" key={p.slug} delay={(i % 3) * 100}><ProjectCard projet={p} headingLevel="h3" /></Reveal>
              ))}
            </ul>
          )}
          <ul className="grid gap-8">
            {sites.map((s, i) => (
              <Reveal as="li" key={s.url} delay={i * 80}><SiteCard site={s} /></Reveal>
            ))}
          </ul>
        </Section>
      )}
    </>
  )
}
