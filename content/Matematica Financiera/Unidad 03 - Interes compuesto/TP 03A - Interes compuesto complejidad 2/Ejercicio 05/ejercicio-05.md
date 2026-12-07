# TP 3A — Ejercicio 5: Monto con retiro y depósito

**Enunciado de la cátedra** (TP 3A, aula virtual — Prof. Jacobacci). Resolución con las fórmulas de la materia.

## Enunciado

Se deposita un capital de $ 1.000 al 5 % mensual de interés compuesto. Si a los 3 meses se retiran $ 300 y a los 8 meses se agregan $ 700, ¿cuál es el monto a los 12 meses y cuál es el total de intereses ganados?

## Datos

- $$C = 1.000$$
- i = 0,05 mensual
- Mes 3: –300
- Mes 8: $$+700$$

## Fórmula

$$
C_n = C \cdot (1 + i)^{n}
$$


## Resolución paso a paso

1. Mes 3: $$1.000 \cdot 1{,}05^{3} = 1.157{,}63 - 300 = 857{,}63$$

2. Mes 8: $$857{,}63 \cdot 1{,}05^{5} = 1.094{,}57 + 700 = 1.794{,}57$$

3. Mes 12: $$1.794{,}57 \cdot 1{,}05^{4} = 2.181{,}31$$

4. Intereses = monto – aportes + retiros = 2.181,31 – 1.000 – 700 + 300 = 781,31

## Resultado

Monto **$ 2.181,31**; intereses $ 781,31.

## Comprobación

La respuesta de la cátedra es **Cn = 2.181,31; I(0,12) = 781,31** y el cálculo da **$ 2.181,31**: coincide ✓.
