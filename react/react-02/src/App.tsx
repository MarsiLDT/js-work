import { SiteHeader } from './components/SiteHeader'
import { Hero } from './components/Hero'
import { Section } from './components/Section'
import { EventList } from './components/EventList'
import { Venue } from './components/Venue'
import SiteFooter from './components/SiteFooter'
import { events } from './data/events'
import './App.css'

export default function App() {
    return (
        <>
            <SiteHeader />
            <main className="page">
                <Hero />
                <Section id="program" title="Программа">
                    <EventList events={events} />
                </Section>
                <Section id="venue" title="Площадка">
                    <Venue />
                </Section>
            </main>
            <SiteFooter />
        </>
    )
}