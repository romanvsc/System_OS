# TP 2A — Ejercicio 1: Monto con un retiro intermedio

**Enunciado de la cátedra** (TP 2A, aula virtual — Prof. Jacobacci). Resolución con las fórmulas de la materia.

## Enunciado

En un régimen simple de interés, se depositó un capital de $ 10.000 al 5 % mensual por un año. Se desea saber el monto o valor final de la operación, y también qué monto obtendría el inversor si a los seis meses retirara $ 500.

## Datos

- Capital: $$C = 10.000$$
- Tasa: $$i = 0{,}05$$ mensual (5 %)
- Plazo: $$n = 12$$ meses (un año)
- Retiro de $ 500 en el mes 6

## Fórmula

$$
I = C \cdot i \cdot n \qquad\qquad C_n = C \cdot (1 + i \cdot n)
$$

## Resolución paso a paso

**1. Monto sin retiro.** Con interés simple, el monto es el capital multiplicado por $$(1 + i \cdot n)$$:

$$
C_n = 10.000 \cdot (1 + 0{,}05 \cdot 12) = 10.000 \cdot 1{,}6 = 16.000
$$

**2. Cuánto pesa el retiro al final del año.** Si en el mes 6 saca $ 500, esos $ 500 dejan de ganar interés durante los 6 meses que faltan. Al final del año no le faltan solo $ 500: le faltan los $ 500 más el interés que habrían ganado.

$$
500 \cdot (1 + 0{,}05 \cdot 6) = 500 \cdot 1{,}3 = 650
$$

**3. Monto con retiro.** Al monto sin retiro se le resta lo que el retiro vale en el mes 12:

$$
16.000 - 650 = 15.350
$$

## Resultado

Monto sin retiro **$ 16.000,00**; con el retiro, **$ 15.350,00**.

## Comprobación

Se puede seguir la cuenta mes a mes.

- En los primeros 6 meses los $ 10.000 ganan $$10.000 \cdot 0{,}05 \cdot 6 = 3.000$$.
- Después del retiro quedan $ 9.500, que en los 6 meses siguientes ganan $$9.500 \cdot 0{,}05 \cdot 6 = 2.850$$.
- Al final tiene $$9.500 + 3.000 + 2.850 = 15.350$$ ✓.

Coincide con la respuesta de la cátedra (**16.000 y 15.350**) ✓.
