# TP 8 — Ejercicio 21: Cuota de un auto

**Enunciado de la cátedra** (TP 8, aula virtual — Prof. Jacobacci). Resolución con las fórmulas de la materia.

## Enunciado

Un coche cuesta 12.000 euros. Nos conceden un préstamo para pagarlo en 48 mensualidades con un interés del 6 % anual. ¿Cuál será la cuota mensual que tendremos que pagar?

## Datos

- Préstamo: $$V = 12.000$$ euros
- Cantidad de cuotas: $$n = 48$$ mensuales, vencidas
- Tasa: 6 % anual, pasada a mensual: $$i = 0{,}06 / 12 = 0{,}005$$

## Fórmula

$$
c = V \cdot \frac{i}{1 - v^{n}}
$$

**Por qué se usa esta fórmula.** El préstamo se devuelve en cuotas iguales vencidas, así que el importe prestado es el valor actual de todas las cuotas: $$V = c \cdot \dfrac{1 - v^{n}}{i}$$, con $$v^{n} = \dfrac{1}{(1+i)^{n}}$$. Para despejar la cuota se pasa la fracción dividiendo, que es lo mismo que multiplicar por su inversa.

## Resolución paso a paso

**1. Calcular $$v^{n}$$.**

$$
v^{48} = 1{,}005^{-48} = 0{,}787098 \qquad\qquad 1 - v^{48} = 0{,}212902
$$

**2. Cuota.**

$$
c = 12.000 \cdot \frac{0{,}005}{0{,}212902} = \frac{60}{0{,}212902} = 281{,}82
$$

## Resultado

La cuota es de **281,82 euros**.

## Comprobación

En total se pagan $$48 \cdot 281{,}82 = 13.527{,}36$$: 1.527,36 de intereses ✓. Coincide con la respuesta de la cátedra (**281,82**) ✓.
