import Hero from '@/components/home/Hero'
import PracticeAreas from '@/components/home/PracticeAreas'
import WhyChooseUs from '@/components/home/WhyChooseUs'
import Testimonials from '@/components/home/Testimonials'
import ContactCTA from '@/components/home/ContactCTA'
import LocationMap from '@/components/home/LocationMap'

export default function HomePage() {
  return (
    <>
      <Hero />
      <PracticeAreas />
      <WhyChooseUs />
      <Testimonials />
      <LocationMap />
      <ContactCTA />
    </>
  )
}