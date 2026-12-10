# Oral: rentas

El ejemplo es siempre el mismo: **3 cuotas mensuales de $ 1.000 al 2 % mensual**.

## El recorrido completo

La fórmula principal es la del **valor actual de una renta vencida**. Las demás salen de ella:

| Paso | Qué le hago a la principal | Llego a |
|---|---|---|
| 1 | Es la principal | $$V = c \cdot \dfrac{1 - v^n}{i}$$ |
| 2 | Despejo la cuota | $$c = \dfrac{V \cdot i}{1 - v^n}$$ |
| 3 | Despejo $$n$$ con logaritmos | Cantidad de cuotas |
| 4 | La multiplico por $$(1+i)^n$$ | Valor final: $$A_n = c \cdot \dfrac{(1+i)^n - 1}{i}$$ |
| 5 | La multiplico por $$(1+i)$$ | Renta adelantada |
| 6 | La divido por $$(1+i)^t$$ | Renta diferida |
| 7 | Hago que las cuotas sean infinitas | Renta perpetua: $$V = \dfrac{c}{i}$$ |

> Parto del valor actual de una renta vencida, que es traer todas las cuotas a hoy y sumarlas. Si la llevo al final, tengo el valor final. Si cada cuota se paga un mes antes, es adelantada. Si empieza más tarde, es diferida. Y si nunca termina, es perpetua.

## Qué es una renta

> Una renta es una serie de pagos o cobros que se repiten cada cierto tiempo, como las cuotas de un préstamo, un alquiler o un ahorro mensual. Valuar una renta es calcular cuánto valen todas las cuotas juntas en una fecha.

| Letra | La digo así | Qué es |
|---|---|---|
| $$c$$ | "ce" o "cuota" | El importe de cada pago |
| $$n$$ | "ene" | Cuántas cuotas hay |
| $$i$$ | "i" o "tasa" | La tasa del período de pago |
| $$v$$ | "ve minúscula" | Uno sobre uno más i. Trae un peso un período hacia atrás |
| $$V$$ | "valor actual" | Lo que valen todas las cuotas hoy |
| $$A_n$$ | "valor final" | Lo que valen todas las cuotas al final |

## Fórmula principal: valor actual de una renta vencida

$$
\begin{gathered}
V = c \cdot \frac{1 - v^n}{i} \\[0.7em]
v = \frac{1}{1 + i}
\end{gathered}
$$

**Qué es.** Lo que valen hoy todas las cuotas, cuando cada una se paga al final del período. En un préstamo, es la plata que me prestan.

**Cómo la digo.**

> El valor actual es la cuota, por uno menos ve a la ene, sobre i. Ve es uno sobre uno más i.

**Cómo se llega.**

> Traigo cada cuota a hoy. La primera la multiplico por ve, la segunda por ve al cuadrado, y así hasta la última, por ve a la ene. Saco la cuota como factor común y en el paréntesis me queda una progresión geométrica, donde cada término es el anterior por ve. Aplico la fórmula de la suma de esa progresión, simplifico y queda uno menos ve a la ene, sobre i.

$$
\begin{gathered}
V = c \cdot (v + v^2 + \dots + v^n) \\[0.7em]
V = c \cdot v \cdot \frac{1 - v^n}{1 - v} \\[0.7em]
V = c \cdot \frac{1 - v^n}{i}
\end{gathered}
$$

El último paso, si te lo piden:

> Ve dividido uno menos ve es igual a uno sobre i. Si multiplico arriba y abajo por uno más i, arriba queda uno y abajo queda uno más i menos uno, que es i.

**Ejemplo.**

> Uno sobre 1,02 al cubo es 0,942322. Uno menos eso es 0,057678. Dividido 0,02 da 2,883883. Por 1.000, el valor actual es 2.883,88 pesos. Da menos que 3.000 porque las cuotas incluyen intereses.

## Cuota a partir del valor actual

$$
c = \frac{V \cdot i}{1 - v^n}
$$

**Qué es.** Cuánto pago por mes para devolver un préstamo.

**Cómo la digo.**

> La cuota es el valor actual por la tasa, dividido uno menos ve a la ene.

**Cómo se llega.**

> En la fórmula del valor actual, la i que divide pasa multiplicando y uno menos ve a la ene pasa dividiendo.

**Ejemplo.**

> Me prestan 1.500 pesos en 3 cuotas al 2 % mensual. 1.500 por 0,02 son 30. Dividido 0,057678, da una cuota de 520,13 pesos.

