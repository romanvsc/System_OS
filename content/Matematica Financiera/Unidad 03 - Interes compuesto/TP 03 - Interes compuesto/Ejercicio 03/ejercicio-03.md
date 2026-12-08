# TP 3 — Ejercicio 3: Monto a interés compuesto (II.9.1)

**Enunciado de la cátedra** (TP 3, aula virtual — Prof. Jacobacci). Resolución con las fórmulas de la materia.

## Enunciado

Se invierten $ 10.000 al 1 % mensual de interés compuesto durante 12 meses. Calcular el monto.

## Datos

- Capital: $$C = 10.000$$
- Tasa: $$i = 0{,}01$$ mensual (1 %)
- Plazo: $$n = 12$$ meses

## Fórmula

$$
C_n = C \cdot (1 + i)^{n}
$$

## Resolución paso a paso

**1. Factor de capitalización.** En interés compuesto, cada mes el saldo se multiplica por $$1 + i = 1{,}01$$. En 12 meses se multiplica 12 veces:

$$
1{,}01^{12} = 1{,}126825
$$

**2. Calcular el monto.**

$$
C_n = 10.000 \cdot 1{,}126825 = 11.268{,}25
$$

## Resultado

El monto es **$ 11.268,25**.

## Comprobación

Con interés simple serían $$10.000 \cdot (1 + 0{,}01 \cdot 12) = 11.200$$. El compuesto da $ 68,25 más porque también gana interés sobre los intereses ✓. Coincide con la respuesta de la cátedra (**11.268,25**) ✓.
