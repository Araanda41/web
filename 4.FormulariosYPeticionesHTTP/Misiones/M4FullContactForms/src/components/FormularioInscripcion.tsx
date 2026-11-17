import { zodResolver } from "@hookform/resolvers/zod";
import { useForm, useWatch } from "react-hook-form";
import { escuderias, esquemaInscripcion } from "../datos/esquemas.ts";
import type { Inscripcion } from "../datos/esquemas.ts";
import { useCrearInscrito } from "../hooks/consultas.ts";
import Campo from "./Campo.tsx";

// valores con los que empieza el formulario y a los que vuelve al resetear
// normas no va porque el esquema solo acepta true
const valoresIniciales = {
    nombre: "",
    email: "",
    nacimiento: "",
    categoria: "novato" as const,
    licencia: "",
    escuderia: "",
    dorsal: ""
};

export default function FormularioInscripcion() {
    // zodResolver hace que react hook form valide con el esquema de zod
    // no le pongo el tipo a useForm a mano porque lo saca solo del esquema
    const {
        register,
        handleSubmit,
        reset,
        control,
        formState: { errors }
    } = useForm({
        resolver: zodResolver(esquemaInscripcion),
        mode: "onTouched",
        defaultValues: valoresIniciales
    });

    const crear = useCrearInscrito();

    // miro la categoria para enseniar el campo de licencia solo a los pro
    const categoria = useWatch({ control, name: "categoria" });

    // solo se llama si zod da los datos por buenos
    function enviar(datos: Inscripcion) {
        crear.mutate(datos, {
            // si la api contesta bien se vacia el formulario
            onSuccess: () => reset(valoresIniciales)
        });
    }

    return (
        <section className="panel">
            <h2>Inscripción</h2>

            {/* noValidate quita los avisos del navegador para usar solo los de zod */}
            <form onSubmit={handleSubmit(enviar)} noValidate>
                <Campo id="nombre" etiqueta="Nombre y apellidos" error={errors.nombre?.message}>
                    <input
                        id="nombre"
                        autoComplete="name"
                        aria-invalid={!!errors.nombre}
                        aria-describedby={errors.nombre ? "nombre-error" : undefined}
                        {...register("nombre")}
                    />
                </Campo>

                <Campo id="email" etiqueta="Email" error={errors.email?.message}>
                    <input
                        id="email"
                        type="email"
                        autoComplete="email"
                        aria-invalid={!!errors.email}
                        aria-describedby={errors.email ? "email-error" : undefined}
                        {...register("email")}
                    />
                </Campo>

                <div className="fila">
                    <Campo id="nacimiento" etiqueta="Fecha de nacimiento" error={errors.nacimiento?.message}>
                        <input
                            id="nacimiento"
                            type="date"
                            aria-invalid={!!errors.nacimiento}
                            aria-describedby={errors.nacimiento ? "nacimiento-error" : undefined}
                            {...register("nacimiento")}
                        />
                    </Campo>

                    <Campo id="dorsal" etiqueta="Dorsal" error={errors.dorsal?.message} ayuda="Del 2 al 99">
                        <input
                            id="dorsal"
                            type="number"
                            aria-invalid={!!errors.dorsal}
                            aria-describedby={errors.dorsal ? "dorsal-error" : undefined}
                            {...register("dorsal")}
                        />
                    </Campo>
                </div>

                <div className="fila">
                    <Campo id="categoria" etiqueta="Categoría" error={errors.categoria?.message}>
                        {/* deps vuelve a validar la licencia cuando cambia la categoria */}
                        <select id="categoria" {...register("categoria", { deps: ["licencia"] })}>
                            <option value="novato">Novato</option>
                            <option value="amateur">Amateur</option>
                            <option value="pro">Pro</option>
                        </select>
                    </Campo>

                    {categoria === "pro" && (
                        <Campo id="licencia" etiqueta="Licencia" error={errors.licencia?.message} ayuda="Formato ES-1234">
                            <input
                                id="licencia"
                                placeholder="ES-1234"
                                aria-invalid={!!errors.licencia}
                                aria-describedby={errors.licencia ? "licencia-error" : undefined}
                                {...register("licencia")}
                            />
                        </Campo>
                    )}
                </div>

                <Campo id="escuderia" etiqueta="Escudería" error={errors.escuderia?.message}>
                    <select
                        id="escuderia"
                        aria-invalid={!!errors.escuderia}
                        aria-describedby={errors.escuderia ? "escuderia-error" : undefined}
                        {...register("escuderia")}
                    >
                        <option value="">Elige una</option>
                        {escuderias.map((escuderia) => (
                            <option key={escuderia} value={escuderia}>{escuderia}</option>
                        ))}
                    </select>
                </Campo>

                <div className={errors.normas ? "campo casilla con-error" : "campo casilla"}>
                    <label>
                        <input
                            type="checkbox"
                            aria-invalid={!!errors.normas}
                            aria-describedby={errors.normas ? "normas-error" : undefined}
                            {...register("normas")}
                        />
                        Acepto las normas del circuito y llevaré casco homologado
                    </label>
                    {errors.normas && (
                        <p className="error-campo" id="normas-error" role="alert">{errors.normas.message}</p>
                    )}
                </div>

                <button type="submit" className="principal" disabled={crear.isPending}>
                    {crear.isPending ? "Enviando..." : "Inscribirme"}
                </button>

                {/* resultado de la peticion */}
                {crear.isError && (
                    <p className="aviso error" role="alert">{crear.error.message}</p>
                )}
                {crear.isSuccess && (
                    <p className="aviso exito" role="status">
                        {crear.data.nombre} inscrito con el dorsal {crear.data.dorsal}
                    </p>
                )}
            </form>
        </section>
    );
}
