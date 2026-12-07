# TP 3 — Ejercicio 11: Completar el cuadro (II.9.9)

**Enunciado de la cátedra** (TP 3, aula virtual — Prof. Jacobacci). Resolución con las fórmulas de la materia.

## Enunciado

Completar los espacios en blanco del cuadro (C, i, n, C(n), I(0,n)), sin decimales. De ser necesario, adecuar el plazo a la tasa.

## Datos

- Relaciones: Cn = C·(1+i)ⁿ ; I = Cn – C
- Adecuar el plazo a la unidad de la tasa (1 año = 6 bimestres = 4 trimestres = 3 cuatrimestres = 2 semestres)

## Fórmula

- `Cn = C · (1 + i)ⁿ`
- `n = (log Cn – log C) / log(1 + i)`
- `i = (Cn / C)^(1/n) – 1`

## Resolución paso a paso

1. Según el dato que falta se usa: Cn = C(1+i)ⁿ, C = Cn/(1+i)ⁿ, i = (Cn/C)^(1/n) – 1 o n = (log Cn – log C)/log(1+i). Si falta Cn pero está I, Cn = C + I.

|Fila|C|i|n|C(n)|I(0,n)|Cómo se obtiene|
|---|---|---|---|---|---|---|
|a)|10.000|0,0200 mensual|5|11.041|1.041|Dato completo (ejemplo).|
|b)|7.000|0,0130 mensual|15|8.496|1.496|Cn = 7.000 · 1,013¹⁵ = 8.496|
|c)|11.000|0,1200 anual|2|13.798|2.798|24 meses = 2 años → Cn = 11.000 · 1,12² = 13.798|
|d)|5.700|0,0100 mensual|18|6.818|1.118|C = 6.818 / 1,01¹⁸ = 5.700|
|e)|2.000|0,0400 bimestral|6|2.531|531|1 año = 6 bimestres → Cn = 2.000 · 1,04⁶ = 2.531|
|f)|2.000|0,0400 semestral|3|2.250|250|Cn = 2.000 + 250 = 2.250 → n = log(1,125) / log(1,04) = 3,003 ≈ 3 semestres|
|g)|2.000|0,0380 trimestral|5|2.410|410|Cn = 2.410 → i = (2.410/2.000)^(1/5) – 1 = 0,0380 trimestral|
|h)|8.100|0,0100 trimestral|19|9.786|1.686|i = (9.786/8.100)^(1/19) – 1 = 0,0100 ≈ 0,01 trimestral; I = 1.686|
|i)|5.000|0,0200 anual|8|5.858|858|C = 5.858 – 858 = 5.000 → i = (5.858/5.000)^(1/8) – 1 = 0,0200 anual|
|j)|3.500|0,0150 bimestral|24|5.003|1.503|Cn = 3.500 + 1.503 = 5.003 → n = log(1,429429)/log(1,015) = 24,00 ≈ 24 bimestres|
|k)|15.000|0,0100 mensual|16|17.589|2.589|8 bimestres = 16 meses → C = 17.589 / 1,01¹⁶ = 15.000; I = 2.589|
|l)|9.500|0,0200 cuatrimestral|6|10.699|1.199|2 años = 6 cuatrimestres → C = 10.699 / 1,02⁶ = 9.500|
|m)|4.800|0,0500 semestral|8|7.092|2.292|C = 7.092 – 2.292 = 4.800 → i = (7.092/4.800)^(1/8) – 1 = 0,0500 semestral|

## Resultado

Cuadro completo arriba. Valores redondeados sin decimales, como pide el enunciado.

## Comprobación

Coincide con la hoja de resoluciones de la cátedra (TP 2D), salvo la fila k).

> **Nota:** En la hoja de resoluciones (TP 2D) la fila k) dice C = 15.900, pero con Cn = 17.589 a 1 % mensual por 16 meses el capital es 15.000 y el interés 2.589, que es justo el que figura en esa misma fila. 15.900 es un error de tipeo.
