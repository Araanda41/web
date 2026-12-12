import type { Vuelta } from "./tipos";

export const circuitos = ["Jarama", "Montmeló", "Jerez", "MotorLand", "Ricardo Tormo"];

// el array vive en globalThis y no en un const del modulo, como dice el tema 6
// porque next empaqueta por separado las paginas y los route handlers y cada uno tendria su copia
// no hay base de datos: si reinicias el servidor vuelven las dos vueltas de ejemplo
const almacen = globalThis as typeof globalThis & { __vueltas?: Vuelta[] };

const vueltas = (almacen.__vueltas ??= [
    { id: 1, piloto: "Fernando", circuito: "Jarama", tiempo: "1:32.450" },
    { id: 2, piloto: "Carlos", circuito: "Montmeló", tiempo: "1:48.903" }
]);

// ordenadas de la mas rapida a la mas lenta
// como el tiempo siempre tiene el formato m:ss.mmm se pueden comparar como texto
export function leerVueltas(): Vuelta[] {
    return [...vueltas].sort((a, b) => a.tiempo.localeCompare(b.tiempo));
}

// devuelve el texto del error o null si los datos estan bien, lo usa el POST
export function validarVuelta(datos: { piloto?: unknown; circuito?: unknown; tiempo?: unknown }): string | null {
    if (typeof datos.piloto !== "string" || datos.piloto.trim() === "") {
        return "Escribe tu nombre";
    }
    if (typeof datos.circuito !== "string" || !circuitos.includes(datos.circuito)) {
        return "Elige un circuito de la lista";
    }
    // un minuto, dos segundos y tres milesimas, por ejemplo 1:32.450
    if (typeof datos.tiempo !== "string" || !/^\d:[0-5]\d\.\d{3}$/.test(datos.tiempo)) {
        return "El tiempo tiene que ir como 1:32.450";
    }
    return null;
}

export function crearVuelta(piloto: string, circuito: string, tiempo: string): Vuelta {
    // el id siguiente al mas alto para que no se repita aunque se borren vueltas
    const id = Math.max(0, ...vueltas.map((v) => v.id)) + 1;
    const nueva = { id, piloto: piloto.trim(), circuito, tiempo };
    vueltas.push(nueva);
    return nueva;
}

// devuelve false si no habia ninguna vuelta con ese id
export function borrarVuelta(id: number): boolean {
    const posicion = vueltas.findIndex((v) => v.id === id);
    if (posicion === -1) {
        return false;
    }
    vueltas.splice(posicion, 1);
    return true;
}
