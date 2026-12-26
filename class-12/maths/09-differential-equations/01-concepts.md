# Differential Equations — Concepts

> **Class 12 · Maths · Chapter 9** — order and degree, families of curves, separable, homogeneous and linear equations, growth and cooling, curves with a given property, Bernoulli, exact pieces, trajectories and tanks
> **Prerequisites:** all methods of integration (Class 12, Ch 7), tangents and normals (Ch 6), logarithm and $e^x$
> **JEE weightage:** Very high: one or two questions in every JEE Main paper (mostly linear with a starting value). In Advanced: integral equations, curves with a tangent property, substitution.

> 🌱 **New to this chapter? Start with [Learn It Step by Step](./00-learn.md).** This page is for revision.

> 🖨️ **Print it in colour:** [concepts.pdf](./assets/concepts.pdf)

## 📑 Index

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

---

<a id="4-separate-the-variables"></a>
## 4. Separate the variables

![4. Separate the variables](./assets/cards/c4.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$$\boxed{y'=f(x)\thinspace g(y)\ \Rightarrow\ \int\frac{dy}{g(y)}=\int f(x)\thinspace dx+C}$$

All $y$ to one side, all $x$ to the other. Do not lose the solutions $g(y)=0$.

</details>

---

<a id="5-a-sum-inside"></a>
## 5. A sum inside

![5. A sum inside](./assets/cards/c5.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$y'=f(ax+by+c)$: put $u=ax+by+c$, then $u'=a+b\thinspace f(u)$: separable.

</details>

---

<a id="6-homogeneous"></a>
## 6. Homogeneous

![6. Homogeneous](./assets/cards/c6.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$y'=F\!\left(\frac yx\right)$: put $y=vx$, $y'=v+xv'$:
$$\boxed{\int\frac{dv}{F(v)-v}=\ln|x|+C}$$

Sign: every term has the same degree in $x$ and $y$ together.

</details>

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

---

<a id="8-linear-in-x"></a>
## 8. Linear in x

![8. Linear in x](./assets/cards/c8.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$y$ is tangled, but $x$ is alone? Turn it round: $\frac{dx}{dy}+P(y)\thinspace x=Q(y)$, IF $=e^{\int P\thinspace dy}$.

</details>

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

---

<a id="11-slope-field"></a>
## 11. Slope field

![11. Slope field](./assets/cards/c11.webp)

🎬 **Moving picture.** The arrows show the slope at each point. Three swimmers follow them.

![Moving picture: field](./assets/anim/field.svg)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$y'=f(x,y)$ gives each point a small arrow. A solution swims along the arrows. Through each point (of a good field) goes exactly **one** curve: solutions never cross.

</details>

---

<a id="12-bernoulli"></a>
## 12. Bernoulli

![12. Bernoulli](./assets/cards/c12.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$y'+Py=Qy^n$: divide by $y^n$, put $z=y^{1-n}$:
$$\boxed{z'+(1-n)Pz=(1-n)Q}$$

</details>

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

---

<a id="14-orthogonal-trajectories"></a>
## 14. Orthogonal trajectories

![14. Orthogonal trajectories](./assets/cards/c14.webp)

🎬 **Moving picture.** Lines through the origin and circles around it: a right angle at every meeting.

![Moving picture: ortho](./assets/anim/ortho.svg)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Curves that cut a whole family at $90^\circ$: find $y'$ of the family **without** the constant, replace $y'$ by $-\frac1{y'}$, solve. $y=mx$: circles. $y^2=4ax$: $2x^2+y^2=c$.

</details>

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

---

<a id="16-integral-equations"></a>
## 16. Integral equations

![16. Integral equations](./assets/cards/c16.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Differentiate (Leibniz): the integral goes. Put the lower limit in for the **starting value**.

$f(x)=x+\int_0^xf(t)\thinspace dt$: $f'=1+f$, $f(0)=0$: $f=e^x-1$.

</details>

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
