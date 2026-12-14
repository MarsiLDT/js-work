import { useState } from 'react'
import type { Event } from '../data/events'

type EventCardProps = {
    event: Event
}

export function EventCard({ event }: EventCardProps) {
    const [isExpanded, setIsExpanded] = useState(false)
    const [isFavorite, setIsFavorite] = useState(false)

    return (
        <article className="event-card">
            <span className="event-date">{event.date}</span>
            <h3>{event.title}</h3>
            <p className="event-location">{event.location}</p>

            <div className="event-actions">
                <button
                    type="button"
                    onClick={() => setIsExpanded((current) => !current)}
                >
                    {isExpanded ? 'Скрыть' : 'Подробнее'}
                </button>
                <button
                    type="button"
                    onClick={() => setIsFavorite((current) => !current)}
                >
                    {isFavorite ? 'В избранном' : 'В избранное'}
                </button>
            </div>

            {isExpanded && <p className="event-description">{event.description}</p>}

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