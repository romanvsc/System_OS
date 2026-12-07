# TP 6B — Ejercicio 10: J) Pago único en marzo (descuento comercial y compuesto)

**Enunciado de la cátedra** (TP 6B, aula virtual — Prof. Jacobacci). Resolución con las fórmulas de la materia.

## Enunciado

Se desea sustituir el pago de dos capitales de $ 11.200 y $ 11.500, con vencimiento los meses de enero y febrero por un único capital con vencimiento marzo. ¿Cuál será el valor de ese pago único, si se aplica una tasa del 7 % anual? Calcular usando descuento comercial y compuesto.

## Datos

- d = 0,07 anual
- Plazos en meses
- Fecha de valuación para el comercial: enero (primer vencimiento), porque no se da fecha de operación

## Fórmula

$$
V = C_n \cdot (1 - d \cdot n)
$$

$$
C_n = V \cdot (1 - d)^{-n}
$$


## Resolución paso a paso

1. Descuento comercial (valuación en enero): $$X \cdot (1 - 0{,}07 \cdot 2/12) = 11.200 + 11.500 \cdot (1 - 0{,}07 \cdot 1/12)$$

2. $$X = \frac{22.632{,}92}{0{,}988333} = 22.900{,}08$$

3. Descuento compuesto (valuación en marzo): cada capital se capitaliza con (1 – d)^(–n).

4. $$X = 11.200 \cdot 0{,}93^{-2/12} + 11.500 \cdot 0{,}93^{-1/12} = 11.336{,}29 + 11.569{,}76 = 22.906{,}05$$

## Resultado

Comercial: **$ 22.900,08** · Compuesto: **$ 22.906,05**.
