# Andy Clemente · Cota

Portafolio en Next.js con App Router. La portada en español está en /es y el catálogo en /es/proyectos. Las rutas en inglés son / y /projects.

## Desarrollo

Usa npm ci con el archivo de bloqueo en una instalación nueva. Ejecuta npm run dev. Para comprobar producción ejecuta npm run lint, npm run build y npm start. En este equipo Node necesita los certificados de Windows para acceder a GitHub. Puedes iniciar el servidor compilado con el siguiente comando desde la carpeta cota.

    node --use-system-ca node_modules/next/dist/bin/next start -H 127.0.0.1 -p 3188

## Contenido

La selección y el orden de la portada se definen en src/lib/github.ts. Las seis primeras fichas se muestran en el inicio. Las fichas editoriales, capturas, demos y enlaces proceden de src/content/projects.ts. La lista pública de GitHub se revalida cada seis horas y usa src/content/public-repos.json como respaldo y como referencia para el asistente. Las descargas de Fogata quedan agrupadas con su ficha. El lector de README admite únicamente nombres del listado público. Algunos repositorios carecen de descripción o de README.

Configura OPENROUTER_KEY solo en el entorno del servidor para las respuestas libres. Las preguntas rápidas funcionan sin conexión al proveedor. Para publicar, revisa SITE_URL en src/content/profile.ts, que conserva el dominio anterior, y configura las variables de entorno en el alojamiento. No incluyas .env.local en el repositorio.

