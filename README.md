<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./assets/sakura-zen-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset="./assets/sakura-zen-light.svg">
  <img align="right" width="180" alt="Pétalos de sakura cayendo" src="./assets/sakura-zen-dark.svg">
</picture>

# sakura-readme

Rama *sumi-e* de cerezo y pétalos de sakura cayendo suavemente en SVG + CSS puro, pensado para perfiles de GitHub.

- **SVG + CSS puro** — sin JavaScript, sin servidores externos y sin tokens.
- **Fondo transparente** — se integra de forma nativa con el modo claro y oscuro de GitHub.
- **Movimiento fluido** — caída lenta en tres planos de profundidad y vaivén sinusoidal.
- **Extensible** — preparado para distintas velocidades y futuros tipos de pétalos u hojas.

## Uso rápido

Copia este bloque al principio de tu `README.md` para que la rama quede en la esquina superior derecha y los pétalos caigan de forma sutil junto a tu contenido:

```html
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/KamiKeys/sakura-readme/main/assets/sakura-zen-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset="https://raw.githubusercontent.com/KamiKeys/sakura-readme/main/assets/sakura-zen-light.svg">
  <img align="right" width="180" alt="Pétalos de sakura cayendo" src="https://raw.githubusercontent.com/KamiKeys/sakura-readme/main/assets/sakura-zen-dark.svg">
</picture>
```

## Variantes disponibles

| Variante | Ritmo | SVG Oscuro | SVG Claro |
| --- | --- | --- | --- |
| `zen` | Caída ultra lenta, tipo nieve | `assets/sakura-zen-dark.svg` | `assets/sakura-zen-light.svg` |
| `soft` | Caída suave y constante | `assets/sakura-soft-dark.svg` | `assets/sakura-soft-light.svg` |
| `wind` | Brisa ligera de primavera | `assets/sakura-wind-dark.svg` | `assets/sakura-wind-light.svg` |

Cambia `sakura-zen` por `sakura-soft` o `sakura-wind` en el bloque anterior para ajustar la velocidad.

## Generar variantes o añadir nuevos pétalos

Requiere Node.js 18+ y no utiliza dependencias externas:

```bash
npm run build
```

Todas las siluetas de pétalos, degradados, velocidades y temas están definidos en `src/petals.mjs`. Añade una nueva entrada en `PETAL_SETS` o `SPEEDS` y ejecuta `npm run build` para regenerar los archivos en `assets/`.

## Licencia

Distribuido bajo la [Licencia MIT](./LICENSE) — libre de usar, modificar y compartir manteniendo la autoría de **Javier Amado ([@KamiKeys](https://github.com/KamiKeys))**.
