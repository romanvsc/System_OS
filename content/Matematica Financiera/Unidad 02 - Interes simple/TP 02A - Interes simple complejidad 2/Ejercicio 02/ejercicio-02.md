# TP 2A — Ejercicio 2: Dos depósitos con tasas distintas

**Enunciado de la cátedra** (TP 2A, aula virtual — Prof. Jacobacci). Resolución con las fórmulas de la materia.

## Enunciado

Dos personas concurren a un banco y depositan entre ambas $ 120.000 por 10 meses. Una de las inversiones se realizó al 6 % y la otra al 7 % mensual, y entre ambas se pudo retirar la suma total de $ 195.000. Calcular el capital y monto de cada inversión.

## Datos

- Capital total: $ 120.000, repartido en dos depósitos
- Plazo: $$n = 10$$ meses para los dos
- Un depósito al 6 % mensual y el otro al 7 % mensual
- Monto total retirado: $ 195.000

## Fórmula

$$
I = C \cdot i \cdot n \qquad\qquad C_n = C \cdot (1 + i \cdot n)
$$

## Resolución paso a paso

**1. Ponerle nombre a lo que no sabemos.** Llamamos $$x$$ al capital depositado al 6 % e $$y$$ al depositado al 7 %. Entre los dos suman 120.000:

$$
x + y = 120.000
$$

**2. Cuánto crece cada peso en 10 meses.** Con interés simple, $$C_n = C \cdot (1 + i \cdot n)$$. El número entre paréntesis es el *factor*: dice en cuánto se convierte cada peso.

$$
\text{al 6 \%:}\quad 1 + 0{,}06 \cdot 10 = 1{,}6 \qquad\qquad \text{al 7 \%:}\quad 1 + 0{,}07 \cdot 10 = 1{,}7
$$

Cada peso al 6 % se vuelve $ 1,60, y cada peso al 7 % se vuelve $ 1,70.

**3. Los dos montos suman 195.000.** El monto de cada depósito es su capital por su factor:

$$
1{,}6\,x + 1{,}7\,y = 195.000
$$

**4. Despejar y de la primera ecuación y reemplazarla en la segunda.** De $$x + y = 120.000$$ sale $$y = 120.000 - x$$:

$$
1{,}6\,x + 1{,}7 \cdot (120.000 - x) = 195.000
$$

Se distribuye el 1,7 ($$1{,}7 \cdot 120.000 = 204.000$$):

$$
1{,}6\,x + 204.000 - 1{,}7\,x = 195.000
$$

Se agrupan las x y se pasa el 204.000 restando:

$$
-0{,}1\,x = 195.000 - 204.000 = -9.000 \quad\Rightarrow\quad x = \frac{-9.000}{-0{,}1} = 90.000
$$

**5. Calcular y.**

$$
y = 120.000 - 90.000 = 30.000
$$

**6. Monto de cada depósito.**

$$
90.000 \cdot 1{,}6 = 144.000 \qquad\qquad 30.000 \cdot 1{,}7 = 51.000
$$

## Resultado

Capitales: **$ 90.000,00 al 6 %** y **$ 30.000,00 al 7 %**. Montos: **$ 144.000,00** y **$ 51.000,00**.

## Comprobación

Los capitales suman $$90.000 + 30.000 = 120.000$$ ✓ y los montos $$144.000 + 51.000 = 195.000$$ ✓, como dice el enunciado.

Coincide con la respuesta de la cátedra (**90.000 y 30.000; 144.000 y 51.000**) ✓.
