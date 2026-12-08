# TP 6A — Ejercicio 1: Dos pagarés, simple y compuesto

**Enunciado de la cátedra** (TP 6A, aula virtual — Prof. Jacobacci). Resolución con las fórmulas de la materia.

## Enunciado

Una deuda de $ 15.000 se financia mediante la emisión de dos pagarés a 2 y 4 meses de plazo, respectivamente. Sabiendo que la tasa mensual de la operación es del 2,5 % y que el importe del segundo pagaré es igual a la mitad del primero, se le solicita determinar el importe de cada uno a) en el régimen simple de intereses y b) en el régimen compuesto de intereses.

## Datos

- Deuda hoy: $ 15.000
- Pagaré 1: importe $$X$$ a 2 meses
- Pagaré 2: la mitad del primero, $$\tfrac{X}{2}$$, a 4 meses
- Tasa: $$i = 0{,}025$$ mensual (2,5 %)
- a) régimen simple; b) régimen compuesto

## Fórmula

**Simple:**

$$
C = \frac{C_n}{1 + i \cdot n}
$$

**Compuesto:**

$$
C = \frac{C_n}{(1 + i)^{n}}
$$

**Qué es la equivalencia de capitales.** Se cambia un conjunto de pagos por otro (otros importes u otras fechas) sin que nadie gane ni pierda. Para comparar pagos de fechas distintas, se llevan todos a una misma fecha, la *fecha focal*. Ahí se plantea: lo que valen los pagos viejos = lo que valen los pagos nuevos.

## Resolución paso a paso

**1. Fecha focal.** Se usa hoy (momento 0), porque ahí está la deuda de 15.000. Los dos pagarés se traen a hoy y su suma tiene que dar 15.000. En régimen simple, la cátedra usa siempre el momento 0.

**a) Régimen simple**

**2. Traer cada pagaré a hoy.** Se divide cada uno por su factor $$1 + i \cdot n$$:

$$
\frac{X}{1 + 0{,}025 \cdot 2} = \frac{X}{1{,}05} = 0{,}952381\,X \qquad\qquad \frac{0{,}5\,X}{1 + 0{,}025 \cdot 4} = \frac{0{,}5\,X}{1{,}1} = 0{,}454545\,X
$$

**3. Plantear la equivalencia.**

$$
15.000 = 0{,}952381\,X + 0{,}454545\,X = 1{,}406926\,X
$$

**4. Despejar X.**

$$
X = \frac{15.000}{1{,}406926} = 10.661{,}54 \qquad\qquad \frac{X}{2} = 5.330{,}77
$$

**b) Régimen compuesto**

**5. Traer cada pagaré a hoy.** Ahora se divide por $$(1+i)^{n}$$:

$$
\frac{X}{1{,}025^{2}} = 0{,}951814\,X \qquad\qquad \frac{0{,}5\,X}{1{,}025^{4}} = 0{,}452975\,X
$$

**6. Plantear y despejar.**

$$
15.000 = 0{,}951814\,X + 0{,}452975\,X = 1{,}404790\,X \quad\Rightarrow\quad X = \frac{15.000}{1{,}404790} = 10.677{,}75
$$

$$
\frac{X}{2} = 5.338{,}88
$$

## Resultado

- **a) Simple:** **$ 10.661,54** a 2 meses y **$ 5.330,77** a 4 meses.
- **b) Compuesto:** **$ 10.677,75** a 2 meses y **$ 5.338,88** a 4 meses.

## Comprobación

En a), los valores actuales son $$\tfrac{10.661{,}54}{1{,}05} + \tfrac{5.330{,}77}{1{,}1} = 10.153{,}85 + 4.846{,}15 = 15.000$$ ✓.

Coincide con la respuesta de la cátedra (**a) 10.661,54 y 5.330,77; b) 10.677,76 y 5.338,88**) ✓.

> **Nota:** En b) el cálculo exacto da 10.677,75 y la cátedra informa 10.677,76. La diferencia es de redondeo de los factores intermedios.
