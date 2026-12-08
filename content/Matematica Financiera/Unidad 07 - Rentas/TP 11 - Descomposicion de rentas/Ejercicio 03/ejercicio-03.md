# TP 11 — Ejercicio 3: C) Valor actual de 20 cuotas con pagos extra

**Enunciado de la cátedra** (TP 11, aula virtual — Prof. Jacobacci). Resolución con las fórmulas de la materia.

## Enunciado

Tenemos una renta variable de 20 cuotas. La tasa de interés es el 1,50 % mensual. Determinar el valor actual. (Detalle de cuotas y pagos adicionales en el enunciado del TP.)

## Datos

- Tasa: $$i = 0{,}015$$ mensual (1,5 %), renta vencida (cada cuota al final de su mes)
- Cuotas 1 a 14: $ 11.000,00
- Cuotas 19 a 20: $ 11.000,00
- Pago adicional en el momento 4: $ 11.000,00
- Pago adicional en el momento 8: $ 11.000,00
- Pago adicional en el momento 12: $ 11.000,00
- Las cuotas 15 a 18 no figuran en el enunciado: se toman como no pagadas
- Todos los pagos, también los adicionales, son de $ 11.000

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

Como todas las cuotas son de $ 11.000, las cuotas 1 a 14 forman un solo bloque, y las 19 y 20 otro.

**2. Ejemplo de un bloque.** Las cuotas 19 y 20 son 2 cuotas. La primera es la 19, así que el bloque está diferido $$t = 18$$:

$$
11.000 \cdot \frac{1 - 1{,}015^{-2}}{0{,}015} \cdot \frac{1}{1{,}015^{18}} = 11.000 \cdot 1{,}955883 \cdot 0{,}764912 = 16.456{,}86
$$

**3. Todos los bloques.** Se repite lo mismo para cada bloque y cada pago suelto:

|Bloque|Cuota|n|Diferido t|Cálculo|Valor en 0|
|---|---|---|---|---|---|
|Cuotas 1 a 14|11.000,00|14|0|$$11.000{,}00 \cdot \dfrac{1 - 1{,}015^{-14}}{0{,}015}$$|137.977,20|
|Cuotas 19 a 20|11.000,00|2|18|$$11.000{,}00 \cdot \dfrac{1 - 1{,}015^{-2}}{0{,}015} \cdot \dfrac{1}{1{,}015^{18}}$$|16.456,86|
|Adicional (momento 4)|11.000,00|1|–|$$\dfrac{11.000{,}00}{1{,}015^{4}}$$|10.364,03|
|Adicional (momento 8)|11.000,00|1|–|$$\dfrac{11.000{,}00}{1{,}015^{8}}$$|9.764,82|
|Adicional (momento 12)|11.000,00|1|–|$$\dfrac{11.000{,}00}{1{,}015^{12}}$$|9.200,26|

**4. Sumar.** El valor actual de la renta es la suma de los valores de todos los bloques en el momento 0:

$$
V_0 = 137.977{,}20 + 16.456{,}86 + 10.364{,}03 + 9.764{,}82 + 9.200{,}26 = 183.763{,}16
$$

## Resultado

El valor actual es **$ 183.763,16**.

## Comprobación

Se puede traer cada pago por separado, dividiendo por $$(1+i)^{m}$$, y sumar los 19 pagos: da 183.763,16 ✓, lo mismo que por bloques. El TP no trae respuestas de la cátedra.

> **Nota:** El enunciado no menciona las cuotas 15 a 18. Si existieran, habría que sumar su bloque. Consultalo con el profesor.
