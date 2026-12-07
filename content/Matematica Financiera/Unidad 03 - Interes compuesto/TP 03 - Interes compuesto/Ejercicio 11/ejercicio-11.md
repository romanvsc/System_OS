# TP 3 — Ejercicio 11: Completar el cuadro (II.9.9)

**Enunciado de la cátedra** (TP 3, aula virtual — Prof. Jacobacci). Resolución con las fórmulas de la materia.

## Enunciado

Completar los espacios en blanco del cuadro (C, i, n, C(n), I(0,n)), sin decimales. De ser necesario, adecuar el plazo a la tasa.

## Datos

- Relaciones: $$C_n = C \cdot (1+i)^{n}$$ ; $$I = C_n - C$$
- Adecuar el plazo a la unidad de la tasa (1 año = 6 bimestres = 4 trimestres = 3 cuatrimestres = 2 semestres)

## Fórmula

$$
C_n = C \cdot (1 + i)^{n}
$$

$$
n = \frac{\log C_n - \log C}{\log(1 + i)}
$$

$$
i = (\frac{C_n}{C})^{1/n} - 1
$$


## Resolución paso a paso

1. Según el dato que falta se usa: $$C_n = C(1+i)^{n}$$, $$C = C_n/(1+i)^{n}$$, $$i = (C_n/C)^{1/n} - 1$$ o n = (log Cn – log C)/log(1+i). Si falta Cn pero está I, $$C_n = C + I$$.

|Fila|C|i|n|C(n)|I(0,n)|Cómo se obtiene|
|---|---|---|---|---|---|---|
|a)|10.000|0,0200 mensual|5|11.041|1.041|Dato completo (ejemplo).|
|b)|7.000|0,0130 mensual|15|8.496|1.496|$$C_n = 7.000 \cdot 1{,}013^{15} = 8.496$$|
|c)|11.000|0,1200 anual|2|13.798|2.798|24 meses = 2 años → $$C_n = 11.000 \cdot 1{,}12^{2} = 13.798$$|
|d)|5.700|0,0100 mensual|18|6.818|1.118|$$C = \frac{6.818}{1{,}01^{18}} = 5.700$$|
|e)|2.000|0,0400 bimestral|6|2.531|531|1 año = 6 bimestres → $$C_n = 2.000 \cdot 1{,}04^{6} = 2.531$$|
|f)|2.000|0,0400 semestral|3|2.250|250|$$C_n = 2.000 + 250 = 2.250$$ → $$n = \frac{\log(1{,}125)}{\log(1{,}04)} = 3{,}003 \approx 3$$ semestres|
|g)|2.000|0,0380 trimestral|5|2.410|410|$$C_n = 2.410$$ → i = (2.410/2.000)^(1/5) – 1 = 0,0380 trimestral|
|h)|8.100|0,0100 trimestral|19|9.786|1.686|i = (9.786/8.100)^(1/19) – 1 = 0,0100 ≈ 0,01 trimestral; $$I = 1.686$$|
|i)|5.000|0,0200 anual|8|5.858|858|$$C = 5.858 - 858 = 5.000$$ → i = (5.858/5.000)^(1/8) – 1 = 0,0200 anual|
|j)|3.500|0,0150 bimestral|24|5.003|1.503|$$C_n = 3.500 + 1.503 = 5.003$$ → $$n = \log(1{,}429429)/\log(1{,}015) = 24{,}00 \approx 24$$ bimestres|
|k)|15.000|0,0100 mensual|16|17.589|2.589|8 bimestres = 16 meses → $$C = \frac{17.589}{1{,}01^{16}} = 15.000$$; $$I = 2.589$$|
|l)|9.500|0,0200 cuatrimestral|6|10.699|1.199|2 años = 6 cuatrimestres → $$C = \frac{10.699}{1{,}02^{6}} = 9.500$$|
|m)|4.800|0,0500 semestral|8|7.092|2.292|$$C = 7.092 - 2.292 = 4.800$$ → i = (7.092/4.800)^(1/8) – 1 = 0,0500 semestral|

## Resultado

Cuadro completo arriba. Valores redondeados sin decimales, como pide el enunciado.

## Comprobación

Coincide con la hoja de resoluciones de la cátedra (TP 2D), salvo la fila k).

> **Nota:** En la hoja de resoluciones (TP 2D) la fila k) dice C = 15.900, pero con Cn = 17.589 a 1 % mensual por 16 meses el capital es 15.000 y el interés 2.589, que es justo el que figura en esa misma fila. 15.900 es un error de tipeo.
