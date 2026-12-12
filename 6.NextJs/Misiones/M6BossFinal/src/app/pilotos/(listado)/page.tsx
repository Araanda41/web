import Link from "next/link";
import { colorEscuderia, pedirPilotos } from "../../../datos/f1";

// la carpeta (listado) es un grupo de rutas: no cambia la url, sigue siendo /pilotos
// sirve para que su loading.tsx no envuelva tambien a [slug] (ver el README)

// Server Component async: hace el fetch directamente, sin useEffect ni useState
export default async function ListaPilotos() {
    const pilotos = await pedirPilotos();

    if (pilotos.length === 0) {
        return <p className="text-grava">La API no ha devuelto ningún piloto.</p>;
    }

    return (
        <ol className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {pilotos.map((piloto) => (
                <li key={piloto.id}>
                    {/* cada tarjeta lleva a la ruta dinamica /pilotos/[slug] con el id del piloto */}
                    <Link
                        href={`/pilotos/${piloto.id}`}
                        className="flex items-center gap-4 rounded-tarjeta border-l-8 bg-papel-claro p-4 hover:bg-papel-hondo"
                        style={{ borderColor: colorEscuderia(piloto.escuderiaId) }}
                    >
                        <span className="w-8 font-mono text-2xl font-bold">{piloto.posicion}</span>
                        <span className="flex-1">
                            <span className="block font-bold">{piloto.nombre}</span>
                            <span className="text-sm text-grava">{piloto.escuderia}</span>
                        </span>
                        <span className="font-mono font-bold">{piloto.puntos}</span>
                    </Link>
                </li>
            ))}
        </ol>
    );
}
