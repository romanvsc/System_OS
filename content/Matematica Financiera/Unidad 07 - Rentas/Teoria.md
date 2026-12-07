# Rentas: teoría

Una **renta** es una sucesión de pagos (o cobros), iguales o distintos. Los pagos se llaman cuotas o términos; el tiempo entre dos cuotas es el **período de pago**; el tiempo total es el **plazo**. "Valuar una renta" es calcular su valor en una fecha (época de valuación).

## Clasificación

- Por duración: **temporarias** (n cuotas) o **perpetuas** (infinitas).
- Por condición: **ciertas** o **inciertas** (dependen de un hecho aleatorio, como un seguro).
- Por las cuotas: **constantes** o **variables**.
- Por el momento de pago: **vencidas** (al final de cada período, las más comunes) o **adelantadas** (al principio, como un alquiler).
- Por el momento de valuación: **inmediatas** (en 0 o en 1), **diferidas** (antes de 0) o **anticipadas** (después de 1; si coincide con la última cuota o un período después, se llama **imposición**).
- Por la frecuencia: **periódicas** (pagos y capitalizaciones coinciden) o **fraccionadas**.

## Factor de actualización colectivo

En lugar de actualizar cuota por cuota, se usa la suma de una progresión geométrica. Con v = 1/(1 + i):

V = c·v + c·v² + … + c·vⁿ = c · (1 – vⁿ) / i

## Fórmulas (hoja de la cátedra)

| | Vencida | Adelantada |
|---|---|---|
| Valor actual | V = c · (1 – vⁿ)/i | V = c · (1 – vⁿ)/i · (1 + i) |
| Cuota desde V | c = V · i / (1 – vⁿ) | c = V · i / (1 – vⁿ) · 1/(1 + i) |
| n desde V | n = –log(1 – V·i/c) / log(1 + i) | n = –log[1 – V·i/(c(1+i))] / log(1 + i) |
| Valor final | A = c · [(1 + i)ⁿ – 1]/i | A = c · [(1 + i)ⁿ – 1]/i · (1 + i) |
| Cuota desde A | c = A · i / [(1 + i)ⁿ – 1] | c = A/(1 + i) · i/[(1 + i)ⁿ – 1] |
| n desde A | n = log(A·i/c + 1) / log(1 + i) | n = log[A·i/((1+i)·c) + 1] / log(1 + i) |

- **Diferida t períodos**: V = c · (1 – vⁿ)/i · 1/(1 + i)ᵗ (adelantada: además · (1 + i)).
- **Mover un valor**: V₀ = Vₓ / (1 + i)ᵗ lleva un valor al momento 0; An = Vₓ · (1 + i)ᵗ lo lleva al final.
- Relación: V(0) · (1 + i)ⁿ = A(n).
- **Intereses**: pagados = n·c – V ; ganados = A – n·c.

## Rentas perpetuas

- Vencida: V = c / i ; c = V · i ; i = c / V.
- Adelantada: V = c / i · (1 + i).

## Ejemplo del apunte

Préstamo de $ 1.500 en tres cuotas a 30, 60 y 90 días al 2 % mensual: c = 1.500 · 0,02 / (1 – 1,02⁻³) = $ 520,13.

## Rentas variables: descomposición

Cuando las cuotas cambian por tramos, se separa la renta en bloques de cuotas iguales. Cada bloque es una renta vencida que se valúa un período antes de su primera cuota y se trae al momento 0 con 1/(1 + i)ᵗ. Los pagos sueltos se actualizan uno por uno. El valor final es el valor actual · (1 + i)ⁿ.

## Tasa mensual con año civil

Si el enunciado pide año civil (365 días) con una TNA y capitalización mensual, la tasa del mes es i = TNA · 30/365. Si la tasa anual se divide por 12, se está usando el año comercial.

## Sistemas de amortización (introducción)

Una cuota tiene una parte de interés y una de amortización: c(p) = t(p) + I(p–1, p), con I(p–1, p) = V(p–1) · i.

- **Francés**: cuota constante, amortización creciente.
- **Alemán**: amortización constante t = V/n, cuota decreciente.
- **Americano**: solo intereses en cada cuota y todo el capital al final.
