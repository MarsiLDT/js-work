import type { Event } from '../data/events'

type EventCardProps = {
    event: Event
}

export function EventCard({ event }: EventCardProps) {
    return (
        <article className="event-card">
            <span className="event-date">{event.date}</span>
            <h3>{event.title}</h3>
            <p className="event-location">{event.location}</p>
            <p className="event-description">{event.description}</p>
            <p
                className={
                    event.registrationOpen
                        ? 'status status--open'
                        : 'status status--closed'
                }
            >
                {event.registrationOpen ? 'Регистрация открыта' : 'Регистрация закрыта'}
            </p>
        </article>
    )
}