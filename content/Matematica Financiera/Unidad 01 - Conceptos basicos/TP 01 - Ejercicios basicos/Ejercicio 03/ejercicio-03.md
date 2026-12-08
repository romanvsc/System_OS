# TP 1 — Ejercicio 3: Fracciones con factores (1 + i)

**Enunciado de la cátedra** (TP 1, aula virtual — Prof. Jacobacci). Resolución con las fórmulas de la materia.

## Enunciado

B) Resolver las tres expresiones:

1) [2·(13–5) + 5·2] / [3·(12–9)] + (1,02)³ / [2·(1,05)⁴ / 2] + 1 / [(1,02)⁴ / (1,03)²]
2) [3·(4–2) + 3·5] / [(1,02) + 3·(5–3)] + (1,03)⁶ / [4·(1,02)³ / 3] + 3·(1,03)⁴ / [(1,03)⁴ / (1,03)³]
3) [8·(6–2) + 2·5] / [(1,05) + 3·(7–3)] + (1,06)⁸ / [4·(1,03)⁴ / 2] + 2·(1,05)² / [(1,05)³ / (1,05)²]

## Datos

- Las fracciones "apiladas" se leen como fracción de fracción. Por ejemplo, en el segundo término de la expresión 1, todo $$\tfrac{2 \cdot 1{,}05^{4}}{2}$$ es el denominador de $$1{,}02^{3}$$.

## Resolución paso a paso

**Método.** Cada expresión tiene tres términos. Se calcula cada uno por separado (primero las potencias, después los paréntesis y al final la división) y después se suman.

**Expresión 1.**

$$
\frac{2 \cdot (13 - 5) + 5 \cdot 2}{3 \cdot (12 - 9)} = \frac{16 + 10}{9} = \frac{26}{9} = 2{,}888889
$$

$$
\frac{1{,}02^{3}}{\;\dfrac{2 \cdot 1{,}05^{4}}{2}\;} = \frac{1{,}061208}{1{,}215506} = 0{,}873058
$$

El 2 de arriba y el de abajo se cancelan.

$$
\frac{1}{\;\dfrac{1{,}02^{4}}{1{,}03^{2}}\;} = \frac{1{,}03^{2}}{1{,}02^{4}} = \frac{1{,}0609}{1{,}082432} = 0{,}980108
$$

$$
2{,}888889 + 0{,}873058 + 0{,}980108 = 4{,}742055
$$

**Expresión 2.**

$$
\frac{3 \cdot (4 - 2) + 3 \cdot 5}{1{,}02 + 3 \cdot (5 - 3)} = \frac{6 + 15}{1{,}02 + 6} = \frac{21}{7{,}02} = 2{,}991453
$$

$$
\frac{1{,}03^{6}}{\;\dfrac{4 \cdot 1{,}02^{3}}{3}\;} = \frac{1{,}194052}{1{,}414944} = 0{,}843887
$$

En el tercer término, el denominador es una división de potencias de igual base: $$\tfrac{1{,}03^{4}}{1{,}03^{3}} = 1{,}03^{4-3} = 1{,}03$$.

$$
\frac{3 \cdot 1{,}03^{4}}{1{,}03} = \frac{3 \cdot 1{,}125509}{1{,}03} = 3{,}278181
$$

$$
2{,}991453 + 0{,}843887 + 3{,}278181 = 7{,}113521
$$

**Expresión 3.**

$$
\frac{8 \cdot (6 - 2) + 2 \cdot 5}{1{,}05 + 3 \cdot (7 - 3)} = \frac{32 + 10}{1{,}05 + 12} = \frac{42}{13{,}05} = 3{,}218391
$$

$$
\frac{1{,}06^{8}}{\;\dfrac{4 \cdot 1{,}03^{4}}{2}\;} = \frac{1{,}593848}{2{,}251018} = 0{,}708057
$$

$$
\frac{2 \cdot 1{,}05^{2}}{\;\dfrac{1{,}05^{3}}{1{,}05^{2}}\;} = \frac{2 \cdot 1{,}1025}{1{,}05} = 2{,}1
$$

$$
3{,}218391 + 0{,}708057 + 2{,}1 = 6{,}026447
$$

## Resultado

1) **4,7421** · 2) **7,1135** · 3) **6,0264**

> **Nota:** Si el "2" o el "3" de abajo se leyera como divisor de toda la fracción, y no como parte del denominador, el resultado cambiaría. Se tomó la lectura de fracción compuesta del enunciado.
