# TP 6A — Ejercicio 5: Pago único intermedio

**Enunciado de la cátedra** (TP 6A, aula virtual — Prof. Jacobacci). Resolución con las fórmulas de la materia.

## Enunciado

Debo pagar $ 3.000 dentro de 2 meses y $ 5.000 dentro de 7 meses en una operación financiera que se pactó al 6 % mensual adelantado. Si, de acuerdo con el acreedor, se decide reemplazar ambos pagos por uno solo a ser efectuado dentro de 4 meses, se desea saber cuál será el valor de ese pago en un régimen compuesto.

## Datos

- Deuda vieja: $ 3.000 a 2 meses y $ 5.000 a 7 meses
- Deuda nueva: un solo pago $$X$$ a 4 meses
- Tasa: $$d = 0{,}06$$ mensual adelantada, régimen compuesto

## Fórmula

**Para llevar un pago hacia adelante (capitalizar):**

$$
C_n = \frac{V}{(1 - d)^{n}}
$$

**Para traer un pago hacia atrás (actualizar):**

$$
V = C_n \cdot (1 - d)^{n}
$$

**Qué es la equivalencia de capitales.** Se cambia un conjunto de pagos por otro (otros importes u otras fechas) sin que nadie gane ni pierda. Para comparar pagos de fechas distintas, se llevan todos a una misma fecha, la *fecha focal*. Ahí se plantea: lo que valen los pagos viejos = lo que valen los pagos nuevos.

## Resolución paso a paso

**1. Fecha focal: el mes 4.** Es donde está el pago nuevo. El pago del mes 2 queda *antes*, así que hay que llevarlo hacia adelante 2 meses. El del mes 7 queda *después*, así que hay que traerlo hacia atrás 3 meses.

**2. Llevar el pago del mes 2 al mes 4.** Se divide por $$(1-d)^{2}$$, la operación inversa de descontar:

$$
\frac{3.000}{0{,}94^{2}} = \frac{3.000}{0{,}8836} = 3.395{,}20
$$

**3. Traer el pago del mes 7 al mes 4.** Se descuenta 3 meses:

$$
5.000 \cdot 0{,}94^{3} = 5.000 \cdot 0{,}830584 = 4.152{,}92
$$

**4. Sumar.**

$$
X = 3.395{,}20 + 4.152{,}92 = 7.548{,}12
$$

## Resultado

El pago único es de **$ 7.548,12**.

## Comprobación

Con fecha focal hoy: los pagos viejos valen $$3.000 \cdot 0{,}94^{2} + 5.000 \cdot 0{,}94^{7}$$, y eso dividido por $$0{,}94^{4}$$ (para llevarlo al mes 4) da 7.548,12 ✓. Coincide con la respuesta de la cátedra (**7.548,12**) ✓.
