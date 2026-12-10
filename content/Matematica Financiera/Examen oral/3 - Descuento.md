# Oral: descuento

La exposición parte de la fórmula del **valor actual**, primero en el descuento comercial y después en el compuesto, y las demás salen de ahí. El ejemplo es siempre el mismo: **un cheque de $ 10.000 que vence en 3 meses, con una tasa de descuento del 1 % mensual**. Cuando leas "uno menos de", ese "de" es la letra $$d$$.

## El recorrido completo

| Paso | Comercial (simple) | Compuesto |
|---|---|---|
| Fórmula principal | $$V = C_n \cdot (1 - d \cdot n)$$ | $$V = C_n \cdot (1 - d)^n$$ |
| Descuento | $$D = C_n \cdot d \cdot n$$ | $$D = C_n - V$$ |
| Valor nominal | $$C_n = \dfrac{V}{1 - d \cdot n}$$ | $$C_n = \dfrac{V}{(1 - d)^n}$$ |
| Tasa | $$d = \left(1 - \dfrac{V}{C_n}\right) \cdot \dfrac{1}{n}$$ | $$d = 1 - \left(\dfrac{V}{C_n}\right)^{1/n}$$ |
| Plazo | $$n = \left(1 - \dfrac{V}{C_n}\right) \cdot \dfrac{1}{d}$$ | $$n = \dfrac{\log V - \log C_n}{\log(1 - d)}$$ |

Primero explicás qué es, después recorrés la columna del comercial, después la del compuesto, y cerrás con la diferencia entre los dos.

## Qué es el descuento

> Tengo un cheque que se cobra dentro de 3 meses, pero necesito la plata hoy. Se lo entrego a un banco o a un prestamista y me da un poco menos de lo que dice el cheque. Esa diferencia es el descuento.

| Letra | La digo así | Qué es |
|---|---|---|
| $$C_n$$ | "ce ene" o "valor nominal" | Lo que dice el documento |
| $$V$$ | "ve" o "valor actual" | Lo que recibo hoy |
| $$D$$ | "descuento" | Lo que me sacan, en pesos |
| $$d$$ | "de" o "tasa de descuento" | El porcentaje que me sacan por período |

## Comercial: la fórmula principal

$$
V = C_n \cdot (1 - d \cdot n)
$$

> En el descuento comercial, la tasa se aplica siempre sobre el valor nominal. La fórmula principal es la del valor actual: valor nominal, por uno menos de por ene.

**Cómo se arma.**

> En un período me descuentan el nominal por la tasa. Como todos los períodos me descuentan lo mismo, en total es nominal por tasa por plazo. El valor actual es el nominal menos ese descuento. Saco el nominal como factor común y llego a la fórmula.

$$
\begin{gathered}
V = C_n - D \\[0.7em]
V = C_n - C_n \cdot d \cdot n \\[0.7em]
V = C_n \cdot (1 - d \cdot n)
\end{gathered}
$$

**Ejemplo.**

> 0,01 por 3 es 0,03. Uno menos 0,03 es 0,97. Y 10.000 por 0,97 da 9.700 pesos.

## Comercial: de la principal al descuento

> El descuento es el nominal menos el valor actual. Con la fórmula principal me queda nominal por tasa por plazo.

$$
\begin{gathered}
D = C_n - V \\[0.7em]
D = C_n \cdot d \cdot n
\end{gathered}
$$

**Ejemplo.**

> 10.000 menos 9.700 son 300 pesos. Y 10.000 por 0,01 por 3 también da 300.

## Comercial: de la principal al valor nominal

> Uno menos de por ene está multiplicando al nominal. Lo paso dividiendo.

$$
C_n = \frac{V}{1 - d \cdot n}
$$

**Ejemplo.**

> 9.700 dividido 0,97 da 10.000.

## Comercial: de la principal a la tasa y al plazo

> Paso el nominal dividiendo. Como de por ene está restando, lo paso sumando para un lado y el cociente restando para el otro. Me queda de por ene igual a uno menos valor actual sobre nominal. Si busco la tasa, divido por el plazo. Si busco el plazo, divido por la tasa.

$$
\begin{gathered}
\frac{V}{C_n} = 1 - d \cdot n \\[0.7em]
d \cdot n = 1 - \frac{V}{C_n} \\[0.7em]
d = \left(1 - \frac{V}{C_n}\right) \cdot \frac{1}{n} \\[0.7em]
n = \left(1 - \frac{V}{C_n}\right) \cdot \frac{1}{d}
\end{gathered}
$$

**Ejemplo.**

> 9.700 sobre 10.000 es 0,97. Uno menos 0,97 es 0,03. Dividido 3 meses, da una tasa de 0,01. Dividido 0,01, da un plazo de 3 meses.

**Si el dato es el descuento en pesos,** los despejes salen de $$D = C_n \cdot d \cdot n$$. Lo que busco queda solo y los otros dos pasan dividiendo:

$$
\begin{gathered}
C_n = \frac{D}{d \cdot n} \\[0.7em]
d = \frac{D}{C_n \cdot n} \\[0.7em]
n = \frac{D}{C_n \cdot d}
\end{gathered}
$$

