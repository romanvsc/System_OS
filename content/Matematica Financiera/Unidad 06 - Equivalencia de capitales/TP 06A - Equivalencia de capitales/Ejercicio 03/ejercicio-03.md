# TP 6A — Ejercicio 3: Vencimiento de un pago único

**Enunciado de la cátedra** (TP 6A, aula virtual — Prof. Jacobacci). Resolución con las fórmulas de la materia.

## Enunciado

El Sr. A le debe al Sr. B una deuda documentada en tres pagos de $ 2.000, $ 3.000 y $ 4.000, con vencimiento dentro de 2, 3 y 4 meses, respectivamente. Se decide de común acuerdo reemplazar esos 3 pagos por uno solo de $ 10.000. ¿Para cuándo debe estipularse el vencimiento? Tasa mensual pactada: 2 % adelantada (descuento comercial).

## Datos

- 2.000, 3.000 y 4.000 a 2, 3 y 4 meses
- Pago único 10.000 a n meses
- d = 0,02 mensual

## Fórmula

$$
n = (1 - \frac{V}{C_n}) \cdot 1/d
$$


## Resolución paso a paso

1. Valores actuales: $$2.000 \cdot 0{,}96 + 3.000 \cdot 0{,}94 + 4.000 \cdot 0{,}92 = 1.920 + 2.820 + 3.680 = 8.420{,}00$$

2. $$10.000 \cdot (1 - 0{,}02 \cdot n) = 8.420{,}00$$ → $$1 - 0{,}02n = 0{,}842$$

3. $$n = \frac{1 - 0{,}842}{0{,}02} = 7{,}9$$ meses

4. 0,9 mes · 30 días = 27 días.

## Resultado

El vencimiento es a **7,9 meses**, es decir 7 meses y 27 días.

## Comprobación

La respuesta de la cátedra es **7,9 meses (7 meses y 27 días)** y el cálculo da **7,9 meses**: coincide ✓.
