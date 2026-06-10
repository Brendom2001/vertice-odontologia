import { Suspense, lazy } from 'react'
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import { AnimatePresence } from 'framer-motion'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import ScrollProgress from './components/ScrollProgress'
import WhatsAppButton from './components/WhatsAppButton'

const Home = lazy(() => import('./pages/Home'))
const Clinica = lazy(() => import('./pages/Clinica'))
const Tratamentos = lazy(() => import('./pages/Tratamentos'))
const Equipe = lazy(() => import('./pages/Equipe'))
const Resultados = lazy(() => import('./pages/Resultados'))
const Contato = lazy(() => import('./pages/Contato'))

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname])
  return null
}

function PageLoader() {
  return (
    <div className="min-h-screen bg-ivory flex items-center justify-center">
      <div className="flex flex-col items-center gap-4">
        <div className="font-display text-xl text-petrol">
          Vértice<span className="text-copper">.</span>
        </div>
        <div className="w-8 h-px bg-copper/30 overflow-hidden">
          <div
            className="h-full bg-copper"
            style={{ animation: 'marquee 1s linear infinite', width: '50%' }}
          />
        </div>
      </div>
    </div>
  )
}

function AppContent() {
  const location = useLocation()

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[200] focus:bg-copper focus:text-ivory focus:px-4 focus:py-2 focus:font-body focus:text-sm"
      >
        Ir para o conteúdo principal
      </a>
      <ScrollProgress />
      <Navbar />
      <Suspense fallback={<PageLoader />}>
        <Routes location={location}>
          <Route path="/" element={<Home />} />
          <Route path="/clinica" element={<Clinica />} />
          <Route path="/tratamentos" element={<Tratamentos />} />
          <Route path="/equipe" element={<Equipe />} />
          <Route path="/resultados" element={<Resultados />} />
          <Route path="/contato" element={<Contato />} />
        </Routes>
      </Suspense>
      <Footer />
      <WhatsAppButton />
    </>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <AppContent />
    </BrowserRouter>
  )
}
