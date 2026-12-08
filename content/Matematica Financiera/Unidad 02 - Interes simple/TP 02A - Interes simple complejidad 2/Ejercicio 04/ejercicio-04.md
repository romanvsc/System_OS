# TP 2A — Ejercicio 4: Dos plazos fijos con igual vencimiento

**Enunciado de la cátedra** (TP 2A, aula virtual — Prof. Jacobacci). Resolución con las fórmulas de la materia.

## Enunciado

Se ha efectuado un depósito a plazo fijo por 50 días al 24 % nominal anual de interés, y 20 días más tarde, se efectuó otro con igual fecha de vencimiento, pero al 22 % nominal anual. La suma de los capitales invertidos fue de $ 35.000. Calcular el importe de cada uno de los depósitos, sabiendo que al vencimiento se retiraron $ 35.854,80.

## Datos

- Depósito 1: 50 días al 24 % nominal anual
- Depósito 2: se hace 20 días después y vence el mismo día, al 22 % nominal anual
- Suma de los capitales: $ 35.000
- Monto total retirado: $ 35.854,80
- Año de 365 días

## Fórmula

$$
I = C \cdot i \cdot n \qquad\qquad C_n = C \cdot (1 + i \cdot n)
$$

## Resolución paso a paso

**1. Plazo del segundo depósito.** Empieza 20 días después que el primero y vence el mismo día, así que dura:

$$
50 - 20 = 30 \text{ días}
$$

**2. Ponerle nombre a lo que no sabemos.** Llamamos $$x$$ al primer depósito (50 días, 24 %) e $$y$$ al segundo (30 días, 22 %):

$$
x + y = 35.000
$$

**3. Factor de cada depósito.** Con $$C_n = C \cdot (1 + i \cdot n)$$ y el plazo pasado a años (días / 365):

$$
\text{depósito 1:}\quad 1 + 0{,}24 \cdot \frac{50}{365} = 1{,}0328767
$$

$$
\text{depósito 2:}\quad 1 + 0{,}22 \cdot \frac{30}{365} = 1{,}0180822
$$

**4. Los dos montos suman 35.854,80.**

$$
1{,}0328767\,x + 1{,}0180822\,y = 35.854{,}80
$$

**5. Reemplazar y.** De la ecuación del paso 2 sale $$y = 35.000 - x$$:

$$
1{,}0328767\,x + 1{,}0180822 \cdot (35.000 - x) = 35.854{,}80
$$

Se distribuye ($$1{,}0180822 \cdot 35.000 = 35.632{,}88$$):

$$
1{,}0328767\,x + 35.632{,}88 - 1{,}0180822\,x = 35.854{,}80
$$

Se agrupan las x:

$$
0{,}0147945\,x = 35.854{,}80 - 35.632{,}88 = 221{,}92 \quad\Rightarrow\quad x = \frac{221{,}92}{0{,}0147945} = 15.000{,}37
$$

**6. Calcular y.**

$$
y = 35.000 - 15.000{,}37 = 19.999{,}63
$$

## Resultado

Primer depósito (50 días, 24 %): **$ 15.000**. Segundo depósito (30 días, 22 %): **$ 20.000**. El cálculo exacto da $ 15.000,37 y $ 19.999,63; ver la nota.

## Comprobación

Con los importes redondeados:

$$
15.000 \cdot 1{,}0328767 + 20.000 \cdot 1{,}0180822 = 15.493{,}15 + 20.361{,}64 = 35.854{,}79
$$

Da prácticamente el monto del enunciado ✓. Coincide con la respuesta de la cátedra (**20.000 y 15.000**) ✓.

> **Nota:** Los centavos de diferencia vienen de que el enunciado da el monto redondeado (35.854,80 en vez de 35.854,79). La respuesta de la cátedra lista los importes sin decir cuál es cuál. Con 20.000 al 24 % y 15.000 al 22 %, el total retirado sería 35.928,77. Con 15.000 al 24 % y 20.000 al 22 % da 35.854,80, que es el dato del enunciado.
