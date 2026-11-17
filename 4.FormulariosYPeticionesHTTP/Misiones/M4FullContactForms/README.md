# Misión M4: Full Contact Forms

Web Development I.

Inscripción a un track day en el Jarama. Tiene un formulario con React Hook Form y Zod para apuntarse y una parrilla con los inscritos que se pide con TanStack Query. Las inscripciones se mandan a [JSONPlaceholder](https://jsonplaceholder.typicode.com/), la API de pruebas que usan los apuntes del tema.

## Cómo probarlo

```bash
npm install
cp .env.example .env
npm run dev
```

En el `.env` va `VITE_API_URL` con la url de JSONPlaceholder. Si no lo creas también funciona porque está puesta por defecto.

Al darle a Inscribirme se hace un POST a `/users` de JSONPlaceholder con los datos del formulario. La API contesta con tus datos y un id, lo valido con Zod y lo guardo en `localStorage`, porque JSONPlaceholder es una API de pruebas y no guarda nada de verdad. Después se invalida la lista en `onSuccess`, igual que el ejercicio 10 de los apuntes, y al volver a pedirla sales en la parrilla. La parrilla empieza vacía y se va llenando con cada inscripción.

Arriba hay un box de pruebas con una casilla que mete un dato corrupto en la lista, con el dorsal como texto y un email sin arroba. Zod lo pilla con `safeParse` y sale el error en la parrilla diciendo qué campo está mal.

## Archivos

- `src/datos/esquemas.ts`: los esquemas de Zod del formulario y de las respuestas de la API.
- `src/datos/api.ts`: la capa de servicios, `pedirInscritos` y `crearInscrito`. `crearInscrito` hace el POST y comprueba `respuesta.ok`, y las dos validan lo que llega con Zod. Los componentes no hacen ningún fetch, solo usan los hooks.
- `src/hooks/consultas.ts`: las claves y los hooks de TanStack Query, `useInscritos` y `useCrearInscrito`.
- `src/components/`: `FormularioInscripcion`, `Campo`, `ListaInscritos`, `PanelPruebas` y `EstadoCarga`.
- `src/App.tsx`: junta todo y guarda el estado de la casilla de prueba.

## Validaciones

Son las reglas que he puesto en zod

- Nombre de 3 a 40 letras.
- Email válido.
- Mayor de 18 años según la fecha de nacimiento.
- Dorsal entero del 2 al 99 y el 17 no se puede porque está retirado por Jules Bianchi.
- Si eres pro necesitas licencia con formato `ES-1234`, esto mira dos campos a la vez.
- Tienes que elegir una escudería de la lista (`z.enum`) y aceptar las normas.

## Uso de IA

He usado claude para que me ayudase a montar la estructura y a entender como se juntan react hook form con zod y tanstack query porque no lo habia usado nunca, sobre todo que es el zodResolver, la diferencia entre useQuery y useMutation y para que sirve invalidar las claves. Despues lo he ido repasando para poder explicar cada parte.

## Autopsia

Uso Zod como única fuente de verdad, las reglas están solo en el esquema y el tipo `Inscripcion` también sale de ahí con `z.infer`, así si cambio una regla no tengo que tocarla en dos sitios.

Las dos listas de inscritos, la normal y la corrupta, tienen clave `["inscritos", ...]` y al crear invalido `["inscritos"]` y se refrescan las dos.

Lo que llega del servidor lo paso por `safeParse` antes de usarlo y asi si falla no explota la app, sale un error con el campo que está mal y en consola se ven todos los fallos.
