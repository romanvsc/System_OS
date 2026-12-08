# TP 3 — Ejercicio 7: Capital a partir del interés (II.9.5)

**Enunciado de la cátedra** (TP 3, aula virtual — Prof. Jacobacci). Resolución con las fórmulas de la materia.

## Enunciado

El interés producido por un capital colocado durante 12 meses al 5 % mensual de interés compuesto fue de $ 11.937,85. Determinar el capital.

## Datos

- Interés: $$I = 11.937{,}85$$
- Tasa: $$i = 0{,}05$$ mensual (5 %)
- Plazo: $$n = 12$$ meses
- Se busca el capital $$C$$

## Fórmula

$$
C = \frac{I}{(1 + i)^{n} - 1}
$$

## Resolución paso a paso

**1. Escribir el interés en función de C.** El interés es el monto menos el capital. Se reemplaza el monto por su fórmula y se saca C de factor común:

$$
I = C_n - C = C \cdot (1+i)^{n} - C = C \cdot \left[(1+i)^{n} - 1\right]
$$

El corchete es lo que gana cada peso en todo el plazo.

**2. Calcular el corchete.**

$$
1{,}05^{12} - 1 = 1{,}795856 - 1 = 0{,}795856
$$

Cada peso gana 0,80 en 12 meses.

**3. Despejar C.**

$$
C = \frac{11.937{,}85}{0{,}795856} = 15.000{,}01
$$

## Resultado

El capital es **$ 15.000** (el cálculo da 15.000,01 porque el interés del enunciado está redondeado).

## Comprobación

$$15.000 \cdot 1{,}05^{12} - 15.000 = 26.937{,}85 - 15.000 = 11.937{,}85$$ ✓. Coincide con la respuesta de la cátedra (**15.000**) ✓.
