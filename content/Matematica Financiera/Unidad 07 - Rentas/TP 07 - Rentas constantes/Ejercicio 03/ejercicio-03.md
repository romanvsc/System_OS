# TP 7 — Ejercicio 3: Renta diferida

**Enunciado de la cátedra** (TP 7, aula virtual — Prof. Jacobacci). Resolución con las fórmulas de la materia.

## Enunciado

¿Cuál es el valor actual de una serie de 36 pagos mensuales vencidos de $ 1.000 cada uno, al 0,4 % mensual de interés, calculado 5 períodos antes del primer pago?

## Datos

- Cuota: $$c = 1.000$$, vencida
- Cantidad de cuotas: $$n = 36$$ (mensuales)
- Tasa: $$i = 0{,}004$$ mensual (0,4 %)
- Se valúa 5 períodos antes del primer pago

## Fórmula

$$
V = c \cdot \frac{1 - v^{n}}{i} \cdot \frac{1}{(1+i)^{t}}
$$

## Resolución paso a paso

**1. Dónde da el valor la fórmula.** En una renta vencida, la fórmula $$c \cdot \frac{1 - v^{n}}{i}$$ da el valor **un período antes** de la primera cuota. Se pide el valor **5 períodos antes**, así que falta traerlo 4 períodos más hacia atrás. Esto es una renta *diferida* $$t = 4$$ períodos.

**2. Valor un período antes del primer pago.**

$$
V = 1.000 \cdot \frac{1 - 1{,}004^{-36}}{0{,}004} = 1.000 \cdot 33{,}465876 = 33.465{,}88
$$

**3. Traerlo 4 períodos más atrás.** Se divide por $$(1+i)^{4}$$:

$$
V = \frac{33.465{,}88}{1{,}004^{4}} = \frac{33.465{,}88}{1{,}016096} = 32.935{,}73
$$

## Resultado

El valor actual es **$ 32.935,73**.

## Comprobación

Las 36 cuotas suman 36.000. Como se cobran en el futuro, valen menos hoy, y más todavía si se mide 5 meses antes ✓. Coincide con la respuesta de la cátedra (**32.935,73**) ✓.
