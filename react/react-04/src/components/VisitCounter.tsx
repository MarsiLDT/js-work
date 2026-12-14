import { useState } from 'react'

export function VisitCounter() {
    const [visits, setVisits] = useState(0)

    return (
        <div className="visit-counter">
            <p>Посещений: {visits}</p>
            <div className="btn-group">
                <button type="button" onClick={() => setVisits((c) => c + 1)}>
                    +1
                </button>
                <button type="button" onClick={() => setVisits((c) => Math.max(0, c - 1))}>
                    -1
                </button>
                <button type="button" onClick={() => setVisits(0)}>
                    Сброс
                </button>
            </div>
        </div>
    )
}