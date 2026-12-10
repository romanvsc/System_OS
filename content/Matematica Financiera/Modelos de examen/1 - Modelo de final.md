# Modelo 1: final de la cátedra

Intentá resolverlo con los enunciados solos. Las resoluciones empiezan después del ejercicio 5.

En los pasos escribo los factores con 6 decimales, pero los resultados usan todos los de la calculadora. Si cargás los redondeados, te puede dar unos centavos de diferencia.

## Enunciados

1. La Empresa A posee tres documentos: uno de $ 80.000 con fecha febrero/2025, otro de $ 90.000 con fecha octubre/2025 y el último de $ 120.000 con fecha mayo/2026. Si llevamos los documentos a septiembre/2025, a una tasa del 2 % mensual de descuento simple, determine el valor equivalente. Fecha base: enero/2025.
2. La Empresa B tiene dos rentas. La primera es vencida, de 24 cuotas de $ 12.000. La segunda es adelantada, de 12 pagos de $ 20.000. Necesita saber el valor de las mismas al momento 6, ya que quiere ver si conviene cancelarlas en ese momento. La tasa es 1 % mensual.
3. Calcule en cuánto tiempo un capital colocado al 1 % de interés mensual simple genera un interés igual a dos veces el capital invertido.
4. En enero de 2025 José tiene $ 200.000 y Pedro $ 400.000. Quieren invertir y saber en qué momento se igualan. El primero invierte al 10 % anual y el segundo al 1 % anual, ambos a interés simple. Determinar el tiempo en años.
5. La firma B necesita calcular el valor actual de una renta de 8 cuotas mensuales, al 2 % mensual. Las primeras 5 cuotas son de $ 10.000 (meses 1, 2, 3, 4 y 5) y las tres restantes de $ 20.000, $ 22.000 y $ 25.000 (meses 4, 5 y 6 respectivamente). Los pagos son vencidos. Necesita saber el valor al momento 4.

## Ejercicio 1: pago equivalente con descuento simple

**Qué me piden.** Un solo importe en septiembre de 2025 que valga lo mismo que los tres documentos juntos. Es equivalencia de capitales.

**1. Contar los meses desde la fecha base (enero/2025 = 0).**

| Documento | Vence | Meses $$n$$ |
|---|---|---|
| $ 80.000 | febrero/2025 | 1 |
| $ 90.000 | octubre/2025 | 9 |
| $ 120.000 | mayo/2026 | 16 |
| $$X$$ (el que busco) | septiembre/2025 | 8 |

**2. Traer cada documento a enero.** En descuento simple se multiplica por $$(1 - d \cdot n)$$:

$$
\begin{gathered}
\begin{aligned}
80.000 \cdot (1 - 0{,}02 \cdot 1) &= 80.000 \cdot 0{,}98 \\[0.7em]
 &= 78.400
\end{aligned} \\[0.7em]
\begin{aligned}
90.000 \cdot (1 - 0{,}02 \cdot 9) &= 90.000 \cdot 0{,}82 \\[0.7em]
 &= 73.800
\end{aligned} \\[0.7em]
\begin{aligned}
120.000 \cdot (1 - 0{,}02 \cdot 16) &= 120.000 \cdot 0{,}68 \\[0.7em]
 &= 81.600
\end{aligned}
\end{gathered}
$$

**3. Sumar.** $$78.400 + 73.800 + 81.600 = 233.800$$. Eso valen hoy los tres juntos.

**4. Igualar con el pago único y despejar.** El pago $$X$$ también se trae a enero, desde el mes 8:

$$
\begin{gathered}
X \cdot (1 - 0{,}02 \cdot 8) = 233.800 \\[0.7em]
X \cdot 0{,}84 = 233.800 \\[0.7em]
X = \frac{233.800}{0{,}84} = 278.333{,}33
\end{gathered}
$$

**Resultado: $ 278.333,33 en septiembre de 2025.**

**Comprobación.** $$278.333{,}33 \cdot 0{,}84 = 233.800$$ ✓

> **Ojo.** No lleves cada documento directo a septiembre. En régimen simple, si cambiás la fecha de comparación, cambia el resultado. Por eso el enunciado da la fecha base: todo se compara en enero.

## Ejercicio 2: dos rentas valuadas en el momento 6

**Qué me piden.** Cuánto valen las dos rentas completas en el momento 6. Calculo el valor de cada una en el momento 0, las sumo y llevo el total 6 meses adelante.

**1. Renta vencida: 24 cuotas de $ 12.000.**

$$
\begin{gathered}
V = c \cdot \frac{1 - v^n}{i} \\[0.7em]
v^{24} = \frac{1}{1{,}01^{24}} = 0{,}787566 \\[0.7em]
\begin{aligned}
V_1 &= 12.000 \cdot \frac{1 - 0{,}787566}{0{,}01} \\[0.7em]
 &= 12.000 \cdot 21{,}243387 \\[0.7em]
 &= 254.920{,}65
\end{aligned}
\end{gathered}
$$

**2. Renta adelantada: 12 pagos de $ 20.000.** Es la misma fórmula, multiplicada por $$(1 + i)$$, porque cada pago se hace un mes antes:

$$
\begin{gathered}
v^{12} = \frac{1}{1{,}01^{12}} = 0{,}887449 \\[0.7em]
V_2 = 20.000 \cdot \frac{1 - 0{,}887449}{0{,}01} \cdot 1{,}01 \\[0.7em]
\begin{aligned}
V_2 &= 20.000 \cdot 11{,}255077 \cdot 1{,}01 \\[0.7em]
 &= 227.352{,}56
\end{aligned}
\end{gathered}
$$

**3. Sumar en el momento 0.** $$254.920{,}65 + 227.352{,}56 = 482.273{,}21$$

