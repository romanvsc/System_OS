# TP 6B — Ejercicio 3: C) Pago único el 30/06 (interés compuesto)

**Enunciado de la cátedra** (TP 6B, aula virtual — Prof. Jacobacci). Resolución con las fórmulas de la materia.

## Enunciado

Se desea sustituir el pago de cuatro capitales de $ 150.000, $ 200.000, $ 75.000 y $ 320.000 con vencimiento los días 24/05, 15/06, 12/07 y 25/08 por un único pago el día 30/06. La fecha de la operación es el 01/05. ¿Cuál será el valor de ese pago único si se aplica una tasa de interés vencido del 5 % anual simple? Calcular aplicando interés compuesto.

## Datos

- Pagos viejos: $ 150.000 (24/05), $ 200.000 (15/06), $ 75.000 (12/07) y $ 320.000 (25/08)
- Pago nuevo: $$X$$ el 30/06
- Fecha de la operación: 01/05
- Tasa: $$i = 0{,}05$$ anual vencida, con interés compuesto

## Fórmula

$$
C_n = C \cdot (1 + i)^{n}
$$

**La idea.** Se cambia un grupo de pagos por uno solo sin que nadie gane ni pierda. Como los pagos vencen en fechas distintas, se llevan todos a una misma fecha (la *fecha focal*) y ahí se plantea: lo que valen los pagos viejos = lo que vale el pago nuevo. Los pagos que vencen antes de la fecha focal se *capitalizan* (crecen). Los que vencen después se *actualizan* (se descuentan).

## Resolución paso a paso

**1. Fecha focal: el 30/06.** En interés compuesto la fecha focal no cambia el resultado, así que se usa la del pago nuevo, donde X queda solo.

**2. Distancia de cada pago al 30/06.** Por ejemplo, del 24/05 al 30/06 son 7 días de mayo más 30 de junio: 37 días. El plazo en años es $$\tfrac{\text{días}}{365}$$.

**3. Llevar cada pago al 30/06.** Los que vencen antes se capitalizan: exponente positivo. Los que vencen después se actualizan: exponente negativo, que equivale a dividir.

|Capital|Vence|Distancia al 30/06|Cálculo|Valor al 30/06|
|---|---|---|---|---|
|150.000,00|$$24/05$$|37 días antes|$$150.000{,}00 \cdot 1{,}05^{37/365}$$|150.743,72|
|200.000,00|$$15/06$$|15 días antes|$$200.000{,}00 \cdot 1{,}05^{15/365}$$|200.401,42|
|75.000,00|$$12/07$$|12 días después|$$75.000{,}00 \cdot 1{,}05^{-12/365}$$|74.879,79|
|320.000,00|$$25/08$$|56 días después|$$320.000{,}00 \cdot 1{,}05^{-56/365}$$|317.613,55|

**4. Sumar.**

$$
X = 150.743{,}72 + 200.401{,}42 + 74.879{,}79 + 317.613{,}55 = 743.638{,}47
$$

## Resultado

El pago único es de **$ 743.638,47**.

## Comprobación

Los pagos suman 745.000. El resultado es un poco menor porque el pago más grande (320.000) se adelanta casi dos meses, y adelantar un pago lo achica ✓. El TP no trae respuestas de la cátedra.

> **Nota:** El enunciado mezcla "anual simple" con "calcular aplicando interés compuesto". Se siguió la consigna subrayada (compuesto).
