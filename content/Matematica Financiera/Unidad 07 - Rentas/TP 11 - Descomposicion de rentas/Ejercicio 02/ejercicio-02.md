# TP 11 — Ejercicio 2: B) Valor final de la renta A

**Enunciado de la cátedra** (TP 11, aula virtual — Prof. Jacobacci). Resolución con las fórmulas de la materia.

## Enunciado

Se desea saber el valor final de la renta anterior.

## Datos

- Tasa: $$i = 0{,}03$$ mensual (3 %), renta vencida (cada cuota al final de su mes)
- Cuotas 1 a 4: $ 8.500,00
- Cuota 5: $ 10.000,00
- Cuotas 6 a 8: $ 11.000,00
- Cuota 9: $ 7.000,00
- Cuotas 10 a 18: $ 11.000,00

## Fórmula

$$
V_k = V_0 \cdot (1+i)^{k}
$$

## Resolución paso a paso

**1. Qué es el valor final.** Es el valor de la renta en el momento de la última cuota, el 18. Se parte del valor actual de la renta, ya calculado en el ejercicio anterior: $$V_0 = 138.067{,}62$$.

**2. Llevar el valor actual al momento 18.** En interés compuesto se puede mover el valor de toda la renta de una vez: se multiplica por $$(1+i)^{18}$$ porque son 18 períodos hacia adelante.

$$
V_{18} = V_0 \cdot (1+i)^{18} = 138.067{,}62 \cdot 1{,}03^{18} = 138.067{,}62 \cdot 1{,}702433 = 235.050{,}88
$$

## Resultado

El valor es **$ 235.050,88**.

## Comprobación

Llevando cada pago por separado al momento 18 (multiplicando por $$(1+i)^{18 - m}$$, donde m es el momento del pago) y sumando, da 235.050,88 ✓. El TP no trae respuestas de la cátedra.
