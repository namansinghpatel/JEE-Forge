# Chemical Equilibrium — Concepts

> **Class 11 · Chemistry · Chapter 6 (first half)** — equilibrium constant, reaction quotient, degree of dissociation, Le Chatelier
> **Prerequisites:** [Mole Concept](../01-mole-concept/01-concepts.md) and [Thermodynamics](../05-thermodynamics/01-concepts.md) (for $\Delta G$ and $K$)
> **JEE weightage:** High. $K_p$, $K_c$ and $\alpha$ are asked almost every year. [Ionic equilibrium](../06b-ionic-equilibrium/01-concepts.md), the second half of the chapter, is built on this one.

> 🌱 **New to this chapter? Start with [Learn It Step by Step](./00-learn.md).** This page is the bridge from learning to solving: open **🧭 Use it** in every section.

> 🖨️ **Print it in colour:** [concepts.pdf](./assets/concepts.pdf)

## 📑 Index

**Stuck on a question? Start here:** [🧭 Which idea do I need?](#which-idea)

1. [Dynamic equilibrium](#1-dynamic)
2. [The equilibrium constant](#2-kc)
3. [Kp and Kc](#3-kp)
4. [Changing the equation changes K](#4-rules)
5. [Q: which way will it go?](#5-q)
6. [The ICE table](#6-ice)
7. [Degree of dissociation](#7-alpha)
8. [Le Chatelier's principle](#8-le-chatelier)

**Advanced (JEE Main & Advanced depth):**

9. [Solids in the equilibrium](#9-solids)
10. [Inert gas and volume](#10-inert)
11. [K, Gibbs energy and temperature](#11-gibbs)
12. [Vapour density and simultaneous equilibria](#12-density)
13. [🔭 Go deeper: which problem trains which idea](#13-go-deeper)

Related: [Solved Numericals](./02-solved-numericals.md) · [Practice Range](./03-practice.md) · [Deep Dive](./04-deep-dive.md) · [Formula Sheet](./05-formula-recap.md) · [🎓 IIT-JEE Zone](./06-iit-jee.md)

---

## 🗺️ Concept map

![Chemical equilibrium concept map](./assets/cards/c0.webp)

---

<a id="which-idea"></a>
## 🧭 Which idea do I need?

![Which idea do I need?](./assets/cards/which-idea.webp)

<details><summary>📝 Text version (with links)</summary>

| The question says | Think of | Section |
|---|---|---|
| "at equilibrium", rate constants, catalyst | both rates equal | [1](#1-dynamic) |
| "write $K_c$", amounts at equilibrium | products over reactants, with powers | [2](#2-kc) |
| "find $K_p$ from $K_c$" | $(RT)^{\Delta n_g}$ | [3](#3-kp) |
| the equation is reversed, halved, added | $\frac1K$, root, product | [4](#4-rules) |
| "which way does it go" | compare $Q$ with $K$ | [5](#5-q) |
| start amounts and $K$ given | ICE table with one $x$ | [6](#6-ice) |
| "$25\%$ dissociated", $\alpha$ | start with $1$ mol, total $1+\alpha$ | [7](#7-alpha) |
| volume, temperature or amount is changed | Le Chatelier, check with $Q$ | [8](#8-le-chatelier) |
| a solid and its gas | the solid is not written | [9](#9-solids) |
| "argon is added", constant volume or pressure | do the partial pressures change? | [10](#10-inert) |
| $\Delta G^\circ$, two temperatures | $\Delta G^\circ=-RT\ln K$; van 't Hoff | [11](#11-gibbs) |
| density of a mixture, two reactions in one vessel | average $M$; one value for the common gas | [12](#12-density) |

</details>

---

<a id="1-dynamic"></a>
## 1. Dynamic equilibrium

![1. Dynamic equilibrium](./assets/cards/c1.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Many reactions run in both directions. In a **closed** vessel the forward rate falls and the backward rate rises until they are equal:
$$\boxed{\text{rate forward} = \text{rate backward} \neq 0}$$

- The concentrations become **constant**, not equal.
- The molecules go on reacting in both directions: **dynamic**.
- The same equilibrium is reached from the reactants or from the products.

**Physical equilibria:**

| Equilibrium | What is fixed at a given temperature |
|---|---|
| liquid ⇌ vapour | vapour pressure |
| solid ⇌ liquid (at $1$ atm) | only one temperature: the melting point |
| solid ⇌ dissolved solid | solubility |
| gas ⇌ dissolved gas | concentration ÷ pressure (Henry's law) |

> [!TIP]
> A shop with $50$ people inside: every minute $5$ enter and $5$ leave. The number stays constant, the people change.

> [!WARNING]
> Equal **rates**, not equal amounts.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![1. How to use it](./assets/cards/c1-use.webp)

**When do I use it?**

- "Dynamic", "rate constants", "catalyst".

**When does it fail?** Equal **rates**, not equal amounts.

**Do not mix it up with.** A catalyst changes the time, never the place of the equilibrium.

**Small example.** $k_f=6$, $k_b=2$. $K$?

$3$.

**30-second question.** Do the molecules stop reacting?

<details><summary>Answer</summary>

No, both ways go on at equal speed.

</details>

</details>

📖 [Lesson 1: It never stops: it only looks so](./00-learn.md#l1) · ✏️ [B8](./02-solved-numericals.md#b8) [B15](./02-solved-numericals.md#b15) · 🎓 [JA1](./06-iit-jee.md#ja1) [JA10](./06-iit-jee.md#ja10)

---

<a id="2-kc"></a>
## 2. The equilibrium constant

![2. The equilibrium constant](./assets/cards/c2.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

For $a\mathrm A+b\mathrm B$ ⇌ $c\mathrm C+d\mathrm D$ at equilibrium:
$$\boxed{K_c = \frac{[\mathrm C]^c[\mathrm D]^d}{[\mathrm A]^a[\mathrm B]^b}}$$

- $K$ depends **only on temperature**. Not on the starting amounts, the pressure or a catalyst.
- Pure **solids** and pure **liquids** are left out. So is water as the solvent.
- For a one-step reaction $K = \dfrac{k_f}{k_b}$.

| Size of $K$ | At equilibrium |
|---|---|
| above $10^3$ | mostly products |
| $10^{-3}$ to $10^3$ | both in clear amounts |
| below $10^{-3}$ | mostly reactants |

> [!NOTE]
> Strictly $K$ has no unit, because each concentration is divided by $1$ M (or each pressure by $1$ bar). In exams a unit such as $\mathrm{M^{-2}}$ is often given or asked.

> [!WARNING]
> $K$ says **how far**, never **how fast**.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![2. How to use it](./assets/cards/c2-use.webp)

**When do I use it?**

- Concentrations **at equilibrium** are given or wanted.

**When does it fail?** Starting amounts must not be put into $K$.

**Do not mix it up with.** Coefficients become **powers**, not factors.

**Small example.** $\mathrm{A\rightleftharpoons2B}$, $[A]=2$, $[B]=4$?

$K=\dfrac{16}2=8$ M.

**30-second question.** What alone changes $K$?

<details><summary>Answer</summary>

The temperature.

</details>

</details>

📖 [Lesson 2: One number for every mixture](./00-learn.md#l2) · ✏️ [B1](./02-solved-numericals.md#b1) [B2](./02-solved-numericals.md#b2) · 🎓 [JM4](./06-iit-jee.md#jm4) [JA1](./06-iit-jee.md#ja1)

---

<a id="3-kp"></a>
## 3. Kp and Kc

![3. Kp and Kc](./assets/cards/c3.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

For gases we can use partial pressures: $p = cRT$. This gives
$$\boxed{K_p = K_c(RT)^{\Delta n_g}}$$

$\Delta n_g$ = moles of gas on the right − moles of gas on the left.

| $\Delta n_g$ | Relation (for $RT>1$) | Example |
|---|---|---|
| $0$ | $K_p = K_c$ | $\mathrm{H_2+I_2\rightleftharpoons2HI}$ |
| positive | $K_p>K_c$ | $\mathrm{PCl_5\rightleftharpoons PCl_3+Cl_2}$ |
| negative | $K_p<K_c$ | $\mathrm{N_2+3H_2\rightleftharpoons2NH_3}$ |

**Partial pressure** = mole fraction × total pressure.

> [!IMPORTANT]
> $R = 0.0821$ L atm/(mol K) with atm, $R = 0.0831$ L bar/(mol K) with bar. Not $8.314$.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![3. How to use it](./assets/cards/c3-use.webp)

**When do I use it?**

- Pressures and concentrations meet.

**When does it fail?** Count only **gases** in $\Delta n_g$.

**Do not mix it up with.** $R$ must fit: $0.0821$ for atm, $0.0831$ for bar.

**Small example.** $\Delta n_g=-1$, $RT=50$, $K_c=100$?

$K_p=\dfrac{100}{50}=2$.

**30-second question.** When is $K_p=K_c$?

<details><summary>Answer</summary>

$\Delta n_g=0$.

</details>

</details>

📖 [Lesson 3: With pressures instead of concentrations](./00-learn.md#l3) · ✏️ [B3](./02-solved-numericals.md#b3) [B4](./02-solved-numericals.md#b4) [B11](./02-solved-numericals.md#b11) [M5](./02-solved-numericals.md#m5) [A9](./02-solved-numericals.md#a9) · 🎓 [JM3](./06-iit-jee.md#jm3) [JA5](./06-iit-jee.md#ja5)

---

<a id="4-rules"></a>
## 4. Changing the equation changes K

![4. Changing the equation changes K](./assets/cards/c4.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

| You do this to the equation | $K$ becomes |
|---|---|
| reverse it | $\dfrac1K$ |
| multiply it by $n$ | $K^n$ |
| divide it by $2$ | $\sqrt K$ |
| add two equations | $K_1\times K_2$ |
| subtract one equation | $\dfrac{K_1}{K_2}$ |

> [!IMPORTANT]
> A value of $K$ means nothing without its equation and its temperature.

> [!TIP]
> Compare with Hess's law: there you **add** $\Delta H$. Here you **multiply** $K$. The reason is $\Delta G^\circ = -RT\ln K$: adding energies multiplies constants.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![4. How to use it](./assets/cards/c4-use.webp)

**When do I use it?**

- The equation is written in another way.

**When does it fail?** Halving the equation does not halve $K$.

**Do not mix it up with.** Add **equations**: multiply $K$. Subtract: divide.

**Small example.** $K=9$. For half the equation?

$3$.

**30-second question.** Reverse and double?

<details><summary>Answer</summary>

$\dfrac1{81}$.

</details>

</details>

📖 [Lesson 4: Rewrite the equation, and K changes](./00-learn.md#l4) · ✏️ [B5](./02-solved-numericals.md#b5) [B6](./02-solved-numericals.md#b6) [M6](./02-solved-numericals.md#m6) [A14](./02-solved-numericals.md#a14) · 🎓 [JM1](./06-iit-jee.md#jm1) [JM2](./06-iit-jee.md#jm2)

---

<a id="5-q"></a>
## 5. Q: which way will it go?

![5. Q: which way will it go?](./assets/cards/c5.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

The **reaction quotient** $Q$ has the same formula as $K$, but with the values of **this moment**.
$$\boxed{Q<K:\ \text{forward} \qquad Q = K:\ \text{equilibrium} \qquad Q>K:\ \text{backward}}$$

$Q$ always moves toward $K$.

> [!TIP]
> Find $Q$ **before** you write the ICE table. It tells you the sign of $x$.

> [!NOTE]
> If one product is missing at the start, $Q = 0$ and the reaction must go forward.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![5. How to use it](./assets/cards/c5-use.webp)

**When do I use it?**

- A mixture is given that may not be in equilibrium.

**When does it fail?** Do not guess the direction from the amounts.

**Do not mix it up with.** $Q\lt K$: forward. $Q\gt K$: backward.

**Small example.** $K=10$, $Q=40$?

Backward.

**30-second question.** Only reactants in the vessel: $Q$?

<details><summary>Answer</summary>

Zero, so forward.

</details>

</details>

📖 [Lesson 5: Q: which way now?](./00-learn.md#l5) · ✏️ [B7](./02-solved-numericals.md#b7) [A7](./02-solved-numericals.md#a7) [A10](./02-solved-numericals.md#a10) · 🎓 [JA6](./06-iit-jee.md#ja6)

---

<a id="6-ice"></a>
## 6. The ICE table

![6. The ICE table](./assets/cards/c6.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

**I**nitial, **C**hange, **E**quilibrium. Example: $\mathrm{N_2+3H_2\rightleftharpoons2NH_3}$ with $1$ mol and $3$ mol in the volume $V$:

| | $\mathrm{N_2}$ | $\mathrm{H_2}$ | $\mathrm{NH_3}$ |
|---|---|---|---|
| Initial | $1$ | $3$ | $0$ |
| Change | $-x$ | $-3x$ | $+2x$ |
| Equilibrium | $1-x$ | $3-3x$ | $2x$ |

Total moles: $4-2x$. For $K_c$ divide each by $V$. For $K_p$ use mole fraction × $P$.

**Three ways to solve:**

1. **Perfect square:** equal amounts on both sides of the fraction → take the root.
2. **Small** $K$: leave out $x$ beside a number. Check afterwards that $x$ is below $5\%$ of it.
3. **Quadratic:** always works for one $x^2$. Keep the root that makes all amounts positive.

> [!WARNING]
> The change follows the **coefficients**. $\mathrm{H_2}$ loses $3x$, not $x$.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![6. How to use it](./assets/cards/c6-use.webp)

**When do I use it?**

- You know the start and $K$.

**When does it fail?** $x$ may be neglected only if it is small: check afterwards.

**Do not mix it up with.** Use moles for the table, concentrations for $K$.

**Small example.** $\mathrm{A\rightleftharpoons B}$, $K=4$, $1$ M A?

$\dfrac x{1-x}=4$, $x=0.8$.

**30-second question.** When can you take the square root?

<details><summary>Answer</summary>

When both sides are perfect squares.

</details>

</details>

📖 [Lesson 6: The table that solves everything](./00-learn.md#l6) · ✏️ [B9](./02-solved-numericals.md#b9) [M1](./02-solved-numericals.md#m1) [M4](./02-solved-numericals.md#m4) [M11](./02-solved-numericals.md#m11) [M14](./02-solved-numericals.md#m14) [A1](./02-solved-numericals.md#a1) [A2](./02-solved-numericals.md#a2) · 🎓 [JM6](./06-iit-jee.md#jm6) [JM7](./06-iit-jee.md#jm7) [JM8](./06-iit-jee.md#jm8)

---

<a id="7-alpha"></a>
## 7. Degree of dissociation

![7. Degree of dissociation](./assets/cards/c7.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$\alpha$ = the fraction of the molecules that is broken.

| Type | Moles from $1$ mol | Total | $K_p$ |
|---|---|---|---|
| A ⇌ B + C | $1-\alpha,\ \alpha,\ \alpha$ | $1+\alpha$ | $\dfrac{\alpha^2P}{1-\alpha^2}$ |
| A ⇌ 2B | $1-\alpha,\ 2\alpha$ | $1+\alpha$ | $\dfrac{4\alpha^2P}{1-\alpha^2}$ |
| 2A ⇌ B + C | $1-\alpha,\ \frac\alpha2,\ \frac\alpha2$ | $1$ | $\dfrac{\alpha^2}{4(1-\alpha)^2}$ |

**If** $\alpha$ **is small:** $\alpha\approx\sqrt{\dfrac{K_p}P}$ for the first type. In terms of concentration $\alpha\approx\sqrt{\dfrac{K_c}c}$.

- Lower pressure → larger $\alpha$ (if $\Delta n_g>0$).
- For HI ($\Delta n_g = 0$) the pressure does not matter.

> [!IMPORTANT]
> When the pressure changes, $\alpha$ changes and $K_p$ does **not**.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![7. How to use it](./assets/cards/c7-use.webp)

**When do I use it?**

- "Degree of dissociation", "% breaks up".

**When does it fail?** $K_p=\dfrac{\alpha^2P}{1-\alpha^2}$ only for A ⇌ B + C.

**Do not mix it up with.** A ⇌ 2B has $4\alpha^2$ instead.

**Small example.** $2$ mol A, $\alpha=0.3$, A ⇌ B + C. Total?

$2(1.3)=2.6$ mol.

**30-second question.** Lower pressure: $\alpha$?

<details><summary>Answer</summary>

Larger, if moles of gas grow.

</details>

</details>

📖 [Lesson 7: Which part breaks up?](./00-learn.md#l7) · ✏️ [B10](./02-solved-numericals.md#b10) [M2](./02-solved-numericals.md#m2) [M3](./02-solved-numericals.md#m3) [A15](./02-solved-numericals.md#a15) · 🎓 [JA5](./06-iit-jee.md#ja5)

---

<a id="8-le-chatelier"></a>
## 8. Le Chatelier's principle

![8. Le Chatelier's principle](./assets/cards/c8.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

**If you disturb an equilibrium, it shifts so that the disturbance becomes smaller.**

| Disturbance | Shift | $K$ |
|---|---|---|
| more reactant (constant volume) | forward | same |
| product removed | forward | same |
| smaller volume | toward **fewer** gas moles | same |
| higher temperature | toward the **endothermic** side | changes |
| catalyst | none | same |
| inert gas, constant volume | none | same |
| inert gas, constant pressure | toward **more** gas moles | same |

**Industry:**

| Process | Good conditions | Real conditions |
|---|---|---|
| Haber: $\mathrm{N_2+3H_2\rightleftharpoons2NH_3}$, $\Delta H<0$ | high $P$, low $T$ | about $200$ atm, $700$ K, iron catalyst |
| Contact: $\mathrm{2SO_2+O_2\rightleftharpoons2SO_3}$, $\Delta H<0$ | high $P$, low $T$ | about $2$ atm, $720$ K, $\mathrm{V_2O_5}$ |

$700$ K is a compromise: at low temperature the yield is high, but the reaction is too slow.

> [!WARNING]
> The disturbance becomes smaller, it does **not** disappear. Add $1$ mol of a reactant, and part of it remains.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![8. How to use it](./assets/cards/c8-use.webp)

**When do I use it?**

- "What happens if".

**When does it fail?** The change is made smaller, not undone.

**Do not mix it up with.** Concentration and pressure shift the **position**. Only temperature changes $K$.

**Small example.** $\mathrm{2SO_2+O_2\rightleftharpoons2SO_3}$, more pressure?

Forward: $3\to2$.

**30-second question.** Endothermic, heated: $K$?

<details><summary>Answer</summary>

Grows.

</details>

</details>

📖 [Lesson 8: Push it, and it gives way](./00-learn.md#l8), [Lesson 9: Heat, and the helper that does not shift](./00-learn.md#l9) · ✏️ [B13](./02-solved-numericals.md#b13) [B14](./02-solved-numericals.md#b14) [A8](./02-solved-numericals.md#a8) · 🎓 [JM9](./06-iit-jee.md#jm9) [JM10](./06-iit-jee.md#jm10) [JA7](./06-iit-jee.md#ja7)

---

<a id="9-solids"></a>
## 9. Solids in the equilibrium

![9. Solids in the equilibrium](./assets/cards/c9.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

For $\mathrm{CaCO_3(s)\rightleftharpoons CaO(s)+CO_2(g)}$:
$$\boxed{K_p = p(\mathrm{CO_2})}$$

At a given temperature the pressure is **fixed**, as long as some of each solid is there.

- More solid: no change.
- Larger vessel: more solid breaks, until the pressure is the same again.
- If all the solid is used up first, there is no equilibrium and the pressure stays below $K_p$.

| Solid gives | Total pressure $P$ | $K_p$ |
|---|---|---|
| one gas | $p$ | $P$ |
| $\mathrm{NH_3+H_2S}$ (1 : 1) | $2p$ | $\dfrac{P^2}4$ |
| $\mathrm{2NH_3+CO_2}$ (2 : 1) | $3p$ | $\dfrac{4P^3}{27}$ |

> [!WARNING]
> The last column holds only if the vessel was **empty** at the start. With some gas already there, use $x$.

> [!TIP]
> Hydrated salts work in the same way. If the air holds less water vapour than the equilibrium pressure, the crystal loses water.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![9. How to use it](./assets/cards/c9-use.webp)

**When do I use it?**

- "(s)" or a pure liquid in the equation.

**When does it fail?** Some solid must still be there.

**Do not mix it up with.** More solid changes nothing. More of the **gas** does.

**Small example.** $\mathrm{A(s)\rightleftharpoons2B(g)}$, $p=3$ atm?

$K_p=9\ \mathrm{atm^2}$.

**30-second question.** $\mathrm{Ag_2O(s)\rightleftharpoons2Ag(s)+\frac12O_2(g)}$: $K_p$?

<details><summary>Answer</summary>

$\sqrt{p(\mathrm{O_2})}$.

</details>

</details>

📖 [Lesson 10: Solids stay out](./00-learn.md#l10) · ✏️ [B12](./02-solved-numericals.md#b12) [M9](./02-solved-numericals.md#m9) [M10](./02-solved-numericals.md#m10) [M15](./02-solved-numericals.md#m15) [A4](./02-solved-numericals.md#a4) [A6](./02-solved-numericals.md#a6) · 🎓 [JM8](./06-iit-jee.md#jm8) [JM10](./06-iit-jee.md#jm10) [JA2](./06-iit-jee.md#ja2)

---

<a id="10-inert"></a>
## 10. Inert gas and volume

![10. Inert gas and volume](./assets/cards/c10.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Ask one question: **do the partial pressures of the reacting gases change?**

| What you do | Partial pressures | Result |
|---|---|---|
| argon at constant volume | same | no shift |
| argon at constant pressure | fall (the vessel grows) | toward more gas moles |
| volume halved | double | toward fewer gas moles |

**With numbers.** Volume changes by the factor $f$, so $Q = K_c\thinspace f^{-\Delta n_g}$ right after the change.

> [!IMPORTANT]
> After halving the volume the mixture shifts back a little, but **every** gas has a higher concentration than before. Example: [P37](./03-practice.md#p37--squeezing-the-brown-gas).

> [!NOTE]
> Adding a reactant at constant **pressure** can even push the reaction backward, because the other gases become thinner. See [A10](./02-solved-numericals.md#a10--adding-a-reactant-going-backward).

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![10. How to use it](./assets/cards/c10-use.webp)

**When do I use it?**

- A gas that does not react is added.

**When does it fail?** The higher total pressure alone does nothing.

**Do not mix it up with.** **Constant volume:** no shift. **Constant pressure:** like a larger volume.

**Small example.** Helium at constant $P$, $\mathrm{N_2O_4\rightleftharpoons2NO_2}$?

Forward.

**30-second question.** And for $\mathrm{H_2+I_2\rightleftharpoons2HI}$?

<details><summary>Answer</summary>

No shift in both cases.

</details>

</details>

📖 [Lesson 11: Argon: does a stranger matter?](./00-learn.md#l11) · ✏️ [M8](./02-solved-numericals.md#m8) [A8](./02-solved-numericals.md#a8)

---

<a id="11-gibbs"></a>
## 11. K, Gibbs energy and temperature

![11. K, Gibbs energy and temperature](./assets/cards/c11.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$$\boxed{\Delta G^\circ = -RT\ln K \qquad \Delta G = RT\ln\frac QK}$$

The second formula says the same as the rule for $Q$ and $K$: if $Q<K$ then $\Delta G<0$, forward.

**Temperature** (van 't Hoff):
$$\ln\frac{K_2}{K_1} = \frac{\Delta H^\circ}R\left(\frac1{T_1}-\frac1{T_2}\right) \qquad \ln K = \frac{\Delta S^\circ}R-\frac{\Delta H^\circ}{RT}$$

| Reaction | $T$ rises | Graph of $\ln K$ against $\frac1T$ |
|---|---|---|
| endothermic | $K$ grows | falls (slope $-\frac{\Delta H^\circ}R$ is negative) |
| exothermic | $K$ falls | rises |

> [!WARNING]
> At equilibrium $\Delta G = 0$. $\Delta G^\circ$ is zero only if $K = 1$. For gases the $K$ in this formula is $K_p$ with pressures in bar.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![11. How to use it](./assets/cards/c11-use.webp)

**When do I use it?**

- Energy or two temperatures appear with $K$.

**When does it fail?** A large $K$ does not mean a fast reaction.

**Do not mix it up with.** Slope of $\ln K$ against $\dfrac1T$: $-\dfrac{\Delta H^\circ}R$.

**Small example.** $\Delta G^\circ=0$?

$K=1$.

**30-second question.** Exothermic: does $K$ grow on heating?

<details><summary>Answer</summary>

No, it falls.

</details>

</details>

📖 [Lesson 12: K, energy and temperature](./00-learn.md#l12) · ✏️ [M12](./02-solved-numericals.md#m12) [M13](./02-solved-numericals.md#m13) [A7](./02-solved-numericals.md#a7) [A13](./02-solved-numericals.md#a13) · 🎓 [JM5](./06-iit-jee.md#jm5) [JA4](./06-iit-jee.md#ja4) [JA6](./06-iit-jee.md#ja6)

---

<a id="12-density"></a>
## 12. Vapour density and simultaneous equilibria

![12. Vapour density and simultaneous equilibria](./assets/cards/c12.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

**Vapour density.** Mass stays, moles grow, so the gas gets lighter. If one molecule gives $n$ molecules:
$$\boxed{\alpha = \frac{D-d}{(n-1)\thinspace d}}$$

$D$ = vapour density without breaking $= \dfrac M2$, and $d$ = measured vapour density. The same formula holds with molar masses.

**Two equilibria in one vessel.** A gas that takes part in both has only **one** pressure.

For two solids $X\rightleftharpoons A+C$ and $Y\rightleftharpoons B+C$:
$$p_C = p_A+p_B = \sqrt{K_1+K_2} \qquad P_{total} = 2\sqrt{K_1+K_2}$$

**One after the other** (the second uses the product of the first): $x$ reacts first, then $y$ of it. The middle substance has $x-y$, the common product $x+y$.

> [!TIP]
> Count atoms or charges to check the table. In [A5](./02-solved-numericals.md#a5--two-steps-one-oxygen) the nitrogen must add up at the end.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![12. How to use it](./assets/cards/c12-use.webp)

**When do I use it?**

- "Vapour density", "density of the mixture", two solids, two steps.

**When does it fail?** $M=2\times$ vapour density: use the same kind of quantity on both sides.

**Do not mix it up with.** One gas has **one** pressure, even if two reactions make it.

**Small example.** $M=100$ alone, mixture $80$ (A ⇌ B + C)?

$1+\alpha=1.25$, $\alpha=0.25$.

**30-second question.** Does the total mass change?

<details><summary>Answer</summary>

No, only the number of moles.

</details>

</details>

📖 [Lesson 13: Weighing the gas, and two balances at once](./00-learn.md#l13) · ✏️ [M7](./02-solved-numericals.md#m7) [A3](./02-solved-numericals.md#a3) [A5](./02-solved-numericals.md#a5) [A11](./02-solved-numericals.md#a11)

---

<a id="13-go-deeper"></a>
## 13. 🔭 Go deeper: which problem trains which idea

| Idea | Start here | Then this | Go deeper |
|---|---|---|---|
| Writing and finding $K_c$ | [B1](./02-solved-numericals.md#b1--writing-the-constant), [B2](./02-solved-numericals.md#b2--finding-the-constant) | [P2](./03-practice.md#p2--hydrogen-iodide) | [P42](./03-practice.md#p42--unequal-amounts) |
| $K_p$ and $K_c$ | [B4](./02-solved-numericals.md#b4--from-one-constant-to-the-other) | [M5](./02-solved-numericals.md#m5--big-powers-of-rt), [P17](./03-practice.md#p17--nitrosyl-chloride) | [A9](./02-solved-numericals.md#a9--matching-ratio-of-the-constants) |
| Rules for $K$ | [B5](./02-solved-numericals.md#b5--turn-it-round-halve-it), [B6](./02-solved-numericals.md#b6--adding-reactions) | [M6](./02-solved-numericals.md#m6--other-ways-to-write-it) | [A14](./02-solved-numericals.md#a14--a-constant-from-two-others) |
| $Q$ and direction | [B7](./02-solved-numericals.md#b7--which-way) | [P26](./03-practice.md#p26--ammonia-vessel) | [A7](./02-solved-numericals.md#a7--which-way-at-these-pressures), [P43](./03-practice.md#p43--iron-from-its-oxide) |
| ICE table | [B9](./02-solved-numericals.md#b9--first-ice-table) | [M1](./02-solved-numericals.md#m1--breaking-phosphorus-pentachloride), [M11](./02-solved-numericals.md#m11--starting-from-the-product) | [A1](./02-solved-numericals.md#a1--doubling-the-volume), [A2](./02-solved-numericals.md#a2--more-product-is-added) |
| Degree of dissociation | [B10](./02-solved-numericals.md#b10--degree-of-dissociation) | [M2](./02-solved-numericals.md#m2--constant-from-the-degree-of-dissociation), [M3](./02-solved-numericals.md#m3--degree-from-the-constant) | [A15](./02-solved-numericals.md#a15--lower-pressure-more-breaking), [P45](./03-practice.md#p45--breaking-ammonia) |
| Le Chatelier | [B13](./02-solved-numericals.md#b13--pressing-the-gas), [B14](./02-solved-numericals.md#b14--heating) | [M8](./02-solved-numericals.md#m8--argon-in-the-vessel) | [A8](./02-solved-numericals.md#a8--more-ammonia), [A10](./02-solved-numericals.md#a10--adding-a-reactant-going-backward) |
| Solids | [B12](./02-solved-numericals.md#b12--a-solid-in-the-equation) | [M9](./02-solved-numericals.md#m9--a-solid-makes-two-gases), [M10](./02-solved-numericals.md#m10--the-same-with-ammonia-already-there), [M15](./02-solved-numericals.md#m15--how-much-limestone-breaks) | [A4](./02-solved-numericals.md#a4--ammonium-carbamate), [A6](./02-solved-numericals.md#a6--when-does-blue-vitriol-lose-water) |
| Gibbs energy and temperature | [M12](./02-solved-numericals.md#m12--constant-from-gibbs-energy) | [M13](./02-solved-numericals.md#m13--doubling-in-ten-degrees), [P25](./03-practice.md#p25--heating-an-exothermic-reaction) | [A13](./02-solved-numericals.md#a13--constant-and-temperature-on-a-line), [P40](./03-practice.md#p40--atoms-in-thin-gas) |
| Density | [M7](./02-solved-numericals.md#m7--weighing-the-gas) | [P20](./03-practice.md#p20--vapour-density-of-phosphorus-pentachloride) | [A11](./02-solved-numericals.md#a11--density-gives-the-constant) |
| Several equilibria | [B6](./02-solved-numericals.md#b6--adding-reactions) | [P31](./03-practice.md#p31--two-solids-again) | [A3](./02-solved-numericals.md#a3--two-solids-one-common-gas), [A5](./02-solved-numericals.md#a5--two-steps-one-oxygen) |

---

## ✅ One-line summary

![The whole chapter in one box](./assets/cards/c14.webp)

> At equilibrium both rates are equal and the concentrations stay constant. $K$ is products over reactants with the coefficients as powers, and only temperature changes it. Compare $Q$ with $K$ to find the direction. $K_p = K_c(RT)^{\Delta n_g}$. A disturbed equilibrium shifts so that the disturbance gets smaller, but it never cancels it.

**Next:** [Solved Numericals →](./02-solved-numericals.md)
