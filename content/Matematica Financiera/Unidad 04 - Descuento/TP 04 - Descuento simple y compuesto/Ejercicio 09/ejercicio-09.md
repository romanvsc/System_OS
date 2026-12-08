# TP 4 — Ejercicio 9: Valor actual con descuento compuesto

**Enunciado de la cátedra** (TP 4, aula virtual — Prof. Jacobacci). Resolución con las fórmulas de la materia.

## Enunciado

Calcular el valor actual de un documento de $ 3.000, descontado por el régimen compuesto 2 meses antes de su vencimiento, al 3 % adelantado mensual.

## Datos

- Valor nominal: $$C_n = 3.000$$
- Tasa de descuento: $$d = 0{,}03$$ mensual adelantada (3 %)
- Plazo: $$n = 2$$ meses
- Régimen compuesto

## Fórmula

$$
V = C_n \cdot (1 - d)^{n}
$$

## Resolución paso a paso

**1. La idea.** En el descuento compuesto, cada mes se descuenta el 3 % del valor que queda, no del nominal. Por eso, cada mes el valor se multiplica por $$1 - 0{,}03 = 0{,}97$$.

**2. Calcular.**

$$
V = 3.000 \cdot 0{,}97^{2} = 3.000 \cdot 0{,}9409 = 2.822{,}70
$$

## Resultado

El valor actual es **$ 2.822,70**.

## Comprobación

Mes a mes: en el primer mes se descuentan $$3.000 \cdot 0{,}03 = 90$$ y quedan 2.910. En el segundo, $$2.910 \cdot 0{,}03 = 87{,}30$$ y quedan $$2.822{,}70$$ ✓. Coincide con la respuesta de la cátedra (**2.822,70**) ✓.
