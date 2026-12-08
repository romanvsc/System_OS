# TP 9 — Ejercicio 2: B) Valor final de la renta A

**Enunciado de la cátedra** (TP 9, aula virtual — Prof. Jacobacci). Resolución con las fórmulas de la materia.

## Enunciado

Se desea saber el valor final de la renta anterior.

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

**1. Qué es el valor final.** Es el valor de la renta en el momento de la última cuota, el 9. Se parte del valor actual de la renta, ya calculado en el ejercicio anterior: $$V_0 = 51.211{,}15$$.

**2. Llevar el valor actual al momento 9.** En interés compuesto se puede mover el valor de toda la renta de una vez: se multiplica por $$(1+i)^{9}$$ porque son 9 períodos hacia adelante.

$$
V_{9} = V_0 \cdot (1+i)^{9} = 51.211{,}15 \cdot 1{,}02^{9} = 51.211{,}15 \cdot 1{,}195093 = 61.202{,}06
$$

## Resultado

El valor es **$ 61.202,06**.

## Comprobación

Llevando cada pago por separado al momento 9 (multiplicando por $$(1+i)^{9 - m}$$, donde m es el momento del pago) y sumando, da 61.202,06 ✓. El TP no trae respuestas de la cátedra.
