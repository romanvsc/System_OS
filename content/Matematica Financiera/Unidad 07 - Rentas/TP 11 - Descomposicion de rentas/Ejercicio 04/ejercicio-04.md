# TP 11 — Ejercicio 4: D) Valor 5 meses antes del primer pago

**Enunciado de la cátedra** (TP 11, aula virtual — Prof. Jacobacci). Resolución con las fórmulas de la materia.

## Enunciado

Determinar el valor de la renta 5 meses antes del momento del primer pago.

## Datos

- Tasa: $$i = 0{,}015$$ mensual (1,5 %), renta vencida (cada cuota al final de su mes)
- Cuotas 1 a 14: $ 11.000,00
- Cuotas 19 a 20: $ 11.000,00
- Pago adicional en el momento 4: $ 11.000,00
- Pago adicional en el momento 8: $ 11.000,00
- Pago adicional en el momento 12: $ 11.000,00
- Las cuotas 15 a 18 no figuran en el enunciado: se toman como no pagadas
- Todos los pagos, también los adicionales, son de $ 11.000

## Fórmula

$$
V_k = V_0 \cdot (1+i)^{k}
$$

## Resolución paso a paso

**1. Qué momento es.** El primer pago es en el momento 1, así que 5 meses antes es el momento 1 − 5 = −4. Se parte del valor actual de la renta, ya calculado en el ejercicio anterior: $$V_0 = 183.763{,}16$$.

**2. Traer el valor actual al momento -4.** Son 4 períodos hacia atrás, así que se divide por $$(1+i)^{4}$$.

$$
V_{-4} = \frac{V_0}{(1+i)^{4}} = \frac{183.763{,}16}{1{,}015^{4}} = \frac{183.763{,}16}{1{,}061364} = 173.138{,}76
$$

## Resultado

El valor es **$ 173.138,76**.

## Comprobación

Llevando cada pago por separado al momento -4 (multiplicando por $$(1+i)^{-4 - m}$$, donde m es el momento del pago) y sumando, da 173.138,76 ✓. El TP no trae respuestas de la cátedra.
