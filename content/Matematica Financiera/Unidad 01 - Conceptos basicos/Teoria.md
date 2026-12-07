# Conceptos básicos: teoría

Resumen del apunte de la cátedra (Prof. Matías Jacobacci, IAES). El apunte completo está en los recursos de la materia.

## Propiedades de las operaciones

| Operación | Asociativa | Conmutativa | Distributiva | Neutro |
|---|---|---|---|---|
| Suma | Sí: $$2 + (3 + 7) = (2 + 3) + 7$$ | Sí | – | $$0$$ |
| Resta | No | No | – | $$0$$ |
| Multiplicación | Sí | Sí | Sí, respecto de la suma y la resta | $$1$$ |
| División | No | No | No | $$1$$ |

Todo número multiplicado por cero da cero. La división por cero no está definida.

## Potencias y raíces

- $$a^n$$ es multiplicar $$n$$ veces la base $$a$$ por sí misma.
- Potencia de potencia, se multiplican los exponentes: $$(2^2)^3 = 2^6 = 64$$
- Producto de igual base, se suman los exponentes: $$2^2 \cdot 2^3 = 2^5 = 32$$
- Cociente de igual base, se restan los exponentes: $$2^5 : 2^2 = 2^3 = 8$$
- Potencia cero y uno: $$a^0 = 1$$, $$a^1 = a$$
- Exponente negativo: $$a^{-n} = \dfrac{1}{a^n}$$, por ejemplo $$2^{-2} = \dfrac{1}{4}$$
- Raíz como exponente fraccionario: $$\sqrt[n]{a} = a^{1/n}$$. Raíz de raíz: se multiplican los índices, $$\sqrt[3]{\sqrt{25}} = \sqrt[6]{25}$$.
- Ojo: $$\sqrt{25} \cdot \sqrt[3]{25} \neq \sqrt[5]{25}$$; lo correcto es $$25^{1/2} \cdot 25^{1/3} = 25^{5/6}$$.

## Orden de las operaciones

1. Paréntesis, corchetes y llaves, en ese orden.
2. Los signos $$+$$ y $$-$$ separan términos: dentro de cada término se resuelven primero multiplicaciones y divisiones.
3. Al final, sumas y restas.

## Pasaje de términos

Cada término pasa al otro lado de la igualdad con la operación contraria:

| Si está… | Pasa… |
|---|---|
| sumando | restando |
| restando | sumando |
| multiplicando | dividiendo |
| dividiendo | multiplicando |
| como potencia | como raíz (exponente $$1/n$$) |
| como exponente incógnita | con logaritmos |

El último caso aparece en toda la materia:

$$
a^x = b \quad\Longrightarrow\quad x = \frac{\log b}{\log a}
\qquad\text{por ejemplo}\qquad
(1+i)^n = \frac{C_n}{C} \;\Longrightarrow\; n = \frac{\log C_n - \log C}{\log(1+i)}
$$

## La función financiera

Una organización tiene funciones (producción, comercialización, RRHH, dirección y la **financiera**). La función financiera toma dos decisiones:

- **Financiamiento**: conseguir recursos al menor costo.
- **Inversión**: colocar excedentes buscando el mayor rendimiento.

Ambas se evalúan con las mismas herramientas de la matemática financiera.

**Principios**: un peso hoy vale más que un peso futuro (origen del interés); un peso seguro vale más que uno riesgoso; importa lo percibido (entradas y salidas reales de dinero).

## Tasa de interés

Es el precio que se paga por el uso de una unidad de capital en una unidad de tiempo. Se compone de: tasa pura (libre de riesgo), prima por inflación, prima por riesgo, prima por liquidez y prima por vencimiento.

**Puntos porcentuales**: la diferencia entre 10 % y 8 % es de 2 puntos porcentuales, no de 2 %; en términos relativos, 10 % es un 25 % más que 8 %.

## Operación financiera

Toda acción que hace variar un capital por el solo paso del tiempo. Puede ser **a interés** (el capital crece) o **a descuento** (el capital disminuye por obtenerlo antes). Elementos: CI (capital inicial), CF (capital final), I (interés), UM (unidad monetaria) y UT (unidad de tiempo).

$$
I = CF - CI
$$

- **Leyes simples**: los intereses no se suman al capital para calcular los siguientes.
- **Leyes compuestas**: los intereses se suman al capital y generan nuevos intereses.
