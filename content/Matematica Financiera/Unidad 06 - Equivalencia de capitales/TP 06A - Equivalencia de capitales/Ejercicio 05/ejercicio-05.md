# TP 6A — Ejercicio 5: Pago único intermedio

**Enunciado de la cátedra** (TP 6A, aula virtual — Prof. Jacobacci). Resolución con las fórmulas de la materia.

## Enunciado

Debo pagar $ 3.000 dentro de 2 meses y $ 5.000 dentro de 7 meses en una operación financiera que se pactó al 6 % mensual adelantado. Si, de acuerdo con el acreedor, se decide reemplazar ambos pagos por uno solo a ser efectuado dentro de 4 meses, se desea saber cuál será el valor de ese pago en un régimen compuesto.

## Datos

- 3.000 a 2 meses
- 5.000 a 7 meses
- X a 4 meses
- d = 0,06 mensual

## Fórmula

- `Capitalización: Cn = V · (1 – d)⁻ⁿ`
- `Actualización: V = Cn · (1 – d)ⁿ`

## Resolución paso a paso

1. Fecha de valuación: mes 4. El pago del mes 2 se capitaliza 2 meses con (1 – d)⁻ⁿ; el del mes 7 se descuenta 3 meses con (1 – d)ⁿ.

2. 3.000 / 0,94² = 3.395,20

3. 5.000 · 0,94³ = 4.152,92

4. X = 7.548,12

## Resultado

El pago único es de **$ 7.548,12**.

## Comprobación

La respuesta de la cátedra es **7.548,12** y el cálculo da **$ 7.548,12**: coincide ✓.
