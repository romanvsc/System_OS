# TP 2A — Ejercicio 8: Tasa y capital con dos montos

**Enunciado de la cátedra** (TP 2A, aula virtual — Prof. Jacobacci). Resolución con las fórmulas de la materia.

## Enunciado

Un capital colocado durante 5 meses produce un monto de $ 6.250, mientras que, si se lo coloca 9 meses, el monto producido es de $ 7.250. Determinar la tasa mensual y el capital.

## Datos

- Mismo capital $$C$$ y misma tasa mensual $$i$$, ambos desconocidos
- A 5 meses el monto es $ 6.250
- A 9 meses el monto es $ 7.250

## Fórmula

$$
I = C \cdot i \cdot n \qquad\qquad C_n = C \cdot (1 + i \cdot n)
$$

## Resolución paso a paso

**1. Plantear los dos montos.** Con $$C_n = C \cdot (1 + i \cdot n)$$:

$$
C \cdot (1 + 5\,i) = 6.250 \qquad\qquad C \cdot (1 + 9\,i) = 7.250
$$

Distribuyendo:

$$
C + 5\,C\,i = 6.250 \qquad\qquad C + 9\,C\,i = 7.250
$$

**2. Restar las ecuaciones.** Al restar la primera de la segunda, la C sola se cancela:

$$
9\,C\,i - 5\,C\,i = 7.250 - 6.250 \quad\Rightarrow\quad 4\,C\,i = 1.000 \quad\Rightarrow\quad C\,i = 250
$$

$$C \cdot i$$ es el interés de un mes: en 4 meses de diferencia el monto creció 1.000, o sea 250 por mes.

**3. Calcular C.** Se reemplaza $$C\,i = 250$$ en la primera ecuación:

$$
C + 5 \cdot 250 = 6.250 \quad\Rightarrow\quad C = 6.250 - 1.250 = 5.000
$$

**4. Calcular i.**

$$
i = \frac{C\,i}{C} = \frac{250}{5.000} = 0{,}05
$$

## Resultado

Tasa **0,05 mensual (5 %)**; capital **$ 5.000**.

## Comprobación

$$5.000 \cdot (1 + 0{,}05 \cdot 5) = 6.250$$ ✓ y $$5.000 \cdot (1 + 0{,}05 \cdot 9) = 7.250$$ ✓.

Coincide con la respuesta de la cátedra (**i = 0,05; C = 5.000**) ✓.
