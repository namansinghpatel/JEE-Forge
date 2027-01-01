# Units & Measurements — Concepts

> **Class 11 · Physics · Chapter 1** — units, dimensions, significant figures, errors, measuring instruments
> **Prerequisites:** powers of ten, simple algebra. A little differentiation for Section 12
> **JEE weightage:** Moderate, but the marks are easy. Dimensions, errors and vernier or screw gauge readings are asked often.

> 🌱 **New to this chapter? Start with [Learn It Step by Step](./00-learn.md).** This page is the bridge from learning to solving: open **🧭 Use it** in every section.

> 🖨️ **Print it in colour:** [concepts.pdf](./assets/concepts.pdf)

## 📑 Index

**Stuck on a question? Start here:** [🧭 Which idea do I need?](#which-idea)

1. [Physical quantities and units](#1-quantities)
2. [Base and derived quantities](#2-fundamental)
3. [Dimensions](#3-dimensions)
4. [Homogeneity: checking an equation](#4-homogeneity)
5. [Significant figures and rounding](#5-sigfig)
6. [Errors in measurement](#6-errors)
7. [Combining errors](#7-propagation)

**Advanced (JEE Main & Advanced depth):**

8. [Deriving a formula from dimensions](#8-method)
9. [Order of magnitude and estimation](#9-order)
10. [Accuracy, precision and least count](#10-precision)
11. [Vernier callipers and screw gauge](#11-instruments)
12. [Combining errors, advanced](#12-errors-advanced)
13. [🔭 Go deeper: which problem trains which idea](#13-go-deeper)

Related: [Solved Numericals](./02-solved-numericals.md) · [Practice Range](./03-practice.md) · [Deep Dive](./04-deep-dive.md) · [Formula Sheet](./05-formula-recap.md) · [🎓 IIT-JEE Zone](./06-iit-jee.md)

---

## 🗺️ Concept map

![Units and Measurements concept map](./assets/cards/c0.webp)

---

<a id="which-idea"></a>
## 🧭 Which idea do I need?

![Which idea do I need?](./assets/cards/which-idea.webp)

<details><summary>📝 Text version (with links)</summary>

| The question says | Think of | Section |
|---|---|---|
| "find the dimensions of a constant" | solve the formula for the constant | [3](#3-dimensions) |
| "$at+\frac{b}{t+c}$", "dimensions of $a$, $b$, $c$" | only like things are added | [4](#4-homogeneity) |
| "depends on ... find the form of the law" | match the powers of M, L, T | [8](#8-method) |
| "in a new system of units" | $n_1u_1=n_2u_2$ | [1](#1-quantities) |
| "to correct significant figures" | $\times$ and $\div$: fewest figures. $+$ and $-$: fewest decimals | [5](#5-sigfig) |
| several readings of the same thing | mean, then mean of the deviations | [6](#6-errors) |
| $\pm$ with a sum or difference | absolute errors add | [7](#7-propagation) |
| $\pm$ or % with a product or power | relative errors add, times the power | [7](#7-propagation) |
| the same letter appears twice, or sits in an exponent | differentiate | [12](#12-errors-advanced) |
| vernier, screw gauge, "jaws closed" | least count, then zero error | [11](#11-instruments) |
| "roughly", "order of" | round every number to one digit | [9](#9-order) |

</details>

---

<a id="1-quantities"></a>
## 1. Physical quantities and units

![1. Physical quantities and units](./assets/cards/c1.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

A **physical quantity** is anything that can be measured. The result is a number **times** a unit:
$$\boxed{Q = n \times u}$$

The quantity itself does not change when you change the unit, so
$$n_1u_1 = n_2u_2$$

**Bigger unit, smaller number.** A $2$ m table is $200$ cm long.

**Writing units correctly**

- Unit names start with a small letter: newton, joule, kelvin.
- Symbols of units named after a person are capital: N, J, K, Pa. Others are small: m, kg, s.
- Symbols have no plural and no full stop: $5$ kg, not $5$ kgs.

> [!TIP]
> Carry the units through every calculation and cancel them like numbers. If the final unit is wrong, the answer is wrong.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![1. How to use it](./assets/cards/c1-use.webp)

**When do I use it?**

- The same quantity is given in one unit and wanted in another.
- Clue words: "convert", "in SI units", "in a new system".

**When does it fail?** It works only if both units measure the **same kind** of quantity. You cannot turn kilograms into metres.

**Do not mix it up with.** $n_1u_1=n_2u_2$ does not mean $n$ and $u$ grow together. A **bigger unit** gives a **smaller number**.

**Small example.** Write $36$ km/h in m/s.

Replace each unit: $36\times\dfrac{1000\ \mathrm m}{3600\ \mathrm s}=10$ m/s. The number got smaller because $1$ m/s is the bigger unit.

**30-second question.** Which is larger, $5$ m/s or $15$ km/h?

<details><summary>Answer</summary>

$5$ m/s $=18$ km/h. So $5$ m/s is larger.

</details>

</details>

📖 [Lesson 1: Measuring is counting](./00-learn.md#l1), [Lesson 5: A new system of units](./00-learn.md#l5) · ✏️ [B3](./02-solved-numericals.md#b3) [B13](./02-solved-numericals.md#b13) [M11](./02-solved-numericals.md#m11) · 🎓 [JM6](./06-iit-jee.md#jm6) [JM8](./06-iit-jee.md#jm8) [JA3](./06-iit-jee.md#ja3)

---

<a id="2-fundamental"></a>
## 2. Base and derived quantities

![2. Base and derived quantities](./assets/cards/c2.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

The SI system has **seven base quantities**. All the others are built from them.

| Quantity | SI unit | Symbol | Dimension |
|---|---|---|---|
| Length | metre | m | L |
| Mass | kilogram | kg | M |
| Time | second | s | T |
| Electric current | ampere | A | A (or I) |
| Temperature | kelvin | K | K (or Θ) |
| Amount of substance | mole | mol | mol (or N) |
| Luminous intensity | candela | cd | cd (or J) |

**Derived** quantities use products and ratios: $1\ \mathrm N = 1\ \mathrm{kg\ m/s^2}$, $1\ \mathrm J = 1\ \mathrm{N\ m}$, $1\ \mathrm W = 1\ \mathrm{J/s}$, $1\ \mathrm{Pa} = 1\ \mathrm{N/m^2}$.

**Prefixes**

| tera | giga | mega | kilo | centi | milli | micro | nano | pico | femto |
|---|---|---|---|---|---|---|---|---|---|
| $10^{12}$ | $10^9$ | $10^6$ | $10^3$ | $10^{-2}$ | $10^{-3}$ | $10^{-6}$ | $10^{-9}$ | $10^{-12}$ | $10^{-15}$ |

**Special lengths:** 1 fermi $= 10^{-15}$ m, 1 Å $= 10^{-10}$ m, 1 astronomical unit $= 1.496\times10^{11}$ m, 1 light year $= 9.46\times10^{15}$ m, 1 parsec $= 3.09\times10^{16}$ m.

> [!WARNING]
> A light year is a **distance**. And a power applies to the prefix too: $1\ \mathrm{cm^3} = (10^{-2}\ \mathrm m)^3 = 10^{-6}\ \mathrm{m^3}$.

> [!NOTE]
> Plane angle (radian) and solid angle (steradian) have units but **no dimensions**.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![2. How to use it](./assets/cards/c2-use.webp)

**When do I use it?**

- You need a unit in base units, or a prefix hides a power of ten.
- Clue words: "base quantity", "express in kg, m, s", micro, nano.

**When does it fail?** The word "base" does not mean "most important". It only means that we chose it first.

**Do not mix it up with.** $1\ \mathrm{cm^3}$ is $(10^{-2}\ \mathrm m)^3$, **not** $10^{-2}\ \mathrm{m^3}$. The power belongs to the prefix too.

**Small example.** How many $\mathrm{m^2}$ are $5\ \mathrm{mm^2}$?

$5\times(10^{-3}\ \mathrm m)^2=5\times10^{-6}\ \mathrm{m^2}$.

**30-second question.** How many $\mathrm{cm^3}$ are in $1\ \mathrm{m^3}$?

<details><summary>Answer</summary>

$(100)^3=10^6$.

</details>

</details>

📖 [Lesson 1: Measuring is counting](./00-learn.md#l1) · ✏️ [B3](./02-solved-numericals.md#b3) [B13](./02-solved-numericals.md#b13)

---

<a id="3-dimensions"></a>
## 3. Dimensions

![3. Dimensions](./assets/cards/c3.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

The **dimensions** of a quantity are the powers of the base quantities in it. Find them from a **defining formula**, not from memory:
$$[\text{Force}] = [\text{mass}]\times[\text{acceleration}] = [\mathrm{MLT^{-2}}]$$

| Quantity | Formula used | Dimensions |
|---|---|---|
| Work, energy, torque | $Fs$ | $[\mathrm{ML^2T^{-2}}]$ |
| Power | $W/t$ | $[\mathrm{ML^2T^{-3}}]$ |
| Pressure, stress, energy density | $F/A$ | $[\mathrm{ML^{-1}T^{-2}}]$ |
| Momentum, impulse | $mv$ | $[\mathrm{MLT^{-1}}]$ |
| Surface tension, spring constant | $F/\ell$ | $[\mathrm{MT^{-2}}]$ |
| Viscosity | $F/(6\pi rv)$ | $[\mathrm{ML^{-1}T^{-1}}]$ |
| Gravitational constant | $Fr^2/m^2$ | $[\mathrm{M^{-1}L^3T^{-2}}]$ |
| Planck's constant, angular momentum | $E/\nu$ | $[\mathrm{ML^2T^{-1}}]$ |
| Charge | $It$ | $[\mathrm{AT}]$ |

**Dimensionless:** angle, strain, refractive index, coefficient of friction, relative density, every pure number.

> [!IMPORTANT]
> Same dimensions do **not** mean the same quantity. Torque and energy match, but they are different things.

> [!NOTE]
> A power can be positive, negative, zero or even a fraction. In $F = a\sqrt x$ the constant $a$ has dimensions $[\mathrm{ML^{1/2}T^{-2}}]$.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![3. How to use it](./assets/cards/c3-use.webp)

**When do I use it?**

- A formula contains the quantity you want. Solve the formula for it, then put in the dimensions.
- Clue words: "dimensional formula of", "SI unit of the constant".

**When does it fail?** Pure numbers, angles and ratios of equal quantities have **no** dimensions. Dimensions cannot show them.

**Do not mix it up with.** Same dimensions do **not** mean same quantity. Torque and energy are both $[\mathrm{ML^2T^{-2}}]$.

**Small example.** Find $[k]$ for a spring, $F=kx$.

$[k]=\dfrac{[F]}{[x]}=\dfrac{[\mathrm{MLT^{-2}}]}{[\mathrm L]}=[\mathrm{MT^{-2}}]$.

**30-second question.** What are the dimensions of $\dfrac{\text{pressure}}{\text{density}}$?

<details><summary>Answer</summary>

$\dfrac{[\mathrm{ML^{-1}T^{-2}}]}{[\mathrm{ML^{-3}}]}=[\mathrm{L^2T^{-2}}]$, a velocity squared.

</details>

</details>

📖 [Lesson 2: Dimensions: what is it made of?](./00-learn.md#l2) · ✏️ [B5](./02-solved-numericals.md#b5) [B6](./02-solved-numericals.md#b6) [A12](./02-solved-numericals.md#a12) · 🎓 [JA2](./06-iit-jee.md#ja2) [JA7](./06-iit-jee.md#ja7)

---

<a id="4-homogeneity"></a>
## 4. Homogeneity: checking an equation

![4. Homogeneity: checking an equation](./assets/cards/c4.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Only like quantities can be added, subtracted or equated. So:

- **Every term** in an equation has the same dimensions.
- The inside of $\sin$, $\cos$, $e^x$ and $\ln$ is a **pure number**, and so is their value.

**Example.** In $y = a\sin(\omega t-kx)$: $\thickspace [a] = [y] = [\mathrm L]$, $\thickspace [\omega] = [\mathrm{T^{-1}}]$, $\thickspace [k] = [\mathrm{L^{-1}}]$.

**What it can and cannot do**

| Dimensions do not match | Dimensions match |
|---|---|
| the equation is **certainly wrong** | the equation **may be** right |

> [!WARNING]
> "Dimensionally correct" is not "correct". $s = ut+5at^2$ passes the test but is wrong. Numbers and signs are invisible to dimensions.

> [!TIP]
> Constants in a strange formula: start with the term that is **added** to something you know. In $\left(P+\dfrac{a}{V^2}\right)(V-b)$, first $b$ is a volume, then $\dfrac{a}{V^2}$ is a pressure.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![4. How to use it](./assets/cards/c4-use.webp)

**When do I use it?**

- You see a **plus**, a **minus** or an **equals** sign between letters with unknown dimensions.
- You see $\sin$, $e^x$ or $\ln$: their inside must be a pure number.

**When does it fail?** A match never **proves** an equation. Wrong numbers and wrong signs stay hidden.

**Do not mix it up with.** In $\dfrac{b}{t+c}$ it is $c$ that is a time. $b$ is not a velocity: the whole **fraction** is.

**Small example.** $v=pt^2+q$. Find $[p]$ and $[q]$.

Each term is a velocity. $[q]=[\mathrm{LT^{-1}}]$ and $[p]=\dfrac{[\mathrm{LT^{-1}}]}{[\mathrm{T^2}]}=[\mathrm{LT^{-3}}]$.

**30-second question.** In $e^{-kt}$, $t$ is a time. What is $[k]$?

<details><summary>Answer</summary>

$kt$ is a pure number, so $[k]=[\mathrm{T^{-1}}]$.

</details>

</details>

📖 [Lesson 3: Test an equation in ten seconds](./00-learn.md#l3) · ✏️ [B7](./02-solved-numericals.md#b7) [M2](./02-solved-numericals.md#m2) [M3](./02-solved-numericals.md#m3) · 🎓 [JM2](./06-iit-jee.md#jm2) [JA2](./06-iit-jee.md#ja2)

---

<a id="5-sigfig"></a>
## 5. Significant figures and rounding

![5. Significant figures and rounding](./assets/cards/c5.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Significant figures are all the digits known for certain **plus the first uncertain one**.

- All non-zero digits count.
- Zeros **between** them count: $1008$ has four.
- Zeros **in front** never count: $0.0034$ has two.
- Zeros **at the end** count if there is a decimal point: $2.300$ has four.
- Zeros at the end **without** a decimal point ($1200$) are doubtful. Write $1.20\times10^3$ to show three.
- Exact numbers (the $2$ in $2\pi r$, a count of $20$ swings) have no limit.

**In calculations**

| Operation | Keep |
|---|---|
| $\times$ or $\div$ | the fewest **significant figures** |
| $+$ or $-$ | the fewest **decimal places** |

**Rounding.** Next digit below $5$: leave it. Above $5$: raise. **Exactly $5$** (nothing after it): make the last kept digit **even**. So $1.745 \to 1.74$ and $1.735 \to 1.74$.

> [!WARNING]
> Changing the unit never changes the significant figures: $4.75$ m $= 475$ cm $= 0.00475$ km, always three.

> [!TIP]
> Keep one extra digit in the middle steps. Round only **once**, at the end.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![5. How to use it](./assets/cards/c5-use.webp)

**When do I use it?**

- The numbers come from **measuring**, and the answer must be honest about it.
- Clue words: "to the correct significant figures", "round off".

**When does it fail?** Counted numbers and exact numbers ($20$ swings, the $2$ in $2\pi r$) do not limit the figures.

**Do not mix it up with.** $\times$ and $\div$ look at **significant figures**. $+$ and $-$ look at **decimal places**. Two different rules.

**Small example.** Find $2.51\times1.2$ and $2.51+1.2$.

Product: $3.012\to3.0$ (two figures). Sum: $3.71\to3.7$ (one decimal place).

**30-second question.** How many significant figures has $0.02040$?

<details><summary>Answer</summary>

Four: $2,0,4,0$. The zeros in front do not count.

</details>

</details>

📖 [Lesson 6: How many digits are honest?](./00-learn.md#l6) · ✏️ [B1](./02-solved-numericals.md#b1) [B8](./02-solved-numericals.md#b8) [B9](./02-solved-numericals.md#b9) · 🎓 [JM9](./06-iit-jee.md#jm9) [JM10](./06-iit-jee.md#jm10)

---

<a id="6-errors"></a>
## 6. Errors in measurement

![6. Errors in measurement](./assets/cards/c6.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

| Kind | Behaviour | Cure |
|---|---|---|
| **Systematic** | always in one direction: zero error, wrong calibration, a habit of the observer | find the cause and correct it |
| **Random** | up or down by chance | take many readings and average |
| **Least-count** | limited by the smallest division | use a finer instrument |

**From $n$ readings:**

- Mean: $\bar a = \dfrac{a_1+a_2+\cdots+a_n}{n}$, taken as the best value.
- Absolute error of each reading: $|\Delta a_i| = |a_i-\bar a|$.
- Mean absolute error: $\Delta a = \dfrac{|\Delta a_1|+\cdots+|\Delta a_n|}{n}$.
- Relative error: $\dfrac{\Delta a}{\bar a}$. Percentage error: $\dfrac{\Delta a}{\bar a}\times100$.

Write the result as $\bar a\pm\Delta a$.

> [!IMPORTANT]
> Averaging does **not** remove a systematic error. A hundred readings on a scale with a zero error are all wrong by the same amount.

> [!NOTE]
> The error usually has one significant figure. Round the value to the **same decimal place**: $(1.99\pm0.01)$ s, not $(1.9875\pm0.01)$ s.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![6. How to use it](./assets/cards/c6-use.webp)

**When do I use it?**

- The **same** thing was measured several times.
- Clue words: "readings are", "mean absolute error", "percentage error".

**When does it fail?** The mean cures only **random** errors. A zero error stays in every reading and in the mean.

**Do not mix it up with.** **Absolute** error has a unit ($0.1$ cm). **Relative** error has none ($0.004$).

**Small example.** Readings: $2.0$, $2.2$, $2.4$ s. Find the mean and its error.

Mean $2.2$ s. Deviations $0.2,\ 0,\ 0.2$, mean $\dfrac{0.4}{3}=0.13$. Result $(2.2\pm0.1)$ s.

**30-second question.** Why do we drop the signs of the deviations?

<details><summary>Answer</summary>

With signs they always add up to zero, so they would tell us nothing.

</details>

</details>

📖 [Lesson 7: Every measurement has an error](./00-learn.md#l7) · ✏️ [B10](./02-solved-numericals.md#b10) [M7](./02-solved-numericals.md#m7) · 🎓 [JM9](./06-iit-jee.md#jm9) [JA8](./06-iit-jee.md#ja8)

---

<a id="7-propagation"></a>
## 7. Combining errors

![7. Combining errors](./assets/cards/c7.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

| Result | Rule |
|---|---|
| $Z = A+B$ or $A-B$ | **absolute** errors add: $\Delta Z = \Delta A+\Delta B$ |
| $Z = AB$ or $\dfrac AB$ | **relative** errors add: $\dfrac{\Delta Z}{Z} = \dfrac{\Delta A}{A}+\dfrac{\Delta B}{B}$ |
| $Z = A^n$ | $\dfrac{\Delta Z}{Z} = \lvert n\rvert\dfrac{\Delta A}{A}$ |

All together:
$$\boxed{Z = \frac{A^pB^q}{C^r} \ \Rightarrow\ \frac{\Delta Z}{Z} = p\frac{\Delta A}{A}+q\frac{\Delta B}{B}+r\frac{\Delta C}{C}}$$

- Errors **always add**, also for $-$ and $\div$. We want the worst case.
- Pure numbers such as $4\pi$ or $\tfrac12$ add no error.

> [!WARNING]
> A difference of two nearly equal quantities is dangerous. $(5.0\pm0.1)-(4.8\pm0.1) = 0.2\pm0.2$, an error of $100\%$.

> [!TIP]
> The quantity with the **highest power** needs the best measurement. In $g = \dfrac{4\pi^2\ell}{T^2}$, that is the time.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![7. How to use it](./assets/cards/c7-use.webp)

**When do I use it?**

- A result is **calculated** from quantities with errors.
- Sum or difference: use absolute errors. Product, quotient or power: use relative errors.

**When does it fail?** It fails when one letter appears twice, as in $\dfrac{R_1R_2}{R_1+R_2}$. Then use Section 12.

**Do not mix it up with.** Dividing does **not** subtract the error. We want the worst case, so errors always add.

**Small example.** $\rho=\dfrac mV$, $m$ has $2\%$ and $V$ has $3\%$ error. Find the error of $\rho$.

$2\%+3\%=5\%$.

**30-second question.** The side of a square has $1\%$ error. What is the error of its area?

<details><summary>Answer</summary>

$2\times1\%=2\%$.

</details>

</details>

📖 [Lesson 8: Adding: absolute errors add](./00-learn.md#l8), [Lesson 9: Multiplying: relative errors add](./00-learn.md#l9) · ✏️ [B11](./02-solved-numericals.md#b11) [B12](./02-solved-numericals.md#b12) [M4](./02-solved-numericals.md#m4) [M8](./02-solved-numericals.md#m8) · 🎓 [JM5](./06-iit-jee.md#jm5) [JA1](./06-iit-jee.md#ja1) [JA8](./06-iit-jee.md#ja8)

---

<a id="8-method"></a>
## 8. Deriving a formula from dimensions

![8. Deriving a formula from dimensions](./assets/cards/c8.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

1. Decide what $Q$ depends on: $a$, $b$, $c$.
2. Write $Q = k\ a^xb^yc^z$, where $k$ is a pure number.
3. Put in the dimensions. Match the powers of M, L and T.
4. Solve for $x$, $y$, $z$.

**Example: speed of a wave on a string**, tension $F$, mass per length $\mu$:
$$[\mathrm{LT^{-1}}] = [\mathrm{MLT^{-2}}]^x[\mathrm{ML^{-1}}]^y$$

T: $-2x = -1$. M: $x+y = 0$. So $v = k\sqrt{\dfrac F\mu}$.

**Limits of the method**

- It cannot find the number $k$.
- It cannot give a **sum** such as $ut+\tfrac12at^2$, or a $\sin$, $e^x$ or $\ln$.
- With M, L, T there are only **three equations**. More than three unknown powers cannot be fixed, unless you know that some quantities come together, like pressure drop per length.
- It cannot tell whether you chose the right quantities.

> [!TIP]
> Even without $k$ you can find **ratios**. If $T\propto r^{3/2}$, an orbit $4$ times as large takes $8$ times as long.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![8. How to use it](./assets/cards/c8-use.webp)

**When do I use it?**

- You know **which** quantities matter but not the formula.
- Clue words: "depends on", "find the form of the law", "how does it change if".

**When does it fail?** It cannot find pure numbers ($2\pi$), sums ($ut+\tfrac12at^2$), $\sin$ or $e^x$. And only **three** unknown powers.

**Do not mix it up with.** Section 4 **tests** a given equation. This method **builds** an unknown one.

**Small example.** The speed $v$ of a falling stone may depend on $g$ and the height $h$. Find the form.

$[\mathrm{LT^{-1}}]=[\mathrm{LT^{-2}}]^x[\mathrm L]^y$. T: $x=\tfrac12$. L: $x+y=1$, $y=\tfrac12$. So $v=k\sqrt{gh}$.

**30-second question.** The height is made four times. What happens to $v$?

<details><summary>Answer</summary>

$\sqrt4=2$: it doubles. We did not need $k$.

</details>

</details>

📖 [Lesson 4: Find a formula without theory](./00-learn.md#l4) · ✏️ [M9](./02-solved-numericals.md#m9) [M10](./02-solved-numericals.md#m10) [A8](./02-solved-numericals.md#a8) [A9](./02-solved-numericals.md#a9) · 🎓 [JM7](./06-iit-jee.md#jm7) [JA3](./06-iit-jee.md#ja3) [JA10](./06-iit-jee.md#ja10)

---

<a id="9-order"></a>
## 9. Order of magnitude and estimation

![9. Order of magnitude and estimation](./assets/cards/c9.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Write the number as $a\times10^b$ with $1\le a<10$. This is **scientific notation**.

**Order of magnitude (NCERT rule):** if $a\le5$, it is $b$. If $a>5$, it is $b+1$.

- Diameter of the Earth $1.28\times10^7$ m: order $7$.
- $8.2\times10^3$: order $4$.

> [!NOTE]
> Some books switch at $\sqrt{10} = 3.16$ instead of $5$. Then $4\times10^8$ would have order $9$. Follow NCERT unless the question says otherwise.

**Estimating.** Break the question into things you can guess, and round each to one digit.

*How many times does a heart beat in a life?* About $70$ per minute $\times\ 5\times10^5$ minutes in a year $\times\ 70$ years $\approx 2.5\times10^9$.

> [!TIP]
> Use this as a check. If a car's kinetic energy comes out as $10^{12}$ J, look for the mistake.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![9. How to use it](./assets/cards/c9-use.webp)

**When do I use it?**

- You need a rough size, or you want to check an answer.
- Clue words: "order of magnitude", "estimate", "roughly".

**When does it fail?** Never use it to choose between options that are close to each other.

**Do not mix it up with.** NCERT rule: $a\le5$ gives $b$, $a\gt 5$ gives $b+1$. So $6\times10^3$ has order $4$, not $3$.

**Small example.** Order of magnitude of the seconds in one day?

$86400=8.64\times10^4$. Since $8.64\gt 5$, the order is $5$.

**30-second question.** Order of magnitude of $0.0003$?

<details><summary>Answer</summary>

$3\times10^{-4}$, and $3\le5$: the order is $-4$.

</details>

</details>

📖 [Lesson 1: Measuring is counting](./00-learn.md#l1) · ✏️ [P15](./03-practice.md#p15) [P11](./03-practice.md#p11)

---

<a id="10-precision"></a>
## 10. Accuracy, precision and least count

![10. Accuracy, precision and least count](./assets/cards/c10.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

- **Accuracy:** how close the result is to the **true value**. Spoiled by systematic errors.
- **Precision:** how close repeated readings are to **each other**, and how fine the instrument is. Spoiled by random errors and a large least count.

A result can be precise but not accurate. If the true length is $3.68$ cm, a reading of $3.5$ cm is more accurate than $3.38$ cm, although $3.38$ is more precise.

**Least count** is the smallest value an instrument can read. The uncertainty of one reading is of that size.

> [!IMPORTANT]
> More decimal places mean more precision. They say nothing about accuracy.

> [!TIP]
> Measure many together. The thickness of $100$ sheets, or the time of $20$ swings, divides the least-count error by $100$ or $20$.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![10. How to use it](./assets/cards/c10-use.webp)

**When do I use it?**

- The question compares **instruments** or **sets of readings**.
- Clue words: "more accurate", "more precise", "least count".

**When does it fail?** Many decimal places do not make a reading accurate. A zero error can spoil all of them.

**Do not mix it up with.** **Accurate** = close to the true value. **Precise** = close to each other.

**Small example.** True length $5.00$ cm. Readings A: $4.71, 4.72, 4.71$. Readings B: $4.9, 5.1, 5.0$. Compare them.

A is more precise (close together). B is more accurate (mean $5.0$).

**30-second question.** $50$ sheets of paper are $5$ mm thick, measured to $1$ mm. What is the error for one sheet?

<details><summary>Answer</summary>

$\dfrac{1}{50}=0.02$ mm.

</details>

</details>

📖 [Lesson 7: Every measurement has an error](./00-learn.md#l7) · ✏️ [A14](./02-solved-numericals.md#a14) [M5](./02-solved-numericals.md#m5) · 🎓 [JM9](./06-iit-jee.md#jm9) [JA8](./06-iit-jee.md#ja8)

---

<a id="11-instruments"></a>
## 11. Vernier callipers and screw gauge

![11. Vernier callipers and screw gauge](./assets/cards/c11.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

**Vernier callipers.** Usually $N$ vernier divisions equal $N-1$ main divisions. In every case where the vernier division is shorter:
$$\boxed{\text{Least count} = 1\ \text{main division}-1\ \text{vernier division}}$$

which is $\dfrac{1\ \text{main division}}{N}$ in the usual case.

$$\text{Reading} = \text{main scale before the vernier zero}+n\times\text{least count}$$

where the nth vernier line coincides with a main-scale line.

**Screw gauge**
$$\text{Pitch} = \frac{\text{distance moved}}{\text{turns}} \qquad \text{Least count} = \frac{\text{pitch}}{\text{circular divisions}}$$

$$\text{Reading} = \text{main scale}+\text{circular reading}\times\text{least count}$$

**Zero error** is the reading when the jaws are closed.
$$\boxed{\text{True reading} = \text{observed reading}-\text{zero error (with its sign)}}$$

- Vernier zero to the **right** of the main zero: positive, $+n\times$ least count.
- Vernier zero to the **left**: negative, $-(N-n)\times$ least count.

> [!WARNING]
> If a vernier is unusual, forget the formula. Use the picture: reading $+\ n\times$ (one vernier division) $=$ a line of the main scale.

> [!NOTE]
> **Backlash error:** a worn screw does not move at once when you reverse it. Always turn it in one direction while measuring.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![11. How to use it](./assets/cards/c11-use.webp)

**When do I use it?**

- A reading comes from a main scale **plus** a coinciding line.
- Clue words: "coincides", "pitch", "circular scale", "jaws closed".

**When does it fail?** $\dfrac{1\ \text{main division}}{N}$ holds only when $N$ vernier divisions equal $N-1$ main ones. Otherwise use the picture.

**Do not mix it up with.** **Pitch** is the move in one full turn. **Least count** is pitch ÷ circular divisions.

**Small example.** Pitch $0.5$ mm, $50$ divisions. Main scale $4$ mm, circular $12$, zero error $-0.02$ mm. Find the reading.

Least count $0.01$ mm. Observed $4+0.12=4.12$ mm. True $=4.12-(-0.02)=4.14$ mm.

**30-second question.** The zero error is $+0.05$ mm. Are your readings too big or too small?

<details><summary>Answer</summary>

Too big. So subtract $0.05$ mm.

</details>

</details>

📖 [Lesson 11: The vernier: reading between the lines](./00-learn.md#l11), [Lesson 12: The screw: a turn becomes a tiny step](./00-learn.md#l12) · ✏️ [B14](./02-solved-numericals.md#b14) [B15](./02-solved-numericals.md#b15) [M12](./02-solved-numericals.md#m12) [M13](./02-solved-numericals.md#m13) [A4](./02-solved-numericals.md#a4) · 🎓 [JM3](./06-iit-jee.md#jm3) [JA4](./06-iit-jee.md#ja4) [JM1](./06-iit-jee.md#jm1)

---

<a id="12-errors-advanced"></a>
## 12. Combining errors, advanced

![12. Combining errors, advanced](./assets/cards/c12.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

**The general method:** differentiate, then make every term positive.
$$\boxed{\Delta Z = \left|\frac{\partial Z}{\partial A}\right|\Delta A+\left|\frac{\partial Z}{\partial B}\right|\Delta B}$$

All the rules of Section 7 come from this. They need $A$ and $B$ to be **independent**.

**If a quantity appears twice, the simple rules overcount.** First rewrite the formula so that it appears once, or differentiate.

- Parallel resistors, mirrors, lenses: $\dfrac1R = \dfrac1{R_1}+\dfrac1{R_2}$ gives $\thickspace \Delta R = R^2\left(\dfrac{\Delta R_1}{R_1^2}+\dfrac{\Delta R_2}{R_2^2}\right)$.
- $\dfrac{a}{1+a}$ gives $\thickspace \dfrac{\Delta a}{(1+a)^2}$.
- $\dfrac{a-b}{a} = 1-\dfrac ba$: now each appears once.

**Exponentials and logarithms**

- $Z = e^{kx}$: $\thickspace \dfrac{\Delta Z}{Z} = |k|\Delta x$. The **absolute** error of $x$ enters.
- $Z = \ln x$: $\thickspace \Delta Z = \dfrac{\Delta x}{x}$.

> [!WARNING]
> $x\cdot x$ is $x^2$ with error $2\dfrac{\Delta x}{x}$, but $\dfrac xx = 1$ has **no** error. The division rule would give $2\dfrac{\Delta x}{x}$ here too. This shows why independence matters.

> [!NOTE]
> These formulas are for **small** errors. For $r = 2.1\pm0.1$ the volume error is $14.3\%$ by the rule, and $15.0\%$ if you calculate with $2.2$ directly.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![12. How to use it](./assets/cards/c12-use.webp)

**When do I use it?**

- The same letter appears **twice**, or a quantity sits in an exponent or a logarithm.
- Clue words: parallel resistors, mirror, lens, $e^{-\alpha t}$.

**When does it fail?** Only for **small** errors. For a $30\%$ error, calculate the largest and the smallest value directly.

**Do not mix it up with.** In an exponent the **absolute** error counts. In a product the **relative** error counts.

**Small example.** $y=\dfrac1{1+x}$ with $x=1.00\pm0.02$. Find $\Delta y$.

$\left|\dfrac{dy}{dx}\right|=\dfrac1{(1+x)^2}=\dfrac14$. So $\Delta y=\dfrac{0.02}{4}=0.005$.

**30-second question.** $Z=e^{2x}$ and $\Delta x=0.01$. What is $\dfrac{\Delta Z}{Z}$?

<details><summary>Answer</summary>

$2\times0.01=2\%$.

</details>

</details>

📖 [Lesson 10: Harder: a letter that appears twice](./00-learn.md#l10) · ✏️ [A1](./02-solved-numericals.md#a1) [A2](./02-solved-numericals.md#a2) [A6](./02-solved-numericals.md#a6) [A7](./02-solved-numericals.md#a7) · 🎓 [JA5](./06-iit-jee.md#ja5) [JA9](./06-iit-jee.md#ja9)

---

<a id="13-go-deeper"></a>
## 13. 🔭 Go deeper: which problem trains which idea

| Idea | Start here | Then this | Go deeper |
|---|---|---|---|
| Units and conversion | [B3](./02-solved-numericals.md#b3--converting-units), [B13](./02-solved-numericals.md#b13--newton-to-dyne) | [M11](./02-solved-numericals.md#m11--a-new-system-of-units) | [P21](./03-practice.md#p21--power-in-new-units) |
| Dimensions of a quantity | [B5](./02-solved-numericals.md#b5--dimensions-of-g) | [M1](./02-solved-numericals.md#m1--viscosity) | [A12](./02-solved-numericals.md#a12--matching-constants), [A13](./02-solved-numericals.md#a13--a-number-hidden-in-nature) |
| Constants inside equations | [P14](./03-practice.md#p14--what-is-wrong-here) | [M2](./02-solved-numericals.md#m2--constants-inside-an-equation), [M3](./02-solved-numericals.md#m3--a-real-gas) | [P45](./03-practice.md#p45--hidden-in-the-exponent) |
| Deriving a law | [M9](./02-solved-numericals.md#m9--deriving-the-pendulum-law) | [M10](./02-solved-numericals.md#m10--vibrating-string) | [A9](./02-solved-numericals.md#a9--radius-of-an-explosion), [A10](./02-solved-numericals.md#a10--flow-through-a-pipe) |
| New base quantities | [P36](./03-practice.md#p36--force-velocity-time) | [P37](./03-practice.md#p37--energy-velocity-time) | [A3](./02-solved-numericals.md#a3--units-made-from-nature) |
| Significant figures | [B8](./02-solved-numericals.md#b8--adding-measured-values), [B9](./02-solved-numericals.md#b9--multiplying-measured-values) | [P30](./03-practice.md#p30--coins-in-a-box) | [A5](./02-solved-numericals.md#a5--surface-area-of-a-wire) |
| Combining errors | [B12](./02-solved-numericals.md#b12--a-power-doubles-the-error) | [M4](./02-solved-numericals.md#m4--density-of-a-cube), [M8](./02-solved-numericals.md#m8--four-measured-quantities) | [A14](./02-solved-numericals.md#a14--how-many-swings-should-i-count), [A15](./02-solved-numericals.md#a15--youngs-modulus-of-a-wire) |
| Errors by differentiation | [A1](./02-solved-numericals.md#a1--resistances-in-parallel) | [A2](./02-solved-numericals.md#a2--focal-length), [P32](./03-practice.md#p32--appears-twice) | [A6](./02-solved-numericals.md#a6--the-same-quantity-twice), [A7](./02-solved-numericals.md#a7--error-inside-an-exponential) |
| Vernier and screw gauge | [B14](./02-solved-numericals.md#b14--reading-a-vernier), [B15](./02-solved-numericals.md#b15--reading-a-screw-gauge) | [M12](./02-solved-numericals.md#m12--vernier-with-positive-zero-error), [M13](./02-solved-numericals.md#m13--vernier-with-negative-zero-error) | [A4](./02-solved-numericals.md#a4--two-unusual-verniers), [P34](./03-practice.md#p34--strange-vernier) |

---

## ✅ One-line summary

![The whole chapter in one box](./assets/cards/c14.webp)

> A measurement is a **number × a unit**. Every term of an equation has the same **dimensions**, which lets you check, convert and guess formulas, but never find a pure number. For $\times$ and $\div$ count significant figures, for $+$ and $-$ count decimal places. Absolute errors add for sums, relative errors (× power) add for products. True reading = observed − zero error.

**Next:** [Solved Numericals →](./02-solved-numericals.md)
