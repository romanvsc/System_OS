# TP 6B — Ejercicio 6: F) Pago único el 15/05 (descuento compuesto)

**Enunciado de la cátedra** (TP 6B, aula virtual — Prof. Jacobacci). Resolución con las fórmulas de la materia.

## Enunciado

Se desea sustituir el pago de cuatro capitales de $ 10.000, $ 20.000, $ 25.000 y $ 30.000 con vencimiento los días 24/03, 15/04, 22/05 y 25/06 por un único pago el día 15/05. La fecha de la operación es el 01/03. ¿Cuál será el valor de ese pago único si se aplica una tasa de interés adelantado del 4 % simple? Calcular para el método compuesto.

## Datos

- Pagos viejos: $ 10.000 (24/03), $ 20.000 (15/04), $ 25.000 (22/05) y $ 30.000 (25/06)
- Pago nuevo: $$X$$ el 15/05
- Fecha de la operación: 01/03
- Tasa adelantada (de descuento): $$d = 0{,}04$$ anual, método compuesto

## Fórmula

$$
V = C_n \cdot (1 - d)^{n}
$$

**La idea.** Se cambia un grupo de pagos por uno solo sin que nadie gane ni pierda. Como los pagos vencen en fechas distintas, se llevan todos a una misma fecha (la *fecha focal*) y ahí se plantea: lo que valen los pagos viejos = lo que vale el pago nuevo. Los pagos que vencen antes de la fecha focal se *capitalizan* (crecen). Los que vencen después se *actualizan* (se descuentan).

## Resolución paso a paso

**1. Qué tasa es.** "Interés adelantado" es una tasa de descuento: se usa $$V = N \cdot (1-d)^{t/365}$$, con $$1 - 0{,}04 = 0{,}96$$.

**2. Fecha focal: el 01/03.** En compuesto da igual la fecha. Se usa la de la operación y se cuentan los días desde ahí: por ejemplo, del 01/03 al 24/03 son 23 días. El pago nuevo (15/05) está a $$30 + 30 + 15 = 75$$ días.

**3. Valor actual de cada pago.**

|Nominal|Vence|Días|Cálculo|Valor al 01/03|
|---|---|---|---|---|
|10.000,00|$$24/03$$|23|$$10.000{,}00 \cdot 0{,}96^{23/365}$$|9.974,31|
|20.000,00|$$15/04$$|45|$$20.000{,}00 \cdot 0{,}96^{45/365}$$|19.899,60|
|25.000,00|$$22/05$$|82|$$25.000{,}00 \cdot 0{,}96^{82/365}$$|24.771,77|
|30.000,00|$$25/06$$|116|$$30.000{,}00 \cdot 0{,}96^{116/365}$$|29.613,31|

$$
9.974{,}31 + 19.899{,}60 + 24.771{,}77 + 29.613{,}31 = 84.258{,}99
$$

**4. Plantear y despejar.** El pago nuevo, descontado 75 días, tiene que valer 84.258,99:

$$
X \cdot 0{,}96^{75/365} = 84.258{,}99 \quad\Rightarrow\quad X = \frac{84.258{,}99}{0{,}991647} = 84.968{,}73
$$

## Resultado

El pago único es de **$ 84.968,73**.

## Comprobación

Los pagos suman 85.000. El resultado es apenas menor porque el 15/05 queda cerca del centro de los vencimientos ✓. El TP no trae respuestas de la cátedra.
