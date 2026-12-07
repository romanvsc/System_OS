# Interés compuesto: teoría

Los intereses de cada período se **suman al capital** y pasan a generar intereses. El capital expuesto crece período a período.

## Fórmulas (hoja de la cátedra)

$$
C_n = C \cdot (1 + i)^n
$$

| Busco | Fórmula |
|---|---|
| Capital | $$C_0 = \dfrac{C_n}{(1 + i)^n}$$ |
| Tasa | $$i = \left(\dfrac{C_n}{C}\right)^{1/n} - 1$$ |
| Plazo | $$n = \dfrac{\log C_n - \log C_0}{\log(1 + i)}$$ |
| Interés | $$I = C_n - C = C \cdot \left[(1 + i)^n - 1\right]$$ |

- **Factor de capitalización**: $$(1 + i)^n$$
- **Factor de actualización**: $$\dfrac{1}{(1 + i)^n} = (1 + i)^{-n}$$

### ¿Qué significa cada letra?

| Letra | Nombre | Qué es | Ejemplo |
|---|---|---|---|
| $$C$$ o $$C_0$$ | Capital inicial (o valor presente) | La plata al principio. El subíndice $$0$$ significa "en el momento 0", hoy. Las dos formas son lo mismo. | $ 10.000 |
| $$i$$ | Tasa de interés efectiva del período | Lo que se gana por cada peso en un período, en **tanto por uno** (porcentaje dividido 100). | 1 % mensual → $$0{,}01$$ |
| $$n$$ | Plazo | Cantidad de períodos de capitalización, en la **misma unidad** que la tasa. Va como exponente. | 3 meses → $$3$$ |
| $$C_n$$ | Monto (o valor final) | Lo que se tiene después de $$n$$ períodos, con los intereses ya sumados. | $ 10.303,01 |
| $$I$$ | Interés | La ganancia total en pesos: $$C_n - C$$. | $ 303,01 |
| $$\log$$ | Logaritmo | La operación que "baja" el exponente cuando la incógnita es $$n$$ (ver Unidad 1, pasaje de términos). | |

## Ejemplo del apunte

$ 10.000 al 1 % mensual durante 3 meses:

| Mes | Capital al inicio | Interés | Monto |
|---|---|---|---|
| 1 | 10.000,00 | 100,00 | 10.100,00 |
| 2 | 10.100,00 | 101,00 | 10.201,00 |
| 3 | 10.201,00 | 102,01 | 10.303,01 |

$$
C_3 = 10.000 \cdot 1{,}01^3 = 10.303{,}01
$$

Con interés simple el monto era 10.300; con compuesto, 10.303,01. Se llama **período de capitalización** al lapso al final del cual los intereses se agregan al capital.

## Interés creciente, rendimiento constante

El interés de cada período crece (100; 101; 102,01), pero siempre es el 1 % del capital de ese período: el rendimiento es constante. Es lo opuesto al interés simple.

## Simple contra compuesto

Para $$n = 1$$ los dos dan lo mismo. Para $$n > 1$$ el compuesto da más, y la diferencia crece con el tiempo (con $ 10.000 al 10 %: a los 10 períodos, 20.000 contra 25.937,42).

## Tasas variables

Si la tasa cambia por tramos, el factor total es el producto de los factores:

$$
C_n = C \cdot (1 + i_1)^{n_1} \cdot (1 + i_2)^{n_2} \cdot (1 + i_3)^{n_3}
$$

## Depósitos y retiros intermedios

Se avanza tramo por tramo: se capitaliza hasta la fecha del movimiento, se suma el depósito o se resta el retiro, y se sigue capitalizando.

$$
\text{Intereses} = \text{monto final} - \text{depósitos} + \text{retiros}
$$

## Tasa nominal y efectiva

- $$j_{(m)}$$: tasa nominal anual con $$m$$ capitalizaciones en el año.
- $$i_{(m)} = \dfrac{j_{(m)}}{m}$$: tasa efectiva del subperíodo.
- $$i_1, i_2, i_3$$ y $$n_1, n_2, n_3$$ (en tasas variables): la tasa y el plazo de cada tramo.
- $$e$$ (en capitalización continua): el número de Euler, $$e \approx 2{,}71828$$.
- Tasa efectiva anual:

$$
1 + i = \left[1 + i_{(m)}\right]^m = \left[1 + \frac{j_{(m)}}{m}\right]^m
$$

Ejemplo: 12 % nominal anual. Con capitalización semestral la efectiva anual es 12,36 % y con capitalización trimestral, 12,55 %. A igual tasa nominal, más capitalizaciones dan más tasa efectiva.

Para comparar colocaciones de distinto plazo se pasan a tasa efectiva anual con $$m = 365/\text{días}$$. Por ejemplo, 1 % en 30 días:

$$
i = (1{,}01)^{365/30} - 1 = 0{,}1287 = 12{,}87\ \%
$$

**Capitalización continua**: si $$m \to \infty$$, $$i = e^{j} - 1$$. Con $$j = 0{,}12$$ queda $$i = 0{,}127497$$.
