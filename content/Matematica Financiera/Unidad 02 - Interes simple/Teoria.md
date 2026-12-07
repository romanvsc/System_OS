# Interés simple: teoría

En el interés simple la tasa se aplica **siempre sobre el capital inicial**. El capital expuesto a interés es el mismo en todos los períodos.

## Fórmulas (hoja de la cátedra)

| Busco | Fórmula |
|---|---|
| Interés | I = C · i · n   o   I = CF – C |
| Monto | Cn = C · (1 + i · n) |
| Capital | C = I / (i · n)   o   C = Cn / (1 + i · n) |
| Tasa | i = I / (C · n)   o   i = [Cn / C – 1] · 1/n |
| Plazo | n = I / (C · i)   o   n = [Cn / C – 1] · 1/i |

- **Factor de capitalización**: (1 + i·n). Lleva un valor presente al futuro.
- **Factor de actualización**: 1 / (1 + i·n). Trae un valor futuro al presente.

C: capital original; i: tasa en tanto por uno; n: cantidad de períodos.

## Ejemplo del apunte

$ 10.000 al 1 % mensual durante 3 meses: cada mes se ganan $ 100 (1 % de 10.000).
I = 10.000 · 0,01 · 3 = 300 y Cn = 10.000 · (1 + 0,01·3) = 10.300.

## Interés constante, rendimiento decreciente

El interés de cada período es constante ($ 100), pero sobre un capital que crece: el primer mes es el 1 % de 10.000, el segundo el 0,99 % de 10.100 y el tercero el 0,98 % de 10.200. Por eso se dice que el rendimiento periódico es decreciente.

## Adecuación del plazo a la tasa

La tasa y el plazo tienen que estar en la **misma unidad de tiempo**. Si la tasa es anual y el plazo está en días, la materia usa el **año de 365 días**:

$ 3.000 al 6 % anual durante 32 días → Cn = 3.000 · (1 + 0,06 · 32/365) = $ 3.015,78.

Si la tasa es mensual y el plazo está en meses, no hay que convertir nada.

## Capitales múltiples

Cuando hay varios capitales que entran en fechas distintas, se calcula el monto de cada uno por su plazo y se suman. Ejemplo del apunte: préstamo de $ 2.000 el 31/03, $ 3.000 el 30/04 y $ 1.000 el 31/05, todo cancelado el 31/08 al 8,3 % anual:

Cn = 2.000(1 + 0,083·153/365) + 3.000(1 + 0,083·123/365) + 1.000(1 + 0,083·92/365).

## Reinversión

Si el monto se reinvierte, el segundo tramo parte del monto del primero: $ 20.000 por 30 días al 9 % → 20.147,95; reinvertido 30 días al 10 % → 20.313,55. Al reinvertir los intereses empiezan a generar intereses: es la idea del interés compuesto.
