# TP 8A — Ejercicio 3: Cuota de un préstamo (vencida)

**Enunciado de la cátedra** (TP 8A, aula virtual — Prof. Jacobacci). Resolución con las fórmulas de la materia.

## Enunciado

Se solicita un préstamo de $ 800.000 a pagar en 18 meses mediante cuotas mensuales vencidas. Si la tasa pactada es del 4 % mensual, ¿cuál es el valor de cada cuota?

## Datos

- Préstamo: $$V = 800.000$$
- Cantidad de cuotas: $$n = 18$$ mensuales, vencidas
- Tasa: $$i = 0{,}04$$ mensual (4 %)
- Se busca la cuota $$c$$

## Fórmula

$$
c = V \cdot \frac{i}{1 - v^{n}}
$$

**De dónde sale.** El préstamo es el valor actual de las cuotas: $$V = c \cdot \dfrac{1 - v^{n}}{i}$$. Se pasa la fracción dividiendo (multiplicando por su inversa).

## Resolución paso a paso

**1. Calcular $$v^{n}$$.**

$$
v^{18} = 1{,}04^{-18} = 0{,}493628 \qquad\qquad 1 - v^{18} = 0{,}506372
$$

**2. Cuota.** El numerador es $$800.000 \cdot 0{,}04 = 32.000$$:

$$
c = \frac{32.000}{0{,}506372} = 63.194{,}66
$$

## Resultado

La cuota es de **$ 63.194,66**.

## Comprobación

El valor actual de las 18 cuotas es $$63.194{,}66 \cdot \tfrac{0{,}506372}{0{,}04} = 800.000$$ ✓. El TP solo trae la respuesta del ejercicio 1.
