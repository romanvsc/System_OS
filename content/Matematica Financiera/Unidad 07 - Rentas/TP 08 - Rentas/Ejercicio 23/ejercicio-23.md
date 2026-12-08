# TP 8 — Ejercicio 23: Anualidad de amortización (10 %)

**Enunciado de la cátedra** (TP 8, aula virtual — Prof. Jacobacci). Resolución con las fórmulas de la materia.

## Enunciado

Calcula el valor de la anualidad con la que se amortiza un préstamo de 25.000 euros en 6 años al 10 % de interés anual.

## Datos

- Préstamo: $$V = 25.000$$ euros
- Cantidad de cuotas: $$n = 6$$ anuales, vencidas
- Tasa: $$i = 0{,}10$$ anual (10 %)

## Fórmula

$$
c = V \cdot \frac{i}{1 - v^{n}}
$$

**Por qué se usa esta fórmula.** El préstamo se devuelve en cuotas iguales vencidas, así que el importe prestado es el valor actual de todas las cuotas: $$V = c \cdot \dfrac{1 - v^{n}}{i}$$, con $$v^{n} = \dfrac{1}{(1+i)^{n}}$$. Para despejar la cuota se pasa la fracción dividiendo, que es lo mismo que multiplicar por su inversa.

## Resolución paso a paso

**1. Calcular $$v^{n}$$.**

$$
v^{6} = 1{,}10^{-6} = 0{,}564474 \qquad\qquad 1 - v^{6} = 0{,}435526
$$

**2. Cuota.** El numerador es $$25.000 \cdot 0{,}10 = 2.500$$:

$$
c = \frac{2.500}{0{,}435526} = 5.740{,}18
$$

## Resultado

La anualidad es de **5.740,18 euros**.

## Comprobación

El valor actual de las 6 cuotas es $$5.740{,}18 \cdot \tfrac{0{,}435526}{0{,}10} = 25.000$$ ✓. La respuesta de la cátedra es **5.740,10**.

> **Nota:** El cálculo exacto da 5.740,18. El PDF informa 5.740,10: la diferencia de 8 centavos es de redondeo.
