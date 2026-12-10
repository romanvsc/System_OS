# Oral: interés compuesto

El ejemplo es el mismo que en interés simple: **$ 10.000 al 1 % mensual durante 3 meses**. Así podés comparar los dos resultados.

## Para arrancar: qué es el interés compuesto

> En el interés compuesto, los intereses de cada período se suman al capital y empiezan a generar intereses. Por eso cada mes gano un poco más que el anterior. Con 10.000 pesos al 1 % gano 100 el primer mes, 101 el segundo y 102,01 el tercero.

Si te preguntan la diferencia con el simple:

> En el simple la tasa se aplica siempre sobre el capital inicial. En el compuesto se aplica sobre el capital con los intereses ya sumados. Para un solo período dan lo mismo. Para más de uno, el compuesto da más.

## Monto

$$
C_n = C \cdot (1 + i)^n
$$

**Qué es.** Lo que tengo al final, con los intereses de cada período ya sumados.

**Cómo la digo.**

> El monto es igual al capital, por uno más i, elevado a la ene.

**Cómo se llega.**

> Al final del primer período tengo el capital por uno más i. En el segundo, eso mismo vuelve a multiplicarse por uno más i, así que queda al cuadrado. En el tercero queda al cubo. Después de ene períodos, queda elevado a la ene.

$$
\begin{gathered}
C_1 = C \cdot (1 + i) \\[0.7em]
C_2 = C \cdot (1 + i)^2 \\[0.7em]
C_3 = C \cdot (1 + i)^3 \\[0.7em]
C_n = C \cdot (1 + i)^n
\end{gathered}
$$

**Ejemplo.**

> 1,01 al cubo es 1,030301. Por 10.000, da 10.303,01 pesos. Con interés simple eran 10.300. Los 3,01 de diferencia son intereses ganados sobre intereses.

## Interés

$$
\begin{gathered}
I = C_n - C \\[0.7em]
I = C \cdot \left[(1 + i)^n - 1\right]
\end{gathered}
$$

**Qué es.** La ganancia total en pesos.

**Cómo la digo.**

> El interés es el monto menos el capital. También puedo decir capital, por uno más i a la ene, menos uno.

**Cómo se llega.**

> Reemplazo el monto por su fórmula y saco el capital como factor común. El menos uno es el capital que resto.

**Ejemplo.**

> 10.303,01 menos 10.000 da 303,01 pesos.

## Capital

$$
C = \frac{C_n}{(1 + i)^n}
$$

**Qué es.** Cuánto tengo que poner hoy para llegar a un monto.

**Cómo la digo.**

> El capital es el monto dividido uno más i a la ene.

**Cómo se llega.**

> Uno más i a la ene está multiplicando al capital, entonces pasa dividiendo.

**Ejemplo.**

> 10.303,01 dividido 1,030301 da 10.000.

## Tasa

$$
i = \left(\frac{C_n}{C}\right)^{1/n} - 1
$$

**Qué es.** La tasa por período que me llevó de ese capital a ese monto.

**Cómo la digo.**

> La tasa es el monto sobre el capital, elevado a uno sobre ene, menos uno. Elevar a uno sobre ene es lo mismo que sacar la raíz enésima.

**Cómo se llega.**

> Primero paso el capital dividiendo. Después saco el exponente ene con una raíz enésima. Al final, el uno que está sumando pasa restando.

$$
\begin{gathered}
\frac{C_n}{C} = (1 + i)^n \\[0.7em]
\left(\frac{C_n}{C}\right)^{1/n} = 1 + i \\[0.7em]
\left(\frac{C_n}{C}\right)^{1/n} - 1 = i
\end{gathered}
$$

**Ejemplo.**

> 10.303,01 dividido 10.000 es 1,030301. La raíz cúbica es 1,01. Menos 1, da 0,01, o sea 1 % mensual.

## Plazo

$$
n = \frac{\log C_n - \log C}{\log(1 + i)}
$$

**Qué es.** Cuántos períodos hacen falta para llegar al monto.

