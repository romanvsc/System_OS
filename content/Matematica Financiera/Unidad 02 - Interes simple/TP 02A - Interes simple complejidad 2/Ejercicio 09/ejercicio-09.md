# TP 2A — Ejercicio 9: Capital repartido en fracciones

**Enunciado de la cátedra** (TP 2A, aula virtual — Prof. Jacobacci). Resolución con las fórmulas de la materia.

## Enunciado

Una persona invierte durante 2 años las 7/12 partes de su capital al 5 % anual de interés simple, y el resto al 4,5 % anual por el mismo lapso. La diferencia entre los intereses producidos es de $ 750. ¿Cuál es el capital?

## Datos

- $$\tfrac{7}{12}$$ del capital al 5 % anual
- El resto, $$\tfrac{5}{12}$$ del capital, al 4,5 % anual
- Plazo: $$n = 2$$ años
- La primera parte gana $ 750 más de interés que la segunda

## Fórmula

$$
I = C \cdot i \cdot n \qquad\qquad C_n = C \cdot (1 + i \cdot n)
$$

## Resolución paso a paso

**1. Las dos partes del capital.** Si el capital es $$C$$, una parte es $$\tfrac{7}{12}C$$. El resto es $$1 - \tfrac{7}{12} = \tfrac{5}{12}$$ de C.

**2. Interés de cada parte.** Con $$I = C \cdot i \cdot n$$:

$$
I_1 = \frac{7}{12}\,C \cdot 0{,}05 \cdot 2 = 0{,}058333\,C
$$

$$
I_2 = \frac{5}{12}\,C \cdot 0{,}045 \cdot 2 = 0{,}0375\,C
$$

**3. La diferencia es 750.**

$$
I_1 - I_2 = 0{,}058333\,C - 0{,}0375\,C = 0{,}020833\,C = 750
$$

**4. Despejar C.**

$$
C = \frac{750}{0{,}020833} = 36.000
$$

(0,020833 es $$\tfrac{1}{48}$$, así que también es $$750 \cdot 48 = 36.000$$.)

## Resultado

El capital es **$ 36.000,00**.

## Comprobación

Las partes son $$36.000 \cdot \tfrac{7}{12} = 21.000$$ y $$36.000 \cdot \tfrac{5}{12} = 15.000$$. Sus intereses: $$21.000 \cdot 0{,}05 \cdot 2 = 2.100$$ y $$15.000 \cdot 0{,}045 \cdot 2 = 1.350$$. La diferencia es $$2.100 - 1.350 = 750$$ ✓.

Coincide con la respuesta de la cátedra (**36.000**) ✓.
