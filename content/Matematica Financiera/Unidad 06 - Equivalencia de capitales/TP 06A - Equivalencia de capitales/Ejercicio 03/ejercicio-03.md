# TP 6A — Ejercicio 3: Vencimiento de un pago único

**Enunciado de la cátedra** (TP 6A, aula virtual — Prof. Jacobacci). Resolución con las fórmulas de la materia.

## Enunciado

El Sr. A le debe al Sr. B una deuda documentada en tres pagos de $ 2.000, $ 3.000 y $ 4.000, con vencimiento dentro de 2, 3 y 4 meses, respectivamente. Se decide de común acuerdo reemplazar esos 3 pagos por uno solo de $ 10.000. ¿Para cuándo debe estipularse el vencimiento? Tasa mensual pactada: 2 % adelantada (descuento comercial).

## Datos

- Deuda vieja: $ 2.000, $ 3.000 y $ 4.000 a 2, 3 y 4 meses
- Deuda nueva: un solo pago de $ 10.000 a $$n$$ meses (desconocido)
- Tasa: $$d = 0{,}02$$ mensual adelantada (descuento comercial)

## Fórmula

$$
V = C_n \cdot (1 - d \cdot n)
$$

**Qué es la equivalencia de capitales.** Se cambia un conjunto de pagos por otro (otros importes u otras fechas) sin que nadie gane ni pierda. Para comparar pagos de fechas distintas, se llevan todos a una misma fecha, la *fecha focal*. Ahí se plantea: lo que valen los pagos viejos = lo que valen los pagos nuevos.

## Resolución paso a paso

**1. Fecha focal.** Hoy (momento 0). Cada documento se trae a hoy con $$V = C_n \cdot (1 - d \cdot n)$$.

**2. Valor de hoy de la deuda vieja.**

$$
2.000 \cdot (1 - 0{,}02 \cdot 2) + 3.000 \cdot (1 - 0{,}02 \cdot 3) + 4.000 \cdot (1 - 0{,}02 \cdot 4)
$$

$$
= 2.000 \cdot 0{,}96 + 3.000 \cdot 0{,}94 + 4.000 \cdot 0{,}92 = 1.920 + 2.820 + 3.680 = 8.420
$$

**3. Plantear la equivalencia.** El pago de 10.000 traído a hoy tiene que valer 8.420:

$$
10.000 \cdot (1 - 0{,}02\,n) = 8.420
$$

**4. Despejar n.** Se pasa 10.000 dividiendo:

$$
1 - 0{,}02\,n = 0{,}842 \quad\Rightarrow\quad 0{,}02\,n = 0{,}158 \quad\Rightarrow\quad n = \frac{0{,}158}{0{,}02} = 7{,}9 \text{ meses}
$$

**5. Pasar a meses y días.** 7 meses y 0,9 de mes. Con meses de 30 días: $$0{,}9 \cdot 30 = 27$$ días.

## Resultado

El vencimiento es a **7,9 meses**, es decir **7 meses y 27 días**.

## Comprobación

$$10.000 \cdot (1 - 0{,}02 \cdot 7{,}9) = 10.000 \cdot 0{,}842 = 8.420$$ ✓. Coincide con la respuesta de la cátedra (**7,9 meses, 7 meses y 27 días**) ✓.
