# TP 7 — Ejercicio 4: Renta adelantada

**Enunciado de la cátedra** (TP 7, aula virtual — Prof. Jacobacci). Resolución con las fórmulas de la materia.

## Enunciado

¿Cuál será el valor actual de una serie de 72 pagos mensuales adelantados de $ 1.300 al 0,6 % mensual de interés?

## Datos

- Cuota: $$c = 1.300$$, adelantada
- Cantidad de cuotas: $$n = 72$$ (mensuales)
- Tasa: $$i = 0{,}006$$ mensual (0,6 %)

## Fórmula

$$
V = c \cdot \frac{1 - v^{n}}{i} \cdot (1 + i)
$$

**Renta adelantada.** Las cuotas se pagan al principio de cada período. Cada cuota está un período antes que en la vencida, así que vale $$(1+i)$$ veces más: las fórmulas son las de la vencida multiplicadas por $$(1+i)$$.

## Resolución paso a paso

**1. Factor de la renta.** Es lo que valen hoy 72 cuotas de $ 1, vencidas:

$$
\frac{1 - 1{,}006^{-72}}{0{,}006} = \frac{1 - 0{,}650048}{0{,}006} = 58{,}3253
$$

**2. Pasar a adelantada y multiplicar por la cuota.**

$$
V = 1.300 \cdot 58{,}3253 \cdot 1{,}006 = 76.277{,}88
$$

## Resultado

El valor actual es **$ 76.277,88**.

## Comprobación

Las 72 cuotas suman 93.600. El valor actual es menor porque las cuotas se cobran en los próximos 6 años ✓. Coincide con la respuesta de la cátedra (**76.277,88**) ✓.
