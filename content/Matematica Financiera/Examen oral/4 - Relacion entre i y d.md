# Oral: relación entre i y d

El ejemplo es siempre el mismo: **me prestan $ 10.000 a un año y me cobran el 20 % por adelantado**. Cuando leas "uno menos de", ese "de" es la letra $$d$$.

## El recorrido completo

> Parto de una igualdad: el interés y el descuento tienen que llevar la misma plata de hoy al mismo valor futuro. Entonces igualo sus factores de capitalización. Si despejo i, tengo la tasa de interés. Si despejo de, tengo la de descuento. Lo hago una vez en el régimen simple y otra en el compuesto.

| | Régimen simple | Régimen compuesto |
|---|---|---|
| Igualdad de la que parto | $$1 + i \cdot n = \dfrac{1}{1 - d \cdot n}$$ | $$(1 + i)^n = \dfrac{1}{(1 - d)^n}$$ |
| Despejo $$i$$ | $$i = \dfrac{d}{1 - d \cdot n}$$ | $$i = \dfrac{d}{1 - d}$$ |
| Despejo $$d$$ | $$d = \dfrac{i}{1 + i \cdot n}$$ | $$d = \dfrac{i}{1 + i}$$ |
| ¿Depende del plazo? | Sí | No, la $$n$$ se cancela |

## Por qué se relacionan

> La tasa de interés se cobra al final y se calcula sobre lo que recibo. La tasa de descuento se cobra al principio y se calcula sobre lo que devuelvo. Como son dos formas de medir el mismo costo, puedo pasar de una a la otra.

Y el ejemplo:

> Pido 10.000 pesos a un año y me cobran el 20 % por adelantado. Recibo 8.000 y devuelvo 10.000. Pago 2.000 pesos por usar 8.000. Divido 2.000 por 8.000 y da 0,25. Entonces, un 20 % adelantado equivale a un 25 % vencido.

## De descuento a interés (régimen simple)

$$
i = \frac{d}{1 - d \cdot n}
$$

**Qué es.** La tasa de interés que cuesta lo mismo que una tasa de descuento.

**Cómo la digo.**

> La tasa de interés es la tasa de descuento, dividida uno menos de por ene.

**Cómo se llega.**

> Igualo los factores de capitalización del interés simple y del descuento comercial, porque los dos llevan la misma plata de hoy al mismo valor futuro. Paso el uno restando, hago la resta con denominador común y al final divido por ene.

$$
\begin{gathered}
1 + i \cdot n = \frac{1}{1 - d \cdot n} \\[0.7em]
i \cdot n = \frac{1}{1 - d \cdot n} - 1 \\[0.7em]
i \cdot n = \frac{d \cdot n}{1 - d \cdot n} \\[0.7em]
i = \frac{d}{1 - d \cdot n}
\end{gathered}
$$

**Ejemplo.**

> Con 20 % de descuento a un año: 0,20 dividido uno menos 0,20 es 0,20 dividido 0,80. Da 0,25, o sea 25 %.

## De interés a descuento (régimen simple)

$$
d = \frac{i}{1 + i \cdot n}
$$

**Qué es.** El camino inverso: la tasa de descuento que cuesta lo mismo que una tasa de interés.

**Cómo la digo.**

> La tasa de descuento es la tasa de interés, dividida uno más i por ene.

**Cómo se llega.**

> Igualo los factores de actualización, uno menos de por ene con uno sobre uno más i por ene, y despejo la tasa de descuento de la misma manera.

**Ejemplo.**

> 0,25 dividido 1,25 da 0,20. Vuelvo al 20 % del que partí.

## De descuento a interés (régimen compuesto)

$$
i = \frac{d}{1 - d}
$$

**Cómo la digo.**

> La tasa de interés es la tasa de descuento, dividida uno menos la tasa de descuento.

**Cómo se llega.**

> Igualo los factores de capitalización de los dos regímenes compuestos. Los dos están elevados a la ene, así que saco la raíz enésima y el plazo desaparece. Después despejo la tasa de interés.

$$
\begin{gathered}
(1 + i)^n = \frac{1}{(1 - d)^n} \\[0.7em]
1 + i = \frac{1}{1 - d} \\[0.7em]
i = \frac{1}{1 - d} - 1 = \frac{d}{1 - d}
\end{gathered}
$$

**Ejemplo.**

> Una tasa de descuento del 5 % mensual. 0,05 dividido 0,95 da 0,0526, o sea 5,26 % de interés.

## De interés a descuento (régimen compuesto)

$$
d = \frac{i}{1 + i}
$$

**Cómo la digo.**

> La tasa de descuento es la tasa de interés, dividida uno más la tasa de interés.

**Cómo se llega.**

> Es el mismo despeje, pero dejando sola la tasa de descuento.

**Ejemplo.**

> 0,25 dividido 1,25 da 0,20.

**Cuidado con la hoja de fórmulas.** En la parte compuesta de la hoja manuscrita, los denominadores están escritos con exponente $$n$$. El apunte del profesor las da sin exponente, y al hacer el despeje también desaparece. En el oral decilas como están acá.

## Lo que suelen repreguntar

¿Cuándo importa el plazo?

> En el régimen simple la relación cambia con el plazo, porque la ene queda en la fórmula. En el compuesto es constante, porque la ene se cancela.

¿Cuál de las dos tasas es más grande?

> La de interés. Las dos representan los mismos pesos, pero la de interés se calcula sobre el valor presente, que es más chico. En el ejemplo son los mismos 2.000 pesos: sobre 8.000 son el 25 % y sobre 10.000 son el 20 %.
