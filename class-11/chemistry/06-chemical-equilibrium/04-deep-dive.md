# Chemical Equilibrium — Deep Dive

> The ideas that make the hard questions easy. Read after the [Concepts](./01-concepts.md).

> 🖨️ **Print it in colour:** [deep-dive.pdf](./assets/deep-dive.pdf)

## 📑 Index

1. [Why does a constant exist at all?](#1-why-constant)
2. [Everything is Q against K](#2-q-against-k)
3. [Choosing the way to solve](#3-choose)
4. [When may x be left out?](#4-small-x)
5. [x or α?](#5-x-or-alpha)
6. [Pressure, volume, inert gas: one method](#6-one-method)
7. [Where Le Chatelier can mislead](#7-mislead)
8. [How K follows temperature](#8-temperature)
9. [Equilibrium in stars and planets](#9-astronomy)
10. [Exam traps checklist](#10-exam-traps)

Related: [Concepts](./01-concepts.md) · [Solved Numericals](./02-solved-numericals.md) · [Formula Sheet](./05-formula-recap.md)

---

<a id="1-why-constant"></a>
## 1. Why does a constant exist at all?

![1. Why does a constant exist at all?](./assets/cards/d1.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

**From the rates.** For a one-step reaction A + B ⇌ C + D:

- forward rate $= k_f[\mathrm A][\mathrm B]$, backward rate $= k_b[\mathrm C][\mathrm D]$.
- Equal at equilibrium, so $\dfrac{[\mathrm C][\mathrm D]}{[\mathrm A][\mathrm B]} = \dfrac{k_f}{k_b}$ = constant.

**From energy.** The Gibbs energy of the mixture has a lowest point. There $\Delta G = 0$, which gives $\Delta G^\circ = -RT\ln K$. This works for every reaction, also with many steps.

> [!NOTE]
> The lowest point lies **between** pure reactants and pure products, because mixing increases the entropy. That is why gas reactions never go to exactly $100\%$.

</details>

---

<a id="2-q-against-k"></a>
## 2. Everything is Q against K

![2. Everything is Q against K](./assets/cards/d2.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Le Chatelier's principle is only a memory aid. The real tool is $Q$:

| Disturbance | What changes | Then |
|---|---|---|
| add reactant | $Q$ becomes smaller | forward |
| add product | $Q$ becomes larger | backward |
| change the volume | $Q$ changes if $\Delta n_g\neq0$ | to restore $Q = K$ |
| change the temperature | $K$ itself changes | to the new $K$ |
| add solid or catalyst | neither | nothing |

> [!IMPORTANT]
> Only temperature moves $K$. Everything else moves $Q$.

</details>

---

<a id="3-choose"></a>
## 3. Choosing the way to solve

![3. Choosing the way to solve](./assets/cards/d3.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

1. Write the equation. Leave out solids and liquids.
2. Is $K_p$ or $K_c$ given? Use pressures or concentrations from the start.
3. Find $Q$. It gives the direction and the sign of $x$.
4. Look at the shape:

| Shape | Way |
|---|---|
| $\dfrac{x^2}{(a-x)^2}$ | take the root |
| very small $K$ | leave out $x$, then check |
| $\dfrac{x^2}{a-x}$ | quadratic |
| very large $K$ | first let the reaction go to the end, then come back by a small $x$ |

> [!TIP]
> The last row is the least known trick. With $K = 10^{10}$ and starting from reactants, $x$ is **not** small. But going back from the products it is.

</details>

---

<a id="4-small-x"></a>
## 4. When may x be left out?

![4. When may x be left out?](./assets/cards/d4.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

You may write $a-x\approx a$ if $x$ is less than about $5\%$ of $a$.

**Quick test for** $\dfrac{x^2}{a-x} = K$**:** if $\dfrac aK>400$, the error is below $5\%$.

| $a$ | $K$ | $a/K$ | Leave out? |
|---|---|---|---|
| $0.1$ | $10^{-5}$ | $10^4$ | yes |
| $0.1$ | $4.6\times10^{-3}$ | $22$ | no |
| $3$ | $1.8$ | $1.7$ | no |

> [!WARNING]
> Never leave out $x$ where it stands **alone**. In $\dfrac{x(0.5+x)}{\dots}$ only the $x$ inside the bracket may go.

</details>

---

<a id="5-x-or-alpha"></a>
## 5. x or α?

![5. x or α?](./assets/cards/d5.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

- $x$ is an **amount** (mol or M).
- $\alpha$ is a **fraction**: $\alpha = \dfrac{\text{broken}}{\text{start}}$.

For A ⇌ B + C with start $a$: $x = a\alpha$.

For **2HI** ⇌ $\mathrm{H_2+I_2}$ with start $a$: if $x$ mol $\mathrm{H_2}$ form, then $2x$ HI are broken, so $\alpha = \dfrac{2x}a$.

> [!WARNING]
> Read the last line of the question twice. "What percentage is dissociated" asks for $\alpha$, not $x$. See [M11](./02-solved-numericals.md#m11--starting-from-the-product).

</details>

---

<a id="6-one-method"></a>
## 6. Pressure, volume, inert gas: one method

![6. Pressure, volume, inert gas: one method](./assets/cards/d6.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Write $K_p$ with moles:
$$K_p = \frac{n_C^c\thinspace n_D^d}{n_A^a\thinspace n_B^b}\left(\frac P{n_{total}}\right)^{\Delta n_g} \qquad\text{and}\qquad \frac P{n_{total}} = \frac{RT}V$$

So the only thing that counts is the **volume**:

- Volume same (argon added into a rigid vessel): nothing changes.
- Volume larger: the bracket gets smaller. If $\Delta n_g>0$, the fraction of moles must grow: forward.

$$\boxed{\text{Larger volume} \Rightarrow \text{more gas moles} \qquad \text{smaller volume} \Rightarrow \text{fewer gas moles}}$$

> [!TIP]
> Translate every pressure question into volume. "Argon at constant pressure" means: larger volume.

</details>

---

<a id="7-mislead"></a>
## 7. Where Le Chatelier can mislead

![7. Where Le Chatelier can mislead](./assets/cards/d7.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

**1. A reactant added at constant pressure.** Usually it goes forward. But in the ammonia mixture, if more than half of the gas is $\mathrm{N_2}$, more $\mathrm{N_2}$ sends it **backward** ([A10](./02-solved-numericals.md#a10--adding-a-reactant-going-backward)).

**2. Is it darker or lighter?** Halve the volume of $\mathrm{N_2O_4}$ and $\mathrm{NO_2}$. At once it gets darker, because the gas is squeezed. Then it gets a little lighter by the shift. In the end it is still **darker** than before.

**3. Temperature is not a substance.** Heat shifts the reaction only because $K$ changes.

> [!IMPORTANT]
> If words and numbers disagree, trust $Q$ and $K$.

</details>

---

<a id="8-temperature"></a>
## 8. How K follows temperature

![8. How K follows temperature](./assets/cards/d8.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$\ln K$ against $\dfrac1T$ is a straight line. Its slope is $-\dfrac{\Delta H^\circ}R$.

- **Endothermic:** the line falls to the right. Hot (left side) means large $K$.
- **Exothermic:** the line rises to the right.

**A feeling for the size:** near room temperature, $\Delta H^\circ = 53$ kJ/mol doubles $K$ for every $10$ K. With half the enthalpy it takes about $20$ K.

> [!WARNING]
> On the axis $\dfrac1T$, **hot is on the left**.

</details>

---

<a id="9-astronomy"></a>
## 9. Equilibrium in stars and planets

![9. Equilibrium in stars and planets](./assets/cards/d9.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

**Why are spectral lines strongest in some stars?** Inside a hot gas atoms lose and catch electrons: atom ⇌ ion + electron. This is an equilibrium with its own $K$, which grows with temperature (Saha equation, by the Indian physicist Meghnad Saha, 1920). It explained why stars of different colours show different lines, and turned the spectrum into a thermometer.

**Low pressure breaks things.** As with $\mathrm{PCl_5}$, thinner gas is more strongly ionised at the same temperature. So a giant star, with its thin outer gas, has more ions than a small star of the same temperature.

**The air of Venus.** The surface is at $740$ K under $92$ bar, and the air is almost pure $\mathrm{CO_2}$. One idea is that this pressure is set by an equilibrium between the air and carbonate rocks, as in a lime kiln. On Earth the oceans and rocks hold most of the $\mathrm{CO_2}$ as limestone.

> [!NOTE]
> Try [P40](./03-practice.md#p40--atoms-in-thin-gas) for hydrogen in a star.

</details>

---

<a id="10-exam-traps"></a>
## 10. Exam traps checklist

![10. Exam traps checklist](./assets/cards/d10.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

- [ ] Solids and pure liquids are not in $K$ and not in $\Delta n_g$.
- [ ] $R = 0.0821$ or $0.0831$ in $K_p = K_c(RT)^{\Delta n_g}$.
- [ ] Concentration = moles ÷ **volume**. The volume is not always $1$ L.
- [ ] Coefficients: in the change row **and** as powers.
- [ ] $x$ or $\alpha$? Read the question again.
- [ ] Total moles: $1+\alpha$, not $1$.
- [ ] Inert gas: constant volume or constant pressure?
- [ ] Reverse reaction: $\dfrac1K$, not $-K$.
- [ ] Enough solid there? If not, no equilibrium.
- [ ] $\Delta G = 0$ at equilibrium, not $\Delta G^\circ$.
- [ ] Large $K$ does not mean fast.

</details>

