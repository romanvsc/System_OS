# TP 3A — Ejercicio 2: Montos que se igualan (6 %)

**Enunciado de la cátedra** (TP 3A, aula virtual — Prof. Jacobacci). Resolución con las fórmulas de la materia.

## Enunciado

Resuelva el problema anterior con los mismos datos, salvo que el segundo capital es colocado al 6 % anual.

## Datos

- Capital 1: $$C_1 = 3.000$$ al 5 % anual
- Capital 2: $$C_2 = 2.000$$ al 6 % anual
- Interés compuesto; buscamos el tiempo $$n$$ (en años) en que los montos son iguales

## Fórmula

$$
C_n = C \cdot (1 + i)^{n}
$$

## Resolución paso a paso

**1. Mismo planteo que el ejercicio 1.** Se igualan los montos:

$$
3.000 \cdot 1{,}05^{n} = 2.000 \cdot 1{,}06^{n}
$$

**2. Juntar las potencias.** Se divide por $$2.000$$ y por $$1{,}05^{n}$$:

$$
\left(\frac{1{,}06}{1{,}05}\right)^{n} = \frac{3.000}{2.000} \quad\Rightarrow\quad 1{,}009524^{\,n} = 1{,}5
$$

**3. Despejar n con logaritmos.**

$$
n = \frac{\log 1{,}5}{\log 1{,}009524} = \frac{0{,}176091}{0{,}004117} = 42{,}7762
$$

**4. Por qué tarda tanto.** Ahora el capital 2 crece apenas un punto más rápido que el capital 1 (6 % contra 5 %), así que tarda mucho más en alcanzarlo que en el ejercicio 1.

## Resultado

Se igualan a los **42,78 años**.

## Comprobación

$$3.000 \cdot 1{,}05^{42{,}7762} = 24.183{,}49$$ y $$2.000 \cdot 1{,}06^{42{,}7762} = 24.183{,}48$$. Son iguales salvo por el redondeo de n ✓.

Coincide con la respuesta de la cátedra (**42,78**) ✓.
