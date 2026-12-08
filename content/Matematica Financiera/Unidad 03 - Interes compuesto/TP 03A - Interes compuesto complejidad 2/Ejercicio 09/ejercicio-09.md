# TP 3A — Ejercicio 9: Importe retirado

**Enunciado de la cátedra** (TP 3A, aula virtual — Prof. Jacobacci). Resolución con las fórmulas de la materia.

## Enunciado

Se depositan $ 10.000 durante un año al 5 % mensual de interés compuesto. Al finalizar el séptimo mes de la colocación, se hace un retiro, por lo que el monto reunido al final de los 12 meses es de $ 7.000. ¿De cuánto fue el importe retirado?

## Datos

- Capital: $$C = 10.000$$ durante 12 meses
- Tasa: $$i = 0{,}05$$ mensual, interés compuesto
- Retiro $$R$$ al final del mes 7 (desconocido)
- Monto final con el retiro: $ 7.000

## Fórmula

$$
C_n = C \cdot (1 + i)^{n}
$$

## Resolución paso a paso

**1. La idea.** Sin el retiro, al mes 12 habría $$10.000 \cdot 1{,}05^{12}$$. El retiro le resta al mes 12 su importe más lo que habría crecido en los 5 meses restantes (del 7 al 12). Lo que queda son los 7.000.

**2. Plantear la igualdad en el mes 12.**

$$
10.000 \cdot 1{,}05^{12} - R \cdot 1{,}05^{5} = 7.000
$$

**3. Calcular lo que ya se conoce.**

$$
10.000 \cdot 1{,}05^{12} = 10.000 \cdot 1{,}795856 = 17.958{,}56 \qquad\qquad 1{,}05^{5} = 1{,}276282
$$

$$
17.958{,}56 - 1{,}276282\,R = 7.000
$$

**4. Despejar R.**

$$
1{,}276282\,R = 17.958{,}56 - 7.000 = 10.958{,}56 \quad\Rightarrow\quad R = \frac{10.958{,}56}{1{,}276282} = 8.586{,}32
$$

## Resultado

Se retiraron **$ 8.586,32**.

## Comprobación

En el mes 7 hay $$10.000 \cdot 1{,}05^{7} = 14.071{,}00$$. Después del retiro quedan $$14.071{,}00 - 8.586{,}32 = 5.484{,}68$$, que en 5 meses llegan a $$5.484{,}68 \cdot 1{,}05^{5} = 7.000$$ ✓.

Coincide con la respuesta de la cátedra (**8.586,32**) ✓.
