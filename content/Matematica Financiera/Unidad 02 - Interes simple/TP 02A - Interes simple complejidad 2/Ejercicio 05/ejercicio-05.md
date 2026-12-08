# TP 2A — Ejercicio 5: Dos colocaciones con fechas

**Enunciado de la cátedra** (TP 2A, aula virtual — Prof. Jacobacci). Resolución con las fórmulas de la materia.

## Enunciado

Calcular el monto total que se retiró luego de efectuar dos colocaciones a plazo fijo con vencimiento el 30/11, efectuadas el día 14/5 la primera (a una tasa nominal anual del 25 %) y el día 18/6 la segunda (a una tasa nominal anual del 27 %). Los importes respectivos de ambas colocaciones fueron $ 10.000 y $ 5.000.

## Datos

- Colocación 1: $ 10.000 del 14/5 al 30/11, TNA 25 %
- Colocación 2: $ 5.000 del 18/6 al 30/11, TNA 27 %
- Año de 365 días

## Fórmula

$$
I = C \cdot i \cdot n \qquad\qquad C_n = C \cdot (1 + i \cdot n)
$$

## Resolución paso a paso

**1. Contar los días de cada colocación.** Se cuenta el día del vencimiento y no el del depósito.

- Del 14/5 al 30/11: quedan 17 días de mayo (31 − 14), más junio 30, julio 31, agosto 31, septiembre 30, octubre 31 y noviembre 30, que suman **200 días**.
- Del 18/6 al 30/11: quedan 12 días de junio (30 − 18), más julio 31, agosto 31, septiembre 30, octubre 31 y noviembre 30, que suman **165 días**.

**2. Monto de la primera colocación.** Con $$C_n = C \cdot (1 + i \cdot n)$$ y el plazo en años (días / 365):

$$
C_{n1} = 10.000 \cdot \left(1 + 0{,}25 \cdot \frac{200}{365}\right) = 10.000 \cdot 1{,}1369863 = 11.369{,}86
$$

**3. Monto de la segunda colocación.**

$$
C_{n2} = 5.000 \cdot \left(1 + 0{,}27 \cdot \frac{165}{365}\right) = 5.000 \cdot 1{,}1220548 = 5.610{,}27
$$

**4. Monto total.** Las dos vencen el mismo día, así que se suman:

$$
11.369{,}86 + 5.610{,}27 = 16.980{,}13
$$

## Resultado

Se retiraron **$ 16.980,13**.

## Comprobación

Los intereses son $$11.369{,}86 - 10.000 = 1.369{,}86$$ y $$5.610{,}27 - 5.000 = 610{,}27$$. Son razonables: la primera colocación tiene más capital y más días, aunque su tasa es menor.

Coincide con la respuesta de la cátedra (**16.980,13**) ✓. Sin redondear los montos parciales da 16.980,14.
