# TP 8 — Ejercicio 19: Depósitos al principio de cada año

**Enunciado de la cátedra** (TP 8, aula virtual — Prof. Jacobacci). Resolución con las fórmulas de la materia.

## Enunciado

Durante 4 años, depositamos al principio de cada año 1.000 euros al 5 % con pago anual de intereses. ¿Cuánto dinero tendremos acumulado al final del cuarto año?

## Datos

- Cuota: $$c = 1.000$$ euros, al **principio** de cada año (renta adelantada)
- Cantidad de cuotas: $$n = 4$$
- Tasa: $$i = 0{,}05$$ anual (5 %)
- Se busca lo acumulado al final del cuarto año

## Fórmula

$$
A = c \cdot \frac{(1+i)^{n} - 1}{i} \cdot (1 + i)
$$

## Resolución paso a paso

**1. Qué tipo de renta es.** Depósitos al principio de cada año, medidos al final del último: valor final de una renta adelantada.

**2. Factor vencido.**

$$
\frac{1{,}05^{4} - 1}{0{,}05} = \frac{1{,}215506 - 1}{0{,}05} = 4{,}310125
$$

**3. Pasar a adelantada y multiplicar por la cuota.**

$$
A = 1.000 \cdot 4{,}310125 \cdot 1{,}05 = 4.525{,}63
$$

## Resultado

Tendremos **4.525,63 euros**.

## Comprobación

Depósito por depósito, cada uno crece los años que le quedan hasta el final del cuarto año. El primero crece 4 años y el último, 1:

$$
1.000 \cdot (1{,}05^{4} + 1{,}05^{3} + 1{,}05^{2} + 1{,}05) = 1.215{,}51 + 1.157{,}63 + 1.102{,}50 + 1.050 = 4.525{,}63
$$

✓. La respuesta de la cátedra es **4.523,63**.

> **Nota:** El resultado del PDF (4.523,63) difiere en 2 euros del cálculo. La suma depósito por depósito da 4.525,63, así que lo del PDF parece un error de tipeo.
