# TP 10 — Ejercicio 5: E) Valor de la renta en el momento 10

**Enunciado de la cátedra** (TP 10, aula virtual — Prof. Jacobacci). Resolución con las fórmulas de la materia.

## Enunciado

Determine el valor de la renta al momento 10.

## Datos

- Tasa: $$i = 0{,}015$$ mensual (1,5 %), renta vencida (cada cuota al final de su mes)
- Cuotas 1 a 4: $ 8.000,00
- Cuotas 5 a 9: $ 14.000,00
- Cuotas 10 a 14: $ 18.000,00
- Cuota 19: $ 20.000,00
- Cuota 20: $ 21.000,00
- Pago adicional en el momento 4: $ 6.000,00
- Pago adicional en el momento 8: $ 9.000,00
- Pago adicional en el momento 12: $ 10.000,00
- Las cuotas 15 a 18 no figuran en el enunciado: se toman como no pagadas

## Fórmula

$$
V_k = V_0 \cdot (1+i)^{k}
$$

## Resolución paso a paso

**1. Qué es el valor en el momento 10.** Las cuotas y adicionales hasta el momento 10 llegan capitalizados, y los posteriores llegan actualizados. Se parte del valor actual de la renta, ya calculado en el ejercicio anterior: $$V_0 = 221.882{,}90$$.

**2. Llevar el valor actual al momento 10.** En interés compuesto se puede mover el valor de toda la renta de una vez: se multiplica por $$(1+i)^{10}$$ porque son 10 períodos hacia adelante.

$$
V_{10} = V_0 \cdot (1+i)^{10} = 221.882{,}90 \cdot 1{,}015^{10} = 221.882{,}90 \cdot 1{,}160541 = 257.504{,}16
$$

## Resultado

El valor es **$ 257.504,16**.

## Comprobación

Llevando cada pago por separado al momento 10 (multiplicando por $$(1+i)^{10 - m}$$, donde m es el momento del pago) y sumando, da 257.504,16 ✓. El TP no trae respuestas de la cátedra.
