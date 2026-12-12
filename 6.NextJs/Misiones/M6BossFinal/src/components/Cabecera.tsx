import Link from "next/link";

// Link en vez de <a> para navegar sin recargar la pagina
// es Server Component, los Link funcionan igual sin 'use client'
export default function Cabecera() {
    return (
        <header className="bg-tinta text-papel-claro">
            <nav className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-4 px-4 py-4">
                <Link href="/" className="font-display text-2xl font-bold uppercase">
                    Paddock<span className="text-piano">.</span>
                </Link>
                <ul className="flex gap-6 text-sm font-bold tracking-widest uppercase">
                    <li>
                        <Link href="/pilotos" className="hover:text-piano">Pilotos</Link>
                    </li>
                    <li>
                        <Link href="/tiempos" className="hover:text-piano">Mis tiempos</Link>
                    </li>
                </ul>
            </nav>
        </header>
    );
}
