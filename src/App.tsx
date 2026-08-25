import { useLenis } from './hooks/useLenis'
import { Navbar } from './components/Navbar'
import { Hero } from './components/Hero'
import { InsideStudyNode } from './components/InsideStudyNode'
import { TeacherSection } from './components/TeacherSection'
import { InteractiveStudySurface } from './components/InteractiveStudySurface'
import { HowItWorks } from './components/HowItWorks'
import { FeaturePillars } from './components/FeaturePillars'
import { SchoolsSection } from './components/SchoolsSection'
import { DesignedForSection } from './components/DesignedForSection'
import { Pricing } from './components/Pricing'
import { Comparison } from './components/Comparison'
import { FAQ } from './components/FAQ'
import { FinalCTA } from './components/FinalCTA'
import { Footer } from './components/Footer'

function App() {
  useLenis()

  return (
    <>
      {/* Subtle dot grid that fades out — only visible near top */}
      <div
        className="pointer-events-none fixed inset-0 z-0 opacity-[0.18]"
        style={{
          backgroundImage: [
            'linear-gradient(rgba(193,125,44,0.15) 1px, transparent 1px)',
            'linear-gradient(90deg, rgba(193,125,44,0.15) 1px, transparent 1px)',
          ].join(', '),
          backgroundSize: '44px 44px',
          maskImage: 'linear-gradient(to bottom, black 0%, transparent 60%)',
          WebkitMaskImage: 'linear-gradient(to bottom, black 0%, transparent 60%)',
        }}
        aria-hidden="true"
      />

      <div className="relative z-10">
        <Navbar />

        <main id="main-content">
          <Hero />
          <InsideStudyNode />
          <TeacherSection />
          <InteractiveStudySurface />
          <HowItWorks />
          <FeaturePillars />
          <SchoolsSection />
          <DesignedForSection />
          <Pricing />
          <Comparison />
          <FAQ />
          <FinalCTA />
        </main>

        <Footer />
      </div>
    </>
  )
}

export default App
