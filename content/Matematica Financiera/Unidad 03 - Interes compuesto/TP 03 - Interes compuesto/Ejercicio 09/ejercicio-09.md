# TP 3 — Ejercicio 9: Poblaciones que se igualan (II.9.7)

**Enunciado de la cátedra** (TP 3, aula virtual — Prof. Jacobacci). Resolución con las fórmulas de la materia.

## Enunciado

La población del país A es de 15.000.000 de habitantes, y la del país B, de 35.000.000. Si la tasa de crecimiento demográfico de A es el 4 % anual, y la de B el 2,5 % anual, determinar en cuántos años las dos poblaciones serán iguales.

## Datos

- País A: 15.000.000 de habitantes, crece 4 % anual
- País B: 35.000.000 de habitantes, crece 2,5 % anual
- Se busca en cuántos años $$n$$ las poblaciones son iguales

## Fórmula

$$
C_n = C \cdot (1 + i)^{n}
$$

## Resolución paso a paso

**1. La idea.** Una población que crece un porcentaje fijo por año se comporta como un capital a interés compuesto. A empieza más chica pero crece más rápido, así que en algún momento alcanza a B.

**2. Igualar las dos poblaciones.**

$$
15.000.000 \cdot 1{,}04^{n} = 35.000.000 \cdot 1{,}025^{n}
$$

**3. Juntar las potencias.** Se divide por 15.000.000 y por $$1{,}025^{n}$$. Como tienen el mismo exponente, se divide base con base:

$$
\left(\frac{1{,}04}{1{,}025}\right)^{n} = \frac{35.000.000}{15.000.000} \quad\Rightarrow\quad 1{,}014634^{\,n} = 2{,}333333
$$

**4. Despejar n con logaritmos.** Se usa $$\log(a^{n}) = n \cdot \log a$$:

$$
n = \frac{\log 2{,}333333}{\log 1{,}014634} = \frac{0{,}367977}{0{,}006309} = 58{,}32
$$

## Resultado

Las poblaciones se igualan en **58,32 años**.

## Comprobación

$$15.000.000 \cdot 1{,}04^{58{,}32} \approx 35.000.000 \cdot 1{,}025^{58{,}32} \approx 147{,}7$$ millones ✓. Coincide con la respuesta de la cátedra (**58,32**) ✓.
