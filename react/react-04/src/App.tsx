import { useState } from 'react'
import { SiteHeader } from './components/SiteHeader'
import { Hero } from './components/Hero'
import { Section } from './components/Section'
import { EventList } from './components/EventList'
import { VisitCounter } from './components/VisitCounter'
import { SavedPlaces } from './components/SavedPlaces'
import { RegistrationForm } from './components/RegistrationForm'
import { RegistrationList } from './components/RegistrationList'
import type { Registration } from './components/RegistrationForm'
import { Venue } from './components/Venue'
import SiteFooter from './components/SiteFooter'
import { events } from './data/events'
import './App.css'

export default function App() {
    const [registrations, setRegistrations] = useState<Registration[]>([])

    function handleRegister(newRegistration: Registration) {
        setRegistrations((current) => [...current, newRegistration])
    }

    return (
        <>
            <SiteHeader />
            <main className="page">
                <Hero />

                <Section id="program" title="Программа">
                    <EventList events={events} />
                </Section>

                <Section title="Счётчик посещений">
                    <VisitCounter />
                </Section>

                <Section title="Сохранённые площадки">
                    <SavedPlaces />
                </Section>

                <Section title="Регистрация на мероприятие">
                    <div className="registration-layout">
                        <RegistrationForm events={events} onRegister={handleRegister} />
                        <div className="registrations-box">
                            <h3>Поданные заявки</h3>
                            <RegistrationList registrations={registrations} />
                        </div>
                    </div>
                </Section>

                <Section id="venue" title="Площадка">
                    <Venue />
                </Section>
            </main>
            <SiteFooter />
        </>
    )
}