# TP 9 — Ejercicio 6: F) Valor actual de 20 cuotas con pagos adicionales

**Enunciado de la cátedra** (TP 9, aula virtual — Prof. Jacobacci). Resolución con las fórmulas de la materia.

## Enunciado

Tenemos una renta variable de 20 cuotas. La tasa de interés es el 2 % mensual. Determinar el valor actual. a) La 1–5 por $ 8.000; b) la 6–10 por $ 14.000; c) la 11–15 por $ 18.000; d) la 16–20 por $ 20.000; e) además, al momento 5, 10 y 15 se pagan en cada mes un monto adicional de $ 9.500.

## Datos

- Tasa: $$i = 0{,}02$$ mensual (2 %), renta vencida (cada cuota al final de su mes)
- Cuotas 1 a 5: $ 8.000,00
- Cuotas 6 a 10: $ 14.000,00
- Cuotas 11 a 15: $ 18.000,00
- Cuotas 16 a 20: $ 20.000,00
- Pago adicional en el momento 5: $ 9.500,00
- Pago adicional en el momento 10: $ 9.500,00
- Pago adicional en el momento 15: $ 9.500,00

## Fórmula

**Bloque de n cuotas iguales c, cuya primera cuota está en el momento t + 1:**

$$
V_0 = c \cdot \frac{1 - v^{n}}{i} \cdot \frac{1}{(1+i)^{t}}
$$

**Pago suelto P en el momento m:**

$$
V_0 = \frac{P}{(1+i)^{m}}
$$

## Resolución paso a paso

**1. La idea (método de la cátedra).** La renta no tiene todas las cuotas iguales, así que no sirve una sola fórmula. Se parte en *bloques* de cuotas iguales seguidas. Cada bloque es una renta vencida común, y su fórmula da el valor un período antes de su primera cuota. Si el bloque empieza en la cuota t + 1, ese valor está en el momento t, y hay que traerlo al momento 0 dividiendo por $$(1+i)^{t}$$: se dice que el bloque está *diferido* t períodos. Los pagos sueltos se traen uno por uno.

**2. Ejemplo de un bloque.** Las cuotas 11 a 15 ($ 18.000) son 5 cuotas. La primera es la 11, así que el bloque está diferido $$t = 10$$:

$$
18.000 \cdot \frac{1 - 1{,}02^{-5}}{0{,}02} \cdot \frac{1}{1{,}02^{10}} = 18.000 \cdot 4{,}713460 \cdot 0{,}820348 = 69.600{,}21
$$

Los pagos adicionales de $ 9.500 son sueltos: cada uno se divide por $$1{,}02^{m}$$, con m su momento.

**3. Todos los bloques.** Se repite lo mismo para cada bloque y cada pago suelto:

|Bloque|Cuota|n|Diferido t|Cálculo|Valor en 0|
|---|---|---|---|---|---|
|Cuotas 1 a 5|8.000,00|5|0|$$8.000{,}00 \cdot \dfrac{1 - 1{,}02^{-5}}{0{,}02}$$|37.707,68|
|Cuotas 6 a 10|14.000,00|5|5|$$14.000{,}00 \cdot \dfrac{1 - 1{,}02^{-5}}{0{,}02} \cdot \dfrac{1}{1{,}02^{5}}$$|59.767,76|
|Cuotas 11 a 15|18.000,00|5|10|$$18.000{,}00 \cdot \dfrac{1 - 1{,}02^{-5}}{0{,}02} \cdot \dfrac{1}{1{,}02^{10}}$$|69.600,21|
|Cuotas 16 a 20|20.000,00|5|15|$$20.000{,}00 \cdot \dfrac{1 - 1{,}02^{-5}}{0{,}02} \cdot \dfrac{1}{1{,}02^{15}}$$|70.043,40|
|Adicional (momento 5)|9.500,00|1|–|$$\dfrac{9.500{,}00}{1{,}02^{5}}$$|8.604,44|
|Adicional (momento 10)|9.500,00|1|–|$$\dfrac{9.500{,}00}{1{,}02^{10}}$$|7.793,31|
|Adicional (momento 15)|9.500,00|1|–|$$\dfrac{9.500{,}00}{1{,}02^{15}}$$|7.058,64|

**4. Sumar.** El valor actual de la renta es la suma de los valores de todos los bloques en el momento 0:

$$
V_0 = 37.707{,}68 + 59.767{,}76 + 69.600{,}21 + 70.043{,}40 + 8.604{,}44 + 7.793{,}31 + 7.058{,}64 = 260.575{,}43
$$

## Resultado

El valor actual es **$ 260.575,43**.

## Comprobación

Se puede traer cada pago por separado, dividiendo por $$(1+i)^{m}$$, y sumar los 23 pagos: da 260.575,43 ✓, lo mismo que por bloques. El TP no trae respuestas de la cátedra.
