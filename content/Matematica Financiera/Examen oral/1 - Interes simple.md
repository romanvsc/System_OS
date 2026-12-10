# Oral: interés simple

La exposición parte de una sola fórmula, la del **monto**, y todas las demás salen de ella. Lo que está en recuadro es para decirlo en voz alta. El ejemplo es siempre el mismo: **$ 10.000 al 1 % mensual durante 3 meses**.

## El recorrido completo

| Paso | Qué hago | Llego a |
|---|---|---|
| 1 | Explico qué es | |
| 2 | Armo la fórmula principal | $$C_n = C \cdot (1 + i \cdot n)$$ |
| 3 | Le resto el capital | $$I = C \cdot i \cdot n$$ |
| 4 | Paso el paréntesis dividiendo | $$C = \dfrac{C_n}{1 + i \cdot n}$$ |
| 5 | Despejo la tasa | $$i = \left(\dfrac{C_n}{C} - 1\right) \cdot \dfrac{1}{n}$$ |
| 6 | Despejo el plazo | $$n = \left(\dfrac{C_n}{C} - 1\right) \cdot \dfrac{1}{i}$$ |
| 7 | Nombro los factores | $$1 + i \cdot n$$ y su inverso |
| 8 | Cierro con la diferencia con el compuesto | |

## Qué es el interés simple

> El interés es lo que se paga por usar plata ajena durante un tiempo. En el interés simple, la tasa se aplica siempre sobre el capital inicial. Por eso todos los períodos gano lo mismo. Si pongo 10.000 pesos al 1 % mensual, gano 100 pesos cada mes.

| Letra | La digo así | Qué es |
|---|---|---|
| $$C$$ | "ce" o "capital" | La plata que pongo al principio |
| $$i$$ | "i" o "tasa" | Lo que gana cada peso por período. El 1 % se usa como 0,01 |
| $$n$$ | "ene" o "plazo" | Cuántos períodos dura |
| $$I$$ | "interés" | La ganancia en pesos |
| $$C_n$$ | "ce ene" o "monto" | Lo que tengo al final |

## Fórmula principal: el monto

$$
C_n = C \cdot (1 + i \cdot n)
$$

> La fórmula principal es la del monto: capital, por uno más i por ene. El monto es lo que tengo al final, o sea el capital que puse más el interés que gané.

**Cómo se arma.**

> En un período gano capital por tasa. Como todos los períodos gano lo mismo, en ene períodos gano capital por tasa por plazo. Al capital le sumo ese interés. Como el capital aparece en los dos términos, lo saco como factor común.

$$
\begin{gathered}
C_n = C + I \\[0.7em]
C_n = C + C \cdot i \cdot n \\[0.7em]
C_n = C \cdot (1 + i \cdot n)
\end{gathered}
$$

**Ejemplo.**

> 0,01 por 3 es 0,03. Más 1, es 1,03. Y 10.000 por 1,03 da 10.300 pesos.

Si el profesor prefiere que arranques por $$I = C \cdot i \cdot n$$, el camino es el mismo: empezás por "en un período gano capital por tasa" y de ahí armás el monto.

## De la principal al interés

> El interés es la diferencia entre el monto y el capital. Si en la fórmula principal distribuyo y resto el capital, me queda capital por tasa por plazo.

$$
\begin{gathered}
I = C_n - C \\[0.7em]
I = C + C \cdot i \cdot n - C \\[0.7em]
I = C \cdot i \cdot n
\end{gathered}
$$

**Ejemplo.**

> 10.300 menos 10.000 son 300 pesos. Y 10.000 por 0,01 por 3 también da 300.

## De la principal al capital

> En la fórmula principal, uno más i por ene está multiplicando al capital. Lo paso dividiendo, y el capital queda solo.

$$
C = \frac{C_n}{1 + i \cdot n}
$$

**Ejemplo.**

> 10.300 dividido 1,03 da 10.000.

## De la principal a la tasa

> Son tres pasos. Primero el capital, que multiplica, pasa dividiendo. Después el uno, que suma, pasa restando. Al final el plazo, que multiplica a la tasa, pasa dividiendo.

