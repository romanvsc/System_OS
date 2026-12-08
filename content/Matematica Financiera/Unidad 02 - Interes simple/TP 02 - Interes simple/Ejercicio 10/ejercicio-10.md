# TP 2 — Ejercicio 10: Tasa anual de un préstamo

**Enunciado de la cátedra** (TP 2, aula virtual — Prof. Jacobacci). Resolución con las fórmulas de la materia.

## Enunciado

Una persona solicitó un préstamo de $ 17.250 durante 30 días y devolvió $ 17.335,06 al cabo de dicho plazo. Hallar la tasa anual de la operación.

## Datos

- Capital: $$C = 17.250$$
- Monto: $$C_n = 17.335{,}06$$
- Plazo: 30 días
- Se busca la tasa anual $$i$$

## Fórmula

$$
i = \left(\frac{C_n}{C} - 1\right) \cdot \frac{1}{n}
$$

## Resolución paso a paso

**1. De dónde sale la fórmula.** De $$C_n = C \cdot (1 + i \cdot n)$$ se pasa C dividiendo: $$\tfrac{C_n}{C} = 1 + i \cdot n$$. Se resta 1: $$\tfrac{C_n}{C} - 1 = i \cdot n$$. Y se pasa n dividiendo.

**2. Cuánto creció el capital.**

$$
\frac{C_n}{C} - 1 = \frac{17.335{,}06}{17.250} - 1 = 1{,}004931 - 1 = 0{,}004931
$$

En 30 días el capital creció un 0,49 %.

**3. Llevarlo a un año.** Como se quiere una tasa anual, el plazo va en años ($$n = \tfrac{30}{365}$$). Dividir por $$\tfrac{30}{365}$$ es multiplicar por $$\tfrac{365}{30}$$:

$$
i = 0{,}004931 \cdot \frac{365}{30} = 0{,}06
$$

## Resultado

La tasa anual es **0,06** (6 % anual).

## Comprobación

$$17.250 \cdot \left(1 + 0{,}06 \cdot \tfrac{30}{365}\right) = 17.335{,}07$$ ✓ (el centavo es redondeo). Coincide con la respuesta de la cátedra (**0,06**) ✓.
