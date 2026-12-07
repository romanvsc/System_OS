# TP 2A — Ejercicio 1: Monto con un retiro intermedio

**Enunciado de la cátedra** (TP 2A, aula virtual — Prof. Jacobacci). Resolución con las fórmulas de la materia.

## Enunciado

En un régimen simple de interés, se depositó un capital de $ 10.000 al 5 % mensual por un año. Se desea saber el monto o valor final de la operación, y también qué monto obtendría el inversor si a los seis meses retirara $ 500.

## Datos

- $$C = 10.000$$
- i = 0,05 mensual
- $$n = 12$$ meses
- Retiro de 500 en el mes 6

## Fórmula

$$
I = C \cdot i \cdot n \cdot C_n = C \cdot (1 + i \cdot n)
$$


## Resolución paso a paso

1. Monto sin retiro: $$C_n = 10.000 \cdot (1 + 0{,}05 \cdot 12) = 10.000 \cdot 1{,}6 = 16.000{,}00$$

2. El retiro de $ 500 a los 6 meses deja de producir interés por los 6 meses restantes. Llevado al mes 12, ese retiro "vale" 500 · (1 + 0,05 · 6) = 650.

3. Monto con retiro: $$16.000{,}00 - 650 = 15.350{,}00$$

## Resultado

Monto sin retiro **$ 16.000,00**; con el retiro, $ 15.350,00.

## Comprobación

La respuesta de la cátedra es **16.000 y 15.350** y el cálculo da **$ 16.000,00**: coincide ✓.
