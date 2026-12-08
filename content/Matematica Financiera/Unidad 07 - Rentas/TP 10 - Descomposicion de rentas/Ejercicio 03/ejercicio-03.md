# TP 10 — Ejercicio 3: C) Valor actual de 20 cuotas con pagos extra

**Enunciado de la cátedra** (TP 10, aula virtual — Prof. Jacobacci). Resolución con las fórmulas de la materia.

## Enunciado

Tenemos una renta variable de 20 cuotas. La tasa de interés es el 1,50 % mensual. Determinar el valor actual. (Detalle de cuotas y pagos adicionales en el enunciado del TP.)

## Datos

- Tasa: $$i = 0{,}015$$ mensual (1,5 %), renta vencida (cada cuota al final de su mes)
- Cuotas 1 a 4: $ 8.000,00
- Cuotas 5 a 9: $ 14.000,00
- Cuotas 10 a 14: $ 18.000,00
- Cuota 19: $ 20.000,00
- Cuota 20: $ 21.000,00
- Pago adicional en el momento 4: $ 6.000,00
- Pago adicional en el momento 8: $ 9.000,00
- Pago adicional en el momento 12: $ 10.000,00
- Las cuotas 15 a 18 no figuran en el enunciado: se toman como no pagadas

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

**2. Ejemplo de un bloque.** Las cuotas 5 a 9 ($ 14.000) son 5 cuotas. La primera es la 5, así que el bloque está diferido $$t = 4$$:

$$
14.000 \cdot \frac{1 - 1{,}015^{-5}}{0{,}015} \cdot \frac{1}{1{,}015^{4}} = 14.000 \cdot 4{,}782645 \cdot 0{,}942184 = 63.085{,}86
$$

Las cuotas 19 y 20 son distintas entre sí, así que cada una es un pago suelto, igual que los adicionales.

**3. Todos los bloques.** Se repite lo mismo para cada bloque y cada pago suelto:

|Bloque|Cuota|n|Diferido t|Cálculo|Valor en 0|
|---|---|---|---|---|---|
|Cuotas 1 a 4|8.000,00|4|0|$$8.000{,}00 \cdot \dfrac{1 - 1{,}015^{-4}}{0{,}015}$$|30.835,08|
|Cuotas 5 a 9|14.000,00|5|4|$$14.000{,}00 \cdot \dfrac{1 - 1{,}015^{-5}}{0{,}015} \cdot \dfrac{1}{1{,}015^{4}}$$|63.085,86|
|Cuotas 10 a 14|18.000,00|5|9|$$18.000{,}00 \cdot \dfrac{1 - 1{,}015^{-5}}{0{,}015} \cdot \dfrac{1}{1{,}015^{9}}$$|75.291,56|
|Cuota 19|20.000,00|1|18|$$\dfrac{20.000{,}00}{1{,}015^{19}}$$|15.072,15|
|Cuota 20|21.000,00|1|19|$$\dfrac{21.000{,}00}{1{,}015^{20}}$$|15.591,88|
|Adicional (momento 4)|6.000,00|1|–|$$\dfrac{6.000{,}00}{1{,}015^{4}}$$|5.653,11|
|Adicional (momento 8)|9.000,00|1|–|$$\dfrac{9.000{,}00}{1{,}015^{8}}$$|7.989,40|
|Adicional (momento 12)|10.000,00|1|–|$$\dfrac{10.000{,}00}{1{,}015^{12}}$$|8.363,87|

**4. Sumar.** El valor actual de la renta es la suma de los valores de todos los bloques en el momento 0:

$$
V_0 = 30.835{,}08 + 63.085{,}86 + 75.291{,}56 + 15.072{,}15 + 15.591{,}88 + 5.653{,}11 + 7.989{,}40 + 8.363{,}87 = 221.882{,}90
$$

## Resultado

El valor actual es **$ 221.882,90**.

## Comprobación

Se puede traer cada pago por separado, dividiendo por $$(1+i)^{m}$$, y sumar los 19 pagos: da 221.882,90 ✓, lo mismo que por bloques. El TP no trae respuestas de la cátedra.

> **Nota:** El enunciado no menciona las cuotas 15 a 18. Si existieran, habría que sumar su bloque. Consultalo con el profesor.
