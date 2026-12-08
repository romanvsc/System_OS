# TP 8A — Ejercicio 5: Cantidad de cuotas de una deuda (vencida)

**Enunciado de la cátedra** (TP 8A, aula virtual — Prof. Jacobacci). Resolución con las fórmulas de la materia.

## Enunciado

Una deuda de $ 500.000 se cancela mediante el pago de cuotas mensuales vencidas de $ 62.100 cada una. Si la tasa de interés es del 3,5 % mensual, ¿durante cuántos meses se deben realizar los pagos?

## Datos

- Deuda: $$V = 500.000$$
- Cuota: $$c = 62.100$$, mensual, vencida
- Tasa: $$i = 0{,}035$$ mensual (3,5 %)
- Se busca la cantidad de cuotas $$n$$

## Fórmula

$$
n = -\frac{\log\left(1 - \frac{V \cdot i}{c}\right)}{\log(1 + i)}
$$

**De dónde sale.** De $$V = c \cdot \dfrac{1 - v^{n}}{i}$$ se despeja $$v^{n} = 1 - \tfrac{V \cdot i}{c}$$. Como $$v^{n} = (1+i)^{-n}$$, al aplicar logaritmo queda $$-n \cdot \log(1+i) = \log\left(1 - \tfrac{V \cdot i}{c}\right)$$.

## Resolución paso a paso

**1. Calcular $$\frac{V \cdot i}{c}$$.**

$$
\frac{500.000 \cdot 0{,}035}{62.100} = \frac{17.500}{62.100} = 0{,}281804
$$

**2. Despejar n.**

$$
n = -\frac{\log(1 - 0{,}281804)}{\log 1{,}035} = -\frac{\log 0{,}718196}{\log 1{,}035} = 9{,}62 \text{ meses}
$$

**3. Qué significa un n con decimales.** No existen fracciones de cuota. Significa que con la parte entera de n no se llega, y con una cuota más se pasa. En la práctica se pagan las cuotas completas y una última cuota más chica, o se ajusta la última.

## Resultado

Hay que pagar durante **9,62 meses**: 9 cuotas completas de $ 62.100 y una décima cuota menor.

## Comprobación

Las 9 cuotas completas valen hoy $$62.100 \cdot \tfrac{1 - 1{,}035^{-9}}{0{,}035} = 472.437$$. Faltan $$500.000 - 472.437 = 27.563$$ de hoy, que en el mes 10 son $$27.563 \cdot 1{,}035^{10} = 38.880$$: esa es la última cuota, más chica ✓. El TP solo trae la respuesta del ejercicio 1.
