# TP 2 — Ejercicio 11: Monto de una inversión

**Enunciado de la cátedra** (TP 2, aula virtual — Prof. Jacobacci). Resolución con las fórmulas de la materia.

## Enunciado

Calcular el monto de una inversión de $ 10.350, colocada durante 55 días al 5,95 % anual.

## Datos

- Capital: $$C = 10.350$$
- Tasa: $$i = 0{,}0595$$ anual (5,95 %)
- Plazo: 55 días

## Fórmula

$$
C_n = C \cdot (1 + i \cdot n)
$$

## Resolución paso a paso

**1. **El plazo tiene que estar en la misma unidad que la tasa.** La tasa es anual y el plazo está en días, así que los días se pasan a años dividiendo por 365 (año civil, como usa la cátedra).** $$n = \tfrac{55}{365}$$ años.

**2. Factor de capitalización.** Es el número por el que se multiplica el capital para obtener el monto, y dice en cuánto se convierte cada peso:

$$
1 + 0{,}0595 \cdot \frac{55}{365} = 1 + 0{,}008966 = 1{,}008966
$$

**3. Calcular el monto.**

$$
C_n = 10.350 \cdot 1{,}008966 = 10.442{,}80
$$

## Resultado

El monto es **$ 10.442,80**.

## Comprobación

El interés es $$10.442{,}80 - 10.350 = 92{,}80$$, y $$10.350 \cdot 0{,}0595 \cdot \tfrac{55}{365} = 92{,}80$$ ✓. Coincide con la respuesta de la cátedra (**10.442,80**) ✓.
