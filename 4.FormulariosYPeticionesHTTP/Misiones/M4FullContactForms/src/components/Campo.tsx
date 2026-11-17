import type { ReactNode } from "react";

interface Props {
    id: string;
    etiqueta: string;
    error?: string;
    ayuda?: string;
    children: ReactNode;
}

// envuelve un input con su etiqueta, una ayuda y el mensaje de error debajo
export default function Campo({ id, etiqueta, error, ayuda, children }: Props) {
    return (
        <div className={error ? "campo con-error" : "campo"}>
            <label htmlFor={id}>{etiqueta}</label>
            {children}
            {ayuda && !error && <p className="ayuda">{ayuda}</p>}
            {/* el id lo usa el input en aria-describedby para que el lector de pantalla lo lea */}
            {error && <p className="error-campo" id={`${id}-error`} role="alert">{error}</p>}
        </div>
    );
}
