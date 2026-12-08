# TP 6A — Ejercicio 6: Canje de documentos

**Enunciado de la cátedra** (TP 6A, aula virtual — Prof. Jacobacci). Resolución con las fórmulas de la materia.

## Enunciado

Una entidad posee hoy en cartera dos documentos que vencen dentro de 2 y 8 meses, con valores de $ 500.000 y $ 250.000, respectivamente. Se ofrece la alternativa de canjearlos por un documento de $ 750.000 de valor nominal, con vencimiento dentro de 5 meses. La empresa pensaba descontarlos hoy en un banco que opera con una tasa del 5 % mensual adelantada (para todos los plazos). En caso de realizar el canje, el nuevo documento también será descontado hoy en la entidad bancaria. ¿Aconsejaría usted el canje de los documentos? *(el PDF corta aquí el enunciado)*

## Datos

- Documentos en cartera: $ 500.000 a 2 meses y $ 250.000 a 8 meses
- Propuesta de canje: un documento de $ 750.000 a 5 meses
- En los dos casos se descuenta hoy en el banco, al 5 % mensual adelantado

## Fórmula

$$
V = C_n \cdot (1 - d \cdot n)
$$

## Resolución paso a paso

**1. La idea.** Los dos documentos y el del canje suman lo mismo (750.000), pero vencen en fechas distintas. Como la empresa va a cobrar hoy en el banco en los dos casos, conviene la alternativa que le deja más plata hoy.

**2. Sin canje.** Se descuenta cada documento con descuento comercial:

$$
500.000 \cdot (1 - 0{,}05 \cdot 2) = 500.000 \cdot 0{,}90 = 450.000
$$

$$
250.000 \cdot (1 - 0{,}05 \cdot 8) = 250.000 \cdot 0{,}60 = 150.000
$$

$$
450.000 + 150.000 = 600.000
$$

**3. Con canje.**

$$
750.000 \cdot (1 - 0{,}05 \cdot 5) = 750.000 \cdot 0{,}75 = 562.500
$$

**4. Comparar.** Sin canje cobra $$600.000 - 562.500 = 37.500$$ más.

## Resultado

**No conviene el canje**: hoy cobraría $ 600.000 sin canjear contra $ 562.500 con el canje.

## Comprobación

Con descuento compuesto la conclusión es la misma: sin canje, $$500.000 \cdot 0{,}95^{2} + 250.000 \cdot 0{,}95^{8} = 617.105{,}11$$; con canje, $$750.000 \cdot 0{,}95^{5} = 580.335{,}70$$ ✓. El PDF corta el enunciado y no trae la respuesta de la cátedra.

> **Nota:** El enunciado no aclara el régimen. Se usó descuento comercial porque dice "tasa adelantada para todos los plazos", y se verificó con descuento compuesto: la conclusión no cambia.
