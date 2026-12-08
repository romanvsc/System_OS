# TP 3 — Ejercicio 11: Completar el cuadro (II.9.9)

**Enunciado de la cátedra** (TP 3, aula virtual — Prof. Jacobacci). Resolución con las fórmulas de la materia.

## Enunciado

Completar los espacios en blanco del cuadro (C, i, n, C(n), I(0,n)), sin decimales. De ser necesario, adecuar el plazo a la tasa.

## Datos

- En cada fila falta uno o dos datos de: capital $$C$$, tasa $$i$$, plazo $$n$$, monto $$C_n$$ e interés $$I$$.
- Equivalencias de plazo: 1 año = 12 meses = 6 bimestres = 4 trimestres = 3 cuatrimestres = 2 semestres.

## Fórmula

$$
C_n = C \cdot (1 + i)^{n} \qquad\qquad I = C_n - C
$$

## Resolución paso a paso

**1. Adecuar el plazo a la tasa.** Antes de usar cualquier fórmula, n tiene que estar en la misma unidad que la tasa. Por ejemplo, con tasa bimestral y plazo de 1 año, $$n = 6$$ bimestres.

**2. Si falta el interés o el monto, se completa con la resta.** $$I = C_n - C$$. Así se sacan $$C_n = C + I$$ o $$C = C_n - I$$.

**3. Elegir la fórmula según lo que falta.**

- Falta **$$C_n$$**: $$C_n = C \cdot (1+i)^{n}$$
- Falta **$$C$$**: $$C = \dfrac{C_n}{(1+i)^{n}}$$
- Falta **$$i$$**: $$i = \left(\dfrac{C_n}{C}\right)^{1/n} - 1$$
- Falta **$$n$$**: $$n = \dfrac{\log C_n - \log C}{\log(1+i)}$$

**4. El cuadro completo.** En la última columna está qué faltaba y cómo se calculó.

|Fila|C|i|n|C(n)|I(0,n)|Cómo se obtiene|
|---|---|---|---|---|---|---|
|a)|10.000|0,02 mensual|5|11.041|1.041|Ejemplo: $$10.000 \cdot 1{,}02^{5} = 11.041$$|
|b)|7.000|0,013 mensual|15|8.496|1.496|Falta $$C_n$$: $$7.000 \cdot 1{,}013^{15} = 8.496$$; $$I = 8.496 - 7.000$$|
|c)|11.000|0,12 anual|2|13.798|2.798|24 meses = 2 años: $$11.000 \cdot 1{,}12^{2} = 13.798$$|
|d)|5.700|0,01 mensual|18|6.818|1.118|Falta $$C$$: $$6.818 / 1{,}01^{18} = 5.700$$|
|e)|2.000|0,04 bimestral|6|2.531|531|1 año = 6 bimestres: $$2.000 \cdot 1{,}04^{6} = 2.531$$|
|f)|2.000|0,04 semestral|3|2.250|250|$$C_n = 2.000 + 250$$; $$n = \log 1{,}125 / \log 1{,}04 = 3{,}003 \approx 3$$ semestres|
|g)|2.000|0,038 trimestral|5|2.410|410|Falta $$i$$: $$(2.410 / 2.000)^{1/5} - 1 = 0{,}038$$|
|h)|8.100|0,01 trimestral|19|9.786|1.686|Falta $$i$$: $$(9.786 / 8.100)^{1/19} - 1 = 0{,}01$$|
|i)|5.000|0,02 anual|8|5.858|858|$$C = 5.858 - 858$$; $$i = (5.858 / 5.000)^{1/8} - 1 = 0{,}02$$|
|j)|3.500|0,015 bimestral|24|5.003|1.503|$$C_n = 3.500 + 1.503$$; $$n = \log 1{,}429429 / \log 1{,}015 = 24$$ bimestres|
|k)|15.000|0,01 mensual|16|17.589|2.589|8 bimestres = 16 meses: $$17.589 / 1{,}01^{16} = 15.000$$|
|l)|9.500|0,02 cuatrimestral|6|10.699|1.199|2 años = 6 cuatrimestres: $$10.699 / 1{,}02^{6} = 9.500$$|
|m)|4.800|0,05 semestral|8|7.092|2.292|$$C = 7.092 - 2.292$$; $$i = (7.092 / 4.800)^{1/8} - 1 = 0{,}05$$|

## Resultado

El cuadro completo está arriba. Los valores van redondeados sin decimales, como pide el enunciado.

## Comprobación

En cada fila se cumple $$I = C_n - C$$ (por ejemplo, en la fila b: $$8.496 - 7.000 = 1.496$$ ✓). Al recalcular el monto con los datos completos, la diferencia es menor a un peso, por el redondeo.
