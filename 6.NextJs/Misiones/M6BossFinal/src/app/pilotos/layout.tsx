// layout anidado: envuelve /pilotos y /pilotos/[slug] dentro del layout raiz
// al pasar de la lista a un piloto esta parte no se vuelve a montar, solo cambia children
export default function PilotosLayout({ children }: { children: React.ReactNode }) {
    return (
        <div className="flex flex-col gap-8">
            <div className="flex flex-wrap items-baseline justify-between gap-2 border-b-2 border-tinta pb-4">
                <h1 className="font-display text-4xl font-bold uppercase">Pilotos</h1>
                <p className="font-mono text-sm text-grava">Temporada 2025 · clasificación final</p>
            </div>
            {children}
        </div>
    );
}