## Compuesto: la fórmula principal

$$
V = C_n \cdot (1 - d)^n
$$

> En el descuento compuesto, la tasa se aplica en cada período sobre lo que quedó después del descuento anterior. La fórmula principal es valor nominal, por uno menos de, elevado a la ene.

**Cómo se arma.**

> Miro el tiempo al revés, desde el vencimiento hacia hoy. Al retroceder un período, me queda el nominal por uno menos de. Retrocedo otro y vuelvo a multiplicar por uno menos de, así que queda al cuadrado. Después de ene períodos, queda elevado a la ene.

$$
\begin{gathered}
\text{1 período: } C_n \cdot (1 - d) \\[0.7em]
\text{2 períodos: } C_n \cdot (1 - d)^2 \\[0.7em]
\text{n períodos: } C_n \cdot (1 - d)^n
\end{gathered}
$$

**Ejemplo.**

> 0,99 al cubo es 0,970299. Por 10.000, da 9.702,99 pesos. El descuento es la diferencia: 297,01 pesos.

## Compuesto: de la principal al valor nominal

> Lo que multiplica al nominal pasa dividiendo.

$$
C_n = \frac{V}{(1 - d)^n}
$$

**Ejemplo.**

> 9.702,99 dividido 0,970299 da 10.000.

## Compuesto: de la principal a la tasa

> Paso el nominal dividiendo y saco la raíz enésima. Me queda uno menos de. Despejo de, y por eso el resultado es uno menos la raíz.

$$
\begin{gathered}
\frac{V}{C_n} = (1 - d)^n \\[0.7em]
\left(\frac{V}{C_n}\right)^{1/n} = 1 - d \\[0.7em]
d = 1 - \left(\frac{V}{C_n}\right)^{1/n}
\end{gathered}
$$

**Ejemplo.**

> 9.702,99 sobre 10.000 es 0,970299. La raíz cúbica es 0,99. Uno menos 0,99 da 0,01, o sea 1 % mensual.

## Compuesto: de la principal al plazo

> La incógnita está en el exponente, así que la bajo con logaritmos, igual que en el interés compuesto.

$$
\begin{gathered}
\frac{V}{C_n} = (1 - d)^n \\[0.7em]
\log\frac{V}{C_n} = n \cdot \log(1 - d) \\[0.7em]
n = \frac{\log V - \log C_n}{\log(1 - d)}
\end{gathered}
$$

**Ejemplo.**

> El logaritmo de 9.702,99 es 3,986906 y el de 10.000 es 4. La resta da menos 0,013094. El logaritmo de 0,99 es menos 0,004365. Menos dividido menos da más, y el resultado es 3 meses.

## Diferencia entre descuento comercial y compuesto

Esta es la parte que hay que saber explicar sí o sí.

> La diferencia está en sobre qué se calcula el descuento. En el comercial, la tasa se aplica siempre sobre el valor nominal, así que todos los períodos me descuentan lo mismo. En el compuesto, se aplica sobre lo que va quedando, así que cada descuento es menor que el anterior.

| | Comercial (simple) | Compuesto |
|---|---|---|
| Fórmula principal | $$C_n \cdot (1 - d \cdot n)$$ | $$C_n \cdot (1 - d)^n$$ |
| Dónde está la $$n$$ | Multiplica a la tasa | Es el exponente |
| Sobre qué se calcula | Siempre el valor nominal | Lo que queda después de cada descuento |
| Descuento de cada mes | 100, 100 y 100: constante | 100, 99 y 98,01: decreciente |
| Descuento total | $ 300 | $ 297,01 |
| Lo que recibo hoy | $ 9.700 | $ 9.702,99 |

**Con el ejemplo.**

> Por el mismo cheque, el comercial me da 9.700 pesos y el compuesto 9.702,99. Con el compuesto me descuentan menos, porque la base se va achicando. En un solo período dan lo mismo.

**Un dato que ayuda a verlo.**

> Con descuento comercial al 1 % mensual, a los 100 meses el cheque no vale nada, porque uno por ciento por 100 es el 100 %. Con el compuesto nunca llega a cero: a los 100 meses todavía vale 3.660,32 pesos.

## Diferencia entre descuento e interés

> El interés parte del valor presente y va hacia el futuro. El descuento parte del valor futuro, el que está escrito en el documento, y viene hacia hoy. Por eso en interés sumo, uno más i, y en descuento resto, uno menos de.

En el interés, el compuesto da un monto mayor porque los intereses crecen. En el descuento, el compuesto da un valor actual mayor porque los descuentos se achican.

## Los factores

| | Comercial | Compuesto |
|---|---|---|
| Actualización (traer a hoy) | $$1 - d \cdot n$$ | $$(1 - d)^n$$ |
| Capitalización (llevar al futuro) | $$\dfrac{1}{1 - d \cdot n}$$ | $$(1 - d)^{-n}$$ |

> En descuento, el factor que aparece en la fórmula principal es el de actualización, porque traigo el nominal a hoy. El de capitalización es su inverso.