$$
\begin{gathered}
C_n = C \cdot (1 + i \cdot n) \\[0.7em]
\frac{C_n}{C} = 1 + i \cdot n \\[0.7em]
\frac{C_n}{C} - 1 = i \cdot n \\[0.7em]
i = \left(\frac{C_n}{C} - 1\right) \cdot \frac{1}{n}
\end{gathered}
$$

**Ejemplo.**

> 10.300 dividido 10.000 es 1,03. Menos 1, queda 0,03. Dividido 3 meses, da 0,01, que es el 1 % mensual.

## De la principal al plazo

> Hago los mismos pasos que para la tasa. Cuando llego a i por ene, en lugar de pasar dividiendo el plazo, paso dividiendo la tasa.

$$
\begin{gathered}
\frac{C_n}{C} - 1 = i \cdot n \\[0.7em]
n = \left(\frac{C_n}{C} - 1\right) \cdot \frac{1}{i}
\end{gathered}
$$

**Ejemplo.**

> 1,03 menos 1 es 0,03. Dividido 0,01, da 3 meses.

## Si el dato es el interés en pesos

> Cuando me dan el interés en lugar del monto, parto de interés igual a capital por tasa por plazo. Lo que busco queda solo y los otros dos pasan dividiendo.

$$
\begin{gathered}
C = \frac{I}{i \cdot n} \\[0.7em]
i = \frac{I}{C \cdot n} \\[0.7em]
n = \frac{I}{C \cdot i}
\end{gathered}
$$

**Ejemplo.**

> Para el capital, 300 dividido 0,03 da 10.000. Para la tasa, 300 dividido 30.000 da 0,01. Para el plazo, 300 dividido 100 da 3.

## Los factores

$$
\begin{gathered}
\text{capitalización: } (1 + i \cdot n) \\[0.7em]
\text{actualización: } \frac{1}{1 + i \cdot n}
\end{gathered}
$$

> En la fórmula principal, lo que multiplica al capital es el factor de capitalización: lleva un valor de hoy al futuro. En la del capital aparece su inverso, el factor de actualización, que trae un valor futuro a hoy.

**Ejemplo.**

> 10.000 por 1,03 me lleva a 10.300. Y 10.300 dividido 1,03 me trae de vuelta a 10.000.

## Cierre: diferencia con el interés compuesto

> En el interés simple la tasa se aplica siempre sobre el capital inicial, así que el interés de cada período es constante. En el compuesto los intereses se suman al capital y generan más intereses, así que el interés va creciendo. En la fórmula se ve en la ene: en el simple está multiplicando a la tasa y en el compuesto está como exponente.

La comparación completa, con números, está en "Oral: interés compuesto".

## Otras que pueden preguntarte

**Plazo en días.**

$$
n = \frac{\text{días}}{365}
$$

> La tasa y el plazo tienen que estar en la misma unidad de tiempo. Si la tasa es anual y el plazo está en días, divido los días por 365. Por ejemplo, 3.000 pesos al 6 % anual durante 32 días son 3.000 por uno más 0,06 por 32 sobre 365, que da 3.015,78 pesos.

**Plazo promedio y tasa promedio.**

$$
\begin{gathered}
\text{plazo promedio} = \frac{\sum (\text{capital} \cdot \text{plazo})}{\sum \text{capital}} \\[0.7em]
\text{tasa promedio} = \frac{\sum (\text{capital} \cdot \text{tasa})}{\sum \text{capital}}
\end{gathered}
$$

> Es un solo plazo, o una sola tasa, que reemplaza a varios y da el mismo interés total. Multiplico cada capital por su plazo, sumo y divido por la suma de los capitales. Por ejemplo, 1.000 pesos a 2 meses y 3.000 pesos a 6 meses: 2.000 más 18.000 son 20.000, dividido 4.000, da 5 meses.

El plazo promedio se usa si todos los capitales tienen la misma tasa. La tasa promedio, si todos tienen el mismo plazo.
