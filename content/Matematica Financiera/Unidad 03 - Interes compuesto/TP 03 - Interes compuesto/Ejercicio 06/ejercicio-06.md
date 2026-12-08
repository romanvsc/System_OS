# TP 3 — Ejercicio 6: Tasa mensual (II.9.4)

**Enunciado de la cátedra** (TP 3, aula virtual — Prof. Jacobacci). Resolución con las fórmulas de la materia.

## Enunciado

Un capital de $ 2.300, colocado a interés compuesto, produjo en un año (12 meses) un monto de $ 4.130,47. ¿Cuál fue la tasa mensual a la que fue colocado?

## Datos

- Capital: $$C = 2.300$$
- Monto: $$C_n = 4.130{,}47$$
- Plazo: $$n = 12$$ meses
- Se busca la tasa mensual $$i$$

## Fórmula

$$
i = \left(\frac{C_n}{C}\right)^{1/n} - 1
$$

**De dónde sale la fórmula de i.** De $$C_n = C \cdot (1+i)^{n}$$ se pasa C dividiendo: $$(1+i)^{n} = \tfrac{C_n}{C}$$. Para sacar el exponente n se toma la raíz n-ésima (elevar a la $$1/n$$), y después se resta 1.

## Resolución paso a paso

**1. Cuánto creció el capital.**

$$
\frac{C_n}{C} = \frac{4.130{,}47}{2.300} = 1{,}795857
$$

**2. Raíz doceava.** Ese crecimiento se dio en 12 meses, así que se toma la raíz 12:

$$
1 + i = 1{,}795857^{1/12} = 1{,}05 \quad\Rightarrow\quad i = 0{,}05
$$

## Resultado

La tasa es **0,05 mensual** (5 %).

## Comprobación

$$2.300 \cdot 1{,}05^{12} = 4.130{,}47$$ ✓. Coincide con la respuesta de la cátedra (**i = 0,05**) ✓.
