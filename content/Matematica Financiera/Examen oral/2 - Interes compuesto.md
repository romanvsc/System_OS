# Oral: interés compuesto

Igual que en el simple, la exposición parte de la fórmula del **monto** y las demás salen de ella. El ejemplo es el mismo, **$ 10.000 al 1 % mensual durante 3 meses**, para poder comparar.

## El recorrido completo

| Paso | Qué hago | Llego a |
|---|---|---|
| 1 | Explico qué es | |
| 2 | Armo la fórmula principal | $$C_n = C \cdot (1 + i)^n$$ |
| 3 | Le resto el capital | $$I = C \cdot [(1 + i)^n - 1]$$ |
| 4 | Paso la potencia dividiendo | $$C = \dfrac{C_n}{(1 + i)^n}$$ |
| 5 | Saco el exponente con una raíz | $$i = \left(\dfrac{C_n}{C}\right)^{1/n} - 1$$ |
| 6 | Bajo el exponente con logaritmos | $$n = \dfrac{\log C_n - \log C}{\log(1 + i)}$$ |
| 7 | Nombro los factores | $$(1 + i)^n$$ y su inverso |
| 8 | Explico la diferencia con el simple | |

## Qué es el interés compuesto

> En el interés compuesto, los intereses de cada período se suman al capital y pasan a generar intereses. Por eso cada mes gano un poco más que el anterior. Con 10.000 pesos al 1 % gano 100 el primer mes, 101 el segundo y 102,01 el tercero.

## Fórmula principal: el monto

$$
C_n = C \cdot (1 + i)^n
$$

> La fórmula principal es la del monto: capital, por uno más i, elevado a la ene.

**Cómo se arma.**

> Al final del primer período tengo el capital por uno más i. Ese monto es el capital del segundo período, así que vuelvo a multiplicar por uno más i y queda al cuadrado. En el tercero queda al cubo. Después de ene períodos, queda elevado a la ene.

$$
\begin{gathered}
C_1 = C \cdot (1 + i) \\[0.7em]
C_2 = C \cdot (1 + i) \cdot (1 + i) = C \cdot (1 + i)^2 \\[0.7em]
C_3 = C \cdot (1 + i)^3 \\[0.7em]
C_n = C \cdot (1 + i)^n
\end{gathered}
$$

**Ejemplo.**

> 1,01 al cubo es 1,030301. Por 10.000, da 10.303,01 pesos.

## De la principal al interés

> El interés es el monto menos el capital. Reemplazo el monto por la fórmula principal y saco el capital como factor común. El menos uno es el capital que resto.

$$
\begin{gathered}
I = C_n - C \\[0.7em]
I = C \cdot (1 + i)^n - C \\[0.7em]
I = C \cdot \left[(1 + i)^n - 1\right]
\end{gathered}
$$

**Ejemplo.**

> 10.303,01 menos 10.000 da 303,01 pesos.

## De la principal al capital

> En la fórmula principal, uno más i a la ene está multiplicando al capital. Lo paso dividiendo.

$$
C = \frac{C_n}{(1 + i)^n}
$$

**Ejemplo.**

> 10.303,01 dividido 1,030301 da 10.000.

## De la principal a la tasa

> Primero el capital pasa dividiendo. La tasa está dentro de una potencia, así que saco el exponente con una raíz enésima, que es lo mismo que elevar a uno sobre ene. Al final el uno pasa restando.

$$
\begin{gathered}
\frac{C_n}{C} = (1 + i)^n \\[0.7em]
\left(\frac{C_n}{C}\right)^{1/n} = 1 + i \\[0.7em]
i = \left(\frac{C_n}{C}\right)^{1/n} - 1
\end{gathered}
$$

**Ejemplo.**

> 10.303,01 dividido 10.000 es 1,030301. La raíz cúbica es 1,01. Menos 1, da 0,01, o sea 1 % mensual.

## De la principal al plazo

> Acá la incógnita es el exponente, y para bajarla uso logaritmos. Paso el capital dividiendo y aplico logaritmo de los dos lados. El exponente baja multiplicando, y lo que lo acompaña pasa dividiendo. El logaritmo de una división es una resta de logaritmos, y de ahí sale el numerador.

$$
\begin{gathered}
\frac{C_n}{C} = (1 + i)^n \\[0.7em]
\log\frac{C_n}{C} = n \cdot \log(1 + i) \\[0.7em]
n = \frac{\log C_n - \log C}{\log(1 + i)}
\end{gathered}
$$

