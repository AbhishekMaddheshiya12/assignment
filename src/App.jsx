import './App.css'
import { lazy, Suspense } from 'react'

const Hero = lazy(() => import('./pages/Hero'))
const About = lazy(() => import('./pages/About'))
const Pricing = lazy(() => import('./pages/Pricing'))
const Amenities = lazy(() => import('./pages/Amenities'))
const FloorPlans = lazy(() => import('./pages/FloorPlans'))
const Gallery = lazy(() => import('./pages/Gallery'))
const ProjectDetails = lazy(() => import('./pages/Specific'))
const Footer = lazy(() => import('./pages/Footer'))

const PageLoader = () => (
  <div className="w-full min-h-[400px] flex items-center justify-center bg-white">
    <div className="flex flex-col items-center gap-4">
      <div className="w-10 h-10 border-4 border-[#e11d48] border-t-transparent rounded-full animate-spin" />
      <p className="text-sm text-gray-400 tracking-widest uppercase">Loading...</p>
    </div>
  </div>
)

function App() {
  return (
    <Suspense fallback={<PageLoader />}>
      <Hero />
      <About />
      <Pricing />
      <Amenities />
      <FloorPlans />
      <Gallery />
      <ProjectDetails />
      <Footer />
    </Suspense>
  )
}

export default App