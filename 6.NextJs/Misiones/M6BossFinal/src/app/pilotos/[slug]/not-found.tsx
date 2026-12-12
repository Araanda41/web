import Link from "next/link";

// solo sale cuando la pagina del piloto llama a notFound()
export default function PilotoNoEncontrado() {
    return (
        <section className="flex flex-col items-start gap-4">
            <h2 className="font-display text-3xl font-bold uppercase">Ese piloto no estaba en la parrilla</h2>
            <p className="text-grava">No corrió en 2025 o el nombre de la dirección está mal escrito.</p>
            <Link href="/pilotos" className="font-bold underline">Ver todos los pilotos</Link>
        </section>
    );
}
