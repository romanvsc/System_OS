# TP 4 — Ejercicio 3: Descuento comercial

**Enunciado de la cátedra** (TP 4, aula virtual — Prof. Jacobacci). Resolución con las fórmulas de la materia.

## Enunciado

¿Cuál será el descuento de un documento de $ 10.000 que vence en 5 meses al 3 % mensual, con descuento comercial?

## Datos

- Valor nominal: $$C_n = 10.000$$
- Tasa de descuento: $$d = 0{,}03$$ mensual (3 %)
- Plazo: $$n = 5$$ meses
- Descuento comercial

## Fórmula

$$
D = C_n \cdot d \cdot n
$$

**Qué es el descuento comercial.** Cuando se cobra un documento antes de que venza, el banco paga menos que su valor nominal $$C_n$$. Esa diferencia es el descuento $$D$$. En el descuento comercial (tasa *adelantada* $$d$$), el descuento se calcula sobre el valor nominal: $$D = C_n \cdot d \cdot n$$. Lo que se cobra hoy es $$V = C_n - D = C_n \cdot (1 - d \cdot n)$$.

## Resolución paso a paso

**1. Revisar unidades.** La tasa es mensual y el plazo está en meses: coinciden.

**2. Calcular el descuento.** Cada mes se descuenta el 3 % del nominal ($$10.000 \cdot 0{,}03 = 300$$), y son 5 meses:

$$
D = 10.000 \cdot 0{,}03 \cdot 5 = 300 \cdot 5 = 1.500
$$

## Resultado

El descuento es **$ 1.500** (se cobran $ 8.500).

## Comprobación

$$1.500 = 15\,\%$$ de 10.000, que es $$5 \cdot 3\,\%$$ ✓. Coincide con la respuesta de la cátedra (**1.500**) ✓.
