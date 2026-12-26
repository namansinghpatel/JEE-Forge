# Units & Measurements — Concepts

> **Class 11 · Physics · Chapter 1** — units, dimensions, significant figures, errors, measuring instruments
> **Prerequisites:** powers of ten, simple algebra. A little differentiation for Section 12
> **JEE weightage:** Moderate, but the marks are easy. Dimensions, errors and vernier or screw gauge readings are asked often.

> 🌱 **New to this chapter? Start with [Learn It Step by Step](./00-learn.md).** This page is for revision.

> 🖨️ **Print it in colour:** [concepts.pdf](./assets/concepts.pdf)

## 📑 Index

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
