const events = [
    {
        time: '12:00',
        title: 'Открытие фестиваля',
        text: 'Приветствие организаторов и короткий концерт на главной сцене.',
    },
    {
        time: '14:00',
        title: 'Мастер-класс по керамике',
        text: 'Лепка из глины для начинающих, материалы выдают на месте.',
    },
    {
        time: '16:30',
        title: 'Лекция о городской архитектуре',
        text: 'Как менялся центр города за последние сто лет.',
    },
    {
        time: '19:00',
        title: 'Вечерний концерт',
        text: 'Выступление местных групп, завершение программы.',
    },
]

export function Program() {
    return (
        <section id="program" className="section">
            <h2>Программа</h2>
            <ul className="events">
                {events.map((event) => (
                    <li key={event.time} className="event">
                        <span className="event-time">{event.time}</span>
                        <h3>{event.title}</h3>
                        <p>{event.text}</p>
                    </li>
                ))}
            </ul>
        </section>
    )
}