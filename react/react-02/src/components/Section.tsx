import type { ReactNode } from 'react'

type SectionProps = {
    id?: string
    title: string
    children: ReactNode
}

export function Section({ id, title, children }: SectionProps) {
    return (
        <section id={id} className="section">
            <h2>{title}</h2>
            <div className="section-content">{children}</div>
        </section>
    )
}