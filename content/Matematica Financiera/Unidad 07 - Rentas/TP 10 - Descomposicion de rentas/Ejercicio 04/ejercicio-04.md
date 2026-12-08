# TP 10 — Ejercicio 4: D) Valor 5 meses antes del primer pago

**Enunciado de la cátedra** (TP 10, aula virtual — Prof. Jacobacci). Resolución con las fórmulas de la materia.

## Enunciado

Determinar el valor de la renta 5 meses antes del momento del primer pago.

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

**1. Qué momento es.** El primer pago es en el momento 1, así que 5 meses antes es el momento 1 − 5 = −4. Se parte del valor actual de la renta, ya calculado en el ejercicio anterior: $$V_0 = 221.882{,}90$$.

**2. Traer el valor actual al momento -4.** Son 4 períodos hacia atrás, así que se divide por $$(1+i)^{4}$$.

$$
V_{-4} = \frac{V_0}{(1+i)^{4}} = \frac{221.882{,}90}{1{,}015^{4}} = \frac{221.882{,}90}{1{,}061364} = 209.054{,}57
$$

## Resultado

El valor es **$ 209.054,57**.

## Comprobación

Llevando cada pago por separado al momento -4 (multiplicando por $$(1+i)^{-4 - m}$$, donde m es el momento del pago) y sumando, da 209.054,57 ✓. El TP no trae respuestas de la cátedra.
