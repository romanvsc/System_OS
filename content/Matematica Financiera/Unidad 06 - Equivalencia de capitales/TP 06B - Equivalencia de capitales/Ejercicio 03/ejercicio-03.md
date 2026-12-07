# TP 6B — Ejercicio 3: C) Pago único el 30/06 (interés compuesto)

**Enunciado de la cátedra** (TP 6B, aula virtual — Prof. Jacobacci). Resolución con las fórmulas de la materia.

## Enunciado

Se desea sustituir el pago de cuatro capitales de $ 150.000, $ 200.000, $ 75.000 y $ 320.000 con vencimiento los días 24/05, 15/06, 12/07 y 25/08 por un único pago el día 30/06. La fecha de la operación es el 01/05. ¿Cuál será el valor de ese pago único si se aplica una tasa de interés vencido del 5 % anual simple? Calcular aplicando interés compuesto.

## Datos

- i = 0,05 anual
- Pago único: $$30/06$$
- Operación: $$01/05$$

## Fórmula

$$
C_n = C \cdot (1 + i)^{n}
$$


## Resolución paso a paso

1. La consigna pide calcular con interés compuesto: se usa i = 5 % anual y plazos en días/365. Como es compuesto, se puede valuar directamente en el 30/06.

|Capital|Vence|Distancia al 30/06|Cálculo|Valor al 30/06|
|---|---|---|---|---|
|150.000,00|$$24/05$$|37 días antes|$$150.000{,}00 \cdot 1{,}05^{37/365}$$|150.743,72|
|200.000,00|$$15/06$$|15 días antes|$$200.000{,}00 \cdot 1{,}05^{15/365}$$|200.401,42|
|75.000,00|$$12/07$$|12 días después|$$75.000{,}00 \cdot 1{,}05^{-12/365}$$|74.879,79|
|320.000,00|$$25/08$$|56 días después|$$320.000{,}00 \cdot 1{,}05^{-56/365}$$|317.613,55|

2. Pago único = 743.638,47

## Resultado

El pago único es de **$ 743.638,47**.

> **Nota:** El enunciado mezcla "anual simple" con "calcular aplicando interés compuesto"; se siguió la consigna subrayada (compuesto).
