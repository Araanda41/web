// la vuelta de ejemplo que sale en la pantalla de la portada, en milisegundos
// las clases van enteras porque tailwind solo genera las que encuentra escritas tal cual
export const sectores = [
    { nombre: "S1", ms: 31482, mejor: 31590, barra: "bg-morado-vivo", texto: "text-morado-vivo" },
    { nombre: "S2", ms: 38905, mejor: 38990, barra: "bg-verde-vivo", texto: "text-verde-vivo" },
    { nombre: "S3", ms: 31993, mejor: 31952, barra: "bg-amarillo-vivo", texto: "text-amarillo-vivo" }
];

export const totalVuelta = sectores.reduce((suma, sector) => suma + sector.ms, 0);
export const mejorVuelta = sectores.reduce((suma, sector) => suma + sector.mejor, 0);

// 102380 -> "1:42.380"
export function formatearTiempo(ms: number): string {
    const minutos = Math.floor(ms / 60000);
    const segundos = Math.floor((ms % 60000) / 1000);
    const milesimas = Math.floor(ms % 1000);
    return `${minutos}:${String(segundos).padStart(2, "0")}.${String(milesimas).padStart(3, "0")}`;
}

// -152 -> "-0.152" y 41 -> "+0.041"
export function formatearDelta(ms: number): string {
    const signo = ms < 0 ? "-" : "+";
    return signo + (Math.abs(ms) / 1000).toFixed(3);
}
