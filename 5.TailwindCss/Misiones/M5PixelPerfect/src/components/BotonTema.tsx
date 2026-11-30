import { useTema } from "../hooks/useTema.ts";

export default function BotonTema() {
    const { oscuro, alternar } = useTema();

    return (
        <button
            type="button"
            onClick={alternar}
            aria-label={oscuro ? "Cambiar a tema claro" : "Cambiar a tema oscuro"}
            aria-pressed={oscuro}
            className="flex size-10 items-center justify-center rounded-tarjeta border border-papel-hondo text-tinta transition-colors hover:border-tinta focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-piano dark:border-asfalto-borde dark:text-papel dark:hover:border-papel dark:focus-visible:outline-piano-vivo"
        >
            {/* el icono cambia: luna en claro y sol en oscuro */}
            {oscuro ? (
                <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    <circle cx="12" cy="12" r="4" />
                    <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
                </svg>
            ) : (
                <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
                </svg>
            )}
        </button>
    );
}
