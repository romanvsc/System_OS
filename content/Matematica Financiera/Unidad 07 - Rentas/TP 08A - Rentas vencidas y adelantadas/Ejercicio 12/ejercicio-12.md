# TP 8A — Ejercicio 12: Cantidad de aportes (VF adelantada)

**Enunciado de la cátedra** (TP 8A, aula virtual — Prof. Jacobacci). Resolución con las fórmulas de la materia.

## Enunciado

Se planea reunir un valor final de $ 850.000 mediante aportes mensuales adelantados de $ 45.000. Si la tasa de interés del mercado es del 3,2 % mensual, ¿cuántos meses se requerirán para lograr la meta?

## Datos

- Valor final buscado: $$A = 850.000$$
- Aporte: $$c = 45.000$$, mensual, **adelantado**
- Tasa: $$i = 0{,}032$$ mensual (3,2 %)
- Se busca la cantidad de aportes $$n$$

## Fórmula

$$
n = \frac{\log\left(\frac{A \cdot i}{c \cdot (1+i)} + 1\right)}{\log(1 + i)}
$$

**De dónde sale.** De $$A = c \cdot \dfrac{(1+i)^{n} - 1}{i} \cdot (1+i)$$ se despeja $$(1+i)^{n} = \tfrac{A \cdot i}{c \cdot (1+i)} + 1$$, y se aplica logaritmo.

## Resolución paso a paso

**1. Calcular el argumento del logaritmo.**

$$
\frac{850.000 \cdot 0{,}032}{45.000 \cdot 1{,}032} + 1 = \frac{27.200}{46.440} + 1 = 0{,}585702 + 1 = 1{,}585702
$$

**2. Despejar n.**

$$
n = \frac{\log 1{,}585702}{\log 1{,}032} = \frac{0{,}200221}{0{,}013680} = 14{,}64 \text{ meses}
$$

**3. Qué significa un n con decimales.** No existen fracciones de cuota. Significa que con la parte entera de n no se llega, y con una cuota más se pasa. En la práctica se pagan las cuotas completas y una última cuota más chica, o se ajusta la última.

## Resultado

Se requieren **14,64 meses**: 14 aportes completos y un aporte final más chico.

## Comprobación

Con 14 aportes se llega a $$45.000 \cdot \tfrac{1{,}032^{14} - 1}{0{,}032} \cdot 1{,}032 = 804.329$$. Faltan 45.671 para la meta ✓. El TP solo trae la respuesta del ejercicio 1.
