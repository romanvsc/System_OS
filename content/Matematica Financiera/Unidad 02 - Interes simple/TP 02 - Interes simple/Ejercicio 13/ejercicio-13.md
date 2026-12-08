# TP 2 — Ejercicio 13: Tasa nominal anual

**Enunciado de la cátedra** (TP 2, aula virtual — Prof. Jacobacci). Resolución con las fórmulas de la materia.

## Enunciado

Una inversión de $ 9.750, colocada durante 60 días, genera un monto de $ 9.845,36. Calcular la tasa nominal anual.

## Datos

- Capital: $$C = 9.750$$
- Monto: $$C_n = 9.845{,}36$$
- Plazo: 60 días
- Se busca la tasa anual $$i$$

## Fórmula

$$
i = \left(\frac{C_n}{C} - 1\right) \cdot \frac{1}{n}
$$

## Resolución paso a paso

**1. De dónde sale la fórmula.** De $$C_n = C \cdot (1 + i \cdot n)$$ se pasa C dividiendo: $$\tfrac{C_n}{C} = 1 + i \cdot n$$. Se resta 1: $$\tfrac{C_n}{C} - 1 = i \cdot n$$. Y se pasa n dividiendo.

**2. Cuánto creció el capital.**

$$
\frac{C_n}{C} - 1 = \frac{9.845{,}36}{9.750} - 1 = 1{,}009781 - 1 = 0{,}009781
$$

En 60 días el capital creció un 0,98 %.

**3. Llevarlo a un año.** Como se quiere una tasa anual, el plazo va en años ($$n = \tfrac{60}{365}$$). Dividir por $$\tfrac{60}{365}$$ es multiplicar por $$\tfrac{365}{60}$$:

$$
i = 0{,}009781 \cdot \frac{365}{60} = 0{,}0595
$$

## Resultado

La tasa nominal anual es **0,0595** (5,95 %).

## Comprobación

$$9.750 \cdot \left(1 + 0{,}0595 \cdot \tfrac{60}{365}\right) = 9.845{,}36$$ ✓. Coincide con la respuesta de la cátedra (**0,0595**) ✓.
