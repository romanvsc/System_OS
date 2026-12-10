# TP 7 — Ejercicio 1: Cuadro de rentas vencidas

**Enunciado de la cátedra** (TP 7, aula virtual — Prof. Jacobacci). Resolución con las fórmulas de la materia.

## Enunciado

Completar los espacios en blanco en el siguiente cuadro (rentas vencidas, sin decimales): cuota, cantidad de cuotas, tasa, valor actual, intereses pagados, valor final, intereses ganados.

## Datos

- Rentas **vencidas**: la cuota se paga al final de cada período.
- En cada fila faltan datos de: cuota $$c$$, cantidad de cuotas $$n$$, tasa $$i$$, valor actual $$V$$, intereses pagados, valor final $$A$$ e intereses ganados.

## Fórmula

**Valor actual (vencida):**

$$
V = c \cdot \frac{1 - v^{n}}{i}
$$

**Valor final (vencida):**

$$
A = c \cdot \frac{(1+i)^{n} - 1}{i}
$$

**Qué es una renta.** Es una serie de cuotas iguales $$c$$, pagadas cada período, a una tasa $$i$$ por período. En vez de llevar cuota por cuota a una fecha (como en equivalencia de capitales), las fórmulas de renta suman todas las cuotas de una vez:

- **Valor actual** $$V$$: lo que valen todas las cuotas juntas al principio. En una renta *vencida* (cuota al final de cada período) se mide un período antes de la primera cuota.
- **Valor final** $$A$$: lo que valen todas juntas al final, en el momento de la última cuota.
- En la fórmula, $$v = \dfrac{1}{1+i}$$ es el factor que trae un peso un período hacia atrás, así que $$v^{n} = \dfrac{1}{(1+i)^{n}}$$.

## Resolución paso a paso

**1. Las dos columnas de intereses.**

- **Intereses pagados** $$= n \cdot c - V$$. Es lo que se paga de más cuando se devuelve en cuotas un préstamo de V (lo que se paga en total menos lo que se recibió).
- **Intereses ganados** $$= A - n \cdot c$$. Es lo que se gana cuando se ahorra en cuotas (lo que se junta menos lo que se depositó).

**2. Controlar el método con la fila a).** Con $$c = 10.000$$, $$n = 30$$ e $$i = 0{,}02$$:

$$
V = 10.000 \cdot \frac{1 - 1{,}02^{-30}}{0{,}02} = 10.000 \cdot 22{,}3965 = 223.965
$$

$$
\text{intereses pagados} = 30 \cdot 10.000 - 223.965 = 76.035
$$

$$
A = 10.000 \cdot \frac{1{,}02^{30} - 1}{0{,}02} = 10.000 \cdot 40{,}5681 = 405.681 \qquad\qquad \text{intereses ganados} = 405.681 - 300.000 = 105.681
$$

Coincide con los datos de la fila a): el método es correcto.

**3. Despejar lo que falta en cada fila.** Si están c, n e i, se calculan las otras columnas directamente. Si falta alguno, primero se despeja de la fórmula que tenga los datos:

- **Falta c y está A:** $$c = A \cdot \dfrac{i}{(1+i)^{n} - 1}$$
- **Falta c y está V:** $$c = V \cdot \dfrac{i}{1 - v^{n}}$$
- **Falta n y está A:** de $$\tfrac{A \cdot i}{c} = (1+i)^{n} - 1$$ sale $$n = \dfrac{\log\left(\frac{A \cdot i}{c} + 1\right)}{\log(1+i)}$$
- **Falta n y está V:** de $$\tfrac{V \cdot i}{c} = 1 - v^{n}$$ sale $$n = -\dfrac{\log\left(1 - \frac{V \cdot i}{c}\right)}{\log(1+i)}$$

**4. El cuadro completo.**

|Fila|Cuota c|n|i|Valor actual|Int. pagados|Valor final|Int. ganados|Qué se despejó|
|---|---|---|---|---|---|---|---|---|
|a)|10.000|30|0,020|223.965|76.035|405.681|105.681|c, n e i son datos|
|b)|15.500|12|0,030|154.287|31.713|219.976|33.976|c, n e i son datos|
|c)|24.000|18|0,035|316.556|115.449|588.000|155.995|$$c = A \cdot i/[(1+i)^{n} - 1] = 24.000$$|
|d)|7.000|20|0,045|91.056|48.944|219.600|79.600|$$n = \log(A \cdot i/c + 1)/\log(1+i) = 20{,}00$$|
|e)|20.000|22|0,040|289.022|150.978|684.959|244.959|$$n = -\log(1 - V \cdot i/c)/\log(1+i) = 22{,}00$$|
|f)|5.600|27|0,030|102.631|48.568|227.973|76.774|$$c = V \cdot i/(1 - v^{n}) = 5.600$$|
|g)|12.200|34|0,025|277.230|137.570|641.877|227.077|c, n e i son datos|

## Resultado

El cuadro completo está arriba.

## Comprobación

La fila a) reproduce exactamente los valores del enunciado ✓. En las filas c) y f) el dato es A o V, y la cuota sale con decimales (24.000,30 y 5.599,98). Por eso, al recalcular con la cuota redondeada, algunas columnas difieren en una unidad.
