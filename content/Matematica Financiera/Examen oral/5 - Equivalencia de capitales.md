# Oral: equivalencia de capitales

## El recorrido completo

> Acá la idea principal es una igualdad: lo que debo vale lo mismo que lo que propongo pagar, todo en la misma fecha. Para llevar cada importe a esa fecha uso los factores que ya expliqué en interés y en descuento. Según lo que despeje de esa igualdad, obtengo el pago único o el vencimiento común.

| Paso | Qué hago | Llego a |
|---|---|---|
| 1 | Defino cuándo dos capitales son equivalentes | Mismo valor en la misma fecha |
| 2 | Planteo la igualdad principal | Lo que debo = lo que propongo pagar |
| 3 | Despejo el importe | Pago único |
| 4 | Despejo el plazo | Vencimiento común |

## Qué es la equivalencia

> Dos sumas de plata en fechas distintas son equivalentes si, cuando las llevo a una misma fecha con la misma tasa, valen lo mismo. Sirve para cambiar unos pagos por otros o para correr un vencimiento sin que nadie pierda.

## Capitales equivalentes

$$
\frac{C_a}{(1 + i)^a} = \frac{C_b}{(1 + i)^b}
$$

**Qué es.** La prueba de que dos importes en fechas distintas valen lo mismo. $$C_a$$ vence en la fecha $$a$$ y $$C_b$$ en la fecha $$b$$.

**Cómo la digo.**

> Traigo cada importe a hoy, dividiéndolo por uno más i elevado a su plazo. Si los dos valores de hoy son iguales, los capitales son equivalentes.

**Cómo se llega.**

> Cada lado es la fórmula del capital en interés compuesto. La igualdad es la definición de equivalencia.

**Ejemplo.**

> 1.102,50 pesos a 2 meses y 1.215,51 pesos a 4 meses, al 5 % mensual compuesto. El primero, dividido 1,05 al cuadrado, da 1.000. El segundo, dividido 1,05 a la cuarta, también da 1.000. Son equivalentes.

## Ecuación de valor

$$
\text{lo que debo} = \text{lo que propongo pagar}
$$

**Qué es.** La igualdad que planteo para reemplazar unos pagos por otros, con todos los importes en la misma fecha.

**Cómo la digo.**

> Primero elijo una fecha para comparar, que se llama fecha focal. Después llevo todos los importes a esa fecha: los que vencen antes los capitalizo y los que vencen después los actualizo. Por último igualo lo que debo con lo que propongo pagar y despejo lo que busco.

**Ejemplo, con interés simple.**

> Debo 1.000 pesos y los quiero pagar en tres pagos iguales, a 2, 4 y 6 meses, al 4 % mensual simple. Traigo los tres pagos a hoy, los sumo y los igualo a 1.000. Saco equis como factor común y despejo. Cada pago es de 385,44 pesos.

$$
\begin{gathered}
1.000 = \frac{x}{1{,}08} + \frac{x}{1{,}16} + \frac{x}{1{,}24} \\[0.7em]
1.000 = x \cdot 2{,}594446 \\[0.7em]
x = 385{,}44
\end{gathered}
$$

## Pago único

$$
X = C_1 \cdot (1 + i)^{t_X - t_1} + C_2 \cdot (1 + i)^{t_X - t_2}
$$

**Qué es.** Un solo pago que reemplaza a varios. $$t_X$$ es la fecha del pago único; $$t_1$$ y $$t_2$$ son los vencimientos originales.

**Cómo la digo.**

> Llevo cada deuda a la fecha del pago único y las sumo. El exponente es la cantidad de períodos que la muevo. Si la deuda vence antes, el exponente es positivo y la capitalizo. Si vence después, es negativo y la actualizo.

**Cómo se llega.**

> Es la ecuación de valor con la fecha focal puesta en el día del pago único. Así la equis queda sola y no hay que despejar.

**Ejemplo.**

> Debo 1.102,50 pesos a 2 meses y 1.215,51 pesos a 4 meses, y quiero pagar todo en el mes 3, al 5 % mensual compuesto. El primero lo capitalizo un mes: por 1,05 da 1.157,63. El segundo lo actualizo un mes: dividido 1,05 da 1.157,63. Sumo y pago 2.315,25 pesos.

## Vencimiento común

$$
\begin{gathered}
\text{comercial: } n = \frac{1 - \dfrac{\sum V}{X}}{d} \\[0.7em]
\text{compuesto: } n = \frac{\log\left(\dfrac{\sum V}{X}\right)}{\log(1 - d)}
\end{gathered}
$$

**Qué es.** La fecha en la que un solo pago, de un importe ya fijado, reemplaza a varios documentos. $$\sum V$$ es la suma de los valores actuales y $$X$$ es el importe del pago único.

**Cómo la digo.**

> Calculo el valor actual de cada documento y los sumo. En descuento comercial, el plazo es uno menos esa suma sobre el pago único, dividido la tasa de descuento.

**Cómo se llega.**

> Es la fórmula del plazo que ya vimos en descuento. Donde iba el valor actual pongo la suma de los valores actuales, y donde iba el nominal pongo el pago único.

**Ejemplo.**

> Tengo dos documentos de 10.000 pesos, uno a 2 meses y otro a 4, con descuento comercial del 1 % mensual. Los valores actuales son 9.800 y 9.600, que suman 19.400. Los cambio por un solo documento de 20.000. Hago 19.400 sobre 20.000, que es 0,97. Uno menos 0,97 es 0,03. Dividido 0,01, da 3 meses.

## Lo que suelen repreguntar

¿Cambia el resultado si cambio la fecha focal?

> En el régimen simple sí, por eso hay que aclarar qué fecha se usa. La cátedra usa el momento cero, el día de la operación. En el régimen compuesto no cambia: si dos capitales son equivalentes en una fecha, lo son en todas.
