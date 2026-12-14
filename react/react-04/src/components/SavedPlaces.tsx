import { useState } from 'react'

const availablePlaces = ['Главная сцена', 'Лекторий', 'Набережная', 'Мастерская']

export function SavedPlaces() {
    const [saved, setSaved] = useState<string[]>([])

    function addPlace(place: string) {
        if (!saved.includes(place)) {
            setSaved((current) => [...current, place])
        }
    }

    function removePlace(place: string) {
        setSaved((current) => current.filter((p) => p !== place))
    }

    return (
        <div className="saved-places">
            <div className="available-places">
                {availablePlaces.map((place) => (
                    <button key={place} type="button" onClick={() => addPlace(place)}>
                        {place}
                    </button>
                ))}
            </div>

            {saved.length > 0 ? (
                <ul>
                    {saved.map((place) => (
                        <li key={place}>
                            <span>{place}</span>
                            <button type="button" onClick={() => removePlace(place)}>
                                Удалить
                            </button>
                        </li>
                    ))}
                </ul>
            ) : (
                <p>Нет сохранённых площадок</p>
            )}
        </div>
    )
}