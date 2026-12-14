import type { Registration } from './RegistrationForm'

type RegistrationListProps = {
    registrations: Registration[]
}

export function RegistrationList({ registrations }: RegistrationListProps) {
    if (registrations.length === 0) {
        return <p>Заявок пока нет</p>
    }

    return (
        <ul className="registration-list">
            {registrations.map((reg) => (
                <li key={reg.id}>
                    <strong>{reg.name}</strong> ({reg.email}) — {reg.eventTitle} [{reg.format}]
                </li>
            ))}
        </ul>
    )
}