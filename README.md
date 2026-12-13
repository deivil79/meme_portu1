# Português a tu ritmo · Memé

Web/PWA de repaso en portugués, con interfaz en español y diseñada para una persona adulta: **letra ampliable, navegación clara, pronunciación y evaluación sin reloj**.

## ⚠️ Estado del proyecto: versión de demostración

**No ha sido posible acceder desde el conector de Google Drive a la carpeta compartida `Temas_portugues`.** No hay materiales del curso real en este repositorio. Los ejemplos de `content.js` son **originales y generales**, solo para probar la web. Hay que sustituirlos por una transcripción y adaptación pedagógica de los materiales reales una vez que su contenido esté disponible y autorizado. No se debe dar por terminada la adaptación al temario hasta revisarlos.

## Ver la aplicación

URL prevista con GitHub Pages:
https://deivil79.github.io/meme_portu1/

### Activar Pages

- GitHub → **Settings** → **Pages**.
- **Build and deployment** → **Deploy from a branch**.
- Rama: **main**. Carpeta: **/(root)**.
- Pulsar **Save** y abrir la URL anterior cuando GitHub termine de desplegar.

No hay servidor ni compilación.

## Qué funciona

- Vista inicial con progreso por temas.
- Tarjetas y repaso de errores con planificación gradual.
- Práctica escrita con pistas y corrección de respuestas; aciertos con pista no incrementan el dominio.
- Autoevaluaciones de 5, 10 o 20 preguntas sin cuenta atrás, corrección detallada e historial.
- Biblioteca de consulta, búsqueda, favoritos y síntesis de voz del navegador, con portugués europeo por defecto y opción pt-BR.
- Letras de tres tamaños y modo claro/oscuro.
- Almacenamiento local: no se sincroniza entre dispositivos.
- PWA instalable y uso sin conexión tras la primera carga.
- Importación local de CSV o JSON y exportación de las estadísticas.

## Importar tarjetas manualmente

En la sección **Materiales** se puede seleccionar un archivo **CSV con separador punto y coma**:

```csv
tema;portugues;espanol;nota
Apresentações;Como se chama?;¿Cómo se llama?;Tratamiento formal
Apresentações;Muito prazer.;Mucho gusto.;Saludo al conocer a alguien
```

O un archivo JSON en este formato:

```json
{
  "title": "Temario de portugués",
  "topics": [
    {"id": "tema_1", "title": "Tema 1", "subtitle": "Presentaciones", "icon": "📘"}
  ],
  "cards": [
    {
      "id": "t1_001",
      "topic": "tema_1",
      "pt": "Bom dia!",
      "es": "¡Buenos días!",
      "note": "Saludo por la mañana",
      "alternates": []
    }
  ]
}
```

**Privacidad:** el CSV/JSON que se seleccione se procesa en el navegador; no se envía a GitHub, ChatGPT ni a ningún servidor. Si los materiales son privados o tienen derechos de autor, no publicarlos completos en el repositorio público.

## Para completar el proyecto

1. Obtener acceso de lectura a la carpeta real `Temas_portugues` en la cuenta conectada de Google Drive; puede facilitarse la URL compartida exacta.
2. Inventariar todos los archivos y temas, identificar el nivel, la variedad de portugués y el tipo de actividades del curso.
3. Sustituir ejemplos por contenido fiel a los apuntes, crear explicaciones y prácticas verificadas para cada tema y comprobar cobertura con el temario real.
4. Mantener el mismo motor y controles accesibles.

## Archivos

- `index.html`: estructura y navegación.
- `style.css`: diseño accesible y adaptable.
- `content.js`: **solo demostración** (no está basado en la carpeta).
- `app.js`: motor de repaso y evaluación.
- `sw.js`, `manifest.webmanifest`, `icon.svg`: soporte PWA.
