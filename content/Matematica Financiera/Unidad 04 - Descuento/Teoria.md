# Descuento: teoría

En el descuento se parte del **valor futuro** (valor nominal, el que figura en el documento: pagaré o cheque) y se calcula cuánto se recibe hoy. La diferencia entre el valor nominal y lo que se recibe es el descuento.

- El **interés** se calcula a partir del valor presente.
- El **descuento** aplica una tasa de descuento $$d$$ sobre el valor futuro.

### ¿Qué significa cada letra?

| Letra | Nombre | Qué es | Ejemplo |
|---|---|---|---|
| $$C_n$$ | Valor nominal (o valor futuro) | El importe escrito en el documento, el que se cobra al vencimiento. | $ 10.000 |
| $$V$$ | Valor actual (o valor efectivo) | Lo que se recibe hoy si se cobra el documento antes de que venza. | $ 9.700 |
| $$D$$ | Descuento | Lo que se pierde por cobrar antes, en pesos: $$C_n - V$$. | $ 300 |
| $$d$$ | Tasa de descuento | Porcentaje por período que se descuenta, en **tanto por uno**. Se aplica sobre el valor futuro (no sobre el presente, como $$i$$). | 1 % mensual → $$0{,}01$$ |
| $$n$$ | Plazo | Períodos que faltan para el vencimiento, en la **misma unidad** que la tasa. | 3 meses → $$3$$ |
| $$i$$ | Tasa de interés | Aparece al final, en "tasa vencida": la tasa que se aplica sobre el valor presente. | |

## Descuento comercial (régimen simple)

La tasa se aplica siempre sobre el valor nominal. También se llama interés adelantado.

$$
D = C_n \cdot d \cdot n
\qquad\qquad
V = C_n - D = C_n \cdot (1 - d \cdot n)
$$

| Busco | Desde el valor actual | Desde el descuento |
|---|---|---|
| Tasa | $$d = \left(1 - \dfrac{V}{C_n}\right) \cdot \dfrac{1}{n}$$ | $$d = \dfrac{D}{C_n \cdot n}$$ |
| Plazo | $$n = \left(1 - \dfrac{V}{C_n}\right) \cdot \dfrac{1}{d}$$ | $$n = \dfrac{D}{C_n \cdot d}$$ |
| Valor nominal | $$C_n = \dfrac{V}{1 - d \cdot n}$$ | $$C_n = \dfrac{D}{d \cdot n}$$ |

- Factor de actualización: $$(1 - d \cdot n)$$. Factor de capitalización: $$(1 - d \cdot n)^{-1}$$.

Ejemplo: documento de $ 10.000 a 3 meses al 1 % mensual:

$$
D = 10.000 \cdot 0{,}01 \cdot 3 = 300
\qquad
V = 10.000 \cdot (1 - 0{,}01 \cdot 3) = 9.700
$$

## Descuento compuesto

El descuento de cada período se calcula sobre el valor al final de ese período (mirando el tiempo desde el futuro hacia el presente).

$$
V = C_n \cdot (1 - d)^n
$$

| Busco | Fórmula |
|---|---|
| Valor nominal | $$C_n = \dfrac{V}{(1 - d)^n}$$ |
| Tasa | $$d = 1 - \left(\dfrac{V}{C_n}\right)^{1/n}$$ |
| Plazo | $$n = \dfrac{\log V - \log C_n}{\log(1 - d)}$$ |
| Descuento | $$D = C_n - V$$ |

- Factor de actualización: $$(1 - d)^n$$. Factor de capitalización: $$(1 - d)^{-n}$$.

Mismo ejemplo con descuento compuesto: descuentos de 100, 99 y 98,01, así que $$V = 10.000 \cdot 0{,}99^3 = 9.702{,}99$$. Para $$n > 1$$ el valor actual es mayor que con descuento comercial, porque el descuento de cada período es decreciente.

## Adecuación del plazo a la tasa

Igual que en el interés: tasa y plazo en la misma unidad; con días y tasa anual, $$n = \text{días}/365$$.

## Tasa adelantada o vencida

Si el enunciado dice "tasa adelantada", es una tasa de descuento $$d$$. Si dice "vencida", es una tasa de interés $$i$$ y se actualiza con $$\dfrac{1}{1 + i \cdot n}$$ o $$\dfrac{1}{(1 + i)^n}$$.
