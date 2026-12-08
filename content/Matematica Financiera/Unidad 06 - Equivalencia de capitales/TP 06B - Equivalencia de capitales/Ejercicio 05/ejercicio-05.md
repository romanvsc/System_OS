# TP 6B — Ejercicio 5: E) Fecha de un documento de $ 4.000

**Enunciado de la cátedra** (TP 6B, aula virtual — Prof. Jacobacci). Resolución con las fórmulas de la materia.

## Enunciado

Se dispone de tres documentos de valor nominal de $ 1.300, $ 1.000 y $ 1.000, con vencimientos el 05/05, 24/06 y el 07/08 respectivamente. Se desea cambiarlos por un único documento de $ 4.000. ¿En qué fecha debe producirse para llegar a ese monto? La fecha de la operación es el 15/04. Aplicar usando una tasa de descuento del 8 % anual. Tanto para el descuento simple como compuesto.

## Datos

- Documentos: $ 1.300 (05/05), $ 1.000 (24/06) y $ 1.000 (07/08); suman 3.300
- Documento nuevo: $ 4.000, vencimiento desconocido
- Fecha de la operación: 15/04 (momento 0)
- Tasa de descuento: $$d = 0{,}08$$ anual; simple y compuesto

## Fórmula

$$
V = C_n \cdot (1 - d \cdot n) \qquad\qquad V = C_n \cdot (1 - d)^{n}
$$

**La idea.** Se cambia un grupo de pagos por uno solo sin que nadie gane ni pierda. Como los pagos vencen en fechas distintas, se llevan todos a una misma fecha (la *fecha focal*) y ahí se plantea: lo que valen los pagos viejos = lo que vale el pago nuevo. Los pagos que vencen antes de la fecha focal se *capitalizan* (crecen). Los que vencen después se *actualizan* (se descuentan).

## Resolución paso a paso

**1. Fecha focal: el 15/04.** Se calcula el valor actual de los tres documentos y se busca en qué fecha un documento de 4.000 vale eso mismo.

**2. Cómo se cuentan los días.** Se cuentan los días que faltan del mes de la operación, más los días de los meses completos, más los días del mes del vencimiento (año de 365 días). Por ejemplo, del 15/04 al 05/05 son 15 días de abril más 5 de mayo: 20 días.

**Descuento simple (comercial)**

**3. Valor actual de cada documento.**

|Nominal|Vence|Días|Valor actual|
|---|---|---|---|
|1.300,00|$$05/05$$|20|1.294,30|
|1.000,00|$$24/06$$|70|984,66|
|1.000,00|$$07/08$$|114|975,01|

$$
1.294{,}30 + 984{,}66 + 975{,}01 = 3.253{,}97
$$

**4. Plantear y despejar t.**

$$
4.000 \cdot \left(1 - 0{,}08 \cdot \frac{t}{365}\right) = 3.253{,}97 \quad\Rightarrow\quad 1 - 0{,}08 \cdot \frac{t}{365} = 0{,}813493
$$

$$
t = \frac{1 - 0{,}813493}{0{,}08} \cdot 365 = 850{,}9 \approx 851 \text{ días}
$$

851 días son 2 años (730 días) y 121 días más. Del 15/04, 121 días llegan al 14/08.

**Descuento compuesto**

**5. Valor actual de cada documento.**

|Nominal|Vence|Días|Valor actual|
|---|---|---|---|
|1.300,00|$$05/05$$|20|1.294,07|
|1.000,00|$$24/06$$|70|984,14|
|1.000,00|$$07/08$$|114|974,29|

$$
1.294{,}07 + 984{,}14 + 974{,}29 = 3.252{,}50
$$

**6. Plantear y despejar t con logaritmos.**

$$
4.000 \cdot 0{,}92^{t/365} = 3.252{,}50 \quad\Rightarrow\quad t = \frac{\log 0{,}813126}{\log 0{,}92} \cdot 365 = 905{,}6 \approx 906 \text{ días}
$$

906 días son 2 años y 176 días: del 15/04, eso es el 08/10.

## Resultado

- **Comercial:** a los **851 días** del 15/04, el 14/08 de dos años después.
- **Compuesto:** a los **906 días**, el 08/10 de dos años después.

## Comprobación

$$4.000 \cdot \left(1 - 0{,}08 \cdot \tfrac{851}{365}\right) = 3.253{,}92 \approx 3.253{,}97$$ ✓. El TP no trae respuestas de la cátedra.

> **Nota:** El documento nuevo ($ 4.000) es mucho mayor que la suma de los tres ($ 3.300), por eso el vencimiento queda más de dos años después. Revisá con el profesor si el importe es correcto.
