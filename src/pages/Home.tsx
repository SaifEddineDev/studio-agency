import { Hero } from '../sections/Hero'
import { Marquee } from '../components/Marquee'
import { Services } from '../sections/Services'
import { Projects } from '../sections/Projects'
import { About } from '../sections/About'
import { Team } from '../sections/Team'
import { Process } from '../sections/Process'
import { Testimonials } from '../sections/Testimonials'
import { CTA } from '../sections/CTA'
import { Contact } from '../sections/Contact'

export default function Home() {
  return (
    <>
      <Hero />
      <Marquee items={['Creativity', 'Technology', 'Design', 'Quality', 'Professionalism', 'Strategy']} />
      <Services />
      <Projects />
      <About />
      <Team />
      <Process />
      <Testimonials />
      <CTA />
      <Contact />
    </>
  )
}
