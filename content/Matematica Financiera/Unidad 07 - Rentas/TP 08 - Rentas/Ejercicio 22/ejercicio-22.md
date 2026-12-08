# TP 8 — Ejercicio 22: Anualidad de amortización (12 %)

**Enunciado de la cátedra** (TP 8, aula virtual — Prof. Jacobacci). Resolución con las fórmulas de la materia.

## Enunciado

Halla la anualidad con la que se amortiza un préstamo de 40.000 euros en 5 años al 12 % anual.

## Datos

- Préstamo: $$V = 40.000$$ euros
- Cantidad de cuotas: $$n = 5$$ anuales, vencidas
- Tasa: $$i = 0{,}12$$ anual (12 %)

## Fórmula

$$
c = V \cdot \frac{i}{1 - v^{n}}
$$

**Por qué se usa esta fórmula.** El préstamo se devuelve en cuotas iguales vencidas, así que el importe prestado es el valor actual de todas las cuotas: $$V = c \cdot \dfrac{1 - v^{n}}{i}$$, con $$v^{n} = \dfrac{1}{(1+i)^{n}}$$. Para despejar la cuota se pasa la fracción dividiendo, que es lo mismo que multiplicar por su inversa.

## Resolución paso a paso

**1. Calcular $$v^{n}$$.**

$$
v^{5} = 1{,}12^{-5} = 0{,}567427 \qquad\qquad 1 - v^{5} = 0{,}432573
$$

**2. Cuota.** El numerador es $$40.000 \cdot 0{,}12 = 4.800$$, el interés de un año sobre todo el préstamo:

$$
c = \frac{4.800}{0{,}432573} = 11.096{,}389
$$

## Resultado

La anualidad es de **11.096,389 euros** (11.096,39).

## Comprobación

En total se pagan $$5 \cdot 11.096{,}39 = 55.481{,}95$$: 15.481,95 de intereses ✓. Coincide con la respuesta de la cátedra (**11.096,389**) ✓.
