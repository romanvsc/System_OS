# TP 9 — Ejercicio 5: E) Valor final de la renta D

**Enunciado de la cátedra** (TP 9, aula virtual — Prof. Jacobacci). Resolución con las fórmulas de la materia.

## Enunciado

Sacar el valor final de la renta anterior.

## Datos

- Tasa: $$i = 0{,}02$$ mensual (2 %), renta vencida (cada cuota al final de su mes)
- Cuotas 1 a 2: $ 8.000,00
- Cuotas 3 a 5: $ 9.000,00
- Cuotas 6 a 9: $ 10.000,00
- Cuotas 10 a 12: $ 15.000,00

## Fórmula

$$
V_k = V_0 \cdot (1+i)^{k}
$$

## Resolución paso a paso

**1. Qué es el valor final.** Es el valor de la renta en el momento de la última cuota, el 12. Se parte del valor actual de la renta, ya calculado en el ejercicio anterior: $$V_0 = 111.163{,}91$$.

**2. Llevar el valor actual al momento 12.** En interés compuesto se puede mover el valor de toda la renta de una vez: se multiplica por $$(1+i)^{12}$$ porque son 12 períodos hacia adelante.

$$
V_{12} = V_0 \cdot (1+i)^{12} = 111.163{,}91 \cdot 1{,}02^{12} = 111.163{,}91 \cdot 1{,}268242 = 140.982{,}72
$$

## Resultado

El valor es **$ 140.982,72**.

## Comprobación

Llevando cada pago por separado al momento 12 (multiplicando por $$(1+i)^{12 - m}$$, donde m es el momento del pago) y sumando, da 140.982,72 ✓. El TP no trae respuestas de la cátedra.
