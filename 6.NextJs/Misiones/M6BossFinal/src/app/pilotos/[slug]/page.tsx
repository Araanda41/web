import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { colorEscuderia, pedirPiloto } from "../../../datos/f1";

// en next 16 params es una promesa y hay que hacer await, sin el await slug seria undefined
type Props = { params: Promise<{ slug: string }> };

// el titulo de la pestaña cambia con cada piloto
export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { slug } = await params;
    const piloto = await pedirPiloto(slug);
    return { title: piloto ? `${piloto.nombre} · Paddock` : "Piloto no encontrado" };
}

export default async function FichaPiloto({ params }: Props) {
    const { slug } = await params;
    const piloto = await pedirPiloto(slug);

    // si el slug no es un piloto de 2025 pinta el not-found.tsx de esta carpeta con un 404
    if (!piloto) {
        notFound();
    }

    const datos = [
        { etiqueta: "Posición", valor: `${piloto.posicion}º` },
        { etiqueta: "Puntos", valor: piloto.puntos },
        { etiqueta: "Victorias", valor: piloto.victorias },
        { etiqueta: "Dorsal", valor: piloto.numero }
    ];

    return (
        <article className="flex flex-col gap-6">
            <Link href="/pilotos" className="text-sm font-bold underline">← Toda la parrilla</Link>

            <header className="border-l-8 pl-4" style={{ borderColor: colorEscuderia(piloto.escuderiaId) }}>
                <p className="font-mono text-grava">{piloto.codigo}</p>
                <h2 className="font-display text-5xl font-bold uppercase">{piloto.nombre}</h2>
                <p className="text-grava">
                    {piloto.escuderia} · {piloto.nacionalidad} · nacido el {piloto.nacimiento}
                </p>
            </header>

            <dl className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                {datos.map((dato) => (
                    <div key={dato.etiqueta} className="rounded-tarjeta bg-papel-claro p-4">
                        <dt className="text-sm text-grava uppercase">{dato.etiqueta}</dt>
                        <dd className="font-mono text-3xl font-bold">{dato.valor}</dd>
                    </div>
                ))}
            </dl>

            <Link href="/tiempos" className="self-start rounded-tarjeta bg-piano px-4 py-2 font-bold text-papel-claro uppercase hover:bg-tinta">
                ¿Te atreves? Apunta tu vuelta
            </Link>
        </article>
    );
}
