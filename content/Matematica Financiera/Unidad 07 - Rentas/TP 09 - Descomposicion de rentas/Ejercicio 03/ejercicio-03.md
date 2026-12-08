# TP 9 — Ejercicio 3: C) Valor de la renta A en el momento 3

**Enunciado de la cátedra** (TP 9, aula virtual — Prof. Jacobacci). Resolución con las fórmulas de la materia.

## Enunciado

¿Cuál es el valor de la renta A al momento 3?

## Datos

- Tasa: $$i = 0{,}02$$ mensual (2 %), renta vencida (cada cuota al final de su mes)
- Cuotas 1 a 3: $ 5.000,00
- Cuotas 4 a 6: $ 6.000,00
- Cuotas 7 a 9: $ 8.000,00

## Fórmula

$$
V_k = V_0 \cdot (1+i)^{k}
$$

## Resolución paso a paso

**1. Qué es el valor en el momento 3.** Es el valor de la renta justo cuando se paga la tercera cuota: las cuotas 1 a 3 llegan capitalizadas y las 4 a 9 llegan actualizadas. Se parte del valor actual de la renta, ya calculado en el ejercicio anterior: $$V_0 = 51.211{,}15$$.

**2. Llevar el valor actual al momento 3.** En interés compuesto se puede mover el valor de toda la renta de una vez: se multiplica por $$(1+i)^{3}$$ porque son 3 períodos hacia adelante.

$$
V_{3} = V_0 \cdot (1+i)^{3} = 51.211{,}15 \cdot 1{,}02^{3} = 51.211{,}15 \cdot 1{,}061208 = 54.345{,}68
$$

## Resultado

El valor es **$ 54.345,68**.

## Comprobación

Llevando cada pago por separado al momento 3 (multiplicando por $$(1+i)^{3 - m}$$, donde m es el momento del pago) y sumando, da 54.345,68 ✓. El TP no trae respuestas de la cátedra.