## Cantidad de cuotas a partir del valor actual

$$
n = \frac{-\log\left(1 - \dfrac{V \cdot i}{c}\right)}{\log(1 + i)}
$$

**Qué es.** En cuántas cuotas termino de pagar.

**Cómo la digo.**

> Es menos el logaritmo de uno menos valor actual por i sobre la cuota, dividido el logaritmo de uno más i.

**Cómo se llega.**

> Dejo solo ve a la ene, que es uno menos valor actual por i sobre cuota. Como ene está en el exponente, aplico logaritmos. El signo menos aparece porque ve es uno más i elevado a la menos uno.

$$
\begin{gathered}
v^n = 1 - \frac{V \cdot i}{c} \\[0.7em]
-n \cdot \log(1 + i) = \log\left(1 - \frac{V \cdot i}{c}\right)
\end{gathered}
$$

**Ejemplo.**

> 2.883,88 por 0,02 sobre 1.000 es 0,057678. Uno menos eso es 0,942322, y su logaritmo es menos 0,025801. Le cambio el signo, lo divido por el logaritmo de 1,02, que es 0,008600, y da 3 cuotas.

**Cuidado con la hoja de fórmulas.** En la hoja manuscrita falta el signo menos de adelante. Sin ese signo, la cantidad de cuotas da negativa. El apunte lo lleva.

## Valor final de una renta vencida

$$
A_n = c \cdot \frac{(1 + i)^n - 1}{i}
$$

**Qué es.** Lo que junté al final si deposito una cuota todos los meses.

**Cómo la digo.**

> El valor final es la cuota, por uno más i a la ene, menos uno, sobre i.

**Cómo se llega.**

> Tomo el valor actual y lo llevo al final, multiplicándolo por uno más i a la ene. Al distribuir, el uno se transforma en uno más i a la ene. Y ve a la ene por uno más i a la ene da uno, porque son inversos.

$$
\begin{gathered}
A_n = V \cdot (1 + i)^n \\[0.7em]
A_n = c \cdot \frac{(1 - v^n) \cdot (1 + i)^n}{i} \\[0.7em]
A_n = c \cdot \frac{(1 + i)^n - 1}{i}
\end{gathered}
$$

**Ejemplo.**

> 1,02 al cubo es 1,061208. Menos 1, es 0,061208. Dividido 0,02 da 3,0604. Por 1.000, junté 3.060,40 pesos.

## Cuota y cantidad de cuotas a partir del valor final

$$
\begin{gathered}
c = \frac{A_n \cdot i}{(1 + i)^n - 1} \\[0.7em]
n = \frac{\log\left(\dfrac{A_n \cdot i}{c} + 1\right)}{\log(1 + i)}
\end{gathered}
$$

**Qué son.** Cuánto tengo que depositar por mes, o durante cuántos meses, para juntar un monto.

**Cómo las digo.**

> La cuota es el valor final por la tasa, dividido uno más i a la ene menos uno. La cantidad de cuotas es el logaritmo de valor final por i sobre cuota, más uno, dividido el logaritmo de uno más i.

**Cómo se llega.**

> Para la cuota, paso la i multiplicando y el resto dividiendo. Para ene, dejo solo uno más i a la ene y aplico logaritmos.

**Ejemplo.**

> Quiero juntar 3.060,40 pesos en 3 meses. 3.060,40 por 0,02 es 61,208. Dividido 0,061208, da 1.000 pesos por mes. Para la cantidad de cuotas, 61,208 sobre 1.000, más 1, es 1,061208. Su logaritmo, dividido el de 1,02, da 3.

## Renta adelantada

$$
\begin{gathered}
V = c \cdot \frac{1 - v^n}{i} \cdot (1 + i) \\[0.7em]
A_n = c \cdot \frac{(1 + i)^n - 1}{i} \cdot (1 + i)
\end{gathered}
$$

**Qué es.** Una renta en la que cada cuota se paga al principio del período, como un alquiler.

**Cómo la digo.**

> Es la misma fórmula de la renta vencida, multiplicada por uno más i.

**Cómo se llega.**

> Cada cuota se paga un período antes que en la vencida. Entonces cada una gana un período más de interés, y por eso multiplico todo por uno más i.

**Ejemplo.**

> El valor actual vencido era 2.883,88. Por 1,02, el adelantado es 2.941,56 pesos. El valor final pasa de 3.060,40 a 3.121,61 pesos.

