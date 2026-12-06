import { SiteHeader } from './components/SiteHeader'
import { Hero } from './components/Hero'
import { Program } from './components/Program'
import { Venue } from './components/Venue'
import SiteFooter from './components/SiteFooter'
import './App.css'

export default function App() {
  return (
      <>
        <SiteHeader />
        <main className="page">
          <Hero />
          <Program />
          <Venue />
        </main>
        <SiteFooter />
      </>
  )
}