**Ejemplo.**

> El logaritmo de 10.303,01 es 4,012964 y el de 10.000 es 4. La resta da 0,012964. El logaritmo de 1,01 es 0,004321. Divido y da 3 meses.

## Los factores

$$
\begin{gathered}
\text{capitalización: } (1 + i)^n \\[0.7em]
\text{actualización: } \frac{1}{(1 + i)^n} = (1 + i)^{-n}
\end{gathered}
$$

> Lo que multiplica al capital en la fórmula principal es el factor de capitalización, que lleva plata al futuro. Su inverso es el de actualización, que la trae a hoy.

**Ejemplo.**

> 10.000 por 1,030301 me lleva a 10.303,01. Si divido 10.303,01 por 1,030301, vuelvo a los 10.000.

## Diferencia entre interés simple y compuesto

Esta es la parte que hay que saber explicar sí o sí.

> La diferencia está en sobre qué se calcula el interés. En el simple, la tasa se aplica siempre sobre el capital inicial. En el compuesto, se aplica sobre el capital más los intereses que ya se sumaron. Por eso se dice que hay interés sobre interés.

| | Simple | Compuesto |
|---|---|---|
| Fórmula principal | $$C \cdot (1 + i \cdot n)$$ | $$C \cdot (1 + i)^n$$ |
| Dónde está la $$n$$ | Multiplica a la tasa | Es el exponente |
| Sobre qué se calcula | Siempre el capital inicial | El capital con los intereses sumados |
| Interés de cada mes | 100, 100 y 100: constante | 100, 101 y 102,01: creciente |
| Rendimiento de cada mes | 1 %, 0,99 % y 0,98 %: decreciente | 1 %, 1 % y 1 %: constante |
| Monto a los 3 meses | $ 10.300 | $ 10.303,01 |
| Para despejar el plazo | Alcanza con pasar términos | Hacen falta logaritmos |

**Con el ejemplo.**

> Con los mismos 10.000 pesos, al 1 % y a 3 meses, el simple da 10.300 y el compuesto 10.303,01. Los 3,01 de diferencia son intereses ganados sobre los intereses.

**Cuándo se nota.**

> En un solo período dan lo mismo. Después el compuesto da más, y la diferencia crece con el tiempo. Con 10.000 pesos al 10 %, a los 10 períodos el simple da 20.000 y el compuesto 25.937,42.

**Lo del rendimiento, si te lo preguntan.**

> En el simple gano siempre 100 pesos, pero cada vez tengo más plata acumulada. El segundo mes son 100 sobre 10.100, que es el 0,99 %. Por eso el interés es constante y el rendimiento baja. En el compuesto pasa al revés: el interés sube y el rendimiento es siempre el 1 %.

## Otras que salen de la misma fórmula

**Tasas que cambian por tramos.**

$$
C_n = C \cdot (1 + i_1)^{n_1} \cdot (1 + i_2)^{n_2}
$$

> El monto del primer tramo es el capital del segundo. Entonces multiplico el capital por el factor de cada tramo. Por ejemplo, 10.000 pesos 2 meses al 1 % dan 10.201, y un mes más al 2 % dan 10.405,02.

**Tasa nominal y tasa efectiva.** La letra $$j$$ es la tasa nominal anual y $$m$$, las capitalizaciones por año.

$$
\begin{gathered}
i_{(m)} = \frac{j_{(m)}}{m} \\[0.7em]
i = \left(1 + \frac{j_{(m)}}{m}\right)^m - 1
\end{gathered}
$$

> La nominal es la tasa anual que se anuncia. La efectiva es la que se gana de verdad en el año. Es la fórmula del monto aplicada a un peso, que capitaliza eme veces, y al final le resto el peso. Por ejemplo, 12 % nominal con capitalización semestral: cada semestre es el 6 %, 1,06 al cuadrado es 1,1236, y da 12,36 % efectivo anual.

**Tasas equivalentes.**

$$
i_2 = (1 + i_1)^{\,\text{días}_2 / \text{días}_1} - 1
$$

> Son dos tasas de distinto plazo que en el mismo tiempo dan el mismo monto. El exponente dice cuántas veces entra el período que tengo en el que busco. Por ejemplo, 1 % en 30 días equivale a 1,01 elevado a 365 sobre 30, menos 1, que es 12,87 % anual.
