# TP 8A — Ejercicio 9: Cuota de una maquinaria (adelantada)

**Enunciado de la cátedra** (TP 8A, aula virtual — Prof. Jacobacci). Resolución con las fórmulas de la materia.

## Enunciado

Para financiar la compra de una maquinaria cuyo valor de contado es de $ 2.000.000, se acuerdan 15 pagos mensuales adelantados. Si la tasa de interés aplicada es del 4,5 % mensual, ¿a cuánto ascenderá cada cuota?

## Datos

- Valor de contado: $$V = 2.000.000$$
- Cantidad de cuotas: $$n = 15$$ mensuales, **adelantadas**
- Tasa: $$i = 0{,}045$$ mensual (4,5 %)
- Se busca la cuota $$c$$

## Fórmula

$$
c = \frac{V}{1+i} \cdot \frac{i}{1 - v^{n}}
$$

**De dónde sale.** El valor de contado es el valor actual de las cuotas adelantadas: $$V = c \cdot \dfrac{1 - v^{n}}{i} \cdot (1+i)$$. Se pasan dividiendo el $$(1+i)$$ y la fracción.

## Resolución paso a paso

**1. Calcular $$v^{n}$$.**

$$
v^{15} = 1{,}045^{-15} = 0{,}516720 \qquad\qquad 1 - v^{15} = 0{,}483280
$$

**2. Cuota.**

$$
c = \frac{2.000.000}{1{,}045} \cdot \frac{0{,}045}{0{,}483280} = 1.913.875{,}60 \cdot 0{,}093114 = 178.208{,}25
$$

## Resultado

Cada cuota es de **$ 178.208,25**.

## Comprobación

Con cuotas vencidas sería $$2.000.000 \cdot \tfrac{0{,}045}{0{,}483280} = 186.227{,}62$$. La adelantada es menor porque cada cuota se paga un mes antes: $$186.227{,}62 / 1{,}045 = 178.208{,}25$$ ✓. El TP solo trae la respuesta del ejercicio 1.
