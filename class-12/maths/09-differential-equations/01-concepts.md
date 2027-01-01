# Differential Equations — Concepts

> **Class 12 · Maths · Chapter 9** — order and degree, families of curves, separable, homogeneous and linear equations, growth and cooling, curves with a given property, Bernoulli, exact pieces, trajectories and tanks
> **Prerequisites:** all methods of integration (Class 12, Ch 7), tangents and normals (Ch 6), logarithm and $e^x$
> **JEE weightage:** Very high: one or two questions in every JEE Main paper (mostly linear with a starting value). In Advanced: integral equations, curves with a tangent property, substitution.

> 🌱 **New to this chapter? Start with [Learn It Step by Step](./00-learn.md).** This page is the bridge from learning to solving: open **🧭 Use it** in every section.

> 🖨️ **Print it in colour:** [concepts.pdf](./assets/concepts.pdf)

## 📑 Index

**Stuck on a question? Start here:** [🧭 Which idea do I need?](#which-idea)

1. [Order and degree](#1-order-and-degree)
2. [Solutions](#2-solutions)
3. [From the family to the equation](#3-from-the-family-to-the-equat)
4. [Separate the variables](#4-separate-the-variables)
5. [A sum inside](#5-a-sum-inside)
6. [Homogeneous](#6-homogeneous)
7. [Linear](#7-linear)
8. [Linear in x](#8-linear-in-x)
9. [Growth, decay, cooling](#9-growth-decay-cooling)
10. [Curves with a property](#10-curves-with-a-property)

**Advanced (JEE Main & Advanced depth):**

11. [Slope field](#11-slope-field)
12. [Bernoulli](#12-bernoulli)
13. [Ready-made pieces](#13-ready-made-pieces)
14. [Orthogonal trajectories](#14-orthogonal-trajectories)
15. [Tanks and limits to growth](#15-tanks-and-limits-to-growth)
16. [Integral equations](#16-integral-equations)
17. [🔭 Go deeper: which problem trains which idea](#17-go-deeper-which-problem-trai)

Related: [Solved Numericals](./02-solved-numericals.md) · [Practice Range](./03-practice.md) · [Deep Dive](./04-deep-dive.md) · [Formula Sheet](./05-formula-recap.md) · [🎓 IIT-JEE Zone](./06-iit-jee.md)

---

## 🗺️ Concept map

![Differential Equations concept map](./assets/cards/c0.webp)

---

<a id="which-idea"></a>
## 🧭 Which idea do I need?

![Which idea do I need?](./assets/cards/which-idea.webp)

<details><summary>📝 Text version (with links)</summary>

| The question says | Think of | Section |
|---|---|---|
| "order", "degree" | highest derivative; its power after clearing roots | [1](#1-order-and-degree) |
| "is it a solution", "how many constants" | put it in; order = free constants | [2](#2-solutions) |
| "find the equation of the family" | derive as often as there are constants, remove them | [3](#3-from-the-family-to-the-equat) |
| $x$ and $y$ can be parted | separate, integrate both sides | [4](#4-separate-the-variables) |
| $(x+y)$, $e^{x+y}$ inside | $u=x+y$, $u'=1+y'$ | [5](#5-a-sum-inside) |
| all terms of equal degree, only $\frac yx$ | $y=vx$ | [6](#6-homogeneous) |
| $y'+Py=Q$ | factor $e^{\int P\thinspace dx}$ | [7](#7-linear) |
| $y$ in high powers, $x$ simple | turn round: $\frac{dx}{dy}$ linear in $x$ | [8](#8-linear-in-x) |
| "proportional to", halving, cooling | $e^{kt}$; cooling: difference to the room | [9](#9-growth-decay-cooling) |
| "a curve whose tangent ..." | slope as an equation | [10](#10-curves-with-a-property) |
| "every solution goes to", "falls" | look at the sign of $y'$ | [11](#11-slope-field) |
| $y'+Py=Qy^n$ | $z=y^{1-n}$ | [12](#12-bernoulli) |
| $x\thinspace dy\pm y\thinspace dx$ | $d(xy)$, $d\left(\frac yx\right)$, $d\left(\tan^{-1}\frac yx\right)$ | [13](#13-ready-made-pieces) |
| "at right angles to all curves" | remove the constant, then $-\frac1{y'}$ | [14](#14-orthogonal-trajectories) |
| tank, limited growth | in minus out | [15](#15-tanks-and-limits-to-growth) |
| unknown $f$ under an integral, rule $f(x+y)$ | derive; starting value from the equation | [16](#16-integral-equations) |

</details>

---

<a id="1-order-and-degree"></a>
## 1. Order and degree

![1. Order and degree](./assets/cards/c1.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

An equation with derivatives. **Order:** the highest derivative. **Degree:** its power, when the equation is a polynomial in all derivatives (clear roots and fractions first).

| Equation | Order | Degree |
|---|---|---|
| $y''+(y')^3=x$ | $2$ | $1$ |
| $\sqrt{1+(y')^2}=y''$ | $2$ | $2$ |
| $y''+\sin y'=0$ | $2$ | not defined |

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![1. How to use it](./assets/cards/c1-use.webp)

**When do I use it?**

- Just order and degree.

**When does it fail?** First remove roots and fractions of derivatives.

**Do not mix it up with.** Order: how often. Degree: which power.

**Small example.** $(y'')^3+y'=x$?

Order $2$, degree $3$.

**30-second question.** $e^{y'}$ inside?

<details><summary>Answer</summary>

Degree not defined.

</details>

</details>

📖 [Lesson 2: Order and degree](./00-learn.md#l2) · ✏️ [B1](./02-solved-numericals.md#b1) [B2](./02-solved-numericals.md#b2)

---

<a id="2-solutions"></a>
## 2. Solutions

![2. Solutions](./assets/cards/c2.webp)

🎬 **Moving picture.** The general solution is a whole family. One point picks one curve out of it.

![Moving picture: family](./assets/anim/family.svg)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

- **general solution:** as many free constants as the order: a **family** of curves
- **particular solution:** constants fixed by starting values: **one** curve
- test: put it into the equation

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![2. How to use it](./assets/cards/c2-use.webp)

**When do I use it?**

- Testing or counting.

**When does it fail?** Not every letter is a free constant.

**Do not mix it up with.** General: with $C$. Particular: fixed.

**Small example.** $y=c_1e^{x+c_2}$: free?

One.

**30-second question.** Start value does?

<details><summary>Answer</summary>

Fixes $C$.

</details>

</details>

📖 [Lesson 2: Order and degree](./00-learn.md#l2) · ✏️ [B3](./02-solved-numericals.md#b3) [B15](./02-solved-numericals.md#b15) [M1](./02-solved-numericals.md#m1)

---

<a id="3-from-the-family-to-the-equat"></a>
## 3. From the family to the equation

![3. From the family to the equation](./assets/cards/c3.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$n$ real constants: differentiate $n$ times, throw the constants out: order $n$.

| Family | Equation |
|---|---|
| $y=mx$ | $xy'=y$ |
| $y=(x+a)^2$ | $(y')^2=4y$ |
| $y=A\cos kx+B\sin kx$ | $y''+k^2y=0$ |
| $x^2+y^2=2ay$ | $(x^2-y^2)y'=2xy$ |

First melt constants together: $ae^{x+b}$ has only **one**.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![3. How to use it](./assets/cards/c3-use.webp)

**When do I use it?**

- A family is given.

**When does it fail?** No constant may be left.

**Do not mix it up with.** $n$ constants: $n$ derivatives.

**Small example.** $y=Cx^2$?

$xy'=2y$.

**30-second question.** $y=Ae^x+Be^{-x}$?

<details><summary>Answer</summary>

$y''=y$.

</details>

</details>

📖 [Lesson 3: From a family to its equation](./00-learn.md#l3) · ✏️ [B4](./02-solved-numericals.md#b4) [B5](./02-solved-numericals.md#b5) [M2](./02-solved-numericals.md#m2)

---

<a id="4-separate-the-variables"></a>
## 4. Separate the variables

![4. Separate the variables](./assets/cards/c4.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$$\boxed{y'=f(x)\thinspace g(y)\ \Rightarrow\ \int\frac{dy}{g(y)}=\int f(x)\thinspace dx+C}$$

All $y$ to one side, all $x$ to the other. Do not lose the solutions $g(y)=0$.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![4. How to use it](./assets/cards/c4-use.webp)

**When do I use it?**

- Products or quotients of $x$ and $y$ parts.

**When does it fail?** $+C$ comes at the integral, not at the end.

**Do not mix it up with.** $\ln\lvert y\rvert=\ldots+C$ becomes $y=ke^{\ldots}$.

**Small example.** $y'=\dfrac xy$?

$y^2-x^2=C$.

**30-second question.** $y'=x+y$?

<details><summary>Answer</summary>

Cannot be separated.

</details>

</details>

📖 [Lesson 4: Separate](./00-learn.md#l4) · ✏️ [B6](./02-solved-numericals.md#b6) [B7](./02-solved-numericals.md#b7) [B8](./02-solved-numericals.md#b8) · 🎓 [JM3](./06-iit-jee.md#jm3) [JM7](./06-iit-jee.md#jm7) [JA1](./06-iit-jee.md#ja1)

---

<a id="5-a-sum-inside"></a>
## 5. A sum inside

![5. A sum inside](./assets/cards/c5.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$y'=f(ax+by+c)$: put $u=ax+by+c$, then $u'=a+b\thinspace f(u)$: separable.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![5. How to use it](./assets/cards/c5-use.webp)

**When do I use it?**

- The same sum everywhere.

**When does it fail?** $u'\ne y'$.

**Do not mix it up with.** $u=ax+by$: $u'=a+by'$.

**Small example.** $y'=(x+y+1)$: $u$?

$u'=1+u$.

**30-second question.** Two lines in a fraction?

<details><summary>Answer</summary>

Shift to their common point.

</details>

</details>

📖 [Lesson 5: Equal degrees and sums inside](./00-learn.md#l5) · ✏️ [M3](./02-solved-numericals.md#m3) [A8](./02-solved-numericals.md#a8) · 🎓 [JM2](./06-iit-jee.md#jm2) [JA8](./06-iit-jee.md#ja8)

---

<a id="6-homogeneous"></a>
## 6. Homogeneous

![6. Homogeneous](./assets/cards/c6.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$y'=F\!\left(\frac yx\right)$: put $y=vx$, $y'=v+xv'$:
$$\boxed{\int\frac{dv}{F(v)-v}=\ln|x|+C}$$

Sign: every term has the same degree in $x$ and $y$ together.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![6. How to use it](./assets/cards/c6-use.webp)

**When do I use it?**

- Equal degrees.

**When does it fail?** $y'=v+xv'$: take $v$ away.

**Do not mix it up with.** Test: replace $x,y$ by $tx,ty$.

**Small example.** $y'=\dfrac{x-y}{x+y}$?

$\dfrac{1-v}{1+v}$.

**30-second question.** At the end?

<details><summary>Answer</summary>

$v=\dfrac yx$ back.

</details>

</details>

📖 [Lesson 5: Equal degrees and sums inside](./00-learn.md#l5) · ✏️ [B9](./02-solved-numericals.md#b9) [M4](./02-solved-numericals.md#m4) [M5](./02-solved-numericals.md#m5) [M12](./02-solved-numericals.md#m12) · 🎓 [JM2](./06-iit-jee.md#jm2) [JA8](./06-iit-jee.md#ja8)

---

<a id="7-linear"></a>
## 7. Linear

![7. Linear](./assets/cards/c7.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$$\boxed{y'+P(x)y=Q(x),\quad\text{IF}=e^{\int P\thinspace dx},\quad y\cdot\text{IF}=\int Q\cdot\text{IF}\thinspace dx+C}$$

First make the coefficient of $y'$ equal to $1$.

| $P$ | IF |
|---|---|
| $k$ | $e^{kx}$ |
| $\frac nx$ | $x^n$ |
| $\tan x$ | $\sec x$ |
| $\cot x$ | $\sin x$ |

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![7. How to use it](./assets/cards/c7-use.webp)

**When do I use it?**

- $y$ and $y'$ only to the first power.

**When does it fail?** First the factor in front of $y'$ must be $1$.

**Do not mix it up with.** $(y\cdot\mathrm{IF})'=Q\cdot\mathrm{IF}$.

**Small example.** $y'+\dfrac3xy=0$: factor?

$x^3$.

**30-second question.** $P=\tan x$?

<details><summary>Answer</summary>

$\sec x$.

</details>

</details>

📖 [Lesson 6: Linear: the magic factor](./00-learn.md#l6) · ✏️ [B10](./02-solved-numericals.md#b10) [B11](./02-solved-numericals.md#b11) [B12](./02-solved-numericals.md#b12) [M6](./02-solved-numericals.md#m6) [M11](./02-solved-numericals.md#m11) [M15](./02-solved-numericals.md#m15) · 🎓 [JM1](./06-iit-jee.md#jm1) [JM3](./06-iit-jee.md#jm3) [JM4](./06-iit-jee.md#jm4)

---

<a id="8-linear-in-x"></a>
## 8. Linear in x

![8. Linear in x](./assets/cards/c8.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$y$ is tangled, but $x$ is alone? Turn it round: $\frac{dx}{dy}+P(y)\thinspace x=Q(y)$, IF $=e^{\int P\thinspace dy}$.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![8. How to use it](./assets/cards/c8-use.webp)

**When do I use it?**

- The form does not fit for $y$.

**When does it fail?** The factor now contains $y$.

**Do not mix it up with.** Turn the fraction over.

**Small example.** $y'=\dfrac1{x+y}$?

$\dfrac{dx}{dy}-x=y$.

**30-second question.** Hint?

<details><summary>Answer</summary>

$x$ occurs only simply.

</details>

</details>

📖 [Lesson 7: Turn it round](./00-learn.md#l7) · ✏️ [M7](./02-solved-numericals.md#m7) [M8](./02-solved-numericals.md#m8) [M13](./02-solved-numericals.md#m13) · 🎓 [JM9](./06-iit-jee.md#jm9)

---

<a id="9-growth-decay-cooling"></a>
## 9. Growth, decay, cooling

![9. Growth, decay, cooling](./assets/cards/c9.webp)

🎬 **Moving picture.** Tea cools fast at first, then slowly: the speed is proportional to the difference to the room.

![Moving picture: cooling](./assets/anim/cooling.svg)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

| Law | Solution |
|---|---|
| $N'=kN$ | $N_0e^{kt}$ |
| $T'=-k(T-T_0)$ | $T-T_0=(T_1-T_0)e^{-kt}$ |

Equal times: equal **factors**.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![9. How to use it](./assets/cards/c9-use.webp)

**When do I use it?**

- Grows, decays, cools.

**When does it fail?** Tea goes to room temperature, not to $0$.

**Do not mix it up with.** Equal times, equal **factors**.

**Small example.** Doubles in $2$ h: in $6$ h?

$8$ times.

**30-second question.** Speed like the surface of a ball?

<details><summary>Answer</summary>

Radius falls evenly.

</details>

</details>

📖 [Lesson 8: Growth, decay, cooling](./00-learn.md#l8) · ✏️ [B13](./02-solved-numericals.md#b13) [M9](./02-solved-numericals.md#m9) [M14](./02-solved-numericals.md#m14)

---

<a id="10-curves-with-a-property"></a>
## 10. Curves with a property

![10. Curves with a property](./assets/cards/c10.webp)

🎬 **Moving picture.** The point runs along xy = c. It always halves the piece of the tangent between the axes.

![Moving picture: tangent](./assets/anim/tangent.svg)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

At $(x,y)$ with slope $m=y'$:

| Tangent cuts the x-axis at | $x-\frac ym$ |
|---|---|
| Tangent cuts the y-axis at | $y-xm$ |
| Normal cuts the x-axis at | $x+ym$ |
| subtangent, subnormal | $\left\lvert\frac ym\right\rvert$, $\lvert ym\rvert$ |

Translate the sentence, get $y'$, solve.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![10. How to use it](./assets/cards/c10-use.webp)

**When do I use it?**

- A property of tangents or areas.

**When does it fail?** First translate the sentence, then solve.

**Do not mix it up with.** Tangent cuts: $x-\dfrac y{y'}$ and $y-xy'$.

**Small example.** Slope is $2y$?

$y=Ce^{2x}$.

**30-second question.** "Goes through" gives?

<details><summary>Answer</summary>

$C$.

</details>

</details>

📖 [Lesson 9: Curves with a property](./00-learn.md#l9) · ✏️ [B14](./02-solved-numericals.md#b14) [M10](./02-solved-numericals.md#m10) [M11](./02-solved-numericals.md#m11) [A12](./02-solved-numericals.md#a12)

---

<a id="11-slope-field"></a>
## 11. Slope field

![11. Slope field](./assets/cards/c11.webp)

🎬 **Moving picture.** The arrows show the slope at each point. Three swimmers follow them.

![Moving picture: field](./assets/anim/field.svg)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$y'=f(x,y)$ gives each point a small arrow. A solution swims along the arrows. Through each point (of a good field) goes exactly **one** curve: solutions never cross.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![11. How to use it](./assets/cards/c11-use.webp)

**When do I use it?**

- Statements about all solutions.

**When does it fail?** Solutions never cross.

**Do not mix it up with.** $y'=0$: constant solution.

**Small example.** $y'=3-y$, $y(0)=0$?

Rises to $3$.

**30-second question.** Above the constant one?

<details><summary>Answer</summary>

It falls.

</details>

</details>

📖 [Lesson 1: An equation that gives directions](./00-learn.md#l1) · ✏️ [A9](./02-solved-numericals.md#a9)

---

<a id="12-bernoulli"></a>
## 12. Bernoulli

![12. Bernoulli](./assets/cards/c12.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$y'+Py=Qy^n$: divide by $y^n$, put $z=y^{1-n}$:
$$\boxed{z'+(1-n)Pz=(1-n)Q}$$

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![12. How to use it](./assets/cards/c12-use.webp)

**When do I use it?**

- $y^2$ or $y^n$ on the right.

**When does it fail?** Divide by $y^n$ first.

**Do not mix it up with.** $z=\dfrac1y$ for $n=2$.

**Small example.** $z=y^{-2}$: $n$?

$3$.

**30-second question.** $e^y$ everywhere?

<details><summary>Answer</summary>

$z=e^y$.

</details>

</details>

📖 [Lesson 10: Hidden linear equations](./00-learn.md#l10) · ✏️ [A1](./02-solved-numericals.md#a1) [A14](./02-solved-numericals.md#a14) · 🎓 [JM5](./06-iit-jee.md#jm5)

---

<a id="13-ready-made-pieces"></a>
## 13. Ready-made pieces

![13. Ready-made pieces](./assets/cards/c13.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

| You see | It is |
|---|---|
| $x\thinspace dy+y\thinspace dx$ | $d(xy)$ |
| $\frac{x\thinspace dy-y\thinspace dx}{x^2}$ | $d\!\left(\frac yx\right)$ |
| $\frac{y\thinspace dx-x\thinspace dy}{y^2}$ | $d\!\left(\frac xy\right)$ |
| $\frac{x\thinspace dy-y\thinspace dx}{x^2+y^2}$ | $d\!\left(\tan^{-1}\frac yx\right)$ |
| $x\thinspace dx+y\thinspace dy$ | $\frac12d(x^2+y^2)$ |

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![13. How to use it](./assets/cards/c13-use.webp)

**When do I use it?**

- Differentials $dx$, $dy$ stand alone.

**When does it fail?** Look for a piece before choosing a method.

**Do not mix it up with.** $\dfrac{x\thinspace dy-y\thinspace dx}{x^2}=d\left(\dfrac yx\right)$.

**Small example.** $x\thinspace dy+y\thinspace dx=0$?

$xy=C$.

**30-second question.** Over $x^2+y^2$?

<details><summary>Answer</summary>

$d\left(\tan^{-1}\dfrac yx\right)$.

</details>

</details>

📖 [Lesson 11: Pieces and right angles](./00-learn.md#l11) · ✏️ [M13](./02-solved-numericals.md#m13) [A2](./02-solved-numericals.md#a2) [A13](./02-solved-numericals.md#a13)

---

<a id="14-orthogonal-trajectories"></a>
## 14. Orthogonal trajectories

![14. Orthogonal trajectories](./assets/cards/c14.webp)

🎬 **Moving picture.** Lines through the origin and circles around it: a right angle at every meeting.

![Moving picture: ortho](./assets/anim/ortho.svg)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Curves that cut a whole family at $90^\circ$: find $y'$ of the family **without** the constant, replace $y'$ by $-\frac1{y'}$, solve. $y=mx$: circles. $y^2=4ax$: $2x^2+y^2=c$.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![14. How to use it](./assets/cards/c14-use.webp)

**When do I use it?**

- Right angles between families.

**When does it fail?** First remove the constant of the family.

**Do not mix it up with.** Replace $y'$ by $-\dfrac1{y'}$.

**Small example.** $y=Cx$?

Circles $x^2+y^2=c$.

**30-second question.** $xy=C$?

<details><summary>Answer</summary>

$x^2-y^2=c$.

</details>

</details>

📖 [Lesson 11: Pieces and right angles](./00-learn.md#l11) · ✏️ [A3](./02-solved-numericals.md#a3)

---

<a id="15-tanks-and-limits-to-growth"></a>
## 15. Tanks and limits to growth

![15. Tanks and limits to growth](./assets/cards/c15.webp)

🎬 **Moving picture.** Salt water flows in, mixed water flows out. The salt comes nearer and nearer to its limit.

![Moving picture: tank](./assets/anim/tank.svg)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

**Tank:** $m'=$ in $-$ out, out $=\frac mV\cdot$ flow.

**Logistic:** $P'=kP\left(1-\frac PM\right)$: $\frac P{M-P}$ grows as $e^{kt}$. Fastest at $P=\frac M2$.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![15. How to use it](./assets/cards/c15-use.webp)

**When do I use it?**

- Something flows in and out.

**When does it fail?** Out: concentration × flow, not the whole amount.

**Do not mix it up with.** Limit: in = out.

**Small example.** $m'=2-\dfrac m{10}$: limit?

$20$.

**30-second question.** Limited growth?

<details><summary>Answer</summary>

$\dfrac P{K-P}$ grows by factors.

</details>

</details>

📖 [Lesson 12: Tanks and limits](./00-learn.md#l12) · ✏️ [A4](./02-solved-numericals.md#a4) [A7](./02-solved-numericals.md#a7) [A11](./02-solved-numericals.md#a11) · 🎓 [JA4](./06-iit-jee.md#ja4)

---

<a id="16-integral-equations"></a>
## 16. Integral equations

![16. Integral equations](./assets/cards/c16.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Differentiate (Leibniz): the integral goes. Put the lower limit in for the **starting value**.

$f(x)=x+\int_0^xf(t)\thinspace dt$: $f'=1+f$, $f(0)=0$: $f=e^x-1$.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![16. How to use it](./assets/cards/c16-use.webp)

**When do I use it?**

- Integral with unknown $f$.

**When does it fail?** The starting value is hidden in the equation.

**Do not mix it up with.** Put $x$ = lower limit.

**Small example.** $f(x)=1+\int_0^xf$?

$e^x$.

**30-second question.** $yy''=(y')^2$?

<details><summary>Answer</summary>

$\dfrac{y'}y$ is constant.

</details>

</details>

📖 [Lesson 13: Integrals and second derivatives](./00-learn.md#l13) · ✏️ [A5](./02-solved-numericals.md#a5) [A6](./02-solved-numericals.md#a6) [A10](./02-solved-numericals.md#a10) [A15](./02-solved-numericals.md#a15) · 🎓 [JM6](./06-iit-jee.md#jm6) [JM7](./06-iit-jee.md#jm7) [JA5](./06-iit-jee.md#ja5)

---

<a id="17-go-deeper-which-problem-trai"></a>
## 17. 🔭 Go deeper: which problem trains which idea

| Idea | Start here | Then this | Go deeper |
|---|---|---|---|
| Order, degree | [B1](./02-solved-numericals.md#b1--order-and-degree), [B2](./02-solved-numericals.md#b2--not-defined), [P1](./03-practice.md#p1--power), [P2](./03-practice.md#p2--root) | [P16](./03-practice.md#p16--hidden-power) |  |
| Solutions | [B3](./02-solved-numericals.md#b3--test-a-solution), [B15](./02-solved-numericals.md#b15--constants), [P3](./03-practice.md#p3--check) | [P17](./03-practice.md#p17--how-many) |  |
| From the family | [B4](./02-solved-numericals.md#b4--two-constants), [B5](./02-solved-numericals.md#b5--lines), [P4](./03-practice.md#p4--one-constant) | [M1](./02-solved-numericals.md#m1--melt-the-constants), [M2](./02-solved-numericals.md#m2--circles-touching-the-axis), [P18](./03-practice.md#p18--parabolas), [P19](./03-practice.md#p19--circles-on-the-axis) |  |
| Separate | [B6](./02-solved-numericals.md#b6--separate), [B7](./02-solved-numericals.md#b7--two-arcs), [B8](./02-solved-numericals.md#b8--sum-in-the-exponent), [P5](./03-practice.md#p5--easy), [P6](./03-practice.md#p6--cubes) | [P20](./03-practice.md#p20--branch) |  |
| A sum inside |  | [M3](./02-solved-numericals.md#m3--sum-squared), [P21](./03-practice.md#p21--cosine) | [A8](./02-solved-numericals.md#a8--shift-first) |
| Homogeneous | [B9](./02-solved-numericals.md#b9--homogeneous), [P7](./03-practice.md#p7--is-it-homogeneous) | [M4](./02-solved-numericals.md#m4--sum-of-squares), [M5](./02-solved-numericals.md#m5--logs-inside), [M12](./02-solved-numericals.md#m12--with-a-root), [P22](./03-practice.md#p22--tangent-of-the-ratio) |  |
| Linear | [B10](./02-solved-numericals.md#b10--linear), [B11](./02-solved-numericals.md#b11--first-divide), [B12](./02-solved-numericals.md#b12--with-tan), [P8](./03-practice.md#p8--if-1), [P9](./03-practice.md#p9--if-2), [P10](./03-practice.md#p10--if-3) | [M6](./02-solved-numericals.md#m6--starting-value-and-maximum), [M15](./02-solved-numericals.md#m15--value-at-2), [P23](./03-practice.md#p23--start-at-1), [P24](./03-practice.md#p24--limit) | [A14](./02-solved-numericals.md#a14--hidden-linear) |
| Linear in x | [P11](./03-practice.md#p11--in-y-or-in-x) | [M7](./02-solved-numericals.md#m7--turn-it-round), [M8](./02-solved-numericals.md#m8--arc-tangent), [P25](./03-practice.md#p25--solve-it) |  |
| Growth, decay, cooling | [B13](./02-solved-numericals.md#b13--bacteria), [P12](./03-practice.md#p12--half-life), [P13](./03-practice.md#p13--rate) | [M9](./02-solved-numericals.md#m9--hot-tea), [M14](./02-solved-numericals.md#m14--mothball), [P26](./03-practice.md#p26--cooling) | [A7](./02-solved-numericals.md#a7--empty-tank) |
| Curves | [B14](./02-solved-numericals.md#b14--slope-and-point), [P14](./03-practice.md#p14--constant-slope-ratio), [P15](./03-practice.md#p15--normal-through-the-origin) | [M10](./02-solved-numericals.md#m10--halved-tangent), [M11](./02-solved-numericals.md#m11--slope-is-the-sum), [P27](./03-practice.md#p27--subnormal), [P28](./03-practice.md#p28--subtangent) | [A12](./02-solved-numericals.md#a12--one-third-of-the-rectangle) |
| Slope field |  |  | [A9](./02-solved-numericals.md#a9--read-the-field), [P31](./03-practice.md#p31--flat-arrows), [P32](./03-practice.md#p32--no-crossing) |
| Bernoulli |  |  | [A1](./02-solved-numericals.md#a1--bernoulli), [P33](./03-practice.md#p33--which-z), [P34](./03-practice.md#p34--its-linear-form) |
| Ready-made pieces |  | [M13](./02-solved-numericals.md#m13--see-the-piece), [P29](./03-practice.md#p29--product) | [A2](./02-solved-numericals.md#a2--angle-inside), [A13](./02-solved-numericals.md#a13--jee-main-type), [P35](./03-practice.md#p35--circle-piece), [P36](./03-practice.md#p36--quotient) |
| Orthogonal |  |  | [A3](./02-solved-numericals.md#a3--at-right-angles), [P37](./03-practice.md#p37--hyperbolas), [P38](./03-practice.md#p38--exponentials) |
| Tanks, logistic |  | [P30](./03-practice.md#p30--capacitor) | [A4](./02-solved-numericals.md#a4--salt), [A11](./02-solved-numericals.md#a11--limited-growth), [P39](./03-practice.md#p39--final-salt), [P40](./03-practice.md#p40--fastest) |
| Integral equations |  |  | [A5](./02-solved-numericals.md#a5--integral-inside), [A6](./02-solved-numericals.md#a6--jee-classic), [A10](./02-solved-numericals.md#a10--second-order), [A15](./02-solved-numericals.md#a15--from-a-rule), [P41](./03-practice.md#p41--simple-one), [P42](./03-practice.md#p42--with-a-factor), [P43](./03-practice.md#p43--two-times), [P44](./03-practice.md#p44--only-y-and-y), [P45](./03-practice.md#p45--rule) |

---

## ✅ One-line summary

![The whole chapter in one box](./assets/cards/c18.webp)

> Order: highest derivative; degree: its power without roots. Separate if you can. Same degree everywhere: $y=vx$. $y'+Py=Q$: IF $=e^{\int P\thinspace dx}$, $y\cdot\text{IF}=\int Q\cdot\text{IF}\thinspace dx+C$. $x$ alone: linear in $x$. $N'=kN$: $e^{kt}$. Property of a curve: write tangent or normal with $y'$. Bernoulli: $z=y^{1-n}$. $x\thinspace dy+y\thinspace dx=d(xy)$. Trajectories: $y'\to-\frac1{y'}$. Integral: differentiate and keep the starting value.

**Next:** [Solved Numericals →](./02-solved-numericals.md)
