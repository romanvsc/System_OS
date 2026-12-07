# TP 6A — Ejercicio 4: Pago único con descuento compuesto

**Enunciado de la cátedra** (TP 6A, aula virtual — Prof. Jacobacci). Resolución con las fórmulas de la materia.

## Enunciado

Se desea saber cuál es el pago único a efectuar dentro de 3 meses para reemplazar 3 pagos de $ 1.000, $ 2.000 y $ 4.000 que vencen dentro de 5, 6 y 7 meses, respectivamente. La tasa de interés mensual es del 7 % adelantado para un régimen compuesto.

## Datos

- Pagos a 5, 6 y 7 meses
- Pago único X a 3 meses
- d = 0,07 mensual (descuento compuesto)

## Fórmula

$$
V = C_n \cdot (1 - d)^{n}
$$


## Resolución paso a paso

1. En el régimen compuesto se puede valuar directamente en el mes 3: cada pago se descuenta los meses que le faltan.

2. $$1.000 \cdot 0{,}93^{2} = 864{,}90$$ ; $$2.000 \cdot 0{,}93^{3} = 1.608{,}71$$ ; $$4.000 \cdot 0{,}93^{4} = 2.992{,}21$$

3. $$X = 5.465{,}82$$

## Resultado

El pago único es de **$ 5.465,82**.

## Comprobación

La respuesta de la cátedra es **5.465,82** y el cálculo da **$ 5.465,82**: coincide ✓.
