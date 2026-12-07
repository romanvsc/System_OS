# Relación entre i y d: teoría

Para comparar costos financieros conviene pensar en tasa de interés $$i$$. La relación matemática entre $$i$$ y $$d$$ permite traducir una en la otra.

### ¿Qué significa cada letra?

| Letra | Nombre | Qué es |
|---|---|---|
| $$i$$ | Tasa de interés (vencida) | Se cobra al final y se calcula sobre el valor presente. |
| $$d$$ | Tasa de descuento (adelantada) | Se cobra al principio y se calcula sobre el valor futuro. |
| $$n$$ | Plazo | Cantidad de períodos, en la misma unidad que las tasas. |

Las tasas van en **tanto por uno**: 20 % → $$0{,}20$$.

## La idea

Un acreedor presta $ 10.000 a un año y cobra el 20 % por adelantado: entrega $ 8.000. Desde el punto de vista del deudor, recibe 8.000 y devuelve 10.000: paga 2.000 de interés sobre 8.000.

$$
i = \frac{2.000}{8.000} = 0{,}25
$$

**Un 20 % adelantado equivale a un 25 % vencido.**

## Cómo se obtienen las fórmulas

Se igualan los factores de capitalización de cada régimen.

**Régimen simple**

$$
1 + i \cdot n = \frac{1}{1 - d \cdot n}
\quad\Longrightarrow\quad
i = \frac{d}{1 - d \cdot n}
\qquad
d = \frac{i}{1 + i \cdot n}
$$

**Régimen compuesto**

$$
(1 + i)^n = \frac{1}{(1 - d)^n}
\quad\Longrightarrow\quad
i = \frac{d}{1 - d}
\qquad
d = \frac{i}{1 + i}
$$

## Para tener en cuenta

1. En el régimen simple la relación **depende del plazo** $$n$$: no es constante.
2. En el régimen compuesto la relación **es constante**: no depende de ninguna variable.
3. La tasa de descuento siempre es **menor** que la tasa de interés equivalente: $$d$$ se aplica sobre un importe mayor (el valor futuro) e $$i$$ sobre uno menor (el valor presente).

## Cuadro de control del apunte (régimen simple)

| Dato | $$n$$ | Incógnita | Resultado |
|---|---|---|---|
| $$i = 0{,}04$$ mensual | 6 meses | $$d$$ | 0,032258 |
| $$i = 0{,}05$$ mensual | 7 meses | $$d$$ | 0,037037 |
| $$d = 0{,}02$$ mensual | 4 meses | $$i$$ | 0,021739 |
| $$d = 0{,}06$$ mensual | 5 meses | $$i$$ | 0,085714 |

## Aplicación cotidiana

Si una acción baja 5 % (una "tasa de descuento" sobre el valor de ayer), para volver al valor original tiene que subir:

$$
i = \frac{0{,}05}{1 - 0{,}05} = 0{,}0526 = 5{,}26\ \%
$$