**4. Llevar al momento 6.** Multiplico por $$(1 + i)^6$$:

$$
\begin{aligned}
V_6 &= 482.273{,}21 \cdot 1{,}01^6 \\[0.7em]
 &= 482.273{,}21 \cdot 1{,}061520 \\[0.7em]
 &= 511.942{,}73
\end{aligned}
$$

**Resultado: $ 511.942,73.** De ese total, $ 270.603,40 son de la primera renta y $ 241.339,33 de la segunda.

> **Si el profesor pregunta cuánto falta para cancelar.** Los $ 511.942,73 incluyen todas las cuotas, también las de los primeros meses. Si esas ya se pagaron, solo se cuentan las que faltan. De la vencida quedan 18 cuotas, que valen $ 196.779,22. De la adelantada quedan 6 pagos, y el primero vence ese mismo día: valen $ 117.068,62. Para cancelar harían falta $ 313.847,84.

## Ejercicio 3: cuándo el interés es el doble del capital

**Qué me piden.** El plazo $$n$$. No me dan el capital, pero me dicen que $$I = 2 \cdot C$$.

**1. Reemplazar en la fórmula del interés simple.**

$$
\begin{gathered}
I = C \cdot i \cdot n \\[0.7em]
2 \cdot C = C \cdot 0{,}01 \cdot n
\end{gathered}
$$

**2. Simplificar.** El capital está multiplicando de los dos lados, así que se cancela. Por eso no hacía falta saberlo:

$$
\begin{gathered}
2 = 0{,}01 \cdot n \\[0.7em]
n = \frac{2}{0{,}01} = 200
\end{gathered}
$$

**Resultado: 200 meses, o sea 16 años y 8 meses.**

**Comprobación.** Con $ 1.000: $$1.000 \cdot 0{,}01 \cdot 200 = 2.000$$, que es el doble ✓

## Ejercicio 4: cuándo se igualan dos capitales a interés simple

**Qué me piden.** El plazo en el que los dos montos son iguales. José empieza con menos plata, pero gana una tasa más alta, así que en algún momento alcanza a Pedro.

**1. Escribir el monto de cada uno,** con $$C_n = C \cdot (1 + i \cdot n)$$ y $$n$$ en años:

$$
\begin{gathered}
\text{José: } 200.000 \cdot (1 + 0{,}10 \cdot n) \\[0.7em]
\text{Pedro: } 400.000 \cdot (1 + 0{,}01 \cdot n)
\end{gathered}
$$

**2. Igualar y distribuir.**

$$
\begin{gathered}
200.000 + 20.000 \cdot n \\[0.7em]
= 400.000 + 4.000 \cdot n
\end{gathered}
$$

Los 20.000 y los 4.000 son lo que gana cada uno por año.

**3. Juntar las $$n$$ de un lado y los números del otro.**

$$
\begin{gathered}
20.000 \cdot n - 4.000 \cdot n \\[0.7em]
= 400.000 - 200.000 \\[0.7em]
16.000 \cdot n = 200.000 \\[0.7em]
n = \frac{200.000}{16.000} = 12{,}5
\end{gathered}
$$

**Resultado: 12,5 años.** Contando desde enero de 2025, se igualan en julio de 2037.

**Comprobación.** José: $$200.000 \cdot (1 + 0{,}10 \cdot 12{,}5) = 450.000$$. Pedro: $$400.000 \cdot (1 + 0{,}01 \cdot 12{,}5) = 450.000$$ ✓

## Ejercicio 5: renta variable valuada en el momento 4

**Qué me piden.** El valor en el momento 4 de una renta con cuotas distintas.

> **Los meses del enunciado no cierran.** Dice 8 cuotas mensuales, con las primeras cinco en los meses 1 a 5. Entonces las otras tres van en los meses **6, 7 y 8**, no en 4, 5 y 6. Lo resuelvo así. En el examen conviene preguntarlo o escribir qué se supuso.

**1. Valor actual de las 5 cuotas iguales.** Es una renta vencida común:

$$
\begin{aligned}
10.000 \cdot \frac{1 - 1{,}02^{-5}}{0{,}02} &= 10.000 \cdot 4{,}713460 \\[0.7em]
 &= 47.134{,}60
\end{aligned}
$$

**2. Valor actual de las 3 cuotas distintas.** Como cada una tiene otro importe, se traen de a una:

$$
\begin{gathered}
\frac{20.000}{1{,}02^6} = \frac{20.000}{1{,}126162} = 17.759{,}43 \\[0.7em]
\frac{22.000}{1{,}02^7} = \frac{22.000}{1{,}148686} = 19.152{,}32 \\[0.7em]
\frac{25.000}{1{,}02^8} = \frac{25.000}{1{,}171659} = 21.337{,}26
\end{gathered}
$$

**3. Sumar en el momento 0.**

$$
\begin{aligned}
V_0 &= 47.134{,}60 + 17.759{,}43 \\[0.7em]
&\quad + 19.152{,}32 + 21.337{,}26 \\[0.7em]
 &= 105.383{,}61
\end{aligned}
$$

**4. Llevar al momento 4.**

$$
\begin{aligned}
V_4 &= 105.383{,}61 \cdot 1{,}02^4 \\[0.7em]
 &= 105.383{,}61 \cdot 1{,}082432 \\[0.7em]
 &= 114.070{,}60
\end{aligned}
$$

**Resultado: valor actual $ 105.383,61 y valor al momento 4 $ 114.070,60.**

**Comprobación.** Llevando cada cuota por separado al momento 4 y sumando, también da $ 114.070,60 ✓

Si el profesor pide tomar los meses tal como están escritos (4, 5 y 6), cambian los exponentes del paso 2. El valor actual queda en $ 107.736,87 y el valor al momento 4, en $ 116.617,85.
