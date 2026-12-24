# Units & Measurements — Deep Dive

> The habits that turn this chapter into easy marks. Read after the [Concepts](./01-concepts.md).

> 🖨️ **Print it in colour:** [deep-dive.pdf](./assets/deep-dive.pdf)

## 📑 Index

1. [Dimensions without memorising](#1-build)
2. [Finding hidden constants](#2-hidden)
3. [New base quantities in two lines](#3-new-base)
4. [Unit conversion the safe way](#4-conversion)
5. [Why the error rules look as they do](#5-why-errors)
6. [Spend your care where the error is](#6-budget)
7. [Any vernier, one idea](#7-vernier)
8. [Writing the final answer](#8-reporting)
9. [Exam traps checklist](#9-exam-traps)

Related: [Concepts](./01-concepts.md) · [Solved Numericals](./02-solved-numericals.md) · [Formula Sheet](./05-formula-recap.md)

---

<a id="1-build"></a>
## 1. Dimensions without memorising

![1. Dimensions without memorising](./assets/cards/d1.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Learn only two: force $[\mathrm{MLT^{-2}}]$ and energy $[\mathrm{ML^2T^{-2}}]$. Build the rest.

| Quantity | Think of it as |
|---|---|
| Pressure, stress, elastic modulus | force ÷ area, or energy ÷ volume |
| Surface tension | force ÷ length, or energy ÷ area |
| Power | energy ÷ time |
| Planck's constant | energy × time |
| Specific heat | energy ÷ (mass × temperature) |
| Latent heat, gravitational potential | energy ÷ mass, same as (speed)² |
| Potential difference | energy ÷ charge |

**Combine known results.** Which of these are times? $\dfrac LR$, $RC$, $\sqrt{LC}$: all three. And $\dfrac1{\sqrt{\mu_0\varepsilon_0}}$ is a speed, $\dfrac EB$ is a speed.

> [!TIP]
> In the exam, first look for a known relation. $\dfrac12\varepsilon_0E^2$ is an energy per volume, so its dimensions are $[\mathrm{ML^{-1}T^{-2}}]$ at once.

</details>

---

<a id="2-hidden"></a>
## 2. Finding hidden constants

![2. Finding hidden constants](./assets/cards/d2.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

A formula with unknown constants falls apart in this order:

1. **Exponents and angles** are pure numbers. Set them to $1$ first.
2. **Added terms** match each other.
3. The **whole side** matches the other side.

**Example:** $P = \dfrac\alpha\beta e^{-\alpha z/k_B\theta}$, with pressure $P$, distance $z$, temperature $\theta$.

- Exponent: $\alpha z$ has the dimensions of $k_B\theta$, an energy. So $\alpha$ is energy ÷ length, a **force**.
- $\dfrac\alpha\beta$ is a pressure, so $\beta$ is force ÷ pressure, an **area** $[\mathrm{L^2}]$.

> [!IMPORTANT]
> Naming the quantity (force, area, energy) is faster than carrying M, L and T through every step.

</details>

---

<a id="3-new-base"></a>
## 3. New base quantities in two lines

![3. New base quantities in two lines](./assets/cards/d3.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

"Take force $F$, velocity $v$ and time $T$ as base quantities. Find the dimensions of mass."

**Do not solve three equations.** Write mass using a law you know:
$$m = \frac Fa = \frac{F}{v/T} \ \Rightarrow\ [Fv^{-1}T]$$

| Base set | Length | Mass |
|---|---|---|
| $F, v, T$ | $vT$ | $Fv^{-1}T$ |
| $E, v, T$ | $vT$ | $Ev^{-2}$ |
| $c, G, h$ | $\sqrt{hG/c^3}$ | $\sqrt{hc/G}$ |

> [!TIP]
> If no law comes to mind, use the power method. It always works, it is only slower.

</details>

---

<a id="4-conversion"></a>
## 4. Unit conversion the safe way

![4. Unit conversion the safe way](./assets/cards/d4.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

For a quantity $[\mathrm{M^aL^bT^c}]$ going from system 1 to system 2:
$$n_2 = n_1\left(\frac{M_1}{M_2}\right)^a\left(\frac{L_1}{L_2}\right)^b\left(\frac{T_1}{T_2}\right)^c$$

**Safer still:** replace each unit by its value and simplify.
$$1\ \mathrm{N} = 1\cdot\frac{\mathrm{kg\ m}}{\mathrm{s^2}} = \frac{(10^3\ \mathrm g)(10^2\ \mathrm{cm})}{\mathrm{s^2}} = 10^5\ \text{dyne}$$

Worth knowing: $1$ joule $= 10^7$ erg, $1$ poise $= 0.1\ \mathrm{Pa\ s}$, $1\ \mathrm{g/cm^3} = 1000\ \mathrm{kg/m^3}$, $1$ eV $= 1.6\times10^{-19}$ J.

> [!WARNING]
> Check with common sense: bigger unit, **smaller** number. If your new unit of energy is huge and the number also grew, the ratio is upside down.

</details>

---

<a id="5-why-errors"></a>
## 5. Why the error rules look as they do

![5. Why the error rules look as they do](./assets/cards/d5.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

**Sum.** Both measurements may be too large together. So $\Delta Z = \Delta A+\Delta B$. For $A-B$, one may be too large while the other is too small: again they add.

**Product.** Draw a rectangle $A$ by $B$. Making both sides a little longer adds two thin strips, $B\Delta A$ and $A\Delta B$. The tiny corner $\Delta A\Delta B$ is neglected.
$$\Delta Z = B\Delta A+A\Delta B \ \Rightarrow\ \frac{\Delta Z}{Z} = \frac{\Delta A}{A}+\frac{\Delta B}{B}$$

**Anything else.** Take the logarithm and differentiate:
$$\ln Z = p\ln A+q\ln B-r\ln C \ \Rightarrow\ \frac{dZ}{Z} = p\frac{dA}A+q\frac{dB}B-r\frac{dC}C$$

Then change every minus to plus, because each error may have either sign.

> [!WARNING]
> Change the signs only **after** you have collected all the terms of the same quantity. For $\dfrac{a}{1+a}$ the two $da$ terms partly cancel, and that is real.

</details>

---

<a id="6-budget"></a>
## 6. Spend your care where the error is

![6. Spend your care where the error is](./assets/cards/d6.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

List the contribution of each measurement. **Young's modulus** $Y = \dfrac{4MgL}{\pi d^2\ell}$:

| Quantity | Its error | Power | Contribution |
|---|---|---|---|
| Length $L$ | $0.05\%$ | 1 | $0.05\%$ |
| Diameter $d$ | $2\%$ | 2 | $4\%$ |
| Extension $\ell$ | $1.6\%$ | 1 | $1.6\%$ |

Measuring $L$ better is a waste of time. Measure $d$ better.

- **Many at once:** time $20$ swings, not one. The error per swing becomes $20$ times smaller.
- **Long lengths:** the same $0.1$ cm is a smaller percentage of $100$ cm than of $10$ cm.
- **Avoid small differences** of large readings.

> [!TIP]
> Questions of the type "which student gets the best value of $g$?" are solved like this: the largest $\ell$ and the largest total time win.

</details>

---

<a id="7-vernier"></a>
## 7. Any vernier, one idea

![7. Any vernier, one idea](./assets/cards/d7.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Let the reading be $x$, and let the nth vernier line coincide with a main-scale line. Then
$$\boxed{x+n\times(\text{one vernier division}) = \text{a main-scale line}}$$

Choose the line that makes $x$ lie just after the main-scale mark before the vernier zero.

**Usual vernier** ($0.9$ mm divisions), zero after $34$ mm, 6th line: $x+5.4 = 40$, so $x = 34.6$ mm.

**Longer divisions** ($1.1$ mm), same marks: $x+6.6 = 41$, so $x = 34.4$ mm.

**Negative zero error** is the same idea. The vernier zero is at $-x$, the 7th line coincides: $-x+6.3 = 6$, so $x = 0.3$ mm and the zero error is $-0.3$ mm.

> [!IMPORTANT]
> One sentence covers all verniers: the coinciding line stands exactly at a main-scale mark. The rest is subtraction.

</details>

---

<a id="8-reporting"></a>
## 8. Writing the final answer

![8. Writing the final answer](./assets/cards/d8.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

1. Calculate the value with one or two extra digits.
2. Calculate the error. Round it to **one** significant figure (two are allowed if the first digit is $1$).
3. Round the value to the **same decimal place**.
4. Write the unit once, outside the bracket.

| Calculated | Written |
|---|---|
| $9.8696\pm0.0592$ | $(9.87\pm0.06)\ \mathrm{m/s^2}$ |
| $1.250\pm0.031$ | $(1.25\pm0.03)\ \mathrm{g/cm^3}$ |
| $66.67\pm1.78$ | $(66.7\pm1.8)\ \Omega$ |

> [!NOTE]
> $2.0$ cm and $2.00$ cm are different statements. The first was read to a millimetre, the second to a tenth of a millimetre.

</details>

---

<a id="9-exam-traps"></a>
## 9. Exam traps checklist

![9. Exam traps checklist](./assets/cards/d9.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

> [!WARNING]
> - **Dimensionally correct** does not mean correct.
> - **Angle, strain, refractive index** have no dimensions. $\dfrac{h}{2\pi}$ **has** dimensions.
> - **T for time and K for temperature.** Do not mix them.
> - **Powers apply to prefixes:** $1\ \mathrm{mm^2} = 10^{-6}\ \mathrm{m^2}$.
> - **$+$ and $-$:** decimal places. **$\times$ and $\div$:** significant figures.
> - **Errors never subtract**, unless the same quantity appears twice.
> - **$\sqrt c$** has power $\tfrac12$, so half its error.
> - **Time of $n$ swings:** the percentage error is that of the total time.
> - **Zero error** is subtracted with its sign.
> - **Pitch is not always $1$ mm**, and a main division is not always $1$ mm.

</details>

---

**Back to:** [Concepts](./01-concepts.md) · [Practice](./03-practice.md)
