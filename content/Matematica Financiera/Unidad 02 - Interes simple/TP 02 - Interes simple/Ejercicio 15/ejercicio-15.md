# TP 2 — Ejercicio 15: Rendimiento anual

**Enunciado de la cátedra** (TP 2, aula virtual — Prof. Jacobacci). Resolución con las fórmulas de la materia.

## Enunciado

Una persona invierte $ 24.700 y recibirá a los 180 días $ 25.430,85. Desea saber cuál es el rendimiento anual de su inversión.

## Datos

- Capital: $$C = 24.700$$
- Monto: $$C_n = 25.430{,}85$$
- Plazo: 180 días
- Se busca la tasa anual $$i$$

## Fórmula

$$
i = \left(\frac{C_n}{C} - 1\right) \cdot \frac{1}{n}
$$

## Resolución paso a paso

**1. De dónde sale la fórmula.** De $$C_n = C \cdot (1 + i \cdot n)$$ se pasa C dividiendo: $$\tfrac{C_n}{C} = 1 + i \cdot n$$. Se resta 1: $$\tfrac{C_n}{C} - 1 = i \cdot n$$. Y se pasa n dividiendo.

**2. Cuánto creció el capital.**

$$
\frac{C_n}{C} - 1 = \frac{25.430{,}85}{24.700} - 1 = 1{,}029589 - 1 = 0{,}029589
$$

En 180 días el capital creció un 2,96 %.

**3. Llevarlo a un año.** Como se quiere una tasa anual, el plazo va en años ($$n = \tfrac{180}{365}$$). Dividir por $$\tfrac{180}{365}$$ es multiplicar por $$\tfrac{365}{180}$$:

$$
i = 0{,}029589 \cdot \frac{365}{180} = 0{,}06
$$

## Resultado

El rendimiento es **0,06 anual** (6 %).

## Comprobación

$$24.700 \cdot \left(1 + 0{,}06 \cdot \tfrac{180}{365}\right) = 25.430{,}85$$ ✓. Coincide con la respuesta de la cátedra (**0,06**) ✓.