Para despejar la cuota o la cantidad de cuotas, la forma más corta de explicarlo es esta:

> Primero divido el valor actual o el valor final por uno más i. Con eso lo convierto en una renta vencida, y uso las fórmulas de la vencida.

## Renta diferida

$$
V = c \cdot \frac{1 - v^n}{i} \cdot \frac{1}{(1 + i)^t}
$$

**Qué es.** Una renta que empieza más adelante, como un préstamo con meses de gracia. La letra $$t$$ es cuántos períodos espero.

**Cómo la digo.**

> Es el valor actual de la renta vencida, dividido uno más i a la te.

**Cómo se llega.**

> La fórmula común me da el valor un período antes de la primera cuota. Como eso todavía está en el futuro, lo traigo a hoy actualizándolo te períodos más.

**Ejemplo.**

> Las mismas 3 cuotas, pero con 2 meses de espera. 2.883,88 dividido 1,02 al cuadrado da 2.771,90 pesos.

Si la renta diferida es adelantada, al final también se multiplica por $$(1 + i)$$.

## Renta perpetua

$$
\begin{gathered}
\text{vencida: } V = \frac{c}{i} \\[0.7em]
\text{adelantada: } V = \frac{c}{i} \cdot (1 + i)
\end{gathered}
$$

**Qué es.** Una renta con infinitas cuotas. Es la plata que tengo que poner hoy para cobrar esa cuota para siempre.

**Cómo la digo.**

> El valor actual es la cuota dividida la tasa. Si es adelantada, además multiplico por uno más i.

**Cómo se llega.**

> Parto de la renta vencida. Si la cantidad de cuotas es infinita, ve a la ene tiende a cero, porque una cuota muy lejana hoy no vale casi nada. Entonces uno menos cero es uno, y queda cuota sobre i.

**Ejemplo.**

> Quiero cobrar 1.000 pesos por mes para siempre, al 2 % mensual. 1.000 dividido 0,02 son 50.000 pesos. Se entiende fácil: el 2 % de 50.000 es justo 1.000, así que cobro los intereses y el capital no se toca. Si es adelantada, son 51.000 pesos.

De ahí salen los despejes $$c = V \cdot i$$ y $$i = \dfrac{c}{V}$$.

> Con 50.000 pesos al 2 % cobro 1.000 por mes. Y si con 50.000 cobro 1.000, la tasa es 1.000 sobre 50.000, o sea 2 %.

## Intereses de una renta

$$
\begin{gathered}
\text{pagados: } I = n \cdot c - V \\[0.7em]
\text{ganados: } I = A_n - n \cdot c
\end{gathered}
$$

**Cómo los digo.**

> En un préstamo, el interés es todo lo que pagué en cuotas menos lo que me prestaron. En un ahorro, es lo que junté menos todo lo que deposité.

**Ejemplo.**

> Pago 3 cuotas de 1.000 por un préstamo de 2.883,88: los intereses son 116,12 pesos. Si en cambio deposito 3 cuotas de 1.000 y junto 3.060,40, gané 60,40 pesos.

## Partes de la cuota y sistemas de amortización

$$
\begin{gathered}
\text{cuota} = \text{amortización} + \text{interés} \\[0.7em]
\text{interés} = \text{saldo} \cdot i
\end{gathered}
$$

**Qué es.** Cada cuota de un préstamo tiene dos partes. La amortización devuelve capital. El interés se calcula sobre lo que todavía debo, que se llama saldo.

**Cómo lo digo.**

> Hay tres sistemas. En el francés la cuota es constante: al principio pago más interés y después más capital. En el alemán es constante la amortización, que es el préstamo dividido la cantidad de cuotas, y la cuota va bajando. En el americano pago solo intereses y devuelvo todo el capital al final.

**Ejemplo.**

> Un préstamo de 1.500 pesos en 3 cuotas al 2 % mensual. El interés del primer mes es 1.500 por 0,02, o sea 30 pesos, en los tres sistemas.

| Sistema | Cuota 1 | Cuota 2 | Cuota 3 | Por qué |
|---|---|---|---|---|
| Francés | 520,13 | 520,13 | 520,13 | La cuota es fija. En la primera, 30 son interés y 490,13 capital |
| Alemán | 530 | 520 | 510 | Siempre 500 de capital, más 30, 20 y 10 de interés |
| Americano | 30 | 30 | 1.530 | Solo interés, y al final se devuelven los 1.500 |
