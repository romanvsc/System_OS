# TP 6A — Ejercicio 4: Pago único con descuento compuesto

**Enunciado de la cátedra** (TP 6A, aula virtual — Prof. Jacobacci). Resolución con las fórmulas de la materia.

## Enunciado

Se desea saber cuál es el pago único a efectuar dentro de 3 meses para reemplazar 3 pagos de $ 1.000, $ 2.000 y $ 4.000 que vencen dentro de 5, 6 y 7 meses, respectivamente. La tasa de interés mensual es del 7 % adelantado para un régimen compuesto.

## Datos

- Deuda vieja: $ 1.000, $ 2.000 y $ 4.000 a 5, 6 y 7 meses
- Deuda nueva: un solo pago $$X$$ a 3 meses
- Tasa: $$d = 0{,}07$$ mensual adelantada, régimen compuesto

## Fórmula

$$
V = C_n \cdot (1 - d)^{n}
$$

**Qué es la equivalencia de capitales.** Se cambia un conjunto de pagos por otro (otros importes u otras fechas) sin que nadie gane ni pierda. Para comparar pagos de fechas distintas, se llevan todos a una misma fecha, la *fecha focal*. Ahí se plantea: lo que valen los pagos viejos = lo que valen los pagos nuevos.

## Resolución paso a paso

**1. Fecha focal.** En régimen compuesto da lo mismo qué fecha se use: el resultado es el mismo. Lo más cómodo es el mes 3, donde está el pago nuevo. Así X queda solo y cada pago viejo se descuenta los meses que le faltan desde el mes 3.

**2. Descontar cada pago hasta el mes 3.** Con $$V = C_n \cdot (1 - d)^{n}$$ y $$1 - 0{,}07 = 0{,}93$$:

$$
\text{el de 5 meses (2 meses antes):}\quad 1.000 \cdot 0{,}93^{2} = 1.000 \cdot 0{,}8649 = 864{,}90
$$

$$
\text{el de 6 meses (3 meses antes):}\quad 2.000 \cdot 0{,}93^{3} = 2.000 \cdot 0{,}804357 = 1.608{,}71
$$

$$
\text{el de 7 meses (4 meses antes):}\quad 4.000 \cdot 0{,}93^{4} = 4.000 \cdot 0{,}748052 = 2.992{,}21
$$

**3. Sumar.** El pago del mes 3 tiene que valer lo mismo que los tres juntos en ese mes:

$$
X = 864{,}90 + 1.608{,}71 + 2.992{,}21 = 5.465{,}82
$$

## Resultado

El pago único es de **$ 5.465,82**.

## Comprobación

Con fecha focal hoy: los pagos viejos valen $$1.000 \cdot 0{,}93^{5} + 2.000 \cdot 0{,}93^{6} + 4.000 \cdot 0{,}93^{7} = 4.396{,}47$$, y el nuevo $$5.465{,}82 \cdot 0{,}93^{3} = 4.396{,}47$$. Son iguales: la fecha focal no cambia el resultado ✓. Coincide con la respuesta de la cátedra (**5.465,82**) ✓.
