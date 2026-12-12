import Link from "next/link";

// 404 de toda la app: sale con cualquier url que no existe
export default function NoEncontrada() {
    return (
        <section className="flex flex-col items-start gap-4">
            <p className="font-mono text-sm text-piano">404</p>
            <h1 className="font-display text-4xl font-bold uppercase">Te has salido de la pista</h1>
            <p className="text-grava">Esta página no existe.</p>
            <Link href="/" className="font-bold underline">Volver a boxes</Link>
        </section>
    );
}
