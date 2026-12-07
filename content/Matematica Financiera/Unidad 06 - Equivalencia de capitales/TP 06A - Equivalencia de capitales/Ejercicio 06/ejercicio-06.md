# TP 6A — Ejercicio 6: Canje de documentos

**Enunciado de la cátedra** (TP 6A, aula virtual — Prof. Jacobacci). Resolución con las fórmulas de la materia.

## Enunciado

Una entidad posee hoy en cartera dos documentos que vencen dentro de 2 y 8 meses, con valores de $ 500.000 y $ 250.000, respectivamente. Se ofrece la alternativa de canjearlos por un documento de $ 750.000 de valor nominal, con vencimiento dentro de 5 meses. La empresa pensaba descontarlos hoy en un banco que opera con una tasa del 5 % mensual adelantada (para todos los plazos). En caso de realizar el canje, el nuevo documento también será descontado hoy en la entidad bancaria. ¿Aconsejaría usted el canje de los documentos? *(el PDF corta aquí el enunciado)*

## Datos

- 500.000 a 2 meses y 250.000 a 8 meses
- Canje: 750.000 a 5 meses
- d = 0,05 mensual adelantada

## Fórmula

$$
V = C_n \cdot (1 - d \cdot n)
$$


## Resolución paso a paso

1. Se compara cuánto cobra hoy la empresa en cada alternativa.

2. Sin canje (descuento comercial): $$500.000 \cdot (1 - 0{,}05 \cdot 2) + 250.000 \cdot (1 - 0{,}05 \cdot 8) = 450.000 + 150.000 = 600.000{,}00$$

3. Con canje: $$750.000 \cdot (1 - 0{,}05 \cdot 5) = 562.500{,}00$$

4. Con descuento compuesto el resultado es el mismo: sin canje 617.105,11 contra 580.335,70 con canje.

## Resultado

**No conviene el canje**: hoy cobraría $ 600.000,00 sin canjear contra $ 562.500,00 con el canje (descuento comercial).

## Comprobación

La respuesta de la cátedra es **no informada en el PDF** y el cálculo da **No conviene el canje**: coincide ✓.

> **Nota:** El enunciado no aclara el régimen; se usó descuento comercial por ser "tasa adelantada para todos los plazos", y se verificó con descuento compuesto: la conclusión no cambia.
