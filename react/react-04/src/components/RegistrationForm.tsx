import { useState } from 'react'
import type { FormEvent, ChangeEvent } from 'react'
import type { Event } from '../data/events'

export type Registration = {
    id: string
    name: string
    email: string
    eventTitle: string
    format: string
}

type RegistrationFormProps = {
    events: Event[]
    onRegister: (registration: Registration) => void
}

const initialValues = {
    name: '',
    email: '',
    eventId: '',
    format: 'offline',
    accepted: false,
}

export function RegistrationForm({ events, onRegister }: RegistrationFormProps) {
    const [form, setForm] = useState(initialValues)
    const [error, setError] = useState('')

    function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault()
        const trimmedName = form.name.trim()

        if (trimmedName.length < 2) {
            setError('Имя должно содержать минимум 2 символа (без учета пробелов).')
            return
        }

        if (!form.eventId) {
            setError('Выберите мероприятие.')
            return
        }

        const selectedEvent = events.find((e) => e.id === Number(form.eventId))

        onRegister({
            id: Math.random().toString(36).substring(2, 9),
            name: trimmedName,
            email: form.email,
            eventTitle: selectedEvent ? selectedEvent.title : 'Неизвестно',
            format: form.format === 'offline' ? 'Очно' : 'Онлайн',
        })

        setForm(initialValues)
        setError('')
    }

    return (
        <form className="registration-form" onSubmit={handleSubmit}>
            {error && <p className="form-error">{error}</p>}

            <div className="form-group">
                <label htmlFor="reg-name">Имя участника</label>
                <input
                    id="reg-name"
                    type="text"
                    value={form.name}
                    onChange={(e: ChangeEvent<HTMLInputElement>) =>
                        setForm((c) => ({ ...c, name: e.target.value }))
                    }
                    required
                    minLength={2}
                />
            </div>

            <div className="form-group">
                <label htmlFor="reg-email">Электронная почта</label>
                <input
                    id="reg-email"
                    type="email"
                    value={form.email}
                    onChange={(e: ChangeEvent<HTMLInputElement>) =>
                        setForm((c) => ({ ...c, email: e.target.value }))
                    }
                    required
                />
            </div>

            <div className="form-group">
                <label htmlFor="reg-event">Мероприятие</label>
                <select
                    id="reg-event"
                    value={form.eventId}
                    onChange={(e: ChangeEvent<HTMLSelectElement>) =>
                        setForm((c) => ({ ...c, eventId: e.target.value }))
                    }
                    required
                >
                    <option value="">-- Выберите --</option>
                    {events.map((e) => (
                        <option key={e.id} value={e.id}>
                            {e.title}
                        </option>
                    ))}
                </select>
            </div>

            <fieldset className="form-group">
                <legend>Формат участия</legend>
                <label>
                    <input
                        type="radio"
                        name="format"
                        value="offline"
                        checked={form.format === 'offline'}
                        onChange={(e) => setForm((c) => ({ ...c, format: e.target.value }))}
                    />
                    Очно
                </label>
                <label>
                    <input
                        type="radio"
                        name="format"
                        value="online"
                        checked={form.format === 'online'}
                        onChange={(e) => setForm((c) => ({ ...c, format: e.target.value }))}
                    />
                    Онлайн
                </label>
            </fieldset>

            <div className="form-group checkbox-group">
                <label>
                    <input
                        type="checkbox"
                        checked={form.accepted}
                        onChange={(e: ChangeEvent<HTMLInputElement>) =>
                            setForm((c) => ({ ...c, accepted: e.target.checked }))
                        }
                        required
                    />
                    Согласен с правилами участия
                </label>
            </div>

            <button type="submit" className="submit-btn">Отправить заявку</button>
        </form>
    )
}