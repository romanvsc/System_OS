# TP 2 — Ejercicio 16: Capital inicial a partir del interés

**Enunciado de la cátedra** (TP 2, aula virtual — Prof. Jacobacci). Resolución con las fórmulas de la materia.

## Enunciado

El interés producido por una inversión realizada hace 30 días es de $ 98,63. Calcular el capital inicial que se ha invertido, sabiendo que la tasa de interés pactada fue del 5 % nominal anual.

## Datos

- Interés: $$I = 98{,}63$$
- Tasa: $$i = 0{,}05$$ nominal anual (5 %)
- Plazo: 30 días
- Se busca el capital $$C$$

## Fórmula

$$
C = \frac{I}{i \cdot n}
$$

## Resolución paso a paso

**1. **El plazo tiene que estar en la misma unidad que la tasa.** La tasa es anual y el plazo está en días, así que los días se pasan a años dividiendo por 365 (año civil, como usa la cátedra).** $$n = \tfrac{30}{365}$$ años.

**2. Cuánto gana cada peso en 30 días.**

$$
i \cdot n = 0{,}05 \cdot \frac{30}{365} = 0{,}00410959
$$

**3. Despejar C.** De $$I = C \cdot i \cdot n$$, la C pasa dividiendo:

$$
C = \frac{98{,}63}{0{,}00410959} = 23.999{,}97
$$

## Resultado

El capital es **$ 23.999,97** (en la práctica, $ 24.000: el interés del enunciado está redondeado).

## Comprobación

$$24.000 \cdot 0{,}05 \cdot \tfrac{30}{365} = 98{,}63$$ ✓. Coincide con la respuesta de la cátedra (**23.999,97**) ✓.
