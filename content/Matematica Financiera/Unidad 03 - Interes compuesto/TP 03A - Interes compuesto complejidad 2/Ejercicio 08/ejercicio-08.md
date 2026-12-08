# TP 3A — Ejercicio 8: Depósito que compensa un retiro

**Enunciado de la cátedra** (TP 3A, aula virtual — Prof. Jacobacci). Resolución con las fórmulas de la materia.

## Enunciado

Un señor coloca un capital al 5 % mensual de interés compuesto con la intención de retirar el monto al cabo de 12 meses. Sin embargo, a los tres meses debe retirar $ 300. Si a los 8 meses puede hacer un depósito, ¿de cuánto debería ser dicho depósito si desea retirar al final del duodécimo mes el mismo monto que preveía al inicio?

## Datos

- Capital al 5 % mensual por 12 meses, interés compuesto (no se conoce el importe)
- Mes 3: retira $ 300
- Mes 8: deposita $$X$$ (desconocido)
- Al mes 12 quiere el mismo monto que sin el retiro

## Fórmula

$$
C_n = C \cdot (1 + i)^{n}
$$

## Resolución paso a paso

**1. La idea.** No hace falta conocer el capital. El monto previsto es el que tendría sin tocar nada. Para volver a ese monto, el depósito $$X$$ tiene que reponer en el mes 12 exactamente lo que le saca el retiro.

**2. Cuánto le saca el retiro al mes 12.** Los $ 300 retirados en el mes 3 hubieran crecido 9 meses (del 3 al 12):

$$
300 \cdot 1{,}05^{9} = 300 \cdot 1{,}551328 = 465{,}40
$$

**3. Cuánto aporta el depósito al mes 12.** $$X$$, depositado en el mes 8, crece 4 meses:

$$
X \cdot 1{,}05^{4} = 1{,}215506\,X
$$

**4. Igualar y despejar.**

$$
1{,}215506\,X = 465{,}40 \quad\Rightarrow\quad X = \frac{465{,}40}{1{,}215506} = 382{,}88
$$

Es lo mismo que llevar los 300 del mes 3 al mes 8: $$X = 300 \cdot 1{,}05^{5} = 300 \cdot 1{,}276282 = 382{,}88$$.

## Resultado

El depósito debe ser de **$ 382,88**.

## Comprobación

$$382{,}88 \cdot 1{,}05^{4} = 465{,}40 = 300 \cdot 1{,}05^{9}$$. El depósito repone justo lo que sacó el retiro ✓.

Coincide con la respuesta de la cátedra (**382,88**) ✓.
