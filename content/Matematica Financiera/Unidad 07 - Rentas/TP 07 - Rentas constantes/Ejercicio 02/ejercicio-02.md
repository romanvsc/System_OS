# TP 7 — Ejercicio 2: Cuadro de rentas adelantadas

**Enunciado de la cátedra** (TP 7, aula virtual — Prof. Jacobacci). Resolución con las fórmulas de la materia.

## Enunciado

Completar los espacios en blanco en el siguiente cuadro (rentas adelantadas, sin decimales).

## Datos

- En la adelantada cada cuota se paga un período antes: los factores se multiplican por (1 + i).

## Fórmula

**VA adelantada**

$$
V = c \cdot (1 - v^{n})/i \cdot (1 + i)
$$

**VF adelantada**

$$
A = c \cdot [(1+i)^{n} - 1]/i \cdot (1 + i)
$$


## Resolución paso a paso

1. Fila a) de control: $$V = 10.000 \cdot (1 - 1{,}03^{-22})/0{,}03 \cdot 1{,}03 = 164.150$$ y A = 314.529, como el dato.

|Fila|Cuota c|n|i|Valor actual|Int. pagados|Valor final|Int. ganados|Qué se despejó|
|---|---|---|---|---|---|---|---|---|
|a)|10.000|22|0,030|164.150|55.850|314.529|94.529|c, n e i son datos|
|b)|2.320|15|0,020|30.406|4.394|40.923|6.123|c, n e i son datos|
|c)|2.220|40|0,020|61.944|26.856|136.774|47.974|c, n e i son datos|
|d)|4.156|11|0,040|37.865|7.851|58.291|12.575|$$n = \log[A \cdot i/((1+i) \cdot c) + 1]/\log(1+i) = 11{,}00$$|
|e)|2.150|27|0,040|36.513|21.537|105.280|47.230|$$n = -\log[1 - V \cdot i/(c(1+i))]/\log(1+i) = 27{,}00$$|
|f)|3.200|35|0,035|66.241|45.757|220.822|108.823|$$c = A/(1+i) \cdot i/[(1+i)^{n} - 1] = 3.200$$|
|g)|4.080|40|0,025|104.979|58.220|281.875|118.677|$$c = V \cdot i/(1 - v^{n}) \cdot 1/(1+i) = 4.080$$|

## Resultado

Cuadro completo arriba.

## Comprobación

La fila a) reproduce los valores dados.
