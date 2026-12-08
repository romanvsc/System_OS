# TP 3 — Ejercicio 5: Plazo (II.9.3)

**Enunciado de la cátedra** (TP 3, aula virtual — Prof. Jacobacci). Resolución con las fórmulas de la materia.

## Enunciado

Una inversión de $ 5.200, colocada al 3 % mensual de interés compuesto, permitió obtener un monto de $ 6.587,20. Determinar el plazo de la inversión.

## Datos

- Capital: $$C = 5.200$$
- Monto: $$C_n = 6.587{,}20$$
- Tasa: $$i = 0{,}03$$ mensual (3 %)
- Se busca el plazo $$n$$

## Fórmula

$$
n = \frac{\log C_n - \log C}{\log(1 + i)}
$$

**De dónde sale la fórmula de n.** En $$C_n = C \cdot (1+i)^{n}$$ la incógnita está en el exponente. Se aplica logaritmo a los dos lados y se usan dos propiedades: el logaritmo de un producto es la suma de los logaritmos, y $$\log(a^{n}) = n \cdot \log a$$. Queda $$\log C_n = \log C + n \cdot \log(1+i)$$, y de ahí se despeja n.

## Resolución paso a paso

**1. Reemplazar.**

$$
n = \frac{\log 6.587{,}20 - \log 5.200}{\log 1{,}03} = \frac{3{,}818701 - 3{,}716003}{0{,}012837} = \frac{0{,}102698}{0{,}012837} = 8
$$

Como la tasa es mensual, n sale en meses.

## Resultado

El plazo es **8 meses**.

## Comprobación

$$5.200 \cdot 1{,}03^{8} = 6.587{,}20$$ ✓. Coincide con la respuesta de la cátedra (**8 meses**) ✓.
