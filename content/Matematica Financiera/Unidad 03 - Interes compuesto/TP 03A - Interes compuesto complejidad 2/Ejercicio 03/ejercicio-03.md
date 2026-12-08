# TP 3A — Ejercicio 3: Capital y tasa con dos montos

**Enunciado de la cátedra** (TP 3A, aula virtual — Prof. Jacobacci). Resolución con las fórmulas de la materia.

## Enunciado

Una suma colocada a 4 meses, a interés compuesto, da un monto de $ 39.168. De haberla colocado 10 meses, el monto sería de $ 40.300. ¿Cuál es el capital y la tasa?

## Datos

- Mismo capital $$C$$ y misma tasa mensual $$i$$, ambos desconocidos
- A 4 meses el monto es $ 39.168
- A 10 meses el monto sería $ 40.300

## Fórmula

$$
C_n = C \cdot (1 + i)^{n}
$$

## Resolución paso a paso

**1. Plantear los dos montos.** Con $$C_n = C \cdot (1 + i)^{n}$$:

$$
C \cdot (1+i)^{4} = 39.168 \qquad\qquad C \cdot (1+i)^{10} = 40.300
$$

**2. Dividir las ecuaciones para que se vaya C.** En interés compuesto no se restan (como en simple), se dividen: la segunda sobre la primera. La C se cancela, y las potencias de igual base se dividen restando exponentes ($$10 - 4 = 6$$):

$$
\frac{C \cdot (1+i)^{10}}{C \cdot (1+i)^{4}} = \frac{40.300}{39.168} \quad\Rightarrow\quad (1+i)^{6} = 1{,}02890114
$$

Esto dice que en los 6 meses de diferencia el capital creció un 2,89 %.

**3. Despejar i.** Para sacar el exponente 6 se eleva a la $$1/6$$ (raíz sexta):

$$
1 + i = 1{,}02890114^{1/6} = 1{,}004759856 \quad\Rightarrow\quad i = 0{,}004759856
$$

Es una tasa de 0,476 % mensual.

**4. Despejar C.** Se usa la primera ecuación:

$$
C = \frac{39.168}{(1+i)^{4}} = \frac{39.168}{1{,}01917579} = 38.431{,}05
$$

## Resultado

Capital **$ 38.431,05**; tasa **0,004759856 mensual** (0,476 %).

## Comprobación

$$38.431{,}05 \cdot 1{,}004759856^{10} = 40.300$$ ✓, el monto a 10 meses del enunciado.

Coincide con la respuesta de la cátedra (**C = 38.431,05; i = 0,004759855**). La diferencia en el último decimal de i es redondeo ✓.
