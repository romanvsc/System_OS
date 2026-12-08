# TP 3 — Ejercicio 2: Tasa única equivalente

**Enunciado de la cátedra** (TP 3, aula virtual — Prof. Jacobacci). Resolución con las fórmulas de la materia.

## Enunciado

En el problema anterior, hallar la tasa única que hubiera producido el mismo monto en igual plazo. (Problema 3 de la primera página)

## Datos

- Capital: $$C = 21.951{,}42$$ (del ejercicio 1)
- Monto: $$C_n = 40.000$$
- Plazo: $$n = 10$$ meses
- Se busca una sola tasa mensual que dé el mismo monto

## Fórmula

$$
i = \left(\frac{C_n}{C}\right)^{1/n} - 1
$$

**De dónde sale la fórmula de i.** De $$C_n = C \cdot (1+i)^{n}$$ se pasa C dividiendo: $$(1+i)^{n} = \tfrac{C_n}{C}$$. Para sacar el exponente n se toma la raíz n-ésima (elevar a la $$1/n$$), y después se resta 1.

## Resolución paso a paso

**1. Cuánto creció el capital en total.** Es el factor total del ejercicio 1:

$$
\frac{C_n}{C} = \frac{40.000}{21.951{,}42} = 1{,}822206
$$

**2. Repartirlo en 10 meses iguales.** Se busca una tasa que, aplicada 10 veces, dé ese factor: $$(1+i)^{10} = 1{,}822206$$. Se toma la raíz décima:

$$
1 + i = 1{,}822206^{1/10} = 1{,}061842 \quad\Rightarrow\quad i = 0{,}061842
$$

## Resultado

La tasa única es **6,18 % mensual** (0,061842).

## Comprobación

$$21.951{,}42 \cdot 1{,}061842^{10} = 40.000$$ ✓. Tiene sentido que quede entre 4 % y 8 %, más cerca del 8 %, porque el 8 % se aplica la mitad del tiempo. Coincide con la respuesta de la cátedra (**6,18 %**) ✓.
