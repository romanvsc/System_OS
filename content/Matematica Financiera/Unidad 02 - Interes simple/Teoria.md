# Interés simple: teoría

En el interés simple la tasa se aplica **siempre sobre el capital inicial**. El capital expuesto a interés es el mismo en todos los períodos.

## Fórmulas (hoja de la cátedra)

$$
I = C \cdot i \cdot n
\qquad\qquad
C_n = C \cdot (1 + i \cdot n)
\qquad\qquad
I = C_n - C
$$

| Busco | Fórmulas |
|---|---|
| Capital | $$C = \dfrac{I}{i \cdot n}$$ · $$C = \dfrac{C_n}{1 + i \cdot n}$$ |
| Tasa | $$i = \dfrac{I}{C \cdot n}$$ · $$i = \left[\dfrac{C_n}{C} - 1\right] \cdot \dfrac{1}{n}$$ |
| Plazo | $$n = \dfrac{I}{C \cdot i}$$ · $$n = \left[\dfrac{C_n}{C} - 1\right] \cdot \dfrac{1}{i}$$ |

- **Factor de capitalización** $$(1 + i \cdot n)$$: lleva un valor presente al futuro.
- **Factor de actualización** $$\dfrac{1}{1 + i \cdot n}$$: trae un valor futuro al presente.

### ¿Qué significa cada letra?

| Letra | Nombre | Qué es | Ejemplo |
|---|---|---|---|
| $$C$$ | Capital inicial (o valor presente) | La plata que se presta o se deposita al principio. | $ 10.000 |
| $$i$$ | Tasa de interés | Lo que se gana por cada peso en un período, escrita en **tanto por uno** (el porcentaje dividido 100). | 1 % mensual → $$0{,}01$$ |
| $$n$$ | Plazo | Cantidad de períodos que dura la operación, medidos en la **misma unidad** que la tasa. | 3 meses → $$3$$ |
| $$I$$ | Interés | La ganancia en pesos: lo que se suma al capital. | $ 300 |
| $$C_n$$ | Monto (o valor final) | Lo que se tiene al final: capital más interés. El subíndice $$n$$ dice "después de $$n$$ períodos". | $ 10.300 |

## Ejemplo del apunte

$ 10.000 al 1 % mensual durante 3 meses: cada mes se ganan $ 100 (1 % de 10.000).

$$
I = 10.000 \cdot 0{,}01 \cdot 3 = 300
\qquad
C_n = 10.000 \cdot (1 + 0{,}01 \cdot 3) = 10.300
$$

## Interés constante, rendimiento decreciente

El interés de cada período es constante ($ 100), pero sobre un capital que crece: el primer mes es el 1 % de 10.000, el segundo el 0,99 % de 10.100 y el tercero el 0,98 % de 10.200. Por eso se dice que el rendimiento periódico es decreciente.

## Adecuación del plazo a la tasa

La tasa y el plazo tienen que estar en la **misma unidad de tiempo**. Si la tasa es anual y el plazo está en días, la materia usa el **año de 365 días**. Ejemplo: $ 3.000 al 6 % anual durante 32 días:

$$
C_n = 3.000 \cdot \left(1 + 0{,}06 \cdot \frac{32}{365}\right) = 3.015{,}78
$$

Si la tasa es mensual y el plazo está en meses, no hay que convertir nada.

## Capitales múltiples

Cuando hay varios capitales que entran en fechas distintas, se calcula el monto de cada uno por su plazo y se suman. Ejemplo del apunte: préstamo de $ 2.000 el 31/03, $ 3.000 el 30/04 y $ 1.000 el 31/05, todo cancelado el 31/08 al 8,3 % anual:

$$
C_n = 2.000\left(1 + 0{,}083 \cdot \tfrac{153}{365}\right) + 3.000\left(1 + 0{,}083 \cdot \tfrac{123}{365}\right) + 1.000\left(1 + 0{,}083 \cdot \tfrac{92}{365}\right)
$$

## Reinversión

Si el monto se reinvierte, el segundo tramo parte del monto del primero: $ 20.000 por 30 días al 9 % dan 20.147,95; reinvertidos 30 días al 10 % dan 20.313,55. Al reinvertir, los intereses empiezan a generar intereses: es la idea del interés compuesto.
