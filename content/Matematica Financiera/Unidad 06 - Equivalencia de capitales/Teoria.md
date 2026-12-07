# Equivalencia de capitales: teoría

Dos sumas de dinero disponibles en fechas distintas son **equivalentes** si, llevadas a una misma fecha con la misma tasa, valen lo mismo. La equivalencia permite **reemplazar pagos** y **prorrogar vencimientos**.

## Ejemplo del apunte (compuesto)

$ 1.102,50 en la fecha 2 y $ 1.215,51 en la fecha 4, al 5 % mensual compuesto, valen $ 1.000 en la fecha 0:

1.102,50 / 1,05² = 1.215,51 / 1,05⁴ = 1.000.

## Cómo se plantea

1. Se elige una **fecha de valuación** (fecha focal).
2. Se lleva cada capital a esa fecha: si vence antes se **capitaliza**, si vence después se **actualiza**.
3. Se iguala lo que se debe con lo que se propone pagar y se despeja la incógnita (importe, fecha o tasa).

Se puede usar cualquiera de los factores vistos: interés simple o compuesto, descuento comercial o compuesto.

## Ejemplo: tres pagos iguales (interés simple)

Deuda de $ 1.000 en tres pagos iguales a 2, 4 y 6 meses, al 4 % mensual simple:

1.000 = x/(1 + 0,04·2) + x/(1 + 0,04·4) + x/(1 + 0,04·6) → x = $ 385,44.

## Observación importante: la fecha focal

- **Régimen simple**: dos capitales equivalentes en una fecha **dejan de serlo** si se cambia la fecha. Por eso la cátedra valúa en la fecha de la operación (momento 0). Si el enunciado no la da, hay que declarar qué fecha se usó.
- **Régimen compuesto**: si son equivalentes en una fecha, lo son en **cualquier** fecha. Se puede valuar donde sea más cómodo (por ejemplo, en la fecha del pago único).

Ejemplo compuesto: 1.081,60 en la fecha 2 y 1.124,86 en la fecha 3, al 4 %: valen 1.000 en 0, 1.040 en 1 y 1.169,86 en 4.

## Incógnitas típicas

- **Pago único**: X · factor(fecha de X) = Σ capitales · factor(fecha de cada uno).
- **Vencimiento común**: con descuento comercial, n = (1 – ΣV/X) / d; con compuesto, n = log(ΣV/X) / log(1 – d).
- **Fechas**: se cuentan los días exactos (año de 365 días) desde la fecha de la operación.
