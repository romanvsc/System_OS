# TP 6B — Ejercicio 1: A) Pago único en agosto, simple y compuesto

**Enunciado de la cátedra** (TP 6B, aula virtual — Prof. Jacobacci). Resolución con las fórmulas de la materia.

## Enunciado

Se desea sustituir el pago de cuatro capitales de $ 2.800, $ 1.500, $ 3.160 y $ 2.800, con vencimiento los meses de mayo, junio, julio y septiembre por un único capital con vencimiento en agosto. ¿Cuál será el valor de ese pago único, si se aplica una tasa del 5 % anual? Calcular usando interés simple y compuesto.

## Datos

- i = 0,05 anual
- Pago único en agosto

## Fórmula

$$
C_n = C \cdot (1 + i \cdot n)
$$

$$
C_n = C \cdot (1 + i)^{n}
$$


## Resolución paso a paso

1. Fecha de valuación: agosto (fecha del pago único; el enunciado no da fecha de operación). Plazos en meses: n = meses/12 con la tasa anual.

2. Interés simple: lo que vence antes de agosto se capitaliza con (1 + i·n); lo que vence después se actualiza con 1/(1 + i·n).

|Capital|Distancia a agosto|Cálculo|Valor en agosto|
|---|---|---|---|
|2.800,00 (mayo)|3 mes(es) antes|$$2.800{,}00 \cdot (1 + 0{,}05 \cdot 3/12)$$|2.835,00|
|1.500,00 (junio)|2 mes(es) antes|$$1.500{,}00 \cdot (1 + 0{,}05 \cdot 2/12)$$|1.512,50|
|3.160,00 (julio)|1 mes(es) antes|$$3.160{,}00 \cdot (1 + 0{,}05 \cdot 1/12)$$|3.173,17|
|2.800,00 (septiembre)|1 mes(es) después|$$\frac{2.800{,}00}{1 + 0{,}05 \cdot 1/12}$$|2.788,38|

3. Pago único (simple) = **10.309,05**

4. Interés compuesto: cada capital se lleva a agosto con (1,05)^(k/12), positivo si vence antes y negativo si vence después.

|Capital|Cálculo|Valor en agosto|
|---|---|---|
|2.800,00 (mayo)|$$2.800{,}00 \cdot 1{,}05^{3/12}$$|2.834,36|
|1.500,00 (junio)|$$1.500{,}00 \cdot 1{,}05^{2/12}$$|1.512,25|
|3.160,00 (julio)|$$3.160{,}00 \cdot 1{,}05^{1/12}$$|3.172,87|
|2.800,00 (septiembre)|$$2.800{,}00 \cdot 1{,}05^{-1/12}$$|2.788,64|

5. Pago único (compuesto) = **10.308,12**

## Resultado

Interés simple: **$ 10.309,05** · Interés compuesto: **$ 10.308,12**.

> **Nota:** En el régimen simple el resultado depende de la fecha de valuación; con otra fecha focal cambia en centavos. En el compuesto no.
