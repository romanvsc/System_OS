# TP 8 — Ejercicio 20: Mensualidad de un préstamo hipotecario

**Enunciado de la cátedra** (TP 8, aula virtual — Prof. Jacobacci). Resolución con las fórmulas de la materia.

## Enunciado

Nos han concedido un préstamo hipotecario (para comprar un piso) por valor de 80.000 euros. Lo vamos a amortizar en 180 mensualidades con un interés del 5 % anual. ¿Cuál es el valor de cada mensualidad que tendremos que pagar?

## Datos

- Préstamo: $$V = 80.000$$ euros
- Cantidad de cuotas: $$n = 180$$ mensuales (15 años), vencidas
- Tasa: 5 % anual; el PDF indica pasarla a mensual dividiendo por 12

## Fórmula

$$
c = V \cdot \frac{i}{1 - v^{n}}
$$

**Por qué se usa esta fórmula.** El préstamo se devuelve en cuotas iguales vencidas, así que el importe prestado es el valor actual de todas las cuotas: $$V = c \cdot \dfrac{1 - v^{n}}{i}$$, con $$v^{n} = \dfrac{1}{(1+i)^{n}}$$. Para despejar la cuota se pasa la fracción dividiendo, que es lo mismo que multiplicar por su inversa.

## Resolución paso a paso

**1. Tasa mensual.** Las cuotas son mensuales, así que la tasa tiene que ser mensual:

$$
i = \frac{0{,}05}{12} = 0{,}0041667
$$

**2. Calcular $$v^{n}$$.** Es lo que vale hoy 1 euro que se paga dentro de 180 meses:

$$
v^{180} = 1{,}0041667^{-180} = 0{,}473103 \qquad\qquad 1 - v^{180} = 0{,}526897
$$

**3. Cuota.**

$$
c = 80.000 \cdot \frac{0{,}0041667}{0{,}526897} = 632{,}6349
$$

## Resultado

La mensualidad es de **632,6349 euros** (632,63).

## Comprobación

En total se pagan $$180 \cdot 632{,}63 = 113.874$$, o sea 33.874 de intereses sobre 80.000 en 15 años ✓. Coincide con la respuesta de la cátedra (**632,6349**) ✓.
