# TP 6B — Ejercicio 7: G) Pago único en agosto (interés compuesto)

**Enunciado de la cátedra** (TP 6B, aula virtual — Prof. Jacobacci). Resolución con las fórmulas de la materia.

## Enunciado

Se desea sustituir el pago de cuatro capitales de $ 2.800, $ 1.500, $ 3.160 y $ 2.800, con vencimiento los meses de mayo, junio, julio y septiembre por un único capital con vencimiento en agosto. ¿Cuál será el valor de ese pago único, si se aplica una tasa del 5 % anual? Calcular usando interés compuesto.

## Datos

- Mismos datos que el ejercicio A (ejercicio 1): $ 2.800 (mayo), $ 1.500 (junio), $ 3.160 (julio) y $ 2.800 (septiembre)
- Pago nuevo: $$X$$ en agosto; tasa 5 % anual; interés compuesto

## Fórmula

$$
C_n = C \cdot (1 + i)^{n}
$$

## Resolución paso a paso

**1. Es la parte compuesta del ejercicio 1.** Fecha focal: agosto. Un plazo de k meses es $$\tfrac{k}{12}$$ años.

**2. Llevar cada pago a agosto.** Lo que vence antes se multiplica por $$1{,}05^{k/12}$$. Septiembre, que vence después, por $$1{,}05^{-1/12}$$ (equivale a dividir).

|Capital|Cálculo|Valor en agosto|
|---|---|---|
|2.800,00 (mayo)|$$2.800{,}00 \cdot 1{,}05^{3/12}$$|2.834,36|
|1.500,00 (junio)|$$1.500{,}00 \cdot 1{,}05^{2/12}$$|1.512,25|
|3.160,00 (julio)|$$3.160{,}00 \cdot 1{,}05^{1/12}$$|3.172,87|
|2.800,00 (septiembre)|$$2.800{,}00 \cdot 1{,}05^{-1/12}$$|2.788,64|

**3. Sumar.**

$$
X = 2.834{,}36 + 1.512{,}25 + 3.172{,}87 + 2.788{,}64 = 10.308{,}12
$$

## Resultado

El pago único es de **$ 10.308,12**.

## Comprobación

Da lo mismo que la parte compuesta del ejercicio 1 ✓. El TP no trae respuestas de la cátedra.
