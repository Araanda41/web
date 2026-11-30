import type { ReactNode } from "react";

type Props = {
    id: string;
    numero: string;
    etiqueta: string;
    children: ReactNode;
    // en las bandas oscuras el texto tiene que ser claro en los dos temas
    invertido?: boolean;
};

// el titulo de cada seccion, con el numero como si fuera un sector
export default function Titular({ id, numero, etiqueta, children, invertido = false }: Props) {
    const colorEtiqueta = invertido ? "text-piano-vivo" : "text-piano dark:text-piano-vivo";

    return (
        <div className="max-w-2xl">
            <p className={`flex items-center gap-3 font-mono text-xs font-bold tracking-[0.2em] uppercase ${colorEtiqueta}`}>
                <span>{numero}</span>
                <span className="h-px w-8 bg-current" aria-hidden="true" />
                <span>{etiqueta}</span>
            </p>
            <h2 id={id} className="mt-4 font-display text-titulo font-bold uppercase">
                {children}
            </h2>
        </div>
    );
}
