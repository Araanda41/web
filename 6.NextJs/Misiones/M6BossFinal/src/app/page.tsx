import Link from "next/link";

// portada en "/", Server Component sin datos, Next la genera estatica en el build
export default function Inicio() {
    return (
        <section className="flex flex-col gap-6">
            <p className="font-mono text-sm text-grava uppercase">Misión M6 · Boss Final</p>
            <h1 className="font-display text-5xl font-bold uppercase sm:text-7xl">
                Del paddock de la F1 a tu track day
            </h1>
            <p className="max-w-2xl text-lg text-grava">
                Mira la clasificación de 2025 y la ficha de cada piloto, y apunta tus propias vueltas
                del Jarama o de Montmeló para ver en qué puesto quedas.
            </p>

            <div className="grid gap-4 sm:grid-cols-2">
                <Link href="/pilotos" className="rounded-tarjeta border-2 border-tinta bg-papel-claro p-6 hover:border-piano">
                    <h2 className="font-display text-2xl font-bold uppercase">Pilotos 2025</h2>
                    <p className="mt-2 text-grava">La clasificación final pedida a la API desde el servidor.</p>
                </Link>
                <Link href="/tiempos" className="rounded-tarjeta border-2 border-tinta bg-papel-claro p-6 hover:border-piano">
                    <h2 className="font-display text-2xl font-bold uppercase">Mis tiempos</h2>
                    <p className="mt-2 text-grava">Tu libro de vueltas, guardado en la API propia de la app.</p>
                </Link>
            </div>
        </section>
    );
}
