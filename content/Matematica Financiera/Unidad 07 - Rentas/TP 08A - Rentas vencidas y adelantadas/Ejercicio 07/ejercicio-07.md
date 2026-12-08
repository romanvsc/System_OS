# TP 8A — Ejercicio 7: Liquidar un alquiler (VA adelantada)

**Enunciado de la cátedra** (TP 8A, aula virtual — Prof. Jacobacci). Resolución con las fórmulas de la materia.

## Enunciado

Un contrato de alquiler estipula el pago de $ 120.000 por mes de forma anticipada durante 6 meses. Si se quiere liquidar la totalidad del contrato el primer día utilizando una tasa del 4 % mensual, ¿cuánto se debe pagar?

## Datos

- Cuota: $$c = 120.000$$, mensual, **anticipada** (adelantada)
- Cantidad de cuotas: $$n = 6$$
- Tasa: $$i = 0{,}04$$ mensual (4 %)
- Se busca cuánto pagar el primer día: el valor actual $$V$$

## Fórmula

$$
V = c \cdot \frac{1 - v^{n}}{i} \cdot (1 + i)
$$

**Recordatorio.** $$V$$ es lo que valen hoy todas las cuotas juntas y $$A$$ lo que valen al final. $$v^{n} = \dfrac{1}{(1+i)^{n}}$$. En una renta **vencida** las cuotas van al final de cada período; en una **adelantada**, al principio, y por eso sus fórmulas llevan un $$(1+i)$$ de más.

## Resolución paso a paso

**1. Qué tipo de renta es.** Las cuotas se pagan al principio de cada mes y se quiere pagar todo el primer día: valor actual de una renta adelantada. La primera cuota ya está en el día 1, así que no se descuenta.

**2. Factor vencido.**

$$
\frac{1 - 1{,}04^{-6}}{0{,}04} = \frac{1 - 0{,}790315}{0{,}04} = 5{,}242137
$$

**3. Pasar a adelantada y multiplicar por la cuota.**

$$
V = 120.000 \cdot 5{,}242137 \cdot 1{,}04 = 654.218{,}68
$$

## Resultado

Se deben pagar **$ 654.218,68**.

## Comprobación

Las 6 cuotas suman 720.000. Pagando todo junto el primer día, se ahorran 65.781 de intereses ✓. El TP solo trae la respuesta del ejercicio 1.
