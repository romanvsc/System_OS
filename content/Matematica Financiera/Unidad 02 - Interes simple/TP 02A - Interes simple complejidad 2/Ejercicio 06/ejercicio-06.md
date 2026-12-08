# TP 2A — Ejercicio 6: Capital y monto con dos condiciones

**Enunciado de la cátedra** (TP 2A, aula virtual — Prof. Jacobacci). Resolución con las fórmulas de la materia.

## Enunciado

Un capital colocado al 24 % anual durante 1,5 años produce determinado monto. Si el capital fuese superior en $ 15.200 y se colocase durante un año al 20 % anual, se obtendría un monto igual al doble del monto anterior. Calcular el capital y el monto de la primera operación.

## Datos

- Operación 1: capital $$C$$ al 24 % anual durante 1,5 años
- Operación 2: capital $$C + 15.200$$ al 20 % anual durante 1 año
- El monto de la operación 2 es el doble del monto de la operación 1

## Fórmula

$$
I = C \cdot i \cdot n \qquad\qquad C_n = C \cdot (1 + i \cdot n)
$$

## Resolución paso a paso

**1. Monto de la operación 1.** No conocemos C, así que queda expresado con la letra:

$$
C_{n1} = C \cdot (1 + 0{,}24 \cdot 1{,}5) = C \cdot 1{,}36 = 1{,}36\,C
$$

**2. Monto de la operación 2.**

$$
C_{n2} = (C + 15.200) \cdot (1 + 0{,}20 \cdot 1) = (C + 15.200) \cdot 1{,}2 = 1{,}2\,C + 18.240
$$

**3. Plantear la condición.** El monto 2 es el doble del monto 1:

$$
1{,}2\,C + 18.240 = 2 \cdot 1{,}36\,C = 2{,}72\,C
$$

**4. Despejar C.** Se pasan las C a un mismo lado:

$$
18.240 = 2{,}72\,C - 1{,}2\,C = 1{,}52\,C \quad\Rightarrow\quad C = \frac{18.240}{1{,}52} = 12.000
$$

**5. Monto de la operación 1.**

$$
C_{n1} = 1{,}36 \cdot 12.000 = 16.320
$$

## Resultado

Capital **$ 12.000,00**; monto **$ 16.320,00**.

## Comprobación

Operación 2: $$(12.000 + 15.200) \cdot 1{,}2 = 27.200 \cdot 1{,}2 = 32.640$$. Es el doble de 16.320 ($$2 \cdot 16.320 = 32.640$$) ✓.

Coincide con la respuesta de la cátedra (**12.000 y 16.320**) ✓.
