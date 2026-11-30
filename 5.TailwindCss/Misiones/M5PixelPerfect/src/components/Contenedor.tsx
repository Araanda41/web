import type { ReactNode } from "react";

type Props = {
    children: ReactNode;
    className?: string;
};

// el ancho maximo y el margen lateral de todas las secciones en un solo sitio
// asi los fondos y el piano pueden ir de lado a lado y el contenido no
export default function Contenedor({ children, className = "" }: Props) {
    return <div className={`mx-auto w-full max-w-6xl px-5 md:px-8 ${className}`}>{children}</div>;
}
