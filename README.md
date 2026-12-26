# Português a tu ritmo · Memé

Aplicación de estudio para portugués europeo A1, adaptada a los materiales compartidos en la carpeta de Google Drive `Temas_portugues`. Pensada para estudiar a cualquier edad con **letra ampliable, navegación sencilla, audio y pruebas sin límite de tiempo**.

## Acceder a la web

Página prevista de GitHub Pages:
https://deivil79.github.io/meme_portu1/

### Activar GitHub Pages

En GitHub: **Settings → Pages → Build and deployment → Deploy from a branch → main → /(root) → Save**.

No requiere compilación, servidor propio ni instalar paquetes.

## Fuente y alcance del contenido

**Ampliación del 26 de diciembre de 2026.** A los nueve PDF compartidos en la carpeta `Temas_portugues` se suman dos PDF adjuntados en la conversación: `O NATAL EM PORTUGAL.pdf` (5 páginas) y `DEFINIC-O-ES VOCABULA-RIO NATAL A1.pdf` (1 página, 50 definiciones). Se revisaron sus páginas y texto antes de adaptar los ejercicios.

La aplicación contiene **684 tarjetas y ejercicios repartidos en 15 unidades**, cubriendo los once documentos:

| Unidad | Número de tarjetas | Fuente principal |
|---|---:|---|
| Primeiros passos | 37 | PRIMEIROS PASSOS EM PORTUGUE-S.pdf |
| Artigos definidos e indefinidos | 30 | artigos- ge-nero- nu-mero A1.pdf |
| Masculino e feminino | 22 | artigos- ge-nero- nu-mero A1.pdf |
| Singular e plural | 21 | artigos- ge-nero- nu-mero A1.pdf |
| Contrações | 32 | CONTRAC-O-ES DE PREPOSIC-O-ES COM ARTIGOS DEFINIDOS A1.pdf |
| Verbos irregulares · presente | 91 | PRESENTE VERBOS IRREGULARES.pdf |
| Verbos com irregularidades | 70 | PRESENTE VERBOS IRREGULARES.pdf |
| As horas | 25 | AS HORAS.pdf |
| Países, gentilícios e capitais | 96 | PAI-SES (COM E SEM ARTIGOS).pdf |
| Falsos amigos e alimentação | 32 | falsos amigos A1.pdf |
| Dia das Bruxas e Pão-por-Deus | 49 | Vocabula-rio DIA DAS BRUXAS-PA-O POR DEUS A1.pdf |
| A reciclagem | 71 | A RECICLAGEM.pdf |
| O Natal em Portugal · Datas | 28 | O NATAL EM PORTUGAL.pdf |
| O Natal · Tradições e doces | 30 | O NATAL EM PORTUGAL.pdf |
| Vocabulário de Natal · 50 definições | 50 | DEFINIC-O-ES VOCABULA-RIO NATAL A1.pdf |

**Total: 684**.

Las explicaciones, la selección didáctica y las preguntas son una *adaptación*, no una transcripción exhaustiva de las hojas. El nuevo módulo de vocabulario conserva sus 50 lemas y las definiciones en portugués para permitir ejercicios de comprensión A1. Por ejemplo, se recrean frases y horarios, no se distribuyen las imágenes originales ni las páginas escaneadas. Se incorporaron todas las 33 entradas del cuadro de verbos, con las formas indicadas en la hoja (161 tarjetas: 18 verbos con cinco personas, `haver` impersonal y otros 14 verbos con cinco personas). En países y vocabulario, se ofrecen ejemplos para estudiar los datos y contrastarlos con la hoja fuente.

Los PDFs originales de Drive y los dos nuevos PDF adjuntos **no se incorporan como archivos al repositorio público**; solo se publica la adaptación textual para la aplicación.

## Funcionalidades

- 15 unidades de estudio, cada una con guía de conceptos y su material fuente identificado.
- 108 actividades nuevas de Navidad: 28 de calendario, 30 de gastronomía y tradiciones, y las 50 definiciones A1. Las preguntas de definiciones se leen en portugués.
- Tarjetas volteables para recuperar activamente el contenido y repetir las que cuestan.
- Práctica escrita con pistas, corrección y repaso.
- Exámenes tipo test de 5, 10 o 20 preguntas, por unidad o mezcladas, sin cronómetro.
- Relojes analógicos generados en el navegador para practicar horas.
- 33 verbos irregulares y con cambios, con cinco personas salvo `haver`.
- Consulta de vocabulario, búsqueda y favoritos.
- Voz del dispositivo en portugués de Portugal por defecto; opción portugués de Brasil.
- Letra normal, grande o muy grande; modo claro u oscuro.
- Estadísticas y resultados guardados en el almacenamiento local, no en la nube.
- PWA instalable y uso sin conexión tras la primera carga (si el navegador lo permite).
- Importación manual de tarjetas en JSON o CSV desde el navegador.

### Cómo se mide el progreso

Se considera *indicador de dominio* una serie de tres aciertos consecutivos. No es una certificación ni una predicción de la nota escolar. Una respuesta con pista no incrementa la racha. El repaso reaparece después de intervalos orientativos.

### Sobre las respuestas escritas

Se admiten mayúsculas/minúsculas y diferencias de puntuación final. Los acentos se comprueban para favorecer una ortografía correcta. En las conjugaciones se acepta la forma verbal sola o acompañada de pronombre, y en algunos términos se admiten variantes explicitadas.

### Privacidad

La web está publicada como proyecto estático; el progreso y los archivos importados se guardan **solo en el navegador**. No se envían a ningún servidor ni se sincronizan entre dispositivos. No se incluye documentación privada de la carpeta de Drive.

## Archivos

- `content.js` — temas, guías, 684 tarjetas y referencias de fuente.
- `app.js` — motor de estudio, tarjetas, corrección, evaluaciones, reloj y preferencias.
- `index.html`, `style.css` — interfaz adaptable.
- `sw.js`, `manifest.webmanifest`, `icon.svg` — soporte offline e instalación.
- `tests/check.mjs`, `.github/workflows/check.yml` — comprobaciones automáticas.

## Importación local opcional

En **Materiales** puedes seleccionar un CSV separado por `; ` con encabezado:

```csv
tema;portugues;espanol;nota
Saudações;Bom dia!;¡Buenos días!;Por la mañana
Saudações;Boa tarde!;¡Buenas tardes!;Por la tarde
```

También se admite JSON con propiedades `topics` y `cards`. Los materiales importados se guardan en este navegador y se pueden sustituir por el temario predeterminado. No se publican automáticamente.
