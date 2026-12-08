# TP 3 — Ejercicio 4: Capital inicial (II.9.2)

**Enunciado de la cátedra** (TP 3, aula virtual — Prof. Jacobacci). Resolución con las fórmulas de la materia.

## Enunciado

¿Cuál es el capital que, colocado al 2 % mensual de interés compuesto durante 3 años (36 meses), permitió retirar un monto de $ 5.099,72?

## Datos

- Monto: $$C_n = 5.099{,}72$$
- Tasa: $$i = 0{,}02$$ mensual (2 %)
- Plazo: 3 años = $$n = 36$$ meses

## Fórmula

$$
C = \frac{C_n}{(1 + i)^{n}}
$$

## Resolución paso a paso

**1. Adecuar el plazo.** La tasa es mensual, así que el plazo va en meses: 3 años son 36 meses.

**2. Despejar C.** De $$C_n = C \cdot (1+i)^{n}$$, el factor pasa dividiendo. Esto se llama *actualizar*: traer un monto futuro a hoy.

$$
C = \frac{5.099{,}72}{1{,}02^{36}} = \frac{5.099{,}72}{2{,}039887} = 2.500
$$

Dividir por 2,039887 es lo mismo que multiplicar por su inverso, 0,490223 (el *factor de actualización*).

## Resultado

El capital es **$ 2.500,00**.

## Comprobación

$$2.500 \cdot 1{,}02^{36} = 5.099{,}72$$ ✓. Coincide con la respuesta de la cátedra (**2.500**) ✓.
