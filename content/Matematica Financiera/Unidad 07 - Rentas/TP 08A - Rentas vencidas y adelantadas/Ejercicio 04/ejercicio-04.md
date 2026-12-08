# TP 8A — Ejercicio 4: Depósito para formar un capital (vencida)

**Enunciado de la cátedra** (TP 8A, aula virtual — Prof. Jacobacci). Resolución con las fórmulas de la materia.

## Enunciado

Se desea constituir un capital de $ 1.500.000 en un plazo de 10 meses mediante depósitos mensuales vencidos. Si la entidad financiera paga una tasa del 3 % mensual, ¿cuánto se debe depositar cada mes?

## Datos

- Capital a reunir: $$A = 1.500.000$$
- Cantidad de depósitos: $$n = 10$$ mensuales, vencidos
- Tasa: $$i = 0{,}03$$ mensual (3 %)
- Se busca el depósito $$c$$

## Fórmula

$$
c = A \cdot \frac{i}{(1 + i)^{n} - 1}
$$

**De dónde sale.** El capital a reunir es el valor final de los depósitos: $$A = c \cdot \dfrac{(1+i)^{n} - 1}{i}$$. Se pasa la fracción dividiendo.

## Resolución paso a paso

**1. Calcular el denominador.**

$$
1{,}03^{10} - 1 = 1{,}343916 - 1 = 0{,}343916
$$

**2. Depósito.** El numerador es $$1.500.000 \cdot 0{,}03 = 45.000$$:

$$
c = \frac{45.000}{0{,}343916} = 130.845{,}76
$$

## Resultado

Hay que depositar **$ 130.845,76** por mes.

## Comprobación

Se depositan $$10 \cdot 130.845{,}76 = 1.308.458$$; los 191.542 restantes los ponen los intereses ✓. El TP solo trae la respuesta del ejercicio 1.
