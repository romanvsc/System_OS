# TP 3 — Ejercicio 12: Población de Alberdi (II.9.10)

**Enunciado de la cátedra** (TP 3, aula virtual — Prof. Jacobacci). Resolución con las fórmulas de la materia.

## Enunciado

En el siglo XIX, Juan Bautista Alberdi dijo que la Argentina iba a poder considerarse un país "en serio" cuando alcanzara los 100.000.000 de habitantes. Si en el censo de 2001 la población resultó ser de 36.200.000, ¿en qué año se alcanzará la cifra señalada por el prócer si el crecimiento anual de la población es del 1,05 % anual?

## Datos

- Población en 2001: $$C = 36.200.000$$
- Población buscada: $$C_n = 100.000.000$$
- Crecimiento: $$i = 0{,}0105$$ anual (1,05 %)
- Se busca el año

## Fórmula

$$
n = \frac{\log C_n - \log C}{\log(1 + i)}
$$

## Resolución paso a paso

**1. La idea.** La población crece un porcentaje fijo por año, igual que un capital a interés compuesto. Primero se calcula cuántos años hacen falta y después se suman a 2001.

**2. Calcular n.**

$$
n = \frac{\log 100.000.000 - \log 36.200.000}{\log 1{,}0105} = \frac{8 - 7{,}558709}{0{,}004536} = \frac{0{,}441291}{0{,}004536} = 97{,}28 \text{ años}
$$

**3. Pasar a año calendario.**

$$
2001 + 97{,}28 = 2098{,}28
$$

La cifra se alcanza durante el año 2098.

## Resultado

Se alcanza en el año **2098**.

## Comprobación

Con 97 años la población todavía no llega ($$36{,}2 \cdot 1{,}0105^{97} = 99{,}7$$ millones). Con 98 años ya la pasa ($$100{,}8$$ millones) ✓. Coincide con la respuesta de la cátedra (**2098**) ✓.
