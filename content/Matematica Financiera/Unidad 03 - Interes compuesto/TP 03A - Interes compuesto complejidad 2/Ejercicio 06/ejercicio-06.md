# TP 3A — Ejercicio 6: Monto con tasas variables, retiro y depósito

**Enunciado de la cátedra** (TP 3A, aula virtual — Prof. Jacobacci). Resolución con las fórmulas de la materia.

## Enunciado

Resolver con los mismos datos del ejercicio anterior, pero teniendo en cuenta que, durante los primeros 5 meses, la tasa de interés es del 5 % mensual; baja al 4 % en los 4 meses siguientes y sube al 7 % por el resto del período de 12 meses.

## Datos

- Capital inicial: $$C = 1.000$$
- Meses 1 a 5: 5 % mensual
- Meses 6 a 9: 4 % mensual
- Meses 10 a 12: 7 % mensual
- Mes 3: se retiran $ 300; mes 8: se agregan $ 700

## Fórmula

$$
C_n = C \cdot (1 + i)^{n}
$$

## Resolución paso a paso

**1. La idea.** Igual que en el ejercicio 5, se sigue el saldo por tramos. Ahora un tramo se corta también cuando cambia la tasa (fin del mes 5 y fin del mes 9). En cada tramo se usa la tasa que corresponde.

**2. Del mes 0 al 3 (al 5 %).** Igual que el ejercicio 5:

$$
1.000 \cdot 1{,}05^{3} - 300 = 1.157{,}63 - 300 = 857{,}63
$$

**3. Del mes 3 al 5 (al 5 %).** Son 2 meses:

$$
857{,}63 \cdot 1{,}05^{2} = 857{,}63 \cdot 1{,}1025 = 945{,}53
$$

**4. Del mes 5 al 8 (al 4 %).** Cambia la tasa. Son 3 meses:

$$
945{,}53 \cdot 1{,}04^{3} = 945{,}53 \cdot 1{,}124864 = 1.063{,}59
$$

Se agregan 700:

$$
1.063{,}59 + 700 = 1.763{,}59
$$

**5. Del mes 8 al 9 (al 4 %).** Es 1 mes:

$$
1.763{,}59 \cdot 1{,}04 = 1.834{,}14
$$

**6. Del mes 9 al 12 (al 7 %).** Cambia la tasa. Son 3 meses:

$$
1.834{,}14 \cdot 1{,}07^{3} = 1.834{,}14 \cdot 1{,}225043 = 2.246{,}90
$$

**7. Intereses ganados.** El aporte neto sigue siendo $$1.000 + 700 - 300 = 1.400$$:

$$
I = 2.246{,}90 - 1.400 = 846{,}90
$$

## Resultado

Monto a los 12 meses: **$ 2.246,90**. Intereses: **$ 846,90**.

## Comprobación

Se cuenta cuántos meses pasa cada peso a cada tasa:

- Los 1.000: 5 meses al 5 %, 4 al 4 % y 3 al 7 %.
- Los 300 retirados: 2 meses al 5 %, 4 al 4 % y 3 al 7 %, desde el mes 3.
- Los 700: 1 mes al 4 % y 3 al 7 %, desde el mes 8.

$$
1.000 \cdot 1{,}05^{5} \cdot 1{,}04^{4} \cdot 1{,}07^{3} - 300 \cdot 1{,}05^{2} \cdot 1{,}04^{4} \cdot 1{,}07^{3} + 700 \cdot 1{,}04 \cdot 1{,}07^{3} = 2.246{,}90
$$

✓. Coincide con la respuesta de la cátedra (**C = 2.246,90; I(0,12) = 846,90**) ✓.
