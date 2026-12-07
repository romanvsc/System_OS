# TP 6B — Ejercicio 9: I) Pago único en julio (5 % mensual compuesto)

**Enunciado de la cátedra** (TP 6B, aula virtual — Prof. Jacobacci). Resolución con las fórmulas de la materia.

## Enunciado

Se desea sustituir el pago de cuatro capitales de $ 350.000, $ 100.000, $ 275.000 y $ 280.000 con vencimiento los días marzo, abril, junio y agosto por un único pago con fecha julio. La fecha de la operación es febrero. ¿Cuál será el valor de ese pago único si se aplica una tasa de interés vencido del 5 % simple mensual? Calcular aplicando interés compuesto.

## Datos

- i = 0,05 mensual
- Pago único: julio
- Operación: febrero

## Fórmula

$$
C_n = C \cdot (1 + i)^{n}
$$


## Resolución paso a paso

1. Se valúa en julio con interés compuesto (la fecha no cambia el resultado): exponente positivo para lo que vence antes, negativo para agosto.

|Capital|Vence|Meses hasta julio|Cálculo|Valor en julio|
|---|---|---|---|---|
|350.000,00|marzo|4|$$350.000{,}00 \cdot 1{,}05^4$$|425.427,19|
|100.000,00|abril|3|$$100.000{,}00 \cdot 1{,}05^3$$|115.762,50|
|275.000,00|junio|1|$$275.000{,}00 \cdot 1{,}05^1$$|288.750,00|
|280.000,00|agosto|-1|$$280.000{,}00 \cdot 1{,}05^-1$$|266.666,67|

2. Pago único = 1.096.606,35

## Resultado

El pago único es de **$ 1.096.606,35**.

> **Nota:** El enunciado dice "5 % simple mensual" pero la consigna subrayada pide interés compuesto; se usó 5 % mensual compuesto.