**Cómo la digo.**

> El plazo es el logaritmo del monto, menos el logaritmo del capital, dividido el logaritmo de uno más i.

**Cómo se llega.**

> La incógnita está en el exponente, y para bajarla uso logaritmos. Paso el capital dividiendo y aplico logaritmo de los dos lados. El exponente baja multiplicando. El logaritmo de una división es una resta de logaritmos, y de ahí sale el numerador.

$$
\begin{gathered}
\log\frac{C_n}{C} = n \cdot \log(1 + i) \\[0.7em]
n = \frac{\log C_n - \log C}{\log(1 + i)}
\end{gathered}
$$

**Ejemplo.**

> El logaritmo de 10.303,01 es 4,012964 y el de 10.000 es 4. La resta da 0,012964. El logaritmo de 1,01 es 0,004321. Divido y da 3 meses.

## Factor de capitalización y factor de actualización

$$
\begin{gathered}
\text{capitalización: } (1 + i)^n \\[0.7em]
\text{actualización: } \frac{1}{(1 + i)^n} = (1 + i)^{-n}
\end{gathered}
$$

**Cómo los digo.**

> Para llevar plata al futuro multiplico por uno más i a la ene. Para traerla a hoy, divido por uno más i a la ene, que es lo mismo que multiplicar por uno más i a la menos ene.

**Ejemplo.**

> 10.000 por 1,030301 me lleva a 10.303,01 dentro de 3 meses. Si divido 10.303,01 por 1,030301, vuelvo a los 10.000 de hoy.

## Tasas que cambian por tramos

$$
C_n = C \cdot (1 + i_1)^{n_1} \cdot (1 + i_2)^{n_2}
$$

**Qué es.** El monto cuando la tasa cambia en el camino.

**Cómo la digo.**

> Multiplico el capital por el factor de cada tramo, cada uno con su tasa y su plazo.

**Cómo se llega.**

> El monto del primer tramo es el capital con el que empieza el segundo.

**Ejemplo.**

> 10.000 pesos, 2 meses al 1 % y después 1 mes al 2 %. Hago 10.000 por 1,01 al cuadrado, que da 10.201. Eso por 1,02 da 10.405,02 pesos.

## Tasa nominal y tasa efectiva

$$
\begin{gathered}
i_{(m)} = \frac{j_{(m)}}{m} \\[0.7em]
i = \left(1 + \frac{j_{(m)}}{m}\right)^m - 1
\end{gathered}
$$

**Qué son.** La nominal es la tasa anual que se anuncia. La efectiva es la que se gana de verdad en el año, con los intereses capitalizados. La letra $$j$$ es la nominal y $$m$$ es cuántas veces se capitaliza por año.

**Cómo la digo.**

> Divido la tasa nominal por la cantidad de capitalizaciones y tengo la tasa de cada subperíodo. Para la efectiva anual hago uno más esa tasa, elevado a la cantidad de capitalizaciones, menos uno.

**Cómo se llega.**

> Es la fórmula del monto aplicada a un peso durante un año. En el año capitaliza eme veces, y al final resto el peso que puse.

**Ejemplo.**

> 12 % nominal anual con capitalización semestral. Son dos capitalizaciones, así que cada semestre gano el 6 %. 1,06 al cuadrado es 1,1236. Menos 1, da 12,36 % efectivo anual.

## Tasas equivalentes

$$
i_2 = (1 + i_1)^{\,\text{días}_2 / \text{días}_1} - 1
$$

**Qué son.** Dos tasas de distinto plazo que, en el mismo tiempo, dan el mismo monto.

**Cómo la digo.**

> Uno más la tasa que tengo, elevado a los días que quiero sobre los días que tengo, menos uno.

**Cómo se llega.**

> El exponente dice cuántas veces entra el período que tengo en el que busco.

**Ejemplo.**

> 1 % en 30 días, y quiero la anual. Elevo 1,01 a 365 sobre 30 y le resto 1. Da 12,87 % efectivo anual.
