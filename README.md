# Cuaderno de versos

Sitio de poemas hecho con **Astro** + **Supabase** (plan gratis).

- Estética de papel antiguo, con modo oscuro «a la luz de una vela» automático.
- Pensado primero para móvil: letra grande, sangría francesa en versos largos, botones táctiles.
- Rápido: sin frameworks de UI en el navegador, fuentes propias precargadas, páginas cacheadas en el CDN.
- Panel privado en `/admin` con el mismo estilo: crear, editar, publicar, despublicar y eliminar.
- **Acceso con correo y contraseña** (sin Google ni servicios externos).

## 1. Probar en tu computadora

```bash
npm install
cp .env.example .env     # luego rellénalo (paso 2)
npm run dev
```

Se abre en <http://localhost:4321>. El panel está en <http://localhost:4321/admin>.

Necesitas Node 22.23 o superior.

## 2. Configurar Supabase (una sola vez)

1. Crea una cuenta en <https://supabase.com> y un proyecto nuevo (plan Free).
2. **Base de datos:** abre `supabase/schema.sql`, cambia `tu-correo@ejemplo.com` por tu correo
   (aparece 2 veces), pégalo en **SQL Editor → New query** y pulsa **Run**.
3. **Tu usuario:** ve a **Authentication → Users → Add user → Create new user**.
   Pon tu correo, una contraseña larga y marca *Auto Confirm User*. Ese correo y esa
   contraseña son los que usarás para entrar a `/admin`.
4. **Cerrar registros:** en **Authentication → Sign In / Providers** (o *Settings*),
   desactiva **Allow new users to sign up**. Así nadie más puede crear cuenta.
5. (Opcional) En **Authentication → Rate Limits** puedes ver los límites de intentos de
   inicio de sesión; los de por defecto ya frenan la fuerza bruta.
6. **Claves:** en **Project Settings → API** copia la *Project URL* y la clave **anon / public**
   a tu archivo `.env`:

   ```
   PUBLIC_SUPABASE_URL=https://xxxx.supabase.co
   PUBLIC_SUPABASE_ANON_KEY=eyJ...
   ```

   La clave `anon` es pública por diseño; lo que protege tus datos son las políticas del
   paso 2. **Nunca** pongas la clave `service_role` en este proyecto.

## 3. Publicar el sitio (gratis en Vercel)

1. Sube esta carpeta a un repositorio de GitHub.
2. En <https://vercel.com> → *Add New → Project* → elige el repositorio.
3. En *Environment Variables* añade `PUBLIC_SUPABASE_URL` y `PUBLIC_SUPABASE_ANON_KEY`.
4. *Deploy*. Listo.

Los poemas se leen en el servidor y la respuesta se guarda en caché un minuto
(`s-maxage=60`), así que un poema publicado aparece en menos de 1 minuto sin volver a desplegar.

¿Prefieres Netlify, Cloudflare o tu propio servidor? Cambia el adaptador en `astro.config.mjs`
(`npx astro add netlify`, `cloudflare` o `node`).

## 4. Personalizar

| Qué | Dónde |
| --- | --- |
| Nombre del sitio, lema, tu nombre | `src/config.ts` |
| Colores (claro y oscuro) | variables al inicio de `src/styles/global.css` |
| Tipografías | `src/layouts/Base.astro` (paquetes `@fontsource`) |
| Dominio propio | `site` en `astro.config.mjs` + dominio en Vercel |

## Cómo escribir en el panel

- Deja **una línea en blanco entre estrofas**.
- Los espacios al inicio de un verso se respetan (para sangrías).
- Los poemas nuevos pueden quedarse en **borrador** hasta que pulses *Publicar*.
- Despublicar conserva el poema y su fecha; eliminar lo borra para siempre.

## Estructura

```
src/
  config.ts              nombre y textos del sitio
  layouts/Base.astro     cabecera, pie, fuentes, metadatos
  pages/index.astro      índice de poemas
  pages/poema/[slug].astro   lectura de un poema
  pages/admin/index.astro    panel privado (login + editor)
  lib/                   cliente de Supabase y utilidades
  styles/global.css      todo el diseño
supabase/schema.sql      tabla + seguridad
```

## Seguridad en breve

- Las lecturas públicas solo ven filas con `published = true`.
- Escribir o ver borradores exige una sesión cuyo correo sea el tuyo (política RLS).
- Aunque alguien encuentre `/admin`, necesita tu contraseña, y aunque entrara con otro
  usuario, la base de datos rechaza sus cambios.
