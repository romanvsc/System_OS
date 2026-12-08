# TP 2 — Ejercicio 14: Monto e interés de un plazo fijo

**Enunciado de la cátedra** (TP 2, aula virtual — Prof. Jacobacci). Resolución con las fórmulas de la materia.

## Enunciado

Una persona deposita a plazo fijo $ 6.890 durante 35 días al 7,5 % anual. Determinar el monto y el interés ganado.

## Datos

- Capital: $$C = 6.890$$
- Tasa: $$i = 0{,}075$$ anual (7,5 %)
- Plazo: 35 días

## Fórmula

$$
C_n = C \cdot (1 + i \cdot n) \qquad\qquad I = C_n - C
$$

## Resolución paso a paso

**1. **El plazo tiene que estar en la misma unidad que la tasa.** La tasa es anual y el plazo está en días, así que los días se pasan a años dividiendo por 365 (año civil, como usa la cátedra).** $$n = \tfrac{35}{365}$$ años.

**2. Calcular el monto.**

$$
C_n = 6.890 \cdot \left(1 + 0{,}075 \cdot \frac{35}{365}\right) = 6.890 \cdot 1{,}007192 = 6.939{,}55
$$

**3. Calcular el interés.** Es lo que se ganó: el monto menos lo que se puso.

$$
I = 6.939{,}55 - 6.890 = 49{,}55
$$

## Resultado

Monto **$ 6.939,55**; interés **$ 49,55**.

## Comprobación

Con la fórmula del interés: $$6.890 \cdot 0{,}075 \cdot \tfrac{35}{365} = 49{,}55$$ ✓. Coincide con la respuesta de la cátedra (**C(n) = 6.939,55; I(0,n) = 49,55**) ✓.
