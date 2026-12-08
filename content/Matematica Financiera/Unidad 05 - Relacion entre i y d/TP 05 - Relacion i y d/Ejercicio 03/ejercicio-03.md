# TP 5 — Ejercicio 3: Costo de un pagaré descontado (IV.4.1)

**Enunciado de la cátedra** (TP 5, aula virtual — Prof. Jacobacci). Resolución con las fórmulas de la materia.

## Enunciado

Un pagaré de $ 8.000 se descuenta 45 días antes de su vencimiento a una tasa de descuento del 58,4 % anual. Se desea saber cuál es el costo del dinero tomado expresado como tasa anual de interés simple.

## Datos

- Valor nominal del pagaré: $$C_n = 8.000$$
- Tasa de descuento: $$d = 0{,}584$$ anual (58,4 %)
- Plazo: 45 días
- Se busca la tasa de interés simple equivalente (el "costo del dinero")

## Fórmula

$$
i = \frac{d}{1 - d \cdot n}
$$

## Resolución paso a paso

**1. La idea.** El que descuenta el pagaré recibe hoy menos de 8.000 y a los 45 días "devuelve" 8.000. El costo real se mide sobre lo que recibió, no sobre el nominal. Por eso se busca la tasa de interés i equivalente a la d.

**2. Plazo en años.**

$$
n = \frac{45}{365} = 0{,}123288
$$

**3. Pasar de d a i.** Con la relación del régimen simple (ejercicio 1):

$$
i = \frac{0{,}584}{1 - 0{,}584 \cdot 0{,}123288} = \frac{0{,}584}{1 - 0{,}072} = \frac{0{,}584}{0{,}928} = 0{,}6293
$$

## Resultado

El costo es **62,93 % anual** de interés simple.

## Comprobación

Con importes:

- Descuento: $$8.000 \cdot 0{,}584 \cdot \tfrac{45}{365} = 576$$. Se reciben $$V = 8.000 - 576 = 7.424$$.
- Tasa de interés que hace que 7.424 se vuelvan 8.000 en 45 días: $$\tfrac{576}{7.424 \cdot 45/365} = 0{,}6293$$ ✓.

Coincide con la respuesta de la cátedra (**62,93 %**) ✓.
