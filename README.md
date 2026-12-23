# Juan Pablo Saráchaga - Página de servicios

Landing page en Next.js para promocionar servicios de desarrollo web, eCommerce, software a medida, optimización y mantenimiento.

## Comandos

```bash
npm install
npm run dev
```

Luego abrir `http://localhost:3000`.

## Google Analytics

Crear un archivo `.env.local` con el ID de medicion de Google Analytics:

```bash
NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX
```

En produccion, configurar la misma variable de entorno en el hosting.

## Formulario de contacto

El formulario envia las consultas desde `/api/contact` con Resend, sin abrir el
correo del visitante. Si falta la clave o Resend falla, muestra un error y
conserva los datos cargados; el motivo queda en los logs de Vercel.

```bash
RESEND_API_KEY=...
CONTACT_TO_EMAIL=juntandopixels@gmail.com
CONTACT_FROM_EMAIL=Juntando Pixels <mail@tu-dominio.com>
```

Solo `RESEND_API_KEY` es obligatoria. Sin `CONTACT_FROM_EMAIL` se usa el
remitente de prueba de Resend, que unicamente entrega al email con el que se
creo la cuenta: tiene que ser el mismo que recibe las consultas. Para usar otro
remitente hay que verificar el dominio en Resend.

Contra el spam, `app/api/contact/spam.ts` frena envios desde otros sitios, con el
campo oculto completo, en menos de 3 segundos o mas de 5 en 10 minutos por IP
(en cada instancia). Los frenados quedan en los logs de Vercel, sin datos personales.

## WhatsApp

Los botones de WhatsApp aparecen al definir el numero en `app/site.ts` o en la
variable `NEXT_PUBLIC_WHATSAPP_NUMBER` (formato internacional, solo digitos).

## Volver a la version anterior

El commit `c12ee9e` es el sitio tal como estaba antes del rediseño. Para volver,
revertir en `main` los commits posteriores, o usar Instant Rollback en Vercel.
