import type { Metadata } from 'next'
import HeroBand from '@/components/HeroBand'
import CaseStudyCard from '@/components/CaseStudyCard'
import { CASE_STUDIES } from '@/lib/content'

export const metadata: Metadata = {
  title: 'Case Studies, FRST',
  description:
    'Three engagements. Real numbers. Nothing airbrushed. Riphah International University, Mobilink Microfinance Bank, IOM Pakistan.',
}

export default function CaseStudiesPage() {
  const { index } = CASE_STUDIES
  const cases = [CASE_STUDIES.riphah, CASE_STUDIES.mobilink, CASE_STUDIES.iom]

  return (
    <>
      <HeroBand
        eyebrow={index.eyebrow}
        headline={index.headline}
        subhead={index.subhead}
        size="medium"
      />

      <section style={{ backgroundColor: '#F5F1E8', padding: '64px 24px' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
            {cases.map((c) => (
              <CaseStudyCard
                key={c.slug}
                client={c.hero.eyebrow}
                result={c.hero.headline}
                subtitle={c.hero.subhead}
                description={c.situation[0]}
                href={`/case-studies/${c.slug}`}
                variant="index"
              />
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
