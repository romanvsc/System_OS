# TP 9 — Ejercicio 7: G) Monto final de la renta F

**Enunciado de la cátedra** (TP 9, aula virtual — Prof. Jacobacci). Resolución con las fórmulas de la materia.

## Enunciado

Determinar el monto final de la renta anterior.

## Datos

- Tasa: $$i = 0{,}02$$ mensual (2 %), renta vencida (cada cuota al final de su mes)
- Cuotas 1 a 5: $ 8.000,00
- Cuotas 6 a 10: $ 14.000,00
- Cuotas 11 a 15: $ 18.000,00
- Cuotas 16 a 20: $ 20.000,00
- Pago adicional en el momento 5: $ 9.500,00
- Pago adicional en el momento 10: $ 9.500,00
- Pago adicional en el momento 15: $ 9.500,00

## Fórmula

$$
V_k = V_0 \cdot (1+i)^{k}
$$

## Resolución paso a paso

**1. Qué es el monto final.** Es el valor de la renta en el momento de la última cuota, el 20. Se parte del valor actual de la renta, ya calculado en el ejercicio anterior: $$V_0 = 260.575{,}43$$.

**2. Llevar el valor actual al momento 20.** En interés compuesto se puede mover el valor de toda la renta de una vez: se multiplica por $$(1+i)^{20}$$ porque son 20 períodos hacia adelante.

$$
V_{20} = V_0 \cdot (1+i)^{20} = 260.575{,}43 \cdot 1{,}02^{20} = 260.575{,}43 \cdot 1{,}485947 = 387.201{,}39
$$

## Resultado

El valor es **$ 387.201,39**.

## Comprobación

Llevando cada pago por separado al momento 20 (multiplicando por $$(1+i)^{20 - m}$$, donde m es el momento del pago) y sumando, da 387.201,39 ✓. El TP no trae respuestas de la cátedra.
