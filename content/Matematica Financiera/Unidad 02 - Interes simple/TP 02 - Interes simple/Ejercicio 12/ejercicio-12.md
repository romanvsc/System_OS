# TP 2 — Ejercicio 12: Tasa de un empeño

**Enunciado de la cátedra** (TP 2, aula virtual — Prof. Jacobacci). Resolución con las fórmulas de la materia.

## Enunciado

Una persona empeñó un reloj en $ 715. Al cabo de 50 días lo rescató, pagando $ 762,01. Determinar la tasa anual de interés.

## Datos

- Capital: $$C = 715$$
- Monto: $$C_n = 762{,}01$$
- Plazo: 50 días
- Se busca la tasa anual $$i$$

## Fórmula

$$
i = \left(\frac{C_n}{C} - 1\right) \cdot \frac{1}{n}
$$

## Resolución paso a paso

**1. De dónde sale la fórmula.** De $$C_n = C \cdot (1 + i \cdot n)$$ se pasa C dividiendo: $$\tfrac{C_n}{C} = 1 + i \cdot n$$. Se resta 1: $$\tfrac{C_n}{C} - 1 = i \cdot n$$. Y se pasa n dividiendo.

**2. Cuánto creció el capital.**

$$
\frac{C_n}{C} - 1 = \frac{762{,}01}{715} - 1 = 1{,}065748 - 1 = 0{,}065748
$$

En 50 días el capital creció un 6,57 %.

**3. Llevarlo a un año.** Como se quiere una tasa anual, el plazo va en años ($$n = \tfrac{50}{365}$$). Dividir por $$\tfrac{50}{365}$$ es multiplicar por $$\tfrac{365}{50}$$:

$$
i = 0{,}065748 \cdot \frac{365}{50} = 0{,}48
$$

## Resultado

La tasa anual es **0,48** (48 % anual).

## Comprobación

$$715 \cdot \left(1 + 0{,}48 \cdot \tfrac{50}{365}\right) = 762{,}01$$ ✓. Coincide con la respuesta de la cátedra (**0,48**) ✓.
