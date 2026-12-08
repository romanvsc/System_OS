# TP 6B — Ejercicio 4: D) Pago único el 31/07 (descuento comercial y compuesto)

**Enunciado de la cátedra** (TP 6B, aula virtual — Prof. Jacobacci). Resolución con las fórmulas de la materia.

## Enunciado

Se desea sustituir el pago de cuatro capitales de $ 1.200, $ 1.500, $ 850 y $ 1.000, con vencimiento los días 24/6, 25/07, 15/08 y 25/09 por un único capital con vencimiento el 31/07. ¿Cuál será el valor de ese pago único, si se aplica una tasa del 7 % anual? Fecha de la operación 30/4. Calcular usando descuento comercial y compuesto.

## Datos

- Pagos viejos: $ 1.200 (24/06), $ 1.500 (25/07), $ 850 (15/08) y $ 1.000 (25/09)
- Pago nuevo: $$X$$ el 31/07
- Fecha de la operación: 30/04 (momento 0)
- Tasa de descuento: $$d = 0{,}07$$ anual; comercial y compuesto

## Fórmula

$$
V = C_n \cdot (1 - d \cdot n) \qquad\qquad V = C_n \cdot (1 - d)^{n}
$$

**La idea.** Se cambia un grupo de pagos por uno solo sin que nadie gane ni pierda. Como los pagos vencen en fechas distintas, se llevan todos a una misma fecha (la *fecha focal*) y ahí se plantea: lo que valen los pagos viejos = lo que vale el pago nuevo. Los pagos que vencen antes de la fecha focal se *capitalizan* (crecen). Los que vencen después se *actualizan* (se descuentan).

## Resolución paso a paso

**1. Fecha focal: el 30/04.** Es la fecha de la operación, la que la cátedra usa en régimen simple. Todo se trae a esa fecha.

**2. Cómo se cuentan los días.** Se cuentan los días que faltan del mes de la operación, más los días de los meses completos, más los días del mes del vencimiento (año de 365 días). Por ejemplo, del 30/04 al 24/06 son 31 días de mayo más 24 de junio: 55 días. El pago nuevo (31/07) está a $$31 + 30 + 31 = 92$$ días.

**Descuento comercial**

**3. Valor actual de cada pago.** Con $$V = N \cdot \left(1 - 0{,}07 \cdot \tfrac{t}{365}\right)$$:

|Nominal|Vence|Días|Valor actual|
|---|---|---|---|
|1.200,00|$$24/06$$|55|1.187,34|
|1.500,00|$$25/07$$|86|1.475,26|
|850,00|$$15/08$$|107|832,56|
|1.000,00|$$25/09$$|148|971,62|

$$
1.187{,}34 + 1.475{,}26 + 832{,}56 + 971{,}62 = 4.466{,}78
$$

**4. Plantear y despejar.** El pago nuevo, traído desde el día 92, tiene que valer 4.466,78:

$$
X \cdot \left(1 - 0{,}07 \cdot \frac{92}{365}\right) = 4.466{,}78 \quad\Rightarrow\quad X = \frac{4.466{,}78}{0{,}982356} = 4.547{,}00
$$

**Descuento compuesto**

**5. Valor actual de cada pago.** Con $$V = N \cdot 0{,}93^{t/365}$$:

|Nominal|Vence|Días|Valor actual|
|---|---|---|---|
|1.200,00|$$24/06$$|55|1.186,95|
|1.500,00|$$25/07$$|86|1.474,57|
|850,00|$$15/08$$|107|832,11|
|1.000,00|$$25/09$$|148|971,00|

$$
1.186{,}95 + 1.474{,}57 + 832{,}11 + 971{,}00 = 4.464{,}63
$$

**6. Plantear y despejar.**

$$
X \cdot 0{,}93^{92/365} = 4.464{,}63 \quad\Rightarrow\quad X = \frac{4.464{,}63}{0{,}981874} = 4.547{,}05
$$

## Resultado

Comercial: **$ 4.547,00** · Compuesto: **$ 4.547,05**.

## Comprobación

Los pagos suman 4.550. El pago único es casi igual porque el 31/07 queda cerca del "centro" de los vencimientos: lo que se adelanta y lo que se posterga casi se compensan ✓. El TP no trae respuestas de la cátedra.
