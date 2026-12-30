<p align="center">
  <img src="https://raw.githubusercontent.com/AndyCG03/andy_clemente_portfolio/main/public/og-es.jpg" alt="Andy Clemente · Portafolio" width="100%">
</p>

<h1 align="center">Andy Clemente · Portafolio</h1>

<p align="center">Código de andyclemente.com</p>

<p align="center">
  <a href="https://andyclemente.com"><b>andyclemente.com</b></a>
</p>

Portafolio en Next.js con App Router. La portada en español está en /es y el catálogo en /es/proyectos. Las rutas en inglés son / y /projects. Siete proyectos tienen página propia en /es/proyectos/[slug] y /projects/[slug].

## Desarrollo

Usa npm ci con el archivo de bloqueo en una instalación nueva. Ejecuta npm run dev. Para comprobar producción ejecuta npm run lint, npm run build y npm start. En este equipo Node necesita los certificados de Windows para acceder a GitHub. Puedes iniciar el servidor compilado con el siguiente comando.

```bash
node --use-system-ca node_modules/next/dist/bin/next start -H 127.0.0.1 -p 3188
```

## Contenido

Las páginas de proyecto salen de src/content/cases.ts, con sus textos, capturas, enlaces y cifras. Las imágenes, los videos y los subtítulos están en public/casos. Al añadir un caso, su ruta, sus metadatos y su entrada en el sitemap se generan solos.

Las certificaciones viven en src/content/certifications.ts. Para mostrar la imagen de una que aún sale como tarjeta de texto, guarda el archivo en public/certs/ y añade su campo image.

La selección y el orden de la portada se definen en src/lib/github.ts. Las seis primeras fichas se muestran en el inicio. Las fichas editoriales, capturas, demos y enlaces proceden de src/content/projects.ts. La lista pública de GitHub se revalida cada seis horas y usa src/content/public-repos.json como respaldo y como referencia para el asistente. Las descargas de Fogata quedan agrupadas con su ficha. El lector de README admite únicamente nombres del listado público. Algunos repositorios carecen de descripción o de README.

Configura OPENROUTER_KEY solo en el entorno del servidor para las respuestas libres. Las preguntas rápidas funcionan sin conexión al proveedor. El dominio es https://andyclemente.com (SITE_URL en src/content/profile.ts); de él salen las URL canónicas, hreflang, el sitemap y los datos estructurados. Configura las variables de entorno en el alojamiento. No incluyas .env.local en el repositorio.

---

<p align="center">
  <sub>Desarrollado por <a href="https://andyclemente.com"><b>Andy Clemente Gago</b></a><br>
  <a href="https://andyclemente.com">andyclemente.com</a> · <a href="https://github.com/AndyCG03">GitHub</a> · <a href="https://www.linkedin.com/in/andy-clemente-gago/">LinkedIn</a></sub>
</p>
