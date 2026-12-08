# TP 3A — Ejercicio 5: Monto con retiro y depósito

**Enunciado de la cátedra** (TP 3A, aula virtual — Prof. Jacobacci). Resolución con las fórmulas de la materia.

## Enunciado

Se deposita un capital de $ 1.000 al 5 % mensual de interés compuesto. Si a los 3 meses se retiran $ 300 y a los 8 meses se agregan $ 700, ¿cuál es el monto a los 12 meses y cuál es el total de intereses ganados?

## Datos

- Capital inicial: $$C = 1.000$$
- Tasa: $$i = 0{,}05$$ mensual, interés compuesto
- Mes 3: se retiran $ 300
- Mes 8: se agregan $ 700
- Plazo total: 12 meses

## Fórmula

$$
C_n = C \cdot (1 + i)^{n}
$$

## Resolución paso a paso

**1. La idea.** Se sigue el saldo de la cuenta por tramos. En cada movimiento se calcula cuánto hay en ese momento, se suma o se resta el movimiento, y con ese nuevo saldo se sigue hasta el próximo.

**2. Tramo del mes 0 al 3.** Los $ 1.000 crecen 3 meses:

$$
1.000 \cdot 1{,}05^{3} = 1.000 \cdot 1{,}157625 = 1.157{,}63
$$

Se retiran 300:

$$
1.157{,}63 - 300 = 857{,}63
$$

**3. Tramo del mes 3 al 8.** Son 5 meses:

$$
857{,}63 \cdot 1{,}05^{5} = 857{,}63 \cdot 1{,}276282 = 1.094{,}57
$$

Se agregan 700:

$$
1.094{,}57 + 700 = 1.794{,}57
$$

**4. Tramo del mes 8 al 12.** Son 4 meses:

$$
1.794{,}57 \cdot 1{,}05^{4} = 1.794{,}57 \cdot 1{,}215506 = 2.181{,}31
$$

**5. Intereses ganados.** El interés es lo que hay al final menos la plata que puso la persona. Puso 1.000 + 700 y sacó 300, así que su aporte neto es $$1.000 + 700 - 300 = 1.400$$:

$$
I = 2.181{,}31 - 1.400 = 781{,}31
$$

## Resultado

Monto a los 12 meses: **$ 2.181,31**. Intereses: **$ 781,31**.

## Comprobación

Se lleva cada movimiento al mes 12 por separado y se suman:

$$
1.000 \cdot 1{,}05^{12} - 300 \cdot 1{,}05^{9} + 700 \cdot 1{,}05^{4} = 1.795{,}86 - 465{,}40 + 850{,}85 = 2.181{,}31
$$

Da lo mismo ✓. Coincide con la respuesta de la cátedra (**Cn = 2.181,31; I(0,12) = 781,31**) ✓.
