# TP 6B — Ejercicio 1: A) Pago único en agosto, simple y compuesto

**Enunciado de la cátedra** (TP 6B, aula virtual — Prof. Jacobacci). Resolución con las fórmulas de la materia.

## Enunciado

Se desea sustituir el pago de cuatro capitales de $ 2.800, $ 1.500, $ 3.160 y $ 2.800, con vencimiento los meses de mayo, junio, julio y septiembre por un único capital con vencimiento en agosto. ¿Cuál será el valor de ese pago único, si se aplica una tasa del 5 % anual? Calcular usando interés simple y compuesto.

## Datos

- Pagos viejos: $ 2.800 (mayo), $ 1.500 (junio), $ 3.160 (julio) y $ 2.800 (septiembre)
- Pago nuevo: $$X$$ en agosto
- Tasa: $$i = 0{,}05$$ anual
- Se pide en régimen simple y en compuesto

## Fórmula

$$
C_n = C \cdot (1 + i \cdot n) \qquad\qquad C_n = C \cdot (1 + i)^{n}
$$

**La idea.** Se cambia un grupo de pagos por uno solo sin que nadie gane ni pierda. Como los pagos vencen en fechas distintas, se llevan todos a una misma fecha (la *fecha focal*) y ahí se plantea: lo que valen los pagos viejos = lo que vale el pago nuevo. Los pagos que vencen antes de la fecha focal se *capitalizan* (crecen). Los que vencen después se *actualizan* (se descuentan).

## Resolución paso a paso

**1. Fecha focal: agosto.** El enunciado no da fecha de operación, así que se usa la del pago nuevo. Así X queda solo.

**2. Plazos.** Solo se dan meses, y la tasa es anual: un plazo de k meses es $$n = \tfrac{k}{12}$$ años.

**Régimen simple**

**3. Llevar cada pago a agosto.** Mayo, junio y julio vencen antes de agosto: se capitalizan multiplicando por $$(1 + i \cdot n)$$. Septiembre vence después: se actualiza dividiendo por $$(1 + i \cdot n)$$.

|Capital|Distancia a agosto|Cálculo|Valor en agosto|
|---|---|---|---|
|2.800,00 (mayo)|3 mes(es) antes|$$2.800{,}00 \cdot (1 + 0{,}05 \cdot 3/12)$$|2.835,00|
|1.500,00 (junio)|2 mes(es) antes|$$1.500{,}00 \cdot (1 + 0{,}05 \cdot 2/12)$$|1.512,50|
|3.160,00 (julio)|1 mes(es) antes|$$3.160{,}00 \cdot (1 + 0{,}05 \cdot 1/12)$$|3.173,17|
|2.800,00 (septiembre)|1 mes(es) después|$$\frac{2.800{,}00}{1 + 0{,}05 \cdot 1/12}$$|2.788,38|

**4. Sumar.** El pago de agosto tiene que valer lo mismo que los cuatro juntos en agosto:

$$
X = 2.835{,}00 + 1.512{,}50 + 3.173{,}17 + 2.788{,}38 = 10.309{,}05
$$

**Régimen compuesto**

**5. Llevar cada pago a agosto.** Ahora el factor es $$1{,}05^{k/12}$$. El exponente es positivo para lo que vence antes y negativo para septiembre: un exponente negativo es lo mismo que dividir.

|Capital|Cálculo|Valor en agosto|
|---|---|---|
|2.800,00 (mayo)|$$2.800{,}00 \cdot 1{,}05^{3/12}$$|2.834,36|
|1.500,00 (junio)|$$1.500{,}00 \cdot 1{,}05^{2/12}$$|1.512,25|
|3.160,00 (julio)|$$3.160{,}00 \cdot 1{,}05^{1/12}$$|3.172,87|
|2.800,00 (septiembre)|$$2.800{,}00 \cdot 1{,}05^{-1/12}$$|2.788,64|

**6. Sumar.**

$$
X = 2.834{,}36 + 1.512{,}25 + 3.172{,}87 + 2.788{,}64 = 10.308{,}12
$$

## Resultado

Interés simple: **$ 10.309,05** · Interés compuesto: **$ 10.308,12**.

## Comprobación

Los cuatro pagos suman $$2.800 + 1.500 + 3.160 + 2.800 = 10.260$$. El pago único es un poco mayor porque la mayoría de los pagos se postergan hasta agosto y eso se compensa con interés ✓. El TP no trae respuestas de la cátedra.

> **Nota:** En el régimen simple el resultado depende de la fecha focal: con otra fecha cambia en centavos. En el compuesto no cambia.
