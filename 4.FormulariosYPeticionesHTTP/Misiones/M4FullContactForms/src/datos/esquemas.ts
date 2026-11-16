import { z } from "zod";

// calcula los anios que tiene alguien a partir de su fecha de nacimiento
function calcularEdad(fecha: string) {
    const nacimiento = new Date(fecha);
    const hoy = new Date();
    let edad = hoy.getFullYear() - nacimiento.getFullYear();

    // si este anio todavia no ha cumplido se le quita uno
    const yaCumplio = hoy.getMonth() > nacimiento.getMonth()
        || (hoy.getMonth() === nacimiento.getMonth() && hoy.getDate() >= nacimiento.getDate());
    if (!yaCumplio) {
        edad = edad - 1;
    }
    return edad;
}

// escuderias que se pueden elegir en el formulario
export const escuderias = ["Ferrari", "McLaren", "Mercedes", "Red Bull", "Aston Martin", "Alpine", "Williams"];

// reglas del formulario, todas las validaciones estan aqui y en ningun sitio mas
export const esquemaInscripcion = z
    .object({
        nombre: z
            .string()
            .trim()
            .min(3, "El nombre tiene que tener al menos 3 letras")
            .max(40, "El nombre no puede pasar de 40 letras"),
        email: z.email("Ese email no es válido, revisa la @ y el dominio"),
        nacimiento: z
            .string()
            .min(1, "Pon tu fecha de nacimiento")
            .refine((fecha) => calcularEdad(fecha) >= 18, "Tienes que ser mayor de edad para pilotar"),
        categoria: z.enum(["novato", "amateur", "pro"], "Elige una categoría"),
        licencia: z.string(),
        dorsal: z.coerce
            .number("El dorsal tiene que ser un número")
            .int("El dorsal no puede tener decimales")
            .min(2, "El dorsal va del 2 al 99")
            .max(99, "El dorsal va del 2 al 99")
            .refine((dorsal) => dorsal !== 17, "El 17 está retirado en homenaje a Jules Bianchi"),
        escuderia: z.enum(escuderias, "Elige una escudería de la lista"),
        normas: z.literal(true, { error: "Tienes que aceptar las normas del circuito" })
    })
    // regla que mira dos campos a la vez, si eres pro necesitas licencia
    .refine(
        (datos) => datos.categoria !== "pro" || /^ES-\d{4}$/.test(datos.licencia),
        { error: "Los pro necesitan licencia con formato ES-1234", path: ["licencia"] }
    );

// tipo de los datos ya validados sacado del esquema, no se escribe a mano
export type Inscripcion = z.infer<typeof esquemaInscripcion>;

// un inscrito tal y como lo devuelve la api, mis datos mas el id
export const esquemaInscrito = z.object({
    id: z.number(),
    nombre: z.string(),
    email: z.email(),
    categoria: z.enum(["novato", "amateur", "pro"]),
    escuderia: z.string(),
    dorsal: z.number()
});

export const esquemaListaInscritos = z.array(esquemaInscrito);

export type Inscrito = z.infer<typeof esquemaInscrito>;
