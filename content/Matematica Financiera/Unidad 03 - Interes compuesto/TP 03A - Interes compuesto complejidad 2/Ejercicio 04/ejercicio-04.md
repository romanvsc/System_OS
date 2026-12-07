# TP 3A — Ejercicio 4: Depósito para dos retiros

**Enunciado de la cátedra** (TP 3A, aula virtual — Prof. Jacobacci). Resolución con las fórmulas de la materia.

## Enunciado

¿Qué suma debe depositarse en una entidad que reconoce el 3,5 % anual de interés compuesto para tener derecho a retirar $ 100.000 dentro de 3 años, y un monto igual a la misma suma inicial dentro de 10 años?

## Datos

- Depósito X hoy
- Retiro 100.000 en el año 3
- Retiro X en el año 10
- i = 0,035 anual

## Fórmula

$$
C_n = C \cdot (1 + i)^{n}
$$


## Resolución paso a paso

1. Equivalencia en el momento 0: lo depositado = valor actual de los retiros.

2. $$X = \frac{100.000}{1{,}035^{3}} + \frac{X}{1{,}035^{10}}$$

3. $$X \cdot (1 - 1{,}035^{-10}) = 100.000 \cdot 1{,}035^{-3}$$ → $$X \cdot 0{,}291081 = 90.194{,}27$$

4. $$X = 309.859{,}50$$

## Resultado

Hay que depositar **$ 309.859,50**.

## Comprobación

La respuesta de la cátedra es **309.859,50** y el cálculo da **$ 309.859,50**: coincide ✓.
