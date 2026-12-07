# TP 4 — Ejercicio 7: Completar el cuadro (II.8.1)

**Enunciado de la cátedra** (TP 4, aula virtual — Prof. Jacobacci). Resolución con las fórmulas de la materia.

## Enunciado

Completar los espacios en blanco del cuadro (V, d, n, C(n), D(0,n)) sin decimales. De ser necesario, adecuar el plazo a la tasa.

## Datos

- Descuento compuesto: $$V = C_n \cdot (1 - d)^{n}$$ ; $$D = C_n - V$$
- Adecuar el plazo a la unidad de la tasa

## Fórmula

$$
V = C_n \cdot (1 - d)^{n}
$$

$$
C_n = \frac{V}{(1 - d)^{n}}
$$

$$
d = 1 - (\frac{V}{C_n})^{1/n}
$$

$$
n = \frac{\log V - \log C_n}{\log(1 - d)}
$$


## Resolución paso a paso

1. Según el dato que falta: $$V = C_n(1-d)^{n}$$, $$C_n = V/(1-d)^{n}$$, $$d = 1 - (V/C_n)^{1/n}$$ o n = (log V – log Cn)/log(1–d). Si está D, $$C_n = V + D$$.

|Fila|V|d|n|C(n)|D(0,n)|Cómo se obtiene|
|---|---|---|---|---|---|---|
|a)|10.000|0,1200 semestral|5|18.949|8.949|$$C_n = \frac{10.000}{0{,}88^{5}} = 18.949$$|
|b)|8.000|0,0200 mensual|16|11.053|3.053|$$C_n = \frac{8.000}{0{,}98^{16}} = 11.053$$|
|c)|2.801|0,0275 mensual|17|4.500|1.699|$$V = 4.500 \cdot 0{,}9725^{17} = 2.801$$|
|d)|4.383|0,0200 mensual|13|5.700|1.317|$$V = 5.700 \cdot 0{,}98^{13} = 4.383$$|
|e)|5.000|0,0200 mensual|6|5.644|644|$$C_n = 5.000 + 644 = 5.644$$ → $$d = 1 - (5.000/5.644)^{1/6} = 0{,}0200$$|
|f)|4.000|0,0500 anual|2|4.432|432|$$C_n = 4.432$$ → $$n = \frac{\log 4.000 - \log 4.432}{\log 0{,}95} = 1{,}999 \approx 2$$ años|
|g)|4.000|0,0150 bimestral|12|4.795|795|24 meses = 12 bimestres → $$C_n = \frac{4.000}{0{,}985^{12}} = 4.795$$|
|h)|4.872|0,0200 cuatrimestral|6|5.500|628|2 años = 6 cuatrimestres → $$V = 5.500 \cdot 0{,}98^{6} = 4.872$$|
|i)|4.073|0,0280 mensual|17|6.600|2.527|1 año y 5 meses = 17 meses → $$V = 6.600 \cdot 0{,}972^{17} = 4.073$$|
|j)|4.700|0,0550 bimestral|3|5.569|869|$$C_n = 4.700 + 869 = 5.569$$ → $$n = 2{,}999 \approx 3$$ bimestres|
|k)|7.231|0,0200 anual|5|8.000|769|$$V = 8.000 - 769 = 7.231$$ → $$n = (\log 7.231 - \log 8.000)/\log 0{,}98 = 5{,}003 \approx 5$$ años|
|l)|30.000|0,0600 mensual|19|97.206|67.206|$$C_n = 30.000 + 67.206 = 97.206$$ → $$d = 1 - (30.000/97.206)^{1/19} = 0{,}0600$$|
|m)|2.879|0,0320 mensual|21|5.700|2.821|$$V = 5.700 \cdot 0{,}968^{21} = 2.879$$; $$D = 2.821$$|
|n)|2.737|0,0650 mensual|15|7.500|4.763|$$V = 7.500 - 4.763 = 2.737$$ → $$d = 1 - (2.737/7.500)^{1/15} = 0{,}0650$$|

## Resultado

Cuadro completo arriba, sin decimales.

## Comprobación

Todas las filas coinciden con la hoja de resoluciones de la cátedra (TP 2D), salvo la fila a), que depende del plazo (ver nota).

> **Nota:** La fila a) del TP dice **5 semestres**: con ese plazo Cn = 18.949 y D = 8.949. La hoja de resoluciones de la cátedra (TP 2D) usa **3 semestres**: Cn = 10.000 / 0,88³ = 14.674 y D = 4.674. Confirmá con el profesor cuál de los dos plazos vale.
