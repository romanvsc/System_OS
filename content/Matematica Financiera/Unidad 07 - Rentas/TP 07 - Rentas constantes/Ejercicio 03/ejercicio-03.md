# TP 7 — Ejercicio 3: Renta diferida

**Enunciado de la cátedra** (TP 7, aula virtual — Prof. Jacobacci). Resolución con las fórmulas de la materia.

## Enunciado

¿Cuál es el valor actual de una serie de 36 pagos mensuales vencidos de $ 1.000 cada uno, al 0,4 % mensual de interés, calculado 5 períodos antes del primer pago?

## Datos

- $$c = 1.000$$
- $$n = 36$$
- $$i = 0{,}004$$
- Valuación 5 períodos antes del primer pago

## Fórmula

$$
V = c \cdot (1 - v^{n})/i \cdot 1/(1+i)^{t}
$$


## Resolución paso a paso

1. La renta vencida inmediata se valúa un período antes del primer pago (momento 0). Valuar 5 períodos antes es diferirla t = 4 períodos más.

2. $$V(0) = 1.000 \cdot (1 - 1{,}004^{-36})/0{,}004 = 33.465{,}88$$

3. $$V(-4) = \frac{33.465{,}88}{1{,}004^{4}} = 32.935{,}73$$

## Resultado

El valor actual es **$ 32.935,73**.

## Comprobación

La respuesta de la cátedra es **32.935,73** y el cálculo da **$ 32.935,73**: coincide ✓.
