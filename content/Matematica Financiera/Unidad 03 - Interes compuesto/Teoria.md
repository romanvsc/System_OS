# Interés compuesto: teoría

Los intereses de cada período se **suman al capital** y pasan a generar intereses. El capital expuesto crece período a período.

## Fórmulas (hoja de la cátedra)

| Busco | Fórmula |
|---|---|
| Monto | Cn = C · (1 + i)ⁿ |
| Capital | C₀ = Cn / (1 + i)ⁿ |
| Tasa | i = (Cn / C)^(1/n) – 1 |
| Plazo | n = (log Cn – log C₀) / log(1 + i) |
| Interés | I = Cn – C = C · [(1 + i)ⁿ – 1] |

- **Factor de capitalización**: (1 + i)ⁿ.
- **Factor de actualización**: 1 / (1 + i)ⁿ = (1 + i)⁻ⁿ.

## Ejemplo del apunte

$ 10.000 al 1 % mensual durante 3 meses:

| Mes | Capital al inicio | Interés | Monto |
|---|---|---|---|
| 1 | 10.000,00 | 100,00 | 10.100,00 |
| 2 | 10.100,00 | 101,00 | 10.201,00 |
| 3 | 10.201,00 | 102,01 | 10.303,01 |

Con interés simple el monto era 10.300; con compuesto, 10.303,01. Se llama **período de capitalización** al lapso al final del cual los intereses se agregan al capital.

## Interés creciente, rendimiento constante

El interés de cada período crece (100; 101; 102,01), pero siempre es el 1 % del capital de ese período: el rendimiento es constante. Es lo opuesto al interés simple.

## Simple contra compuesto

Para n = 1 los dos dan lo mismo. Para n > 1 el compuesto da más, y la diferencia crece con el tiempo (con $ 10.000 al 10 %: a los 10 períodos 20.000 contra 25.937,42).

## Tasas variables

Si la tasa cambia por tramos, el factor total es el producto de los factores: Cn = C · (1 + i₁)ⁿ¹ · (1 + i₂)ⁿ² · …

## Depósitos y retiros intermedios

Se avanza tramo por tramo: se capitaliza hasta la fecha del movimiento, se suma el depósito o se resta el retiro, y se sigue capitalizando. Los intereses ganados son: monto final – depósitos + retiros.

## Tasa nominal y efectiva

- **j(m)**: tasa nominal anual con m capitalizaciones en el año.
- **i(m) = j(m) / m**: tasa efectiva del subperíodo.
- **Tasa efectiva anual**: 1 + i = [1 + i(m)]ᵐ.

Ejemplo: 12 % nominal anual. Con capitalización semestral la efectiva anual es 12,36 % y con capitalización trimestral, 12,55 %. A igual tasa nominal, más capitalizaciones dan más tasa efectiva.

Para comparar colocaciones de distinto plazo se pasan a tasa efectiva anual con m = 365 / días: 1 % en 30 días → (1,01)^(365/30) – 1 = 12,87 % anual.

**Capitalización continua**: si m tiende a infinito, i = e^j – 1 (con j = 12 %, i = 12,7497 %).
