# TP 6A — Ejercicio 2: Pago único con descuento comercial

**Enunciado de la cátedra** (TP 6A, aula virtual — Prof. Jacobacci). Resolución con las fórmulas de la materia.

## Enunciado

Una deuda documentada a 6 y 8 meses con dos importes de $ 1.500 y $ 1.200, respectivamente, se reemplaza por un pago único a efectuarse dentro de 9 meses. Calcular el valor de ese pago, tomando un 2 % mensual adelantado (descuento comercial).

## Datos

- Deuda vieja: $ 1.500 a 6 meses y $ 1.200 a 8 meses
- Deuda nueva: un solo pago $$X$$ a 9 meses
- Tasa: $$d = 0{,}02$$ mensual adelantada (descuento comercial)

## Fórmula

$$
V = C_n \cdot (1 - d \cdot n)
$$

**Qué es la equivalencia de capitales.** Se cambia un conjunto de pagos por otro (otros importes u otras fechas) sin que nadie gane ni pierda. Para comparar pagos de fechas distintas, se llevan todos a una misma fecha, la *fecha focal*. Ahí se plantea: lo que valen los pagos viejos = lo que valen los pagos nuevos.

## Resolución paso a paso

**1. Fecha focal.** Se usa hoy (momento 0), como hace la cátedra en el régimen simple. Cada documento se trae a hoy con su valor actual comercial, $$V = C_n \cdot (1 - d \cdot n)$$.

**2. Valor de hoy de la deuda vieja.**

$$
1.500 \cdot (1 - 0{,}02 \cdot 6) = 1.500 \cdot 0{,}88 = 1.320
$$

$$
1.200 \cdot (1 - 0{,}02 \cdot 8) = 1.200 \cdot 0{,}84 = 1.008
$$

$$
1.320 + 1.008 = 2.328
$$

**3. Valor de hoy del pago nuevo.**

$$
X \cdot (1 - 0{,}02 \cdot 9) = 0{,}82\,X
$$

**4. Igualar y despejar.**

$$
0{,}82\,X = 2.328 \quad\Rightarrow\quad X = \frac{2.328}{0{,}82} = 2.839{,}02
$$

## Resultado

El pago único es de **$ 2.839,02**.

## Comprobación

$$2.839{,}02 \cdot 0{,}82 = 2.328$$, igual al valor de hoy de los dos documentos ✓. Tiene sentido que sea más que $$1.500 + 1.200 = 2.700$$, porque se paga más tarde. Coincide con la respuesta de la cátedra (**2.839,02**) ✓.
