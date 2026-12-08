# TP 5 — Ejercicio 1: Relación i–d en régimen simple (ej. 2)

**Enunciado de la cátedra** (TP 5, aula virtual — Prof. Jacobacci). Resolución con las fórmulas de la materia.

## Enunciado

A partir de los datos proporcionados, resolver por régimen simple las incógnitas planteadas en cada caso, cotejando los resultados obtenidos con los informados (a: 0,032258).

## Datos

- En cada caso se da una tasa (i vencida o d adelantada) y un plazo n en meses, en régimen simple.
- Se pide la tasa equivalente de la otra clase.

## Fórmula

$$
d = \frac{i}{1 + i \cdot n} \qquad\qquad i = \frac{d}{1 - d \cdot n}
$$

## Resolución paso a paso

**1. Qué significa que i y d sean equivalentes.** Las dos tasas tienen que dar la misma operación: si hoy se tiene $$V$$ y al vencimiento $$C_n$$, da lo mismo calcular con una o con la otra.

- Con la tasa de interés: $$C_n = V \cdot (1 + i \cdot n)$$, así que $$\tfrac{C_n}{V} = 1 + i \cdot n$$.
- Con la tasa de descuento: $$V = C_n \cdot (1 - d \cdot n)$$, así que $$\tfrac{C_n}{V} = \tfrac{1}{1 - d \cdot n}$$.

**2. Igualar.** Las dos expresiones son el mismo cociente, así que:

$$
1 + i \cdot n = \frac{1}{1 - d \cdot n}
$$

**3. Despejar d.** Se dan vuelta los dos lados, $$1 - d \cdot n = \tfrac{1}{1 + i \cdot n}$$. Se pasa el 1 restando y se divide por n:

$$
d \cdot n = 1 - \frac{1}{1 + i \cdot n} = \frac{i \cdot n}{1 + i \cdot n} \quad\Rightarrow\quad d = \frac{i}{1 + i \cdot n}
$$

**4. Despejar i.** Se pasa el 1 restando y se divide por n:

$$
i \cdot n = \frac{1}{1 - d \cdot n} - 1 = \frac{d \cdot n}{1 - d \cdot n} \quad\Rightarrow\quad i = \frac{d}{1 - d \cdot n}
$$

En régimen simple, la relación depende del plazo n.

**5. Aplicar a cada caso.** Si el dato es i se usa la primera fórmula, y si el dato es d, la segunda:

|Caso|Dato|n|Incógnita|Cálculo|Resultado|
|---|---|---|---|---|---|
|a)|i = 0,04 mensual|6 meses|d|$$\frac{0{,}04}{1 + 0{,}04 \cdot 6}$$|**0,032258**|
|b)|i = 0,04 mensual|8 meses|d|$$\frac{0{,}04}{1 + 0{,}04 \cdot 8}$$|**0,030303**|
|c)|i = 0,05 mensual|5 meses|d|$$\frac{0{,}05}{1 + 0{,}05 \cdot 5}$$|**0,040000**|
|d)|i = 0,05 mensual|7 meses|d|$$\frac{0{,}05}{1 + 0{,}05 \cdot 7}$$|**0,037037**|
|e)|i = 0,05 mensual|9 meses|d|$$\frac{0{,}05}{1 + 0{,}05 \cdot 9}$$|**0,034483**|
|f)|d = 0,03 mensual|3 meses|i|$$\frac{0{,}03}{1 - 0{,}03 \cdot 3}$$|**0,032967**|
|g)|d = 0,02 mensual|4 meses|i|$$\frac{0{,}02}{1 - 0{,}02 \cdot 4}$$|**0,021739**|
|h)|d = 0,02 mensual|6 meses|i|$$\frac{0{,}02}{1 - 0{,}02 \cdot 6}$$|**0,022727**|
|i)|d = 0,02 mensual|8 meses|i|$$\frac{0{,}02}{1 - 0{,}02 \cdot 8}$$|**0,023810**|
|j)|d = 0,06 mensual|5 meses|i|$$\frac{0{,}06}{1 - 0{,}06 \cdot 5}$$|**0,085714**|

## Resultado

Los resultados están en la tabla. El caso a) da 0,032258, igual al informado.

## Comprobación

Siempre $$d < i$$: el descuento se calcula sobre el nominal, que es más grande, así que necesita una tasa menor para dar el mismo importe ✓. Además, a más plazo d baja (casos a y b) e i sube (casos g, h, i). Los resultados coinciden con el cuadro de la teoría de la cátedra (página 20 del apunte) ✓.
