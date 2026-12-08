# TP 3A — Ejercicio 1: Montos que se igualan

**Enunciado de la cátedra** (TP 3A, aula virtual — Prof. Jacobacci). Resolución con las fórmulas de la materia.

## Enunciado

Un capital de $ 3.000 es colocado al 5 % anual de interés compuesto y otro de $ 2.000, al 10 % anual. ¿Cuánto tiempo tienen que estar colocados para que en un momento los montos sean iguales?

## Datos

- Capital 1: $$C_1 = 3.000$$ al 5 % anual
- Capital 2: $$C_2 = 2.000$$ al 10 % anual
- Interés compuesto; buscamos el tiempo $$n$$ (en años) en que los montos son iguales

## Fórmula

$$
C_n = C \cdot (1 + i)^{n}
$$

## Resolución paso a paso

**1. La idea.** El capital 2 arranca con menos plata pero crece más rápido, así que en algún momento alcanza al capital 1. Buscamos ese $$n$$.

**2. Igualar los montos.** Con $$C_n = C \cdot (1 + i)^{n}$$ para cada capital:

$$
3.000 \cdot 1{,}05^{n} = 2.000 \cdot 1{,}10^{n}
$$

**3. Juntar las potencias de un lado y los números del otro.** Se divide todo por $$2.000$$ y por $$1{,}05^{n}$$. Como las dos potencias tienen el mismo exponente, su cociente es el cociente de las bases elevado a $$n$$:

$$
\frac{1{,}10^{n}}{1{,}05^{n}} = \left(\frac{1{,}10}{1{,}05}\right)^{n} = \frac{3.000}{2.000}
$$

$$
1{,}047619^{\,n} = 1{,}5
$$

**4. Bajar el exponente con logaritmos.** La incógnita está en el exponente. Se aplica logaritmo a los dos lados y se usa que $$\log(a^{n}) = n \cdot \log a$$:

$$
n \cdot \log 1{,}047619 = \log 1{,}5
$$

$$
n = \frac{\log 1{,}5}{\log 1{,}047619} = \frac{0{,}176091}{0{,}020203} = 8{,}7159
$$

## Resultado

Los montos se igualan a los **8,72 años**.

## Comprobación

$$3.000 \cdot 1{,}05^{8{,}7159} = 4.589{,}92$$ y $$2.000 \cdot 1{,}10^{8{,}7159} = 4.589{,}91$$. Son iguales salvo por el redondeo de n ✓.

Coincide con la respuesta de la cátedra (**8,72**) ✓.
