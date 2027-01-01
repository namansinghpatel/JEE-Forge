# Application of Derivatives — Concepts

> **Class 12 · Maths · Chapter 6** — rates, tangents, rising and falling, largest and smallest values, roots and inequalities
> **Prerequisites:** all rules of differentiation (Class 12, Ch 5), straight lines and conics (Class 11), graphs of $e^x$, $\ln x$, $\sin x$
> **JEE weightage:** Very high: one or two questions in every JEE Main paper (rising and falling, maxima and minima, a parameter). Tangents, normals, Rolle and Lagrange are asked in JEE Advanced: number of roots, inequalities, several correct statements.

> 🌱 **New to this chapter? Start with [Learn It Step by Step](./00-learn.md).** This page is the bridge from learning to solving: open **🧭 Use it** in every section.

> 🖨️ **Print it in colour:** [concepts.pdf](./assets/concepts.pdf)

## 📑 Index

**Stuck on a question? Start here:** [🧭 Which idea do I need?](#which-idea)

1. [Rate of change](#1-rate-of-change)
2. [Connected rates](#2-connected-rates)
3. [Tangent and normal](#3-tangent-and-normal)
4. [Angle between curves](#4-angle-between-curves)
5. [Small changes and errors](#5-small-changes-and-errors)
6. [Rising and falling](#6-rising-and-falling)
7. [Critical points and first test](#7-critical-points-and-first-te)
8. [Second test](#8-second-test)
9. [Largest and smallest value](#9-largest-and-smallest-value)
10. [Word problems](#10-word-problems)
11. [Bending](#11-bending)

**Advanced (JEE Main & Advanced depth):**

12. [How many roots?](#12-how-many-roots)
13. [Proving inequalities](#13-proving-inequalities)
14. [Conditions with a parameter](#14-conditions-with-a-parameter)
15. [Shortest distance](#15-shortest-distance)
16. [Clever maxima](#16-clever-maxima)
17. [Rolle and Lagrange at work](#17-rolle-and-lagrange-at-work)
18. [Sketching a curve](#18-sketching-a-curve)
19. [🔭 Go deeper: which problem trains which idea](#19-go-deeper-which-problem-trai)

Related: [Solved Numericals](./02-solved-numericals.md) · [Practice Range](./03-practice.md) · [Deep Dive](./04-deep-dive.md) · [Formula Sheet](./05-formula-recap.md) · [🎓 IIT-JEE Zone](./06-iit-jee.md)

---

## 🗺️ Concept map

![Application of Derivatives concept map](./assets/cards/c0.webp)

---

<a id="which-idea"></a>
## 🧭 Which idea do I need?

![Which idea do I need?](./assets/cards/which-idea.webp)

<details><summary>📝 Text version (with links)</summary>

| The question says | Think of | Section |
|---|---|---|
| "how fast does the area grow" | derive by time, then put in numbers | [1](#1-rate-of-change) |
| two changing lengths, water in a cone, shadow | one equation, derive it by $t$ | [2](#2-connected-rates) |
| tangent, normal | slope $f'(a)$, normal $-\frac1{f'(a)}$ | [3](#3-tangent-and-normal) |
| "angle between curves", "right angles" | both slopes at the **same** point; $m_1m_2=-1$ | [4](#4-angle-between-curves) |
| estimate $\sqrt{25.3}$, small error | $\Delta y\approx f'(x)\Delta x$ | [5](#5-small-changes-and-errors) |
| rising, falling | sign of $f'$ | [6](#6-rising-and-falling) |
| local extrema | zeros of $f'$; does the sign change? | [7](#7-critical-points-and-first-te) |
| second test | $f''\gt0$ valley, $\lt0$ top, $=0$ silent | [8](#8-second-test) |
| largest value on $[a,b]$ | critical points **and** both ends | [9](#9-largest-and-smallest-value) |
| best window, cone in a ball | one letter, derive | [10](#10-word-problems) |
| inflection | $f''$ changes its sign | [11](#11-bending) |
| "for which $k$ three roots" | free $k$, draw the other side | [12](#12-how-many-roots) |
| prove an inequality | difference, start value, slope | [13](#13-proving-inequalities) |
| "rising everywhere", find $a$ | $f'\ge0$ for the worst $x$ | [14](#14-conditions-with-a-parameter) |
| nearest point | square of the distance; parameter | [15](#15-shortest-distance) |
| sum fixed, product largest | means, equal shares | [16](#16-clever-maxima) |
| "there is a $c$ with ..." | a helper function for Rolle | [17](#17-rolle-and-lagrange-at-work) |
| read or sketch | zeros, $f'$, $f''$, ends | [18](#18-sketching-a-curve) |

</details>

---

<a id="1-rate-of-change"></a>
## 1. Rate of change

![1. Rate of change](./assets/cards/c1.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$$\boxed{\frac{dy}{dx}=\text{how much }y\text{ changes for each unit of }x}$$

| Quantity | Its rate |
|---|---|
| position $s$ | velocity $v=\dot s$ |
| velocity | acceleration $a=\dot v=v\dfrac{dv}{ds}$ |
| cost $C(x)$ | marginal cost $C'(x)$ |
| area of a circle by $r$ | $2\pi r$, the circumference |
| volume of a ball by $r$ | $4\pi r^2$, the surface |

> [!WARNING]
> "Decreases at $3$ cm/s" means $-3$.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![1. How to use it](./assets/cards/c1-use.webp)

**When do I use it?**

- Speed of one quantity.

**When does it fail?** Put numbers in only **after** deriving.

**Do not mix it up with.** $v=\dot s$, $a=\dot v$.

**Small example.** Square, side $3$, grows $2$ per s: area?

$12$ per s.

**30-second question.** Growing or falling?

<details><summary>Answer</summary>

The sign tells.

</details>

</details>

📖 [Lesson 1: How fast does it grow?](./00-learn.md#l1) · ✏️ [B1](./02-solved-numericals.md#b1) [B2](./02-solved-numericals.md#b2) · 🎓 [JM10](./06-iit-jee.md#jm10)

---

<a id="2-connected-rates"></a>
## 2. Connected rates

![2. Connected rates](./assets/cards/c2.webp)

🎬 **Moving picture.** The foot moves away evenly. The top slides faster and faster.

![Moving picture: ladder](./assets/anim/ladder.svg)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

1. Name the quantities. Write **one equation** between them.
2. Differentiate both sides by $t$.
3. Only now put in the numbers.

$$x^2+y^2=L^2\ \Rightarrow\ x\dot x+y\dot y=0$$

> [!TIP]
> Water in a cone: first write $r$ with $h$ (similar triangles), then differentiate $V=\frac13\pi r^2h$.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![2. How to use it](./assets/cards/c2-use.webp)

**When do I use it?**

- One thing moves, another follows.

**When does it fail?** Do not treat a changing length as a constant.

**Do not mix it up with.** Shadow length and tip: two speeds.

**Small example.** $x^2+y^2=25$, $x=3$, $\dot x=4$?

$\dot y=-3$.

**30-second question.** Water in a cone: first step?

<details><summary>Answer</summary>

$r$ by $h$.

</details>

</details>

📖 [Lesson 2: One equation, two speeds](./00-learn.md#l2) · ✏️ [B3](./02-solved-numericals.md#b3) [B4](./02-solved-numericals.md#b4) [M1](./02-solved-numericals.md#m1) [M2](./02-solved-numericals.md#m2) [A1](./02-solved-numericals.md#a1)

---

<a id="3-tangent-and-normal"></a>
## 3. Tangent and normal

![3. Tangent and normal](./assets/cards/c3.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$$\boxed{y-y_1=m(x-x_1),\ m=f'(x_1)\qquad\text{normal: slope }-\frac1m}$$

- horizontal tangent: $f'=0$. Vertical: $\frac{dx}{dy}=0$
- parametric: $m=\dfrac{\dot y}{\dot x}$
- from a point **outside**: call the point of contact $(t,f(t))$ and let the tangent pass through the given point

**Lengths** at the point with height $y$ and slope $m$: subtangent $\left|\frac ym\right|$, subnormal $|ym|$.

> [!WARNING]
> First test whether the given point lies on the curve.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![3. How to use it](./assets/cards/c3-use.webp)

**When do I use it?**

- A line touches a curve.

**When does it fail?** Point from outside: first find the point of contact.

**Do not mix it up with.** Parallel: equal slopes.

**Small example.** $y=x^2$ at $3$?

$y=6x-9$.

**30-second question.** Normal of slope $2$?

<details><summary>Answer</summary>

$-\dfrac12$.

</details>

</details>

📖 [Lesson 3: Tangent and normal](./00-learn.md#l3) · ✏️ [B5](./02-solved-numericals.md#b5) [B6](./02-solved-numericals.md#b6) [M3](./02-solved-numericals.md#m3) [A2](./02-solved-numericals.md#a2) [A3](./02-solved-numericals.md#a3)

---

<a id="4-angle-between-curves"></a>
## 4. Angle between curves

![4. Angle between curves](./assets/cards/c4.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$$\boxed{\tan\theta=\left|\frac{m_1-m_2}{1+m_1m_2}\right|}$$

$m_1,m_2$: slopes at the **common point**. Right angle: $m_1m_2=-1$. Touching: $m_1=m_2$.

$\frac{x^2}{a}+\frac{y^2}{b}=1$ and $\frac{x^2}{c}+\frac{y^2}{d}=1$ cut at right angles if $a-b=c-d$.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![4. How to use it](./assets/cards/c4-use.webp)

**When do I use it?**

- Two curves cut.

**When does it fail?** Both slopes at one common point.

**Do not mix it up with.** Touch: equal slopes.

**Small example.** Slopes $2$ and $-\dfrac12$?

$90^\circ$.

**30-second question.** Formula?

<details><summary>Answer</summary>

$\tan\theta=\left\lvert\dfrac{m_1-m_2}{1+m_1m_2}\right\rvert$.

</details>

</details>

📖 [Lesson 3: Tangent and normal](./00-learn.md#l3) · ✏️ [B7](./02-solved-numericals.md#b7) [M4](./02-solved-numericals.md#m4)

---

<a id="5-small-changes-and-errors"></a>
## 5. Small changes and errors

![5. Small changes and errors](./assets/cards/c5.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$$\boxed{f(x+h)\approx f(x)+h\thinspace f'(x)}$$

- absolute error $dy=f'(x)\thinspace dx$; relative $\frac{dy}y$; percent $\frac{dy}y\cdot100$
- $y=x^n$: percent error of $y$ is $n$ times that of $x$

The tangent replaces the curve. The mistake is about $\frac12f''h^2$.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![5. How to use it](./assets/cards/c5-use.webp)

**When do I use it?**

- "Approximately", "error".

**When does it fail?** Good only for small steps.

**Do not mix it up with.** Relative error of $x^n$: $n$ times.

**Small example.** $3.01^2$?

$9.06$.

**30-second question.** Ball, $r$ wrong by $1\%$: volume?

<details><summary>Answer</summary>

$3\%$.

</details>

</details>

📖 [Lesson 4: Small steps: the tangent instead of the curve](./00-learn.md#l4) · ✏️ [B8](./02-solved-numericals.md#b8)

---

<a id="6-rising-and-falling"></a>
## 6. Rising and falling

![6. Rising and falling](./assets/cards/c6.webp)

🎬 **Moving picture.** The point walks along the curve. Green tangent: rising, red: falling. Below is the graph of the derivative.

![Moving picture: slope](./assets/anim/slope.svg)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$$\boxed{f'\gt0:\ \text{rising}\qquad f'\lt0:\ \text{falling}}$$

- single zeros of $f'$ do not hurt: $x^3$ is rising everywhere
- write the answer as **intervals**, not joined by $\cup$, if the domain has a gap
- $f'$ in factors → line of signs

> [!WARNING]
> $f(x)=-\frac1x$ has $f'\gt0$, but $f(-1)=1\gt f(1)=-1$. It is rising on each side, not on the whole domain.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![6. How to use it](./assets/cards/c6-use.webp)

**When do I use it?**

- Intervals are asked.

**When does it fail?** A single zero of $f'$ does not stop the rise.

**Do not mix it up with.** Factor $f'$, then a sign line.

**Small example.** $f'=(x-1)(x-4)$?

Falls on $(1,4)$.

**30-second question.** $f'\gt0$?

<details><summary>Answer</summary>

Rising.

</details>

</details>

📖 [Lesson 5: Rising and falling](./00-learn.md#l5) · ✏️ [B9](./02-solved-numericals.md#b9) [B10](./02-solved-numericals.md#b10) [M5](./02-solved-numericals.md#m5) [M12](./02-solved-numericals.md#m12) · 🎓 [JM1](./06-iit-jee.md#jm1) [JM4](./06-iit-jee.md#jm4) [JM5](./06-iit-jee.md#jm5)

---

<a id="7-critical-points-and-first-te"></a>
## 7. Critical points and first test

![7. Critical points and first test](./assets/cards/c7.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

A local maximum or minimum inside can only be where $f'=0$ or $f'$ does not exist.

| Sign of $f'$ before → after | Point |
|---|---|
| $+$ → $-$ | local maximum |
| $-$ → $+$ | local minimum |
| no change | neither |

> [!TIP]
> The first test always works, also at corners such as $|x|$.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![7. How to use it](./assets/cards/c7-use.webp)

**When do I use it?**

- Local tops and valleys.

**When does it fail?** $f'=0$ alone is not enough.

**Do not mix it up with.** Even power of a factor in $f'$: no change.

**Small example.** $f'=(x-2)^2$ at $2$?

No extremum.

**30-second question.** Where else can one be?

<details><summary>Answer</summary>

Where $f'$ is missing.

</details>

</details>

📖 [Lesson 6: Tops and valleys](./00-learn.md#l6) · ✏️ [B11](./02-solved-numericals.md#b11) [B12](./02-solved-numericals.md#b12) [M6](./02-solved-numericals.md#m6) [A4](./02-solved-numericals.md#a4) [A10](./02-solved-numericals.md#a10) · 🎓 [JM3](./06-iit-jee.md#jm3) [JM6](./06-iit-jee.md#jm6) [JM7](./06-iit-jee.md#jm7)

---

<a id="8-second-test"></a>
## 8. Second test

![8. Second test](./assets/cards/c8.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

For $f'(c)=0$:
$$\boxed{f''(c)\lt0:\ \text{maximum}\qquad f''(c)\gt0:\ \text{minimum}}$$

$f''(c)=0$: **no answer**. Go on: if the first derivative that is not $0$ is the $n$-th one:

- $n$ even: extremum ($\gt0$ minimum, $\lt0$ maximum)
- $n$ odd: no extremum

$x^3$: neither. $x^4$: minimum. $-x^4$: maximum.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![8. How to use it](./assets/cards/c8-use.webp)

**When do I use it?**

- $f''$ is easy.

**When does it fail?** $f''=0$ decides nothing.

**Do not mix it up with.** Then use the sign of $f'$.

**Small example.** $x^4$ at $0$?

Minimum, although $f''=0$.

**30-second question.** $f''(a)=-3$, $f'(a)=0$?

<details><summary>Answer</summary>

Maximum.

</details>

</details>

📖 [Lesson 7: Bending: the second derivative](./00-learn.md#l7) · ✏️ [B11](./02-solved-numericals.md#b11) [B12](./02-solved-numericals.md#b12) [A4](./02-solved-numericals.md#a4) · 🎓 [JM1](./06-iit-jee.md#jm1) [JM5](./06-iit-jee.md#jm5) [JA4](./06-iit-jee.md#ja4)

---

<a id="9-largest-and-smallest-value"></a>
## 9. Largest and smallest value

![9. Largest and smallest value](./assets/cards/c9.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

On $[a,b]$ (continuous $f$): both exist. Compare only
$$\boxed{f(a),\ f(b),\ f(\text{critical points})}$$

On an open interval or on $\mathbb R$: also look at the limits at the ends. A largest value may not exist.

> [!NOTE]
> Exactly **one** critical point on an interval, and it is a local maximum: then it is also the largest value.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![9. How to use it](./assets/cards/c9-use.webp)

**When do I use it?**

- Closed interval.

**When does it fail?** Do not forget the ends and the corners.

**Do not mix it up with.** Local top is not always the largest value.

**Small example.** $x^2$ on $[-1,2]$: largest?

$4$.

**30-second question.** Test needed?

<details><summary>Answer</summary>

No: only compare values.

</details>

</details>

📖 [Lesson 8: The largest value on an interval](./00-learn.md#l8) · ✏️ [B13](./02-solved-numericals.md#b13) [M7](./02-solved-numericals.md#m7) [M14](./02-solved-numericals.md#m14) [A13](./02-solved-numericals.md#a13) · 🎓 [JM2](./06-iit-jee.md#jm2) [JA2](./06-iit-jee.md#ja2) [JA7](./06-iit-jee.md#ja7)

---

<a id="10-word-problems"></a>
## 10. Word problems

![10. Word problems](./assets/cards/c10.webp)

🎬 **Moving picture.** Larger corners are cut away. The volume grows, has a top and falls again.

![Moving picture: box](./assets/anim/box.svg)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

1. Sketch, name the variables.
2. Write what shall be largest: $A$, $V$, $C$ …
3. Use the condition to get **one** variable. Note its domain.
4. $f'=0$, test, answer the question.

| Given | Best shape |
|---|---|
| rectangle, perimeter fixed | square |
| rectangle in a circle | square |
| closed tin, volume fixed | $h=2r$ |
| open tin, volume fixed | $h=r$ |
| cone, slant height fixed | $\tan\alpha=\sqrt2$ |
| cone in a ball | $h=\frac43R$ |
| cylinder in a ball | $h=\frac{2R}{\sqrt3}$ |

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![10. How to use it](./assets/cards/c10-use.webp)

**When do I use it?**

- "Largest area", "least material".

**When does it fail?** First bring it to **one** variable.

**Do not mix it up with.** Main formula and side condition.

**Small example.** Sum $10$, largest product?

$5\cdot5$.

**30-second question.** Is it a maximum?

<details><summary>Answer</summary>

Check sign, or the ends.

</details>

</details>

📖 [Lesson 9: The best shape](./00-learn.md#l9) · ✏️ [B14](./02-solved-numericals.md#b14) [M8](./02-solved-numericals.md#m8) [M9](./02-solved-numericals.md#m9) [A5](./02-solved-numericals.md#a5) [A6](./02-solved-numericals.md#a6) · 🎓 [JM8](./06-iit-jee.md#jm8) [JA2](./06-iit-jee.md#ja2)

---

<a id="11-bending"></a>
## 11. Bending

![11. Bending](./assets/cards/c11.webp)

🎬 **Moving picture.** The tangent turns left where the curve opens upwards, and right where it opens downwards.

![Moving picture: bend](./assets/anim/bend.svg)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

- $f''\gt0$: opens upwards, the curve lies **above** its tangents
- $f''\lt0$: opens downwards, below its tangents
- **point of inflection:** $f''$ changes its sign

> [!WARNING]
> $f''(c)=0$ is not enough: $x^4$ has no point of inflection at $0$.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![11. How to use it](./assets/cards/c11-use.webp)

**When do I use it?**

- Bending.

**When does it fail?** $f''=0$ must also change its sign.

**Do not mix it up with.** $f''\gt0$: valley shape.

**Small example.** $x^3$?

Inflection at $0$.

**30-second question.** $x^4$?

<details><summary>Answer</summary>

None.

</details>

</details>

📖 [Lesson 7: Bending: the second derivative](./00-learn.md#l7) · ✏️ [B15](./02-solved-numericals.md#b15) [A4](./02-solved-numericals.md#a4) [A15](./02-solved-numericals.md#a15) · 🎓 [JM1](./06-iit-jee.md#jm1) [JM5](./06-iit-jee.md#jm5) [JA4](./06-iit-jee.md#ja4)

---

<a id="12-how-many-roots"></a>
## 12. How many roots?

![12. How many roots?](./assets/cards/c12.webp)

🎬 **Moving picture.** The horizontal line moves up. The number of roots jumps at the heights of the minimum and the maximum.

![Moving picture: level](./assets/anim/level.svg)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Roots of $f(x)=k$: cut the graph of $f$ with the line $y=k$.

1. Find the maxima, minima and the limits at the ends.
2. Between two critical points $f$ is monotone: at most **one** root there.

**Cubic** with maximum value $M$ and minimum value $m$: three roots for $m\lt k\lt M$, two for $k=m$ or $M$, else one. For $f(x)=0$: three different roots exactly if $Mm\lt0$.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![12. How to use it](./assets/cards/c12-use.webp)

**When do I use it?**

- Roots are counted.

**When does it fail?** At the top value two roots fall together.

**Do not mix it up with.** Line $y=k$ against a fixed curve.

**Small example.** $x^2=k$?

$2$, $1$ or $0$ roots.

**30-second question.** Odd degree?

<details><summary>Answer</summary>

At least one root.

</details>

</details>

📖 [Lesson 10: How many solutions?](./00-learn.md#l10) · ✏️ [M10](./02-solved-numericals.md#m10) [A7](./02-solved-numericals.md#a7) [A15](./02-solved-numericals.md#a15) · 🎓 [JM9](./06-iit-jee.md#jm9) [JA1](./06-iit-jee.md#ja1) [JA3](./06-iit-jee.md#ja3)

---

<a id="13-proving-inequalities"></a>
## 13. Proving inequalities

![13. Proving inequalities](./assets/cards/c13.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

To show $f(x)\gt g(x)$ for $x\gt a$: take $h=f-g$.
$$\boxed{h(a)\ge0\ \text{and}\ h'\gt0\ \Rightarrow\ h\gt0\ \text{for }x\gt a}$$

Worth knowing, for $x\gt0$:

- $e^x\gt1+x$, $\ln(1+x)\lt x$, $\dfrac x{1+x}\lt\ln(1+x)$
- $\sin x\lt x\lt\tan x$ for $0\lt x\lt\frac\pi2$
- $\frac{\ln x}x$ has its top at $e$: $e^\pi\gt\pi^e$

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![13. How to use it](./assets/cards/c13-use.webp)

**When do I use it?**

- "Prove for $x\gt0$".

**When does it fail?** Slope alone is not enough: the start counts.

**Do not mix it up with.** Start $0$ and rising: positive.

**Small example.** $e^x\gt1+x$ for $x\gt0$?

Slope $e^x-1\gt0$, start $0$.

**30-second question.** $a^b$ or $b^a$?

<details><summary>Answer</summary>

$\dfrac{\ln x}x$.

</details>

</details>

📖 [Lesson 11: Inequalities, and conditions for a parameter](./00-learn.md#l11) · ✏️ [M11](./02-solved-numericals.md#m11) [A9](./02-solved-numericals.md#a9) · 🎓 [JA7](./06-iit-jee.md#ja7) [JA9](./06-iit-jee.md#ja9) [JA10](./06-iit-jee.md#ja10)

---

<a id="14-conditions-with-a-parameter"></a>
## 14. Conditions with a parameter

![14. Conditions with a parameter](./assets/cards/c14.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

- $f$ rising on $\mathbb R$: $f'\ge0$ for all $x$ ($=0$ only at single points)
- quadratic $f'=Ax^2+Bx+C$: $A\gt0$ and $D\le0$
- $f$ rising only on an interval: bring the parameter to one side: $a\ge g(x)$ for all $x$ there: $a\ge$ largest $g$

> [!TIP]
> "No extremum" for a cubic: $D\le0$. "Maximum and minimum": $D\gt0$.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![14. How to use it](./assets/cards/c14-use.webp)

**When do I use it?**

- A letter shall be found.

**When does it fail?** "For all $x$" means: for the worst $x$.

**Do not mix it up with.** Quadratic $f'$: $D\le0$.

**Small example.** $x^3+ax$ rising everywhere?

$a\ge0$.

**30-second question.** $a\ge-2x$ on $[1,2]$?

<details><summary>Answer</summary>

$a\ge-2$.

</details>

</details>

📖 [Lesson 11: Inequalities, and conditions for a parameter](./00-learn.md#l11) · ✏️ [M12](./02-solved-numericals.md#m12) [A8](./02-solved-numericals.md#a8) [A10](./02-solved-numericals.md#a10) · 🎓 [JA7](./06-iit-jee.md#ja7) [JA9](./06-iit-jee.md#ja9) [JA10](./06-iit-jee.md#ja10)

---

<a id="15-shortest-distance"></a>
## 15. Shortest distance

![15. Shortest distance](./assets/cards/c15.webp)

🎬 **Moving picture.** The point walks along the parabola. The distance is smallest when the connection stands at right angles to the curve.

![Moving picture: near](./assets/anim/near.svg)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

The shortest way from a point to a curve runs along the **normal**.

- take $(t,f(t))$, make the **square** of the distance smallest
- line and curve: where the tangent is parallel to the line
- two curves without common point: common normal

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![15. How to use it](./assets/cards/c15-use.webp)

**When do I use it?**

- Shortest distance.

**When does it fail?** Work with the square, not with the root.

**Do not mix it up with.** The shortest way is along the normal.

**Small example.** Point on $y^2=4x$: form?

$(t^2,2t)$.

**30-second question.** Two curves, mirror images?

<details><summary>Answer</summary>

Tangents parallel to the mirror.

</details>

</details>

📖 [Lesson 12: The nearest point](./00-learn.md#l12) · ✏️ [M13](./02-solved-numericals.md#m13) [A11](./02-solved-numericals.md#a11)

---

<a id="16-clever-maxima"></a>
## 16. Clever maxima

![16. Clever maxima](./assets/cards/c16.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

- **AM–GM:** $a,b\gt0$: $a+b\ge2\sqrt{ab}$, equality for $a=b$
- $x^py^q$ with $x+y$ fixed is largest for $\dfrac xp=\dfrac yq$
- $a\sin x+b\cos x$: from $-\sqrt{a^2+b^2}$ to $\sqrt{a^2+b^2}$
- $\dfrac{x}{x^2+a^2}$: divide by $x$, use $x+\dfrac{a^2}x$
- $\max|f|$: compare all critical values **and** the ends

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![16. How to use it](./assets/cards/c16-use.webp)

**When do I use it?**

- Sum or product is fixed.

**When does it fail?** The means hold only for positive numbers.

**Do not mix it up with.** $x^ay^b$: shares $a:b$.

**Small example.** $x+y=9$, $xy^2$?

$3$ and $6$.

**30-second question.** $x+\dfrac9x$, $x\gt0$?

<details><summary>Answer</summary>

At least $6$.

</details>

</details>

📖 [Lesson 13: Clever tools: means, Rolle, Lagrange, sketch](./00-learn.md#l13) · ✏️ [M14](./02-solved-numericals.md#m14) [A12](./02-solved-numericals.md#a12) [A13](./02-solved-numericals.md#a13) · 🎓 [JA3](./06-iit-jee.md#ja3) [JA6](./06-iit-jee.md#ja6)

---

<a id="17-rolle-and-lagrange-at-work"></a>
## 17. Rolle and Lagrange at work

![17. Rolle and Lagrange at work](./assets/cards/c17.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

- $f(a)=f(b)$: $f'$ has a zero between
- $f$ has $n$ zeros: $f'$ has at least $n-1$
- to show $f'(c)+f(c)g'(c)=0$: use Rolle for $f\thinspace e^{g}$

$$\boxed{f'(c)=\frac{f(b)-f(a)}{b-a}}$$

$m\le f'\le M$ on $[a,b]$: $m(b-a)\le f(b)-f(a)\le M(b-a)$.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![17. How to use it](./assets/cards/c17-use.webp)

**When do I use it?**

- A place shall exist.

**When does it fail?** Not every problem needs the place itself.

**Do not mix it up with.** $f'=f$: $fe^{-x}$. $xf'+f$: $xf$.

**Small example.** $f(0)=f(2)$?

$f'(c)=0$ inside.

**30-second question.** Zeros of $f'$?

<details><summary>Answer</summary>

One between each two zeros of $f$.

</details>

</details>

📖 [Lesson 13: Clever tools: means, Rolle, Lagrange, sketch](./00-learn.md#l13) · ✏️ [M15](./02-solved-numericals.md#m15) [A14](./02-solved-numericals.md#a14) · 🎓 [JA3](./06-iit-jee.md#ja3) [JA6](./06-iit-jee.md#ja6)

---

<a id="18-sketching-a-curve"></a>
## 18. Sketching a curve

![18. Sketching a curve](./assets/cards/c18.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

1. domain, symmetry, zeros
2. limits: asymptotes $x=a$, $y=c$, $y=mx+c$ with $m=\lim\frac{f(x)}x$
3. $f'$: rising, falling, extrema
4. $f''$: bending
5. draw

**Example** $\dfrac{\ln x}x$: domain $x\gt0$, zero at $1$, top $\left(e,\frac1e\right)$, inflection at $e^{3/2}$, then slowly down to $0$.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![18. How to use it](./assets/cards/c18-use.webp)

**When do I use it?**

- A picture or statements about a curve.

**When does it fail?** Look at the ends, too.

**Do not mix it up with.** Zeros, rise, bend, limits.

**Small example.** $xe^{-x}$ for large $x$?

Towards $0$.

**30-second question.** Largest value?

<details><summary>Answer</summary>

At $x=1$.

</details>

</details>

📖 [Lesson 13: Clever tools: means, Rolle, Lagrange, sketch](./00-learn.md#l13) · ✏️ [A4](./02-solved-numericals.md#a4) [A15](./02-solved-numericals.md#a15) · 🎓 [JA3](./06-iit-jee.md#ja3) [JA6](./06-iit-jee.md#ja6)

---

<a id="19-go-deeper-which-problem-trai"></a>
## 19. 🔭 Go deeper: which problem trains which idea

| Idea | Start here | Then this | Go deeper |
|---|---|---|---|
| Rate of change | [B1](./02-solved-numericals.md#b1--circle-grows), [B2](./02-solved-numericals.md#b2--stop-and-turn), [P1](./03-practice.md#p1--cube), [P2](./03-practice.md#p2--marginal-cost) | [P16](./03-practice.md#p16--distance-and-speed) | [P31](./03-practice.md#p31--sand) |
| Connected rates | [B3](./02-solved-numericals.md#b3--ladder), [B4](./02-solved-numericals.md#b4--balloon), [P3](./03-practice.md#p3--wave) | [M1](./02-solved-numericals.md#m1--water-in-a-cone), [M2](./02-solved-numericals.md#m2--shadow), [P17](./03-practice.md#p17--falling-ladder) | [A1](./02-solved-numericals.md#a1--angle-that-changes), [P32](./03-practice.md#p32--two-ships) |
| Tangent and normal | [B5](./02-solved-numericals.md#b5--tangent), [B6](./02-solved-numericals.md#b6--parallel-to-a-line), [P4](./03-practice.md#p4--horizontal-tangents), [P5](./03-practice.md#p5--normal) | [M3](./02-solved-numericals.md#m3--tangents-from-outside), [P18](./03-practice.md#p18--tangent-through-zero) | [A2](./02-solved-numericals.md#a2--triangle-with-the-axes), [P33](./03-practice.md#p33--common-tangent) |
| Angle between curves | [B7](./02-solved-numericals.md#b7--two-curves) | [M4](./02-solved-numericals.md#m4--right-angles), [P19](./03-practice.md#p19--right-angle) | [A3](./02-solved-numericals.md#a3--touch-and-cut) |
| Small changes | [B8](./02-solved-numericals.md#b8--root-without-calculator), [P6](./03-practice.md#p6--error-of-a-ball) | [P20](./03-practice.md#p20--fourth-root) |  |
| Rising and falling | [B9](./02-solved-numericals.md#b9--rising-and-falling), [B10](./02-solved-numericals.md#b10--cubic), [P7](./03-practice.md#p7--always-rising), [P8](./03-practice.md#p8--falling-with-an-exponential) | [M5](./02-solved-numericals.md#m5--with-a-sine), [P21](./03-practice.md#p21--rising-logarithm) | [A8](./02-solved-numericals.md#a8--rising-on-a-piece), [P34](./03-practice.md#p34--rising-where) |
| Critical points, tests | [B11](./02-solved-numericals.md#b11--local-extrema), [B12](./02-solved-numericals.md#b12--second-test-silent), [P9](./03-practice.md#p9--extrema), [P10](./03-practice.md#p10--bars) | [M6](./02-solved-numericals.md#m6--product-with-powers), [P22](./03-practice.md#p22--powers) | [A4](./02-solved-numericals.md#a4--higher-derivatives-decide) |
| Largest and smallest value | [B13](./02-solved-numericals.md#b13--on-an-interval), [P11](./03-practice.md#p11--interval) | [M7](./02-solved-numericals.md#m7--corner-on-the-interval), [P23](./03-practice.md#p23--sine-on-an-interval) | [P35](./03-practice.md#p35--tangent-segment) |
| Word problems | [B14](./02-solved-numericals.md#b14--sum-fixed), [P12](./03-practice.md#p12--fence-at-a-wall), [P13](./03-practice.md#p13--two-numbers) | [M8](./02-solved-numericals.md#m8--window), [M9](./02-solved-numericals.md#m9--cone-in-a-ball), [P24](./03-practice.md#p24--box), [P25](./03-practice.md#p25--cylinder-in-a-ball) | [A5](./02-solved-numericals.md#a5--largest-rectangle-under-a-curve), [A6](./02-solved-numericals.md#a6--two-pieces-of-wire), [P36](./03-practice.md#p36--cone-with-least-volume), [P37](./03-practice.md#p37--way-over-the-river) |
| Bending | [B15](./02-solved-numericals.md#b15--inflection), [P14](./03-practice.md#p14--bending), [P15](./03-practice.md#p15--true-or-false) | [P26](./03-practice.md#p26--three-conditions) | [P38](./03-practice.md#p38--inflection-of-a-bell) |
| Number of roots |  | [M10](./02-solved-numericals.md#m10--count-the-roots), [P27](./03-practice.md#p27--cubic-roots) | [A7](./02-solved-numericals.md#a7--exponential-and-line), [P39](./03-practice.md#p39--roots-with-logarithm) |
| Inequalities |  | [M11](./02-solved-numericals.md#m11--logarithm-below-a-line), [P28](./03-practice.md#p28--tangent-bound) | [A9](./02-solved-numericals.md#a9--which-is-larger), [P40](./03-practice.md#p40--between-sine-and-line) |
| Parameter |  | [M12](./02-solved-numericals.md#m12--rising-everywhere), [P29](./03-practice.md#p29--no-extremum) | [A8](./02-solved-numericals.md#a8--rising-on-a-piece), [A10](./02-solved-numericals.md#a10--extremum-in-a-given-place), [P41](./03-practice.md#p41--maximum-before-minimum) |
| Shortest distance |  | [M13](./02-solved-numericals.md#m13--nearest-point) | [A11](./02-solved-numericals.md#a11--line-and-parabola), [P42](./03-practice.md#p42--from-a-point-to-a-line-like-curve) |
| Clever maxima |  | [M14](./02-solved-numericals.md#m14--fraction), [P30](./03-practice.md#p30--sum-of-squares) | [A12](./02-solved-numericals.md#a12--three-factors), [A13](./02-solved-numericals.md#a13--largest-absolute-value), [P43](./03-practice.md#p43--tin) |
| Rolle and Lagrange |  | [M15](./02-solved-numericals.md#m15--between-two-zeros) | [A14](./02-solved-numericals.md#a14--rolle-with-a-factor), [P44](./03-practice.md#p44--bound-of-a-function) |
| Sketching |  |  | [A15](./02-solved-numericals.md#a15--read-a-curve), [P45](./03-practice.md#p45--read-the-function) |

---

## ✅ One-line summary

![The whole chapter in one box](./assets/cards/c20.webp)

> Rate: differentiate the equation by $t$, then put in numbers. Tangent slope $f'$, normal $-\frac1{f'}$. $f'\gt0$ rising, $f'\lt0$ falling. Extremum: sign change of $f'$, or $f'=0$ with $f''\lt0$ (max), $f''\gt0$ (min). On $[a,b]$ compare ends and critical points. Inflection: sign change of $f''$. Roots of $f=k$: cut with a level line. Inequality: difference, start value, derivative. Shortest distance: along the normal.

**Next:** [Solved Numericals →](./02-solved-numericals.md)
