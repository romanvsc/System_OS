# TP 6B — Ejercicio 2: B) Fecha de un documento único

**Enunciado de la cátedra** (TP 6B, aula virtual — Prof. Jacobacci). Resolución con las fórmulas de la materia.

## Enunciado

Se dispone de tres documentos de valor nominal de $ 300, $ 500 y $ 800, con vencimientos el 05/10, 24/11 y el 07/12 respectivamente. Se desea cambiarlos por un único documento de $ 1.595,46. ¿En qué fecha debe producirse para llegar a ese monto? La fecha de la operación es el 15/09. Aplicar usando una tasa de descuento del 6 % anual. Tanto para el descuento comercial como compuesto.

## Datos

- Documentos: $ 300 (05/10), $ 500 (24/11) y $ 800 (07/12)
- Documento nuevo: $ 1.595,46, vencimiento desconocido
- Fecha de la operación: 15/09 (momento 0)
- Tasa de descuento: $$d = 0{,}06$$ anual; comercial y compuesto

## Fórmula

$$
V = C_n \cdot (1 - d \cdot n) \qquad\qquad V = C_n \cdot (1 - d)^{n}
$$

**La idea.** Se cambia un grupo de pagos por uno solo sin que nadie gane ni pierda. Como los pagos vencen en fechas distintas, se llevan todos a una misma fecha (la *fecha focal*) y ahí se plantea: lo que valen los pagos viejos = lo que vale el pago nuevo. Los pagos que vencen antes de la fecha focal se *capitalizan* (crecen). Los que vencen después se *actualizan* (se descuentan).

## Resolución paso a paso

**1. Fecha focal: el 15/09.** Es la fecha de la operación. Se calcula el valor actual de cada documento y se busca en qué fecha el documento nuevo tiene ese mismo valor actual.

**2. Cómo se cuentan los días.** Se cuentan los días que faltan del mes de la operación, más los días de los meses completos, más los días del mes del vencimiento (año de 365 días). Por ejemplo, del 15/09 al 05/10 son 15 días de septiembre más 5 de octubre: 20 días.

**Descuento comercial**

**3. Valor actual de cada documento.** Con $$V = N \cdot \left(1 - 0{,}06 \cdot \tfrac{t}{365}\right)$$, donde t son los días:

|Nominal|Vence|Días|Cálculo|Valor actual|
|---|---|---|---|---|
|300,00|$$05/10$$|20|$$300{,}00 \cdot (1 - 0{,}06 \cdot 20/365)$$|299,01|
|500,00|$$24/11$$|70|$$500{,}00 \cdot (1 - 0{,}06 \cdot 70/365)$$|494,25|
|800,00|$$07/12$$|83|$$800{,}00 \cdot (1 - 0{,}06 \cdot 83/365)$$|789,08|

$$
299{,}01 + 494{,}25 + 789{,}08 = 1.582{,}35
$$

**4. Plantear la equivalencia.** El documento nuevo, descontado t días, tiene que valer 1.582,35:

$$
1.595{,}46 \cdot \left(1 - 0{,}06 \cdot \frac{t}{365}\right) = 1.582{,}35
$$

**5. Despejar t.** Se divide por 1.595,46:

$$
1 - 0{,}06 \cdot \frac{t}{365} = \frac{1.582{,}35}{1.595{,}46} = 0{,}991780 \quad\Rightarrow\quad t = \frac{1 - 0{,}991780}{0{,}06} \cdot 365 = 50 \text{ días}
$$

**6. Pasar a fecha.** Del 15/09, 15 días llegan al 30/09, 31 más al 31/10 y 4 más al **04/11**.

**Descuento compuesto**

**7. Valor actual de cada documento.** Con $$V = N \cdot 0{,}94^{t/365}$$:

|Nominal|Vence|Días|Cálculo|Valor actual|
|---|---|---|---|---|
|300,00|$$05/10$$|20|$$300{,}00 \cdot 0{,}94^{20/365}$$|298,98|
|500,00|$$24/11$$|70|$$500{,}00 \cdot 0{,}94^{70/365}$$|494,10|
|800,00|$$07/12$$|83|$$800{,}00 \cdot 0{,}94^{83/365}$$|788,82|

$$
298{,}98 + 494{,}10 + 788{,}82 = 1.581{,}91
$$

**8. Plantear y despejar.** La incógnita está en el exponente, así que se usan logaritmos:

$$
1.595{,}46 \cdot 0{,}94^{t/365} = 1.581{,}91 \quad\Rightarrow\quad 0{,}94^{t/365} = 0{,}991507
$$

$$
\frac{t}{365} = \frac{\log 0{,}991507}{\log 0{,}94} \quad\Rightarrow\quad t = 50{,}3 \text{ días} \;\Rightarrow\; \text{04/11}
$$

## Resultado

Comercial: **04/11** (50 días). Compuesto: **04/11** (50 días).

## Comprobación

$$1.595{,}46 \cdot \left(1 - 0{,}06 \cdot \tfrac{50}{365}\right) = 1.582{,}35$$, igual a la suma de los valores actuales ✓. Tiene sentido que la fecha quede entre el primer y el último vencimiento: el documento nuevo vale apenas un poco menos que la suma (1.600). El TP no trae respuestas de la cátedra.
