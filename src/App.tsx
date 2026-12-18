import { LazyMotion, domAnimation, MotionConfig } from 'framer-motion'
import { Navigate, Route, Routes } from 'react-router-dom'
import { LanguageProvider } from './i18n/lang'
import ScrollToTop from './components/ScrollToTop'
import Analytics from './components/Analytics'
import Home from './pages/Home'
import AboutPage from './pages/About'
import Coaching from './pages/Coaching'
import CoursesPage from './pages/CoursesPage'
import ContactPage from './pages/ContactPage'
import CourseDetail from './pages/CourseDetail'
import RelaPage from './pages/RelaPage'
import LandingPage from './pages/LandingPage'
import GuidePage from './pages/GuidePage'
import ArticlePage from './pages/ArticlePage'

export default function App() {
  return (
    <LanguageProvider>
      <LazyMotion features={domAnimation} strict>
        <MotionConfig reducedMotion="user">
        <ScrollToTop />
        <Analytics />
        <Routes>
          {/* German (default) */}
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/coaching" element={<Coaching />} />
          <Route path="/courses" element={<CoursesPage />} />
          <Route path="/courses/:slug" element={<CourseDetail />} />
          <Route path="/rela" element={<RelaPage />} />
          <Route path="/paartherapie-zypern" element={<LandingPage which="zypern" />} />
          <Route path="/paartherapie-online" element={<LandingPage which="online" />} />
          <Route path="/paarberatung-online" element={<LandingPage which="beratung" />} />
          <Route path="/eheberatung-online" element={<LandingPage which="ehe" />} />
          <Route path="/paartherapie-auswanderer" element={<LandingPage which="ausland" />} />
          <Route path="/paartherapie-gottman-methode" element={<LandingPage which="gottman" />} />
          <Route path="/paartherapie-lust-sexualitaet" element={<LandingPage which="intimitaet" />} />
          <Route path="/ratgeber" element={<GuidePage />} />
          <Route path="/ratgeber/:slug" element={<ArticlePage />} />
          <Route path="/zypern" element={<Navigate to="/paartherapie-zypern" replace />} />
          <Route path="/contact" element={<ContactPage />} />
          {/* English */}
          <Route path="/en" element={<Home />} />
          <Route path="/en/about" element={<AboutPage />} />
          <Route path="/en/coaching" element={<Coaching />} />
          <Route path="/en/courses" element={<CoursesPage />} />
          <Route path="/en/courses/:slug" element={<CourseDetail />} />
          <Route path="/en/rela" element={<RelaPage />} />
          <Route path="/en/couples-therapy-paphos" element={<LandingPage which="zypern" />} />
          <Route path="/en/online-couples-therapy" element={<LandingPage which="online" />} />
          <Route path="/en/online-couples-counselling" element={<LandingPage which="beratung" />} />
          <Route path="/en/online-marriage-counselling" element={<LandingPage which="ehe" />} />
          <Route path="/en/couples-therapy-expats" element={<LandingPage which="ausland" />} />
          <Route path="/en/gottman-method-couples-therapy" element={<LandingPage which="gottman" />} />
          <Route path="/en/couples-counselling-desire-sex" element={<LandingPage which="intimitaet" />} />
          <Route path="/en/guide" element={<GuidePage />} />
          <Route path="/en/guide/:slug" element={<ArticlePage />} />
          <Route path="/en/zypern" element={<Navigate to="/en/couples-therapy-paphos" replace />} />
          <Route path="/en/contact" element={<ContactPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
        </MotionConfig>
      </LazyMotion>
    </LanguageProvider>
  )
}
