# TP 6B — Ejercicio 9: I) Pago único en julio (5 % mensual compuesto)

**Enunciado de la cátedra** (TP 6B, aula virtual — Prof. Jacobacci). Resolución con las fórmulas de la materia.

## Enunciado

Se desea sustituir el pago de cuatro capitales de $ 350.000, $ 100.000, $ 275.000 y $ 280.000 con vencimiento los días marzo, abril, junio y agosto por un único pago con fecha julio. La fecha de la operación es febrero. ¿Cuál será el valor de ese pago único si se aplica una tasa de interés vencido del 5 % simple mensual? Calcular aplicando interés compuesto.

## Datos

- Pagos viejos: $ 350.000 (marzo), $ 100.000 (abril), $ 275.000 (junio) y $ 280.000 (agosto)
- Pago nuevo: $$X$$ en julio
- Fecha de la operación: febrero
- Tasa: $$i = 0{,}05$$ mensual, interés compuesto

## Fórmula

$$
C_n = C \cdot (1 + i)^{n}
$$

**La idea.** Se cambia un grupo de pagos por uno solo sin que nadie gane ni pierda. Como los pagos vencen en fechas distintas, se llevan todos a una misma fecha (la *fecha focal*) y ahí se plantea: lo que valen los pagos viejos = lo que vale el pago nuevo. Los pagos que vencen antes de la fecha focal se *capitalizan* (crecen). Los que vencen después se *actualizan* (se descuentan).

## Resolución paso a paso

**1. Fecha focal: julio.** En compuesto la fecha no cambia el resultado, y en julio X queda solo. Como la tasa es mensual, los plazos van en meses.

**2. Llevar cada pago a julio.** Marzo, abril y junio vencen antes: se capitalizan 4, 3 y 1 meses. Agosto vence después: se actualiza 1 mes, con exponente $$-1$$ (dividir por 1,05).

|Capital|Vence|Meses hasta julio|Cálculo|Valor en julio|
|---|---|---|---|---|
|350.000,00|marzo|4|$$350.000{,}00 \cdot 1{,}05^{4}$$|425.427,19|
|100.000,00|abril|3|$$100.000{,}00 \cdot 1{,}05^{3}$$|115.762,50|
|275.000,00|junio|1|$$275.000{,}00 \cdot 1{,}05^{1}$$|288.750,00|
|280.000,00|agosto|-1|$$280.000{,}00 \cdot 1{,}05^{-1}$$|266.666,67|

**3. Sumar.**

$$
X = 425.427{,}19 + 115.762{,}50 + 288.750{,}00 + 266.666{,}67 = 1.096.606{,}35
$$

## Resultado

El pago único es de **$ 1.096.606,35**.

## Comprobación

Los pagos suman 1.005.000. El pago único es bastante mayor porque los pagos de marzo y abril se postergan varios meses a una tasa alta (5 % mensual) ✓. El TP no trae respuestas de la cátedra.

> **Nota:** El enunciado dice "5 % simple mensual", pero la consigna subrayada pide interés compuesto. Se usó 5 % mensual compuesto.
