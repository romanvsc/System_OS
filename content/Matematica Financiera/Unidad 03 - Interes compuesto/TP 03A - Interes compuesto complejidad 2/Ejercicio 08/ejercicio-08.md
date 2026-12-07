# TP 3A — Ejercicio 8: Depósito que compensa un retiro

**Enunciado de la cátedra** (TP 3A, aula virtual — Prof. Jacobacci). Resolución con las fórmulas de la materia.

## Enunciado

Un señor coloca un capital al 5 % mensual de interés compuesto con la intención de retirar el monto al cabo de 12 meses. Sin embargo, a los tres meses debe retirar $ 300. Si a los 8 meses puede hacer un depósito, ¿de cuánto debería ser dicho depósito si desea retirar al final del duodécimo mes el mismo monto que preveía al inicio?

## Datos

- Retiro 300 en el mes 3
- Depósito X en el mes 8
- $$i = 0{,}05$$

## Fórmula

$$
C_n = C \cdot (1 + i)^{n}
$$


## Resolución paso a paso

1. No hace falta conocer el capital: el depósito tiene que compensar, en el mes 12, lo que se perdió por el retiro.

2. $$X \cdot 1{,}05^{4} = 300 \cdot 1{,}05^{9}$$ → $$X = 300 \cdot 1{,}05^{5}$$

3. $$X = 300 \cdot 1{,}276282 = 382{,}88$$

## Resultado

El depósito debe ser de **$ 382,88**.

## Comprobación

La respuesta de la cátedra es **382,88** y el cálculo da **$ 382,88**: coincide ✓.
