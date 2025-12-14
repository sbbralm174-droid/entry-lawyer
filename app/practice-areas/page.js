import PracticeAreasHero from '@/components/practice-areas/PracticeAreasHero'
import PracticeAreasGrid from '@/components/practice-areas/PracticeAreasGrid'
import WhyChooseUs from '@/components/home/WhyChooseUs'
import ProcessSteps from '@/components/practice-areas/ProcessSteps'
import FAQ from '@/components/practice-areas/FAQ'
import ContactCTA from '@/components/home/ContactCTA'

export default function PracticeAreasPage() {
  return (
    <div className="pt-32 pb-20">
      <PracticeAreasHero />
      <PracticeAreasGrid />
      <WhyChooseUs />
      <ProcessSteps />
      <FAQ />
      <ContactCTA />
    </div>
  )
}