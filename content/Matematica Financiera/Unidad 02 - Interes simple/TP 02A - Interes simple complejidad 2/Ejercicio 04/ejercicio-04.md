# TP 2A — Ejercicio 4: Dos plazos fijos con igual vencimiento

**Enunciado de la cátedra** (TP 2A, aula virtual — Prof. Jacobacci). Resolución con las fórmulas de la materia.

## Enunciado

Se ha efectuado un depósito a plazo fijo por 50 días al 24 % nominal anual de interés, y 20 días más tarde, se efectuó otro con igual fecha de vencimiento, pero al 22 % nominal anual. La suma de los capitales invertidos fue de $ 35.000. Calcular el importe de cada uno de los depósitos, sabiendo que al vencimiento se retiraron $ 35.854,80.

## Datos

- x: 50 días al 24 %
- y: $$50 - 20 = 30$$ días al 22 %
- x + y = 35.000
- Montos: 35.854,80

## Fórmula

$$
I = C \cdot i \cdot n \cdot C_n = C \cdot (1 + i \cdot n)
$$


## Resolución paso a paso

1. El segundo depósito se hizo 20 días después y vence el mismo día: dura 30 días.

2. Factores: $$1 + 0{,}24 \cdot 50/365 = 1{,}03287671$$ ; $$1 + 0{,}22 \cdot 30/365 = 1{,}01808219$$

3. $$1{,}032877x + 1{,}018082(35.000 - x) = 35.854{,}80$$

4. $$x = \frac{35.854{,}80 - 35.632{,}88}{0{,}01479452} = 15.000{,}37$$

5. y $$= 35.000 - x = 19.999{,}63$$

## Resultado

Primer depósito (50 días, 24 %) **$ 15.000,37**; segundo (30 días, 22 %) $ 19.999,63.

## Comprobación

La respuesta de la cátedra es **20.000 y 15.000** y el cálculo da **$ 15.000,37**: coincide ✓.

> **Nota:** La respuesta de la cátedra lista los importes sin decir cuál es cuál. Con 20.000 al 24 % y 15.000 al 22 % el total retirado sería 35.928,77; con 15.000 al 24 % y 20.000 al 22 % da 35.854,80, el dato del enunciado.
