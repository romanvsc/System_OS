# TP 1 — Ejercicio 4: Ecuaciones con una incógnita

**Enunciado de la cátedra** (TP 1, aula virtual — Prof. Jacobacci). Resolución con las fórmulas de la materia.

## Enunciado

C) Resolver:
1. 14x + (14x·(–2)) – (17x·(–1)) + 22 = 52
2. 3x – 2 + 5x = 17 + 4x – 3
3. 27x + 3·5x – 16 = 68
4. (15 + 14x·2 – 4x·3) + 4·2x = 87
5. 6x – 4 + x(3 + 2) = 4 + 2x + 12 + 5x
6. (1 + 0,02)ˣ = 3
7. (1 + 0,05)ˣ = 4

## Datos

- **Pasaje de términos:** lo que suma pasa restando y lo que multiplica pasa dividiendo.
- **Incógnita en el exponente** (ecuaciones 6 y 7): se aplica logaritmo y se usa $$\log(a^{x}) = x \cdot \log a$$, así que $$a^{x} = b$$ da $$x = \dfrac{\log b}{\log a}$$.

## Resolución paso a paso

**1.** Se resuelven los productos con signo: $$14x \cdot (-2) = -28x$$ y $$-(17x \cdot (-1)) = +17x$$:

$$
14x - 28x + 17x + 22 = 52 \;\Rightarrow\; 3x = 52 - 22 = 30 \;\Rightarrow\; x = \tfrac{30}{3} = 10
$$

**2.** Se juntan las x de cada lado, después se pasan todas a la izquierda y los números a la derecha:

$$
8x - 2 = 4x + 14 \;\Rightarrow\; 8x - 4x = 14 + 2 \;\Rightarrow\; 4x = 16 \;\Rightarrow\; x = 4
$$

**3.** $$3 \cdot 5x = 15x$$:

$$
27x + 15x - 16 = 68 \;\Rightarrow\; 42x = 84 \;\Rightarrow\; x = 2
$$

**4.** Se sacan los paréntesis ($$14x \cdot 2 = 28x$$, $$4x \cdot 3 = 12x$$, $$4 \cdot 2x = 8x$$):

$$
15 + 28x - 12x + 8x = 87 \;\Rightarrow\; 24x = 87 - 15 = 72 \;\Rightarrow\; x = 3
$$

**5.** $$x \cdot (3 + 2) = 5x$$:

$$
6x - 4 + 5x = 16 + 7x \;\Rightarrow\; 11x - 7x = 16 + 4 \;\Rightarrow\; 4x = 20 \;\Rightarrow\; x = 5
$$

**6.** La x está en el exponente, así que se aplica logaritmo:

$$
1{,}02^{x} = 3 \;\Rightarrow\; x \cdot \log 1{,}02 = \log 3 \;\Rightarrow\; x = \frac{\log 3}{\log 1{,}02} = \frac{0{,}477121}{0{,}008600} = 55{,}4781
$$

**7.** Igual que la 6:

$$
x = \frac{\log 4}{\log 1{,}05} = \frac{0{,}602060}{0{,}021189} = 28{,}4134
$$

## Resultado

1) **x = 10** · 2) **x = 4** · 3) **x = 2** · 4) **x = 3** · 5) **x = 5** · 6) **x = 55,4781** · 7) **x = 28,4134**

## Comprobación

Se reemplaza x en la ecuación original:

- **1)** $$140 - 280 + 170 + 22 = 52$$ ✓
- **2)** $$12 - 2 + 20 = 30 = 17 + 16 - 3$$ ✓
- **6)** $$1{,}02^{55{,}4781} = 3{,}0000$$ ✓
- **7)** $$1{,}05^{28{,}4134} = 4{,}0000$$ ✓
