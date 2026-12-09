import type { Event } from '../data/events'
import { EventCard } from './EventCard'

type EventListProps = {
    events: Event[]
}

export function EventList({ events }: EventListProps) {
    if (events.length === 0) {
        return <p>Пока нет запланированных мероприятий</p>
    }

    return (
        <div className="event-list">
            {events.map((event) => (
                <EventCard key={event.id} event={event} />
            ))}
        </div>
    )
}