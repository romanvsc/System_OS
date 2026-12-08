# TP 8A — Ejercicio 1: Valor de contado (VA vencida)

**Enunciado de la cátedra** (TP 8A, aula virtual — Prof. Jacobacci). Resolución con las fórmulas de la materia.

## Enunciado

Una persona compra un artículo financiado en 12 cuotas mensuales vencidas de $ 45.000 cada una. Si la tasa de interés aplicada es del 3 % mensual, ¿cuál es el valor de contado (valor actual) del artículo?

## Datos

- Cuota: $$c = 45.000$$, mensual, vencida
- Cantidad de cuotas: $$n = 12$$
- Tasa: $$i = 0{,}03$$ mensual (3 %)
- Se busca el valor de contado: el valor actual $$V$$

## Fórmula

$$
V = c \cdot \frac{1 - v^{n}}{i}
$$

**Recordatorio.** $$V$$ es lo que valen hoy todas las cuotas juntas y $$A$$ lo que valen al final. $$v^{n} = \dfrac{1}{(1+i)^{n}}$$. En una renta **vencida** las cuotas van al final de cada período; en una **adelantada**, al principio, y por eso sus fórmulas llevan un $$(1+i)$$ de más.

## Resolución paso a paso

**1. Qué tipo de renta es.** Se pregunta cuánto valen hoy 12 cuotas vencidas: es el valor actual de una renta vencida. El precio de contado es lo que valen hoy las cuotas.

**2. Factor de la renta.** Es lo que valen hoy 12 cuotas de $ 1:

$$
\frac{1 - 1{,}03^{-12}}{0{,}03} = \frac{1 - 0{,}701380}{0{,}03} = 9{,}954004
$$

**3. Multiplicar por la cuota.**

$$
V = 45.000 \cdot 9{,}954004 = 447.930{,}18
$$

## Resultado

El valor de contado es **$ 447.930,18**.

## Comprobación

En cuotas se pagan $$12 \cdot 45.000 = 540.000$$; los 92.070 de diferencia son el interés de financiarse ✓. Coincide con la respuesta de la cátedra (**447.930,18**) ✓.
