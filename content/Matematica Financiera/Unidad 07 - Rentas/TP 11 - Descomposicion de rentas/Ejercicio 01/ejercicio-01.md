# TP 11 — Ejercicio 1: A) Valor actual de la renta variable

**Enunciado de la cátedra** (TP 11, aula virtual — Prof. Jacobacci). Resolución con las fórmulas de la materia.

## Enunciado

Se desea saber el valor actual de una renta variable temporaria que consta de 18 pagos mensuales. La tasa de interés es el 3 % mensual. (Detalle de cuotas en el enunciado del TP.)

## Datos

- Tasa: $$i = 0{,}03$$ mensual (3 %), renta vencida (cada cuota al final de su mes)
- Cuotas 1 a 4: $ 8.500,00
- Cuota 5: $ 10.000,00
- Cuotas 6 a 8: $ 11.000,00
- Cuota 9: $ 7.000,00
- Cuotas 10 a 18: $ 11.000,00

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

**2. Ejemplo de un bloque.** Las cuotas 10 a 18 ($ 11.000) son 9 cuotas. La primera es la 10, así que el bloque está diferido $$t = 9$$:

$$
11.000 \cdot \frac{1 - 1{,}03^{-9}}{0{,}03} \cdot \frac{1}{1{,}03^{9}} = 11.000 \cdot 7{,}786109 \cdot 0{,}766417 = 65.641{,}45
$$

Las cuotas 5 y 9 son distintas de sus vecinas: cada una es un pago suelto.

**3. Todos los bloques.** Se repite lo mismo para cada bloque y cada pago suelto:

|Bloque|Cuota|n|Diferido t|Cálculo|Valor en 0|
|---|---|---|---|---|---|
|Cuotas 1 a 4|8.500,00|4|0|$$8.500{,}00 \cdot \dfrac{1 - 1{,}03^{-4}}{0{,}03}$$|31.595,34|
|Cuota 5|10.000,00|1|4|$$\dfrac{10.000{,}00}{1{,}03^{5}}$$|8.626,09|
|Cuotas 6 a 8|11.000,00|3|5|$$11.000{,}00 \cdot \dfrac{1 - 1{,}03^{-3}}{0{,}03} \cdot \dfrac{1}{1{,}03^{5}}$$|26.839,84|
|Cuota 9|7.000,00|1|8|$$\dfrac{7.000{,}00}{1{,}03^{9}}$$|5.364,92|
|Cuotas 10 a 18|11.000,00|9|9|$$11.000{,}00 \cdot \dfrac{1 - 1{,}03^{-9}}{0{,}03} \cdot \dfrac{1}{1{,}03^{9}}$$|65.641,45|

**4. Sumar.** El valor actual de la renta es la suma de los valores de todos los bloques en el momento 0:

$$
V_0 = 31.595{,}34 + 8.626{,}09 + 26.839{,}84 + 5.364{,}92 + 65.641{,}45 = 138.067{,}62
$$

## Resultado

El valor actual es **$ 138.067,62**.

## Comprobación

Se puede traer cada pago por separado, dividiendo por $$(1+i)^{m}$$, y sumar los 18 pagos: da 138.067,62 ✓, lo mismo que por bloques. El TP no trae respuestas de la cátedra.
