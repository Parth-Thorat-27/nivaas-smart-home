# Asset credits

All textures and the sky image come from [Poly Haven](https://polyhaven.com) and are
licensed CC0 (public domain): free for commercial use, no attribution required. They are
listed here so anyone can trace or replace them.

The originals were 1k JPGs. They were resized to 1024 px (desktop) and 512 px (phones)
and converted to WebP. The `_diff` files are colour, `_nor` are OpenGL normal maps, and
`_arm` pack ambient occlusion (red), roughness (green) and metalness (blue).

| File prefix | Poly Haven asset | Used for |
| --- | --- | --- |
| `oak` | [laminate_floor_02](https://polyhaven.com/a/laminate_floor_02) | Living room and bedroom floors |
| `walnut` | [walnut_veneer_02](https://polyhaven.com/a/walnut_veneer_02) | Door, wall slats, furniture (darkened in code) |
| `boucle` | [curly_teddy_natural](https://polyhaven.com/a/curly_teddy_natural) | Sofa |
| `rug` | [poly_wool_herringbone](https://polyhaven.com/a/poly_wool_herringbone) | Living room rug |
| `darktile` | [square_floor](https://polyhaven.com/a/square_floor) | Washroom floor |
| `grass` | [sparse_grass](https://polyhaven.com/a/sparse_grass) | Lawn (tinted greener in code) |
| `plaster` | [white_plaster_02](https://polyhaven.com/a/white_plaster_02) | Walls (surface detail only) |
| `linen` | [rough_linen](https://polyhaven.com/a/rough_linen) | Bedding, cushions, chair (surface detail only) |
| `paver` | [concrete_floor_worn_001](https://polyhaven.com/a/concrete_floor_worn_001) | Garden paving (surface detail only) |
| `hdri/sky-1k.hdr` | [kloofendal_48d_partly_cloudy_puresky](https://polyhaven.com/a/kloofendal_48d_partly_cloudy_puresky) | Desktop reflections and ambient light |

The marble and the entrance tiles are still drawn in code (`js/scene.js`): Poly Haven
had no plain white marble or light large-format tile that fitted.
