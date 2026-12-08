# TP 3 — Ejercicio 15: Tasa mensual (II.9.13)

**Enunciado de la cátedra** (TP 3, aula virtual — Prof. Jacobacci). Resolución con las fórmulas de la materia.

## Enunciado

Un capital de $ 1.000 generó en un año un monto de $ 1.425,76 en un régimen compuesto. Calcular la tasa mensual de interés.

## Datos

- Capital: $$C = 1.000$$
- Monto: $$C_n = 1.425{,}76$$
- Plazo: 1 año = $$n = 12$$ meses
- Se busca la tasa mensual $$i$$

## Fórmula

$$
i = \left(\frac{C_n}{C}\right)^{1/n} - 1
$$

**De dónde sale la fórmula de i.** De $$C_n = C \cdot (1+i)^{n}$$ se pasa C dividiendo: $$(1+i)^{n} = \tfrac{C_n}{C}$$. Para sacar el exponente n se toma la raíz n-ésima (elevar a la $$1/n$$), y después se resta 1.

## Resolución paso a paso

**1. Adecuar el plazo.** Se pide una tasa mensual, así que el plazo va en meses: $$n = 12$$.

**2. Calcular.**

$$
1 + i = \left(\frac{1.425{,}76}{1.000}\right)^{1/12} = 1{,}42576^{1/12} = 1{,}03 \quad\Rightarrow\quad i = 0{,}03
$$

## Resultado

La tasa es **3 % mensual** (0,03).

## Comprobación

$$1.000 \cdot 1{,}03^{12} = 1.425{,}76$$ ✓. Coincide con la respuesta de la cátedra (**3 %**) ✓.
