import { portfolioData } from './data/portfolioData'
import { Navbar } from './components/layout/Navbar'
import { Footer } from './components/layout/Footer'
import { Hero } from './components/sections/Hero'
import { About } from './components/sections/About'
import { Experience } from './components/sections/Experience'
import { PromoBanner } from './components/sections/PromoBanner'
import { LatestWorks } from './components/sections/LatestWorks'
import { BlogInsights } from './components/sections/BlogInsights'
import { CtaSection } from './components/sections/CtaSection'

function App() {
  const { meta, navigation, hero, about, experience, promo, latestWorks, blog, cta, footer } =
    portfolioData

  return (
    <>
      <Navbar navigation={navigation} email={meta.email} />
      <main id="main-content">
        <Hero data={hero} />
        <About data={about} />
        <Experience data={experience} />
        <PromoBanner data={promo} />
        <LatestWorks data={latestWorks} />
        <BlogInsights data={blog} />
        <CtaSection data={cta} email={meta.email} />
      </main>
      <Footer
        navigation={navigation}
        email={footer.email}
        copyright={footer.copyright}
        socials={footer.socials}
      />
    </>
  )
}

export default App
