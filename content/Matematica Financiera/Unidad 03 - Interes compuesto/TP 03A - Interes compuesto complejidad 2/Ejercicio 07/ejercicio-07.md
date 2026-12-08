# TP 3A — Ejercicio 7: Depósito adicional

**Enunciado de la cátedra** (TP 3A, aula virtual — Prof. Jacobacci). Resolución con las fórmulas de la materia.

## Enunciado

Para reunir $ 20.000 dentro de 10 meses, hoy se depositan $ 8.000 al 6 % mensual de interés compuesto. Determinar qué suma adicional se deberá depositar al final del quinto mes para llegar al monto deseado.

## Datos

- Meta: $ 20.000 en el mes 10
- Depósito de hoy: $ 8.000
- Tasa: $$i = 0{,}06$$ mensual, interés compuesto
- Depósito adicional $$X$$ al final del mes 5 (desconocido)

## Fórmula

$$
C_n = C \cdot (1 + i)^{n}
$$

## Resolución paso a paso

**1. La idea.** Al mes 10 tienen que llegar los $ 8.000 de hoy, que crecen 10 meses, más el depósito $$X$$, que crece solo 5 meses (del mes 5 al 10). Entre los dos tienen que sumar 20.000.

**2. Plantear la igualdad en el mes 10.**

$$
8.000 \cdot 1{,}06^{10} + X \cdot 1{,}06^{5} = 20.000
$$

**3. Calcular lo que ya se conoce.**

$$
8.000 \cdot 1{,}06^{10} = 8.000 \cdot 1{,}790848 = 14.326{,}78 \qquad\qquad 1{,}06^{5} = 1{,}338226
$$

$$
14.326{,}78 + 1{,}338226\,X = 20.000
$$

Los $ 8.000 solos llegan a 14.326,78; faltan $$20.000 - 14.326{,}78 = 5.673{,}22$$ en el mes 10.

**4. Despejar X.** Lo que falta en el mes 10 se divide por lo que crece X en 5 meses:

$$
X = \frac{5.673{,}22}{1{,}338226} = 4.239{,}36
$$

## Resultado

Debe depositar **$ 4.239,36** al final del quinto mes.

## Comprobación

En el mes 5 los $ 8.000 valen $$8.000 \cdot 1{,}06^{5} = 10.705{,}80$$. Con el depósito hay $$10.705{,}80 + 4.239{,}36 = 14.945{,}16$$, que en 5 meses más llegan a $$14.945{,}16 \cdot 1{,}06^{5} = 20.000$$ ✓.

Coincide con la respuesta de la cátedra (**4.239,36**) ✓.
