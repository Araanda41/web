import { useInscritos } from "../hooks/consultas.ts";
import EstadoCarga from "./EstadoCarga.tsx";

interface Props {
    corrupto: boolean;
}

// pinta la parrilla de inscritos que devuelve el servidor
export default function ListaInscritos({ corrupto }: Props) {
    const inscritos = useInscritos(corrupto);

    if (inscritos.isPending) {
        return <EstadoCarga tipo="cargando" mensaje="Cargando la parrilla..." />;
    }

    if (inscritos.isError) {
        return <EstadoCarga tipo="error" mensaje={inscritos.error.message} onReintentar={() => inscritos.refetch()} />;
    }

    if (inscritos.data.length === 0) {
        return <EstadoCarga tipo="vacio" mensaje="Todavía no hay nadie inscrito, sé el primero" />;
    }

    return (
        <>
            {/* isFetching es true cuando ya habia datos y se estan pidiendo otra vez */}
            {inscritos.isFetching && <p className="actualizando" aria-live="polite">Actualizando...</p>}

            <ul className="inscritos">
                {inscritos.data.map((inscrito) => (
                    <li key={inscrito.id} className="inscrito">
                        <span className="dorsal">{inscrito.dorsal}</span>
                        <div>
                            <p className="nombre">{inscrito.nombre}</p>
                            <p className="detalle">{inscrito.escuderia} · {inscrito.categoria} · {inscrito.email}</p>
                        </div>
                    </li>
                ))}
            </ul>
        </>
    );
}
