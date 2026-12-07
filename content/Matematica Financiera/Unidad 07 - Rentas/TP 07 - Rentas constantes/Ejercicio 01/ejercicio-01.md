# TP 7 — Ejercicio 1: Cuadro de rentas vencidas

**Enunciado de la cátedra** (TP 7, aula virtual — Prof. Jacobacci). Resolución con las fórmulas de la materia.

## Enunciado

Completar los espacios en blanco en el siguiente cuadro (rentas vencidas, sin decimales): cuota, cantidad de cuotas, tasa, valor actual, intereses pagados, valor final, intereses ganados.

## Datos

- Intereses pagados = $$n \cdot c - V$$ (lo que se paga de más sobre el valor actual)
- Intereses ganados = $$A - n \cdot c$$ (lo que se gana sobre lo depositado)

## Fórmula

**VA vencida**

$$
V = c \cdot (1 - v^{n})/i
$$

**VF vencida**

$$
A = c \cdot [(1+i)^{n} - 1]/i
$$


## Resolución paso a paso

1. Con la fila a) se comprueba el método: V = 10.000·(1 – 1,02⁻³⁰)/0,02 = 223.965, intereses pagados 300.000 – 223.965 = 76.035, A = 405.681 e intereses ganados 105.681, igual que el dato.

2. En cada fila se despeja primero el dato que falta (c o n) con las fórmulas de la hoja; con c, n e i se calculan las demás columnas.

|Fila|Cuota c|n|i|Valor actual|Int. pagados|Valor final|Int. ganados|Qué se despejó|
|---|---|---|---|---|---|---|---|---|
|a)|10.000|30|0,020|223.965|76.035|405.681|105.681|c, n e i son datos|
|b)|15.500|12|0,030|154.287|31.713|219.976|33.976|c, n e i son datos|
|c)|24.000|18|0,035|316.556|115.449|588.000|155.995|$$c = A \cdot i/[(1+i)^{n} - 1] = 24.000$$|
|d)|7.000|20|0,045|91.056|48.944|219.600|79.600|$$n = \log(A \cdot i/c + 1)/\log(1+i) = 20{,}00$$|
|e)|20.000|22|0,040|289.022|150.978|684.959|244.959|$$n = -\log(1 - V \cdot i/c)/\log(1+i) = 22{,}00$$|
|f)|5.600|27|0,030|102.631|48.568|227.973|76.774|$$c = V \cdot i/(1 - v^{n}) = 5.600$$|
|g)|12.200|34|0,025|277.230|137.570|641.877|227.077|c, n e i son datos|

## Resultado

Cuadro completo arriba (n con decimales indica que la renta no cierra en un número entero de cuotas).

## Comprobación

La fila a) reproduce exactamente los valores dados en el enunciado.
