# TP 4 — Ejercicio 1: Valor actual con descuento comercial

**Enunciado de la cátedra** (TP 4, aula virtual — Prof. Jacobacci). Resolución con las fórmulas de la materia.

## Enunciado

Un documento de $ 10.000 se descuenta 90 días antes de vencer al 30 % de interés anual adelantado. Calcular el valor actual del documento empleando descuento comercial.

## Datos

- Valor nominal: $$C_n = 10.000$$
- Tasa de descuento: $$d = 0{,}30$$ anual adelantada (30 %)
- Plazo: 90 días antes del vencimiento
- Descuento comercial (régimen simple)

## Fórmula

$$
V = C_n \cdot (1 - d \cdot n)
$$

**Qué es el descuento comercial.** Cuando se cobra un documento antes de que venza, el banco paga menos que su valor nominal $$C_n$$. Esa diferencia es el descuento $$D$$. En el descuento comercial (tasa *adelantada* $$d$$), el descuento se calcula sobre el valor nominal: $$D = C_n \cdot d \cdot n$$. Lo que se cobra hoy es $$V = C_n - D = C_n \cdot (1 - d \cdot n)$$.

## Resolución paso a paso

**1. **Plazo en la unidad de la tasa.** La tasa es anual y el plazo está en días, así que $$n = \tfrac{90}{365}$$ años.**

**2. Factor de actualización.** Dice qué parte del valor nominal se cobra hoy:

$$
1 - 0{,}30 \cdot \frac{90}{365} = 1 - 0{,}073973 = 0{,}926027
$$

Se cobra el 92,6 % del documento.

**3. Valor actual.**

$$
V = 10.000 \cdot 0{,}926027 = 9.260{,}27
$$

**4. Descuento.**

$$
D = 10.000 - 9.260{,}27 = 739{,}73
$$

## Resultado

El valor actual es **$ 9.260,27** (descuento de $ 739,73).

## Comprobación

$$D = 10.000 \cdot 0{,}30 \cdot \tfrac{90}{365} = 739{,}73$$ y $$10.000 - 739{,}73 = 9.260{,}27$$ ✓. Coincide con la respuesta de la cátedra (**9.260,27**) ✓.
