# TP 3A — Ejercicio 6: Monto con tasas variables, retiro y depósito

**Enunciado de la cátedra** (TP 3A, aula virtual — Prof. Jacobacci). Resolución con las fórmulas de la materia.

## Enunciado

Resolver con los mismos datos del ejercicio anterior, pero teniendo en cuenta que, durante los primeros 5 meses, la tasa de interés es del 5 % mensual; baja al 4 % en los 4 meses siguientes y sube al 7 % por el resto del período de 12 meses.

## Datos

- Meses 1–5: 5 %
- Meses 6–9: 4 %
- Meses 10–12: 7 %
- Mes 3: –300 ; mes 8: $$+700$$

## Fórmula

$$
C_n = C \cdot (1 + i)^{n}
$$


## Resolución paso a paso

1. Mes 3: $$1.000 \cdot 1{,}05^{3} - 300 = 857{,}63$$

2. Mes 5: $$857{,}63 \cdot 1{,}05^{2} = 945{,}53$$

3. Mes 8: $$945{,}53 \cdot 1{,}04^{3} + 700 = 1.763{,}59$$

4. Mes 9: $$1.763{,}59 \cdot 1{,}04 = 1.834{,}14$$

5. Mes 12: $$1.834{,}14 \cdot 1{,}07^{3} = 2.246{,}90$$

6. Intereses = $$2.246{,}90 - 1.000 - 700 + 300 = 846{,}90$$

## Resultado

Monto **$ 2.246,90**; intereses $ 846,90.

## Comprobación

La respuesta de la cátedra es **C = 2.246,90; I(0,12) = 846,90** y el cálculo da **$ 2.246,90**: coincide ✓.
