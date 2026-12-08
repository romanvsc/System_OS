# TP 5 — Ejercicio 2: Relación i–d en régimen compuesto (ej. 3)

**Enunciado de la cátedra** (TP 5, aula virtual — Prof. Jacobacci). Resolución con las fórmulas de la materia.

## Enunciado

A partir de los datos proporcionados, resolver por régimen compuesto las incógnitas planteadas en cada caso, cotejando los resultados obtenidos con los informados (a: 0,038462).

## Datos

- En cada caso se da una tasa (i vencida o d adelantada) por período, en régimen compuesto.
- Se pide la tasa equivalente de la otra clase.

## Fórmula

$$
d = \frac{i}{1 + i} \qquad\qquad i = \frac{d}{1 - d}
$$

## Resolución paso a paso

**1. Igualar los factores.** Igual que en el ejercicio 1, las dos tasas tienen que dar el mismo cociente $$\tfrac{C_n}{V}$$. En régimen compuesto:

$$
(1 + i)^{n} = \frac{1}{(1 - d)^{n}}
$$

**2. Sacar el plazo.** Se toma la raíz n-ésima de los dos lados y el exponente desaparece:

$$
1 + i = \frac{1}{1 - d}
$$

En régimen compuesto, la relación **no depende del plazo**.

**3. Despejar.** Igual que en el simple, pero con $$n = 1$$:

$$
d = 1 - \frac{1}{1 + i} = \frac{i}{1 + i} \qquad\qquad i = \frac{1}{1 - d} - 1 = \frac{d}{1 - d}
$$

**4. Aplicar a cada caso.**

|Caso|Dato|Incógnita|Cálculo|Resultado|
|---|---|---|---|---|
|a)|$$i = 0{,}04$$|d|$$\frac{0{,}04}{1 + 0{,}04}$$|**0,038462**|
|b)|$$i = 0{,}06$$|d|$$\frac{0{,}06}{1 + 0{,}06}$$|**0,056604**|
|c)|$$i = 0{,}15$$|d|$$\frac{0{,}15}{1 + 0{,}15}$$|**0,130435**|
|d)|$$i = 0{,}21$$|d|$$\frac{0{,}21}{1 + 0{,}21}$$|**0,173554**|
|e)|$$i = 0{,}35$$|d|$$\frac{0{,}35}{1 + 0{,}35}$$|**0,259259**|
|f)|$$i = 0{,}30$$|d|$$\frac{0{,}30}{1 + 0{,}30}$$|**0,230769**|
|g)|$$d = 0{,}04$$|i|$$\frac{0{,}04}{1 - 0{,}04}$$|**0,041667**|
|h)|$$d = 0{,}06$$|i|$$\frac{0{,}06}{1 - 0{,}06}$$|**0,063830**|
|i)|$$d = 0{,}03$$|i|$$\frac{0{,}03}{1 - 0{,}03}$$|**0,030928**|
|j)|$$d = 0{,}17$$|i|$$\frac{0{,}17}{1 - 0{,}17}$$|**0,204819**|
|k)|$$d = 0{,}21$$|i|$$\frac{0{,}21}{1 - 0{,}21}$$|**0,265823**|
|l)|$$d = 0{,}34$$|i|$$\frac{0{,}34}{1 - 0{,}34}$$|**0,515152**|

## Resultado

Los resultados están en la tabla. El caso a) da 0,038462, igual al informado.

## Comprobación

Las fórmulas son inversas entre sí. Por ejemplo, del caso a): $$\tfrac{0{,}038462}{1 - 0{,}038462} = 0{,}04$$, y se vuelve a la i original ✓. Coincide con el valor informado para a) ✓.
