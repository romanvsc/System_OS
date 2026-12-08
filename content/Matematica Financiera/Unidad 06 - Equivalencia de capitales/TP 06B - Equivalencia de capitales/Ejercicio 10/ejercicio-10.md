# TP 6B — Ejercicio 10: J) Pago único en marzo (descuento comercial y compuesto)

**Enunciado de la cátedra** (TP 6B, aula virtual — Prof. Jacobacci). Resolución con las fórmulas de la materia.

## Enunciado

Se desea sustituir el pago de dos capitales de $ 11.200 y $ 11.500, con vencimiento los meses de enero y febrero por un único capital con vencimiento marzo. ¿Cuál será el valor de ese pago único, si se aplica una tasa del 7 % anual? Calcular usando descuento comercial y compuesto.

## Datos

- Pagos viejos: $ 11.200 (enero) y $ 11.500 (febrero)
- Pago nuevo: $$X$$ en marzo
- Tasa de descuento: $$d = 0{,}07$$ anual; comercial y compuesto
- No se da fecha de operación

## Fórmula

$$
V = C_n \cdot (1 - d \cdot n) \qquad\qquad C_n = \frac{V}{(1 - d)^{n}}
$$

**La idea.** Se cambia un grupo de pagos por uno solo sin que nadie gane ni pierda. Como los pagos vencen en fechas distintas, se llevan todos a una misma fecha (la *fecha focal*) y ahí se plantea: lo que valen los pagos viejos = lo que vale el pago nuevo. Los pagos que vencen antes de la fecha focal se *capitalizan* (crecen). Los que vencen después se *actualizan* (se descuentan).

## Resolución paso a paso

**1. Plazos.** Solo se dan meses: k meses son $$\tfrac{k}{12}$$ años.

**Descuento comercial**

**2. Fecha focal: enero.** Es el primer vencimiento, porque no hay fecha de operación. Desde enero, el pago de febrero está a 1 mes y el de marzo a 2 meses. Los dos se traen a enero con $$V = N \cdot (1 - d \cdot n)$$. El de enero ya está en la fecha focal.

$$
11.200 + 11.500 \cdot \left(1 - 0{,}07 \cdot \frac{1}{12}\right) = 11.200 + 11.432{,}92 = 22.632{,}92
$$

**3. Plantear y despejar.** El pago de marzo, traído a enero, tiene que valer eso:

$$
X \cdot \left(1 - 0{,}07 \cdot \frac{2}{12}\right) = 22.632{,}92 \quad\Rightarrow\quad X = \frac{22.632{,}92}{0{,}988333} = 22.900{,}08
$$

**Descuento compuesto**

**4. Fecha focal: marzo.** En compuesto da igual, y en marzo X queda solo. Los dos pagos vencen antes de marzo, así que se llevan hacia adelante dividiendo por $$(1-d)^{n}$$, la operación inversa de descontar:

$$
X = \frac{11.200}{0{,}93^{2/12}} + \frac{11.500}{0{,}93^{1/12}} = 11.336{,}29 + 11.569{,}76 = 22.906{,}05
$$

## Resultado

Comercial: **$ 22.900,08** · Compuesto: **$ 22.906,05**.

## Comprobación

Los pagos suman 22.700. El pago de marzo es mayor porque los dos pagos se postergan, y eso se compensa ✓. El TP no trae respuestas de la cátedra.
