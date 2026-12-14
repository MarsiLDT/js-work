export type Event = {
    id: number
    title: string
    date: string
    location: string
    description: string
    registrationOpen: boolean
}

export const events: Event[] = [
    {
        id: 1,
        title: 'Ночь музыки',
        date: '18 июля, 20:00',
        location: 'Главная сцена',
        description: 'Концерт местных групп под открытым небом.',
        registrationOpen: true,
    },
    {
        id: 2,
        title: 'Мастер-класс по керамике',
        date: '19 июля, 12:00',
        location: 'Мастерская',
        description: 'Лепка из глины для начинающих, материалы выдают на месте.',
        registrationOpen: true,
    },
    {
        id: 3,
        title: 'Лекция о городской архитектуре',
        date: '19 июля, 15:30',
        location: 'Лекторий',
        description: 'Как менялся центр города за последние сто лет.',
        registrationOpen: false,
    },
    {
        id: 4,
        title: 'Городская фотография',
        date: '20 июля, 11:00',
        location: 'Набережная',
        description: 'Прогулка с фотографом по историческим улицам.',
        registrationOpen: false,
    },
]