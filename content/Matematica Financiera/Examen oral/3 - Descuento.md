# Oral: descuento

El ejemplo es siempre el mismo: **un cheque de $ 10.000 que vence en 3 meses, con una tasa de descuento del 1 % mensual**.

## Para arrancar: qué es el descuento

> Tengo un cheque que se cobra dentro de 3 meses, pero necesito la plata hoy. Se lo entrego a un banco o a un prestamista y me da un poco menos de lo que dice el cheque. Esa diferencia es el descuento.

Si te preguntan la diferencia con el interés:

> El interés parte del valor presente y va hacia el futuro. El descuento parte del valor futuro, que es el que está escrito en el documento, y viene hacia hoy.

| Letra | La digo así | Qué es |
|---|---|---|
| $$C_n$$ | "ce ene" o "valor nominal" | Lo que dice el documento |
| $$V$$ | "ve" o "valor actual" | Lo que recibo hoy |
| $$D$$ | "descuento" | Lo que me sacan, en pesos |
| $$d$$ | "de minúscula" o "tasa de descuento" | El porcentaje que me sacan por período |

## Qué es el descuento comercial

> En el descuento comercial la tasa se aplica siempre sobre el valor nominal. Por eso el descuento de cada mes es siempre el mismo.

## Descuento comercial en pesos

$$
D = C_n \cdot d \cdot n
$$

**Qué es.** Lo que me descuentan en total, en pesos.

**Cómo la digo.**

> El descuento es el valor nominal, por la tasa de descuento, por el plazo.

**Cómo se llega.**

> En un período me descuentan el nominal por la tasa. Como todos los períodos me descuentan lo mismo, multiplico por el plazo.

**Ejemplo.**

> 10.000 por 0,01 son 100 pesos por mes. Por 3 meses, me descuentan 300 pesos.

## Valor actual comercial

$$
V = C_n \cdot (1 - d \cdot n)
$$

**Qué es.** Lo que recibo hoy.

**Cómo la digo.**

> El valor actual es el valor nominal, por uno menos de por ene.

**Cómo se llega.**

> El valor actual es el nominal menos el descuento. Reemplazo el descuento por su fórmula y saco el nominal como factor común.

$$
\begin{gathered}
V = C_n - D \\[0.7em]
V = C_n - C_n \cdot d \cdot n \\[0.7em]
V = C_n \cdot (1 - d \cdot n)
\end{gathered}
$$

**Ejemplo.**

> 0,01 por 3 es 0,03. Uno menos 0,03 es 0,97. Y 10.000 por 0,97 da 9.700 pesos.

## Valor nominal, tasa y plazo (comercial)

$$
\begin{gathered}
C_n = \frac{V}{1 - d \cdot n} \\[0.7em]
d = \left(1 - \frac{V}{C_n}\right) \cdot \frac{1}{n} \\[0.7em]
n = \left(1 - \frac{V}{C_n}\right) \cdot \frac{1}{d}
\end{gathered}
$$

**Qué son.** Los despejes de la fórmula del valor actual.

**Cómo los digo.**

> El nominal es el valor actual dividido uno menos de por ene. La tasa es uno menos valor actual sobre nominal, dividido el plazo. El plazo es igual, pero dividido la tasa.

**Cómo se llega.**

> Para el nominal, el paréntesis que multiplica pasa dividiendo. Para la tasa y el plazo, primero paso el nominal dividiendo. De uno menos de por ene despejo de por ene, que es uno menos valor actual sobre nominal. Después divido por lo que no busco.

$$
\begin{gathered}
\frac{V}{C_n} = 1 - d \cdot n \\[0.7em]
d \cdot n = 1 - \frac{V}{C_n}
\end{gathered}
$$

**Ejemplo.**

> 9.700 dividido 0,97 da 10.000 de nominal. Para la tasa, 9.700 sobre 10.000 es 0,97, y uno menos 0,97 es 0,03. Dividido 3 meses, da 0,01. Si en cambio divido 0,03 por la tasa de 0,01, me da 3 meses.

Si en lugar del valor actual te dan el descuento, los despejes salen de $$D = C_n \cdot d \cdot n$$:

$$
\begin{gathered}
C_n = \frac{D}{d \cdot n} \\[0.7em]
d = \frac{D}{C_n \cdot n} \\[0.7em]
n = \frac{D}{C_n \cdot d}
\end{gathered}
$$

> Lo que busco queda solo y los otros dos pasan dividiendo. Por ejemplo, la tasa es 300 dividido 10.000 por 3, que da 0,01.

## Factores del descuento comercial

$$
\begin{gathered}
\text{actualización: } (1 - d \cdot n) \\[0.7em]
\text{capitalización: } \frac{1}{1 - d \cdot n}
\end{gathered}
$$

**Cómo los digo.**

> Para traer el nominal a hoy multiplico por uno menos de por ene. Para volver del valor actual al nominal, divido por eso mismo.

**Ejemplo.**

> 10.000 por 0,97 da 9.700. Y 9.700 dividido 0,97 vuelve a 10.000.

## Qué es el descuento compuesto

> En el descuento compuesto, la tasa se aplica en cada período sobre lo que queda después del descuento anterior. Se mira el tiempo al revés, desde el vencimiento hacia hoy. Como la base se achica, cada descuento es menor: 100, después 99 y después 98,01.

## Valor actual compuesto

$$
V = C_n \cdot (1 - d)^n
$$

**Qué es.** Lo que recibo hoy si el descuento es compuesto.

**Cómo la digo.**

> El valor actual es el valor nominal, por uno menos de, elevado a la ene.

**Cómo se llega.**

> Al retroceder un período, me queda el nominal por uno menos de. Retrocedo otro y vuelvo a multiplicar por uno menos de, así que queda al cuadrado. Después de ene períodos, queda elevado a la ene.

**Ejemplo.**

> 0,99 al cubo es 0,970299. Por 10.000, da 9.702,99 pesos. Es más que los 9.700 del comercial, porque acá los descuentos van bajando.

El descuento en pesos sale por diferencia, $$D = C_n - V$$: 10.000 menos 9.702,99 son 297,01 pesos.

## Valor nominal compuesto

$$
C_n = \frac{V}{(1 - d)^n}
$$

**Cómo la digo.**

> El nominal es el valor actual dividido uno menos de a la ene.

**Cómo se llega.**

> Lo que multiplica al nominal pasa dividiendo.

**Ejemplo.**

> 9.702,99 dividido 0,970299 da 10.000.

## Tasa de descuento compuesto

$$
d = 1 - \left(\frac{V}{C_n}\right)^{1/n}
$$

**Cómo la digo.**

> La tasa es uno menos la raíz enésima de valor actual sobre nominal.

**Cómo se llega.**

> Paso el nominal dividiendo y saco la raíz enésima. Me queda uno menos de. Despejo de, y por eso el resultado es uno menos la raíz.

**Ejemplo.**

> 9.702,99 sobre 10.000 es 0,970299. La raíz cúbica es 0,99. Uno menos 0,99 da 0,01, o sea 1 % mensual.

## Plazo en descuento compuesto

$$
n = \frac{\log V - \log C_n}{\log(1 - d)}
$$

**Cómo la digo.**

> El plazo es el logaritmo del valor actual, menos el logaritmo del nominal, dividido el logaritmo de uno menos de.

**Cómo se llega.**

> Es igual que en interés compuesto: la incógnita está en el exponente y la bajo con logaritmos.

**Ejemplo.**

> El logaritmo de 9.702,99 es 3,986906 y el de 10.000 es 4. La resta da menos 0,013094. El logaritmo de 0,99 es menos 0,004365. Menos dividido menos da más, y el resultado es 3 meses.

## Factores del descuento compuesto

$$
\begin{gathered}
\text{actualización: } (1 - d)^n \\[0.7em]
\text{capitalización: } (1 - d)^{-n}
\end{gathered}
$$

**Cómo los digo.**

> Para traer a hoy multiplico por uno menos de a la ene. Para llevar al futuro uso el mismo factor con exponente negativo, que es lo mismo que dividir.

**Ejemplo.**

> 10.000 por 0,970299 da 9.702,99. Y 9.702,99 dividido 0,970299 vuelve a 10.000.
