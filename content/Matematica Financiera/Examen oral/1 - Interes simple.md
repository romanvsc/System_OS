# Oral: interés simple

Cada parte está escrita para decirla en voz alta. El ejemplo es siempre el mismo: **$ 10.000 al 1 % mensual durante 3 meses**. Con ese solo ejemplo podés explicar todas las fórmulas.

## Cómo se nombra cada letra

| Letra | La digo así | Qué es |
|---|---|---|
| $$C$$ | "ce" o "capital" | La plata que pongo al principio |
| $$i$$ | "i" o "tasa" | Lo que gana cada peso por período. El 1 % se usa como 0,01 |
| $$n$$ | "ene" o "plazo" | Cuántos períodos dura |
| $$I$$ | "interés" | La ganancia en pesos |
| $$C_n$$ | "ce ene" o "monto" | Lo que tengo al final |

## Para arrancar: qué es el interés simple

> El interés simple es una forma de calcular intereses en la que la tasa se aplica siempre sobre el capital inicial. Por eso todos los meses gano lo mismo. Si pongo 10.000 pesos al 1 % mensual, gano 100 pesos cada mes.

## Interés

$$
I = C \cdot i \cdot n
$$

**Qué es.** La ganancia total en pesos.

**Cómo la digo.**

> El interés es igual al capital, por la tasa, por el plazo.

**Cómo se llega.**

> En un período gano el capital por la tasa. Como todos los períodos gano lo mismo, multiplico eso por la cantidad de períodos.

**Ejemplo.**

> 10.000 por 0,01 son 100 pesos por mes. Por 3 meses, gano 300 pesos.

## Monto

$$
C_n = C \cdot (1 + i \cdot n)
$$

**Qué es.** Lo que tengo al final: el capital que puse más el interés que gané.

**Cómo la digo.**

> El monto es igual al capital, por uno más i por ene.

**Cómo se llega.**

> Parto de que el monto es capital más interés. Reemplazo el interés por su fórmula. Como el capital aparece en los dos términos, lo saco como factor común.

$$
\begin{gathered}
C_n = C + I \\[0.7em]
C_n = C + C \cdot i \cdot n \\[0.7em]
C_n = C \cdot (1 + i \cdot n)
\end{gathered}
$$

**Ejemplo.**

> 0,01 por 3 es 0,03. Más 1, es 1,03. Y 10.000 por 1,03 da 10.300 pesos.

## Capital

$$
\begin{gathered}
C = \frac{C_n}{1 + i \cdot n} \\[0.7em]
C = \frac{I}{i \cdot n}
\end{gathered}
$$

**Qué es.** Cuánto tuve que poner al principio. Uso la primera si me dan el monto y la segunda si me dan el interés.

**Cómo la digo.**

> El capital es el monto dividido uno más i por ene. O, si tengo el interés, es el interés dividido la tasa por el plazo.

**Cómo se llega.**

> Son despejes. En la fórmula del monto, uno más i por ene está multiplicando al capital, así que pasa dividiendo. En la del interés pasan dividiendo la tasa y el plazo.

**Ejemplo.**

> Con el monto: 10.300 dividido 1,03 da 10.000. Con el interés: 300 dividido 0,03 también da 10.000.

## Tasa

$$
\begin{gathered}
i = \left(\frac{C_n}{C} - 1\right) \cdot \frac{1}{n} \\[0.7em]
i = \frac{I}{C \cdot n}
\end{gathered}
$$

**Qué es.** Cuánto ganó cada peso por período.

**Cómo la digo.**

> La tasa es el monto sobre el capital, menos uno, y todo eso dividido el plazo. O, si tengo el interés, es el interés dividido el capital por el plazo.

**Cómo se llega.**

> Parto de la fórmula del monto. Primero paso el capital dividiendo. Después el uno, que está sumando, pasa restando. Al final el plazo, que multiplica a la tasa, pasa dividiendo.

$$
\begin{gathered}
\frac{C_n}{C} = 1 + i \cdot n \\[0.7em]
\frac{C_n}{C} - 1 = i \cdot n \\[0.7em]
\left(\frac{C_n}{C} - 1\right) \cdot \frac{1}{n} = i
\end{gathered}
$$

**Ejemplo.**

> 10.300 dividido 10.000 es 1,03. Menos 1, queda 0,03. Dividido 3 meses, da 0,01, que es el 1 % mensual.

## Plazo

$$
\begin{gathered}
n = \left(\frac{C_n}{C} - 1\right) \cdot \frac{1}{i} \\[0.7em]
n = \frac{I}{C \cdot i}
\end{gathered}
$$

**Qué es.** Cuántos períodos estuvo puesta la plata.

**Cómo la digo.**

> El plazo es el monto sobre el capital, menos uno, y todo eso dividido la tasa. O el interés dividido el capital por la tasa.

**Cómo se llega.**

> Es el mismo despeje que el de la tasa. Lo único que cambia es el último paso: paso dividiendo la tasa en lugar del plazo.

**Ejemplo.**

> 1,03 menos 1 es 0,03. Dividido 0,01, da 3 meses.

## Factor de capitalización y factor de actualización

$$
\begin{gathered}
\text{capitalización: } (1 + i \cdot n) \\[0.7em]
\text{actualización: } \frac{1}{1 + i \cdot n}
\end{gathered}
$$

**Qué son.** Los números por los que multiplico para mover plata en el tiempo.

**Cómo los digo.**

> Capitalizar es llevar un valor de hoy al futuro, y para eso multiplico por uno más i por ene. Actualizar es traer un valor futuro a hoy, y para eso multiplico por uno sobre uno más i por ene.

**Cómo se llega.**

> El de capitalización es lo que multiplica al capital en la fórmula del monto. El de actualización es el inverso, porque hace el camino contrario.

**Ejemplo.**

> 10.000 por 1,03 me lleva a 10.300. Y 10.300 por uno sobre 1,03 me trae de vuelta a 10.000.

## Plazo en días

$$
n = \frac{\text{días}}{365}
$$

**Qué es.** El ajuste que hago cuando la tasa es anual y el plazo está en días.

**Cómo la digo.**

> La tasa y el plazo tienen que estar en la misma unidad de tiempo. Si la tasa es anual, paso los días a años dividiendo por 365.

**Ejemplo.**

> 3.000 pesos al 6 % anual durante 32 días. El plazo es 32 sobre 365. Entonces hago 3.000 por uno más 0,06 por 32 sobre 365, y da 3.015,78 pesos.

## Plazo promedio y tasa promedio

$$
\begin{gathered}
\text{plazo promedio} = \frac{\sum (\text{capital} \cdot \text{plazo})}{\sum \text{capital}} \\[0.7em]
\text{tasa promedio} = \frac{\sum (\text{capital} \cdot \text{tasa})}{\sum \text{capital}}
\end{gathered}
$$

**Qué son.** Un solo plazo, o una sola tasa, que reemplaza a varios y da el mismo interés total. El plazo promedio se usa cuando todos los capitales tienen la misma tasa. La tasa promedio, cuando todos tienen el mismo plazo.

**Cómo la digo.**

> Multiplico cada capital por su plazo, sumo todo y lo divido por la suma de los capitales. Para la tasa promedio hago lo mismo, pero con las tasas.

**Ejemplo.**

> Pongo 1.000 pesos a 2 meses y 3.000 pesos a 6 meses. 1.000 por 2 son 2.000, y 3.000 por 6 son 18.000. Suman 20.000, dividido 4.000 de capital, da 5 meses. El promedio queda más cerca de 6 porque ahí hay más plata.
