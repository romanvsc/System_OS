# TP 3 — Ejercicio 13: Capital inicial (II.9.11)

**Enunciado de la cátedra** (TP 3, aula virtual — Prof. Jacobacci). Resolución con las fórmulas de la materia.

## Enunciado

¿Cuál es el capital que, colocado al 2 % mensual de interés compuesto durante 3 años, permitió retirar un monto de $ 10.199,44?

## Datos

- Monto: $$C_n = 10.199{,}44$$
- Tasa: $$i = 0{,}02$$ mensual (2 %)
- Plazo: 3 años

## Fórmula

$$
C = \frac{C_n}{(1 + i)^{n}}
$$

## Resolución paso a paso

**1. Adecuar el plazo.** La tasa es mensual, así que el plazo va en meses: $$n = 3 \cdot 12 = 36$$ meses.

**2. Actualizar el monto.** Se despeja C de $$C_n = C \cdot (1+i)^{n}$$:

$$
C = \frac{10.199{,}44}{1{,}02^{36}} = \frac{10.199{,}44}{2{,}039887} = 5.000
$$

## Resultado

El capital es **$ 5.000,00**.

## Comprobación

$$5.000 \cdot 1{,}02^{36} = 10.199{,}44$$ ✓. Es el doble del ejercicio 4 (mismo plazo y tasa, monto doble) ✓. Coincide con la respuesta de la cátedra (**5.000**) ✓.
