# TP 4 — Ejercicio 2: Mismo documento con tasa vencida

**Enunciado de la cátedra** (TP 4, aula virtual — Prof. Jacobacci). Resolución con las fórmulas de la materia.

## Enunciado

¿Cuál sería el resultado del ejercicio anterior si la tasa de interés fuera vencida? (Interés simple)

## Datos

- Valor nominal: $$C_n = 10.000$$
- Tasa: $$i = 0{,}30$$ anual **vencida** (30 %), interés simple
- Plazo: 90 días

## Fórmula

$$
C = \frac{C_n}{1 + i \cdot n}
$$

## Resolución paso a paso

**1. Qué cambia con tasa vencida.** La tasa vencida se aplica sobre el capital de hoy, no sobre el valor nominal. Hay que encontrar el $$C$$ que, colocado a interés simple, llega a 10.000 en 90 días. Es el descuento *racional*: se despeja C de $$C_n = C \cdot (1 + i \cdot n)$$.

**2. Factor de capitalización.**

$$
1 + 0{,}30 \cdot \frac{90}{365} = 1 + 0{,}073973 = 1{,}073973
$$

**3. Valor actual.** Se divide el nominal por el factor:

$$
C = \frac{10.000}{1{,}073973} = 9.311{,}22
$$

**4. Por qué da más que en el ejercicio 1.** Con tasa adelantada, el 30 % se aplica sobre 10.000. Con tasa vencida, se aplica sobre 9.311,22, que es menos. Por eso el descuento es menor ($$10.000 - 9.311{,}22 = 688{,}78$$) y se cobra más.

## Resultado

El valor actual es **$ 9.311,22**.

## Comprobación

$$9.311{,}22 \cdot \left(1 + 0{,}30 \cdot \tfrac{90}{365}\right) = 10.000$$ ✓. Coincide con la respuesta de la cátedra (**9.311,22**) ✓.
