# TP 10 — Ejercicio 2: B) Valor final de la renta A

**Enunciado de la cátedra** (TP 10, aula virtual — Prof. Jacobacci). Resolución con las fórmulas de la materia.

## Enunciado

Se desea saber el valor final de la renta anterior.

## Datos

- Tasa: $$i = 0{,}03$$ mensual (3 %), renta vencida (cada cuota al final de su mes)
- Cuotas 1 a 3: $ 6.500,00
- Cuotas 4 a 5: $ 7.000,00
- Cuotas 6 a 8: $ 8.000,00
- Cuotas 9 a 12: $ 9.000,00

## Fórmula

$$
V_k = V_0 \cdot (1+i)^{k}
$$

## Resolución paso a paso

**1. Qué es el valor final.** Es el valor de la renta en el momento de la última cuota, el 12. Se parte del valor actual de la renta, ya calculado en el ejercicio anterior: $$V_0 = 76.572{,}33$$.

**2. Llevar el valor actual al momento 12.** En interés compuesto se puede mover el valor de toda la renta de una vez: se multiplica por $$(1+i)^{12}$$ porque son 12 períodos hacia adelante.

$$
V_{12} = V_0 \cdot (1+i)^{12} = 76.572{,}33 \cdot 1{,}03^{12} = 76.572{,}33 \cdot 1{,}425761 = 109.173{,}83
$$

## Resultado

El valor es **$ 109.173,83**.

## Comprobación

Llevando cada pago por separado al momento 12 (multiplicando por $$(1+i)^{12 - m}$$, donde m es el momento del pago) y sumando, da 109.173,83 ✓. El TP no trae respuestas de la cátedra.
