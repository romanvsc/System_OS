# TP 4 — Ejercicio 7: Completar el cuadro (II.8.1)

**Enunciado de la cátedra** (TP 4, aula virtual — Prof. Jacobacci). Resolución con las fórmulas de la materia.

## Enunciado

Completar los espacios en blanco del cuadro (V, d, n, C(n), D(0,n)) sin decimales. De ser necesario, adecuar el plazo a la tasa.

## Datos

- Descuento compuesto: en cada fila faltan datos de $$V$$, $$d$$, $$n$$, $$C_n$$ o $$D$$.
- Hay que poner el plazo en la misma unidad que la tasa.

## Fórmula

$$
V = C_n \cdot (1 - d)^{n} \qquad\qquad D = C_n - V
$$

## Resolución paso a paso

**1. Qué hay que hacer.** Completar el cuadro de descuento compuesto: en cada fila faltan uno o dos datos.

**2. Qué es cada letra.** $$C_n$$ es el valor nominal (lo que se paga al vencimiento). $$V$$ es el valor actual (lo que se cobra hoy). $$d$$ es la tasa de descuento por período. $$D = C_n - V$$ es el descuento.

**3. Por qué la fórmula es $$V = C_n \cdot (1-d)^{n}$$.** En descuento compuesto, en cada período se descuenta una parte $$d$$ del valor que queda, así que cada período el valor se multiplica por $$(1-d)$$. En n períodos se multiplica n veces.

**4. Fórmula según lo que falta.** Primero se pone el plazo en la misma unidad que la tasa. Si falta V o $$C_n$$ y está D, se completa con $$D = C_n - V$$.

- Falta $$V$$: $$V = C_n \cdot (1-d)^{n}$$
- Falta $$C_n$$: $$C_n = \dfrac{V}{(1-d)^{n}}$$
- Falta $$d$$: $$d = 1 - \left(\dfrac{V}{C_n}\right)^{1/n}$$
- Falta $$n$$: $$n = \dfrac{\log V - \log C_n}{\log(1-d)}$$

**5. El cuadro completo.**

|Fila|V|d|n|C(n)|D(0,n)|Cómo se obtiene|
|---|---|---|---|---|---|---|
|a)|10.000|0,12 semestral|5 (TP) · 3 (hoja)|18.949|8.949|$$10.000 / 0{,}88^{5} = 18.949$$ (ver nota)|
|b)|8.000|0,02 mensual|16|11.053|3.053|$$8.000 / 0{,}98^{16} = 11.053$$|
|c)|2.801|0,0275 mensual|17|4.500|1.699|$$4.500 \cdot 0{,}9725^{17} = 2.801$$|
|d)|4.383|0,02 mensual|13|5.700|1.317|$$5.700 \cdot 0{,}98^{13} = 4.383$$|
|e)|5.000|0,02 mensual|6|5.644|644|$$C_n = 5.000 + 644$$; $$1 - (5.000 / 5.644)^{1/6} = 0{,}02$$|
|f)|4.000|0,05 anual|2|4.432|432|$$(\log 4.000 - \log 4.432) / \log 0{,}95 = 2$$ años|
|g)|4.000|0,015 bimestral|12|4.795|795|24 meses = 12 bimestres: $$4.000 / 0{,}985^{12} = 4.795$$|
|h)|4.872|0,02 cuatrimestral|6|5.500|628|2 años = 6 cuatrimestres: $$5.500 \cdot 0{,}98^{6} = 4.872$$|
|i)|4.073|0,028 mensual|17|6.600|2.527|1 año y 5 meses = 17 meses: $$6.600 \cdot 0{,}972^{17} = 4.073$$|
|j)|4.700|0,055 bimestral|3|5.569|869|$$C_n = 4.700 + 869$$; $$(\log 4.700 - \log 5.569) / \log 0{,}945 = 3$$|
|k)|7.231|0,02 anual|5|8.000|769|$$V = 8.000 - 769$$; $$(\log 7.231 - \log 8.000) / \log 0{,}98 = 5$$|
|l)|30.000|0,06 mensual|19|97.206|67.206|$$C_n = 30.000 + 67.206$$; $$1 - (30.000 / 97.206)^{1/19} = 0{,}06$$|
|m)|2.879|0,032 mensual|21|5.700|2.821|$$5.700 \cdot 0{,}968^{21} = 2.879$$|
|n)|2.737|0,065 mensual|15|7.500|4.763|$$V = 7.500 - 4.763$$; $$1 - (2.737 / 7.500)^{1/15} = 0{,}065$$|

## Resultado

El cuadro completo está arriba, sin decimales.

## Comprobación

Todas las filas coinciden con la hoja de resoluciones de la cátedra (TP 2D), salvo la fila a), que depende del plazo (ver nota). En cada fila se cumple $$D = C_n - V$$; por ejemplo, en la fila b: $$11.053 - 8.000 = 3.053$$ ✓.

> **Nota:** La fila a) del TP dice **5 semestres**: con ese plazo, $$C_n = 18.949$$ y $$D = 8.949$$. La hoja de resoluciones de la cátedra usa **3 semestres**: $$C_n = 10.000 / 0{,}88^{3} = 14.674$$ y $$D = 4.674$$. Confirmá con el profesor cuál de los dos plazos vale.
