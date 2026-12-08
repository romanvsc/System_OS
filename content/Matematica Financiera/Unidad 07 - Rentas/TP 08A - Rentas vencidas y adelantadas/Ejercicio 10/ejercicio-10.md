# TP 8A — Ejercicio 10: Cuota de ahorro (VF adelantada)

**Enunciado de la cátedra** (TP 8A, aula virtual — Prof. Jacobacci). Resolución con las fórmulas de la materia.

## Enunciado

Se necesita alcanzar un fondo de $ 3.000.000 al cabo de 20 meses. Para ello, se realizarán depósitos mensuales adelantados en un banco que reconoce una tasa del 2,8 % mensual. ¿Cuál debe ser el importe de cada cuota de ahorro?

## Datos

- Fondo a reunir: $$A = 3.000.000$$
- Cantidad de depósitos: $$n = 20$$ mensuales, **adelantados**
- Tasa: $$i = 0{,}028$$ mensual (2,8 %)
- Se busca el depósito $$c$$

## Fórmula

$$
c = \frac{A}{1+i} \cdot \frac{i}{(1 + i)^{n} - 1}
$$

**De dónde sale.** El fondo es el valor final de los depósitos adelantados: $$A = c \cdot \dfrac{(1+i)^{n} - 1}{i} \cdot (1+i)$$. Se pasan dividiendo el $$(1+i)$$ y la fracción.

## Resolución paso a paso

**1. Calcular el denominador.**

$$
1{,}028^{20} - 1 = 1{,}737250 - 1 = 0{,}737250
$$

**2. Depósito.**

$$
c = \frac{3.000.000}{1{,}028} \cdot \frac{0{,}028}{0{,}737250} = 2.918.287{,}94 \cdot 0{,}037979 = 110.833{,}60
$$

## Resultado

Cada cuota es de **$ 110.833,60**.

## Comprobación

Se depositan $$20 \cdot 110.833{,}60 = 2.216.672$$; los 783.328 restantes son intereses ✓. El TP solo trae la respuesta del ejercicio 1.
