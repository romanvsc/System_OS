# TP 8 — Ejercicio 20: Mensualidad de un préstamo hipotecario

**Enunciado de la cátedra** (TP 8, aula virtual — Prof. Jacobacci). Resolución con las fórmulas de la materia.

## Enunciado

Nos han concedido un préstamo hipotecario (para comprar un piso) por valor de 80.000 euros. Lo vamos a amortizar en 180 mensualidades con un interés del 5 % anual. ¿Cuál es el valor de cada mensualidad que tendremos que pagar?

## Datos

- $$V = 80.000$$
- $$n = 180$$
- i = 0,05/12 mensual

## Fórmula

$$
C = V \cdot \frac{i}{1 - v^{n}}
$$


## Resolución paso a paso

1. i = 0,05/12 = 0,0041667 (indicación del PDF: tasa anual/12)

2. $$c = 80.000 \cdot \frac{0{,}0041667}{(1 - (1 + i)^{-180})} = 632{,}6349$$

## Resultado

La mensualidad es de **$ 632,6349**.

## Comprobación

La respuesta de la cátedra es **$ 632,6349** y el cálculo da **$ 632,6349**: coincide ✓.
