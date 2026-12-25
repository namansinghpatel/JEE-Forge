# Differential Equations — Learn It Step by Step

> **Start here if the chapter is new for you.** You know how fast something changes: find the thing itself. From one small arrow at each point to whole curves.
> You need only: derivatives as slopes and the basic integrals from Chapter 7.
> Already know it? Use [Concepts](./01-concepts.md) for revision.

> 🖨️ **Print it in colour:** [learn.pdf](./assets/learn.pdf)

## 📑 Lessons

1. [An equation that gives directions](#l1) 🎬
2. [Order and degree](#l2)
3. [From a family to its equation](#l3) 🎬
4. [Separate](#l4)
5. [Equal degrees and sums inside](#l5)
6. [Linear: the magic factor](#l6)
7. [Turn it round](#l7)
8. [Growth, decay, cooling](#l8) 🎬
9. [Curves with a property](#l9) 🎬
10. [Hidden linear equations](#l10)
11. [Pieces and right angles](#l11) 🎬
12. [Tanks and limits](#l12) 🎬
13. [Integrals and second derivatives](#l13)

**How to use it:** one or two lessons a day. Guess before you read on. Solve the three steps on paper, then open the answers.

![The road of this chapter](./assets/learn/l0.webp)

---

<a id="l1"></a>
## 1. An equation that gives directions

![1. An equation that gives directions](./assets/learn/l1.webp)

🎬 **Moving picture.** Walk a little along the slope, look again, walk on. Smaller steps come closer to the true curve.

![Moving picture: euler](./assets/anim/euler.svg)

🎬 Arrows everywhere. Three swimmers start at different places.

![Moving picture: field](./assets/anim/field.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

You stand in a field in thick fog. At each place there is a small sign with an arrow: "go this way". You cannot see the path, but if you follow the arrows, you **walk** it.


**🤔 Think**

1. $y'=f(x,y)$ says: at the point $(x,y)$ the slope is $f(x,y)$. That is the sign.
2. A **solution** is a curve that fits to all arrows it meets.
3. You may start anywhere: so there are infinitely many solutions. One **starting point** picks one.
4. Two solutions cannot cross: at the crossing there would be two arrows.
5. Test: put the function and its derivative into the equation.

**⭐ Result**

$$\boxed{\text{equation}+\text{starting point}\to\text{one curve}}$$

**🔍 Test it**

$y'=x+y$ and $y=e^x-x-1$: $y'=e^x-1$ and $x+y=e^x-1$. Correct.

**⚠️ A common wrong idea**

"The solution of a differential equation is a number." It is a **function**.

</details>

### ✏️ Now you

![Now you: lesson 1](./assets/learn/l1-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 1](./assets/learn/l1-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Can a solution of $y'=(y-2)\cdot(\ldots)$ that starts below $y=2$ come above it?

*Answer:* No. $y=2$ is a solution itself, and curves do not cross.

**Step 1 (easy).** Is $y=3e^{2x}$ a solution of $y'=2y$?

*Answer:* **Yes:** $6e^{2x}=2\cdot3e^{2x}$.

**Step 2 (medium).** $y'=x+y$ at $(1,1)$: slope? Take one step of $0.1$.

*Answer:* Slope $2$: $y(1.1)\approx\mathbf{1.2}$.

**Step 3 (hard).** For which $a$ is $y=ax+b$ a solution of $y'=x-y$?

*Answer:* $a=x-ax-b$ for all $x$: $\mathbf{a=1,\ b=-1}$.

</details>

🎯 **More of this kind:** [A9](./02-solved-numericals.md#a9--read-the-field) · [B3](./02-solved-numericals.md#b3--test-a-solution) · [B15](./02-solved-numericals.md#b15--constants) · [P3](./03-practice.md#p3--check) · [P17](./03-practice.md#p17--how-many) · [P31](./03-practice.md#p31--flat-arrows) · [P32](./03-practice.md#p32--no-crossing)

---

<a id="l2"></a>
## 2. Order and degree

![2. Order and degree](./assets/learn/l2.webp)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

Two labels on the box, before you open it: how often was differentiated, and to which power.


**🤔 Think**

1. **Order:** the highest derivative that you see.
2. **Degree:** first clear roots and fractions of the derivatives. Then read the power of the **highest** derivative.
3. A derivative inside $\sin$, $e$, $\ln$: no polynomial: degree **not defined**.
4. Powers of $y$ or $x$ do not count.
5. $(y')^5$ beside $y''$: degree is still that of $y''$.

**⭐ Result**

$$\boxed{\sqrt{1+(y')^2}=y''\ \to\ 1+(y')^2=(y'')^2:\ \text{order }2,\ \text{degree }2}$$

**🔍 Test it**

$\frac1{y'}+y=x$: $1=(x-y)y'$: order $1$, degree $1$. Correct.

**⚠️ A common wrong idea**

"Degree $\frac12$, so it is not defined" (coaching notes, for $\sqrt{y''}+y'+y=x$). First square: degree $1$.

</details>

### ✏️ Now you

![Now you: lesson 2](./assets/learn/l2-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 2](./assets/learn/l2-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Why does $e^{y''}=x$ have no degree as it stands?

*Answer:* $e^{y''}$ is a series with all powers of $y''$.

**Step 1 (easy).** $(y'')^3+(y')^4=0$?

*Answer:* **order** $\mathbf2$, **degree** $\mathbf3$.

**Step 2 (medium).** $\left(1+y'\right)^{1/3}=y''$?

*Answer:* Cube: **order** $\mathbf2$, **degree** $\mathbf3$.

**Step 3 (hard).** $y=xy'+\sqrt{1+(y')^2}$?

*Answer:* $(y-xy')^2=1+(y')^2$: **order** $\mathbf1$, **degree** $\mathbf2$.

</details>

🎯 **More of this kind:** [B1](./02-solved-numericals.md#b1--order-and-degree) · [B2](./02-solved-numericals.md#b2--not-defined) · [P1](./03-practice.md#p1--power) · [P2](./03-practice.md#p2--root) · [P16](./03-practice.md#p16--hidden-power)

---

<a id="l3"></a>
## 3. From a family to its equation

![3. From a family to its equation](./assets/learn/l3.webp)

🎬 **Moving picture.** C changes: the whole family runs past. The equation is the same for all.

![Moving picture: family](./assets/anim/family.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

All these parabolas have one thing in common, although each stands at another place. The differential equation is their **family name**.


**🤔 Think**

1. Count the constants that are **really** free. $ae^{x+b}=(ae^b)e^x$: one.
2. That many times differentiate.
3. Throw the constants out: solve one line for $a$ and put it into the other.
4. Check: order = number of constants, and no constant is left.

**⭐ Result**

$$\boxed{n\text{ free constants}\ \Leftrightarrow\ \text{order }n}$$

**🔍 Test it**

$y=(x+a)^2$: $y'=2(x+a)$: $(y')^2=4y$. One constant, order $1$. Correct.

**⚠️ A common wrong idea**

"$y=x^2+2ax+a^2$ gives $y''=2$" (coaching notes). Then also $y=x^2+5$ would be in the family. It is not.

</details>

### ✏️ Now you

![Now you: lesson 3](./assets/learn/l3-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 3](./assets/learn/l3-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** How many constants has "all circles in the plane"?

*Answer:* Three: centre $(h,k)$ and radius. Order $3$.

**Step 1 (easy).** $y=x+\frac cx$?

*Answer:* $xy=x^2+c$: $\mathbf{xy'+y=2x}$.

**Step 2 (medium).** All lines at distance $1$ from the origin: order?

*Answer:* Only the angle is free: $\mathbf1$.

**Step 3 (hard).** All circles with radius $1$ and centre on the x-axis?

*Answer:* $(x-a)^2+y^2=1$, $x-a=-yy'$: $\mathbf{y^2\left(1+(y')^2\right)=1}$.

</details>

🎯 **More of this kind:** [B4](./02-solved-numericals.md#b4--two-constants) · [B5](./02-solved-numericals.md#b5--lines) · [M1](./02-solved-numericals.md#m1--melt-the-constants) · [M2](./02-solved-numericals.md#m2--circles-touching-the-axis) · [P4](./03-practice.md#p4--one-constant) · [P18](./03-practice.md#p18--parabolas) · [P19](./03-practice.md#p19--circles-on-the-axis)

---

<a id="l4"></a>
## 4. Separate

![4. Separate](./assets/learn/l4.webp)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

A crowded room: all $y$ please to the left, all $x$ to the right. Then each side integrates for itself.


**🤔 Think**

1. $y'=f(x)g(y)$: $\frac{dy}{g(y)}=f(x)dx$.
2. Integrate both sides. **One** $C$ is enough, at once.
3. $\ln|y|=\ldots+C$ becomes $y=A\cdot\ldots$ with $A=\pm e^C$.
4. Put the starting point in, find $C$.
5. Did you divide by zero? $g(y)=0$ gives constant solutions: look at them separately.
6. $e^{x+y}=e^xe^y$ separates, $x+y$ does not.

**⭐ Result**

$$\boxed{\int\frac{dy}{g(y)}=\int f(x)\thinspace dx+C}$$

**🔍 Test it**

$y'=\frac xy$: $y^2=x^2+C$: $2yy'=2x$. Correct.

**⚠️ A common wrong idea**

Writing $C$ at the very end: $\ln y=x^2$, so $y=e^{x^2}+C$. Wrong: $y=Ae^{x^2}$.

</details>

### ✏️ Now you

![Now you: lesson 4](./assets/learn/l4-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 4](./assets/learn/l4-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** $y'=y^2$, $y(0)=1$ gives $y=\frac1{1-x}$. Is $y(2)=-1$?

*Answer:* No: at $x=1$ the curve runs to infinity. The solution from $(0,1)$ ends there.

**Step 1 (easy).** $y'=2xy^2$, $y(0)=1$?

*Answer:* $-\frac1y=x^2-1$: $\mathbf{y=\frac1{1-x^2}}$.

**Step 2 (medium).** $(1+x^2)y'=xy$?

*Answer:* $\mathbf{y=A\sqrt{1+x^2}}$.

**Step 3 (hard).** $y'=\frac{x+xy^2}{y+x^2y}$, $y(0)=1$?

*Answer:* $\frac{y\thinspace dy}{1+y^2}=\frac{x\thinspace dx}{1+x^2}$: $1+y^2=2(1+x^2)$: $\mathbf{y^2=2x^2+1}$.

</details>

🎯 **More of this kind:** [B6](./02-solved-numericals.md#b6--separate) · [B7](./02-solved-numericals.md#b7--two-arcs) · [B8](./02-solved-numericals.md#b8--sum-in-the-exponent) · [P5](./03-practice.md#p5--easy) · [P6](./03-practice.md#p6--cubes) · [P20](./03-practice.md#p20--branch)

---

<a id="l5"></a>
## 5. Equal degrees and sums inside

![5. Equal degrees and sums inside](./assets/learn/l5.webp)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

In a homogeneous equation the arrow depends only on the **direction** from the origin. Zoom in or out: the picture stays the same.


**🤔 Think**

1. Every term of equal degree: divide by $x^n$: only $\frac yx$ is left.
2. $y=vx$, so $y'=v+xv'$ (product rule!).
3. $xv'=F(v)-v$: separable.
4. At the end back: $v=\frac yx$.
5. Only $ax+by+c$ inside: $u=ax+by+c$, $u'=a+bf(u)$.
6. $\frac{ax+by+c}{a'x+b'y+c'}$: shift the origin to the point where both are zero.

**⭐ Result**

$$\boxed{y=vx:\ \int\frac{dv}{F(v)-v}=\ln|x|+C}$$

**🔍 Test it**

$y'=\frac yx+1$: $xv'=1$: $y=x\ln x+Cx$: $y'=\ln x+1+C=\frac yx+1$. Correct.

**⚠️ A common wrong idea**

$y=vx$, so $y'=v'x$. The $v$ is missing.

</details>

### ✏️ Now you

![Now you: lesson 5](./assets/learn/l5-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 5](./assets/learn/l5-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** How do you see with one look that $y'=\frac{x^2+y}{x}$ is not homogeneous?

*Answer:* Degrees $2$, $1$ and $1$. (It is linear.)

**Step 1 (easy).** $y'=\frac{2xy}{x^2}$ in two ways?

*Answer:* $\mathbf{y=Cx^2}$ (separable, and homogeneous).

**Step 2 (medium).** $y'=(4x+y+1)^2$: which $u'$?

*Answer:* $\mathbf{u'=4+u^2}$, so $\frac12\tan^{-1}\frac u2=x+C$.

**Step 3 (hard).** $xy'=y+xe^{-y/x}$, $y(1)=0$?

*Answer:* $e^vdv=\frac{dx}x$: $e^{y/x}=\ln x+1$: $\mathbf{y=x\ln(1+\ln x)}$.

</details>

🎯 **More of this kind:** [A8](./02-solved-numericals.md#a8--shift-first) · [B9](./02-solved-numericals.md#b9--homogeneous) · [M3](./02-solved-numericals.md#m3--sum-squared) · [M4](./02-solved-numericals.md#m4--sum-of-squares) · [M5](./02-solved-numericals.md#m5--logs-inside) · [M12](./02-solved-numericals.md#m12--with-a-root) · [P7](./03-practice.md#p7--is-it-homogeneous) · [P21](./03-practice.md#p21--cosine) · [P22](./03-practice.md#p22--tangent-of-the-ratio)

---

<a id="l6"></a>
## 6. Linear: the magic factor

![6. Linear: the magic factor](./assets/learn/l6.webp)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

$x^2y'+2xy$ looks like two terms, but it is **one** derivative: $(x^2y)'$. The integrating factor turns every linear equation into such a lucky case.


**🤔 Think**

1. Form: $y'+P(x)y=Q(x)$. Divide until $y'$ stands alone.
2. We want $\mu y'+\mu Py=(\mu y)'$. So $\mu'=\mu P$: $\mu=e^{\int P\thinspace dx}$.
3. $(\mu y)'=\mu Q$: integrate: $\mu y=\int\mu Q\thinspace dx+C$.
4. $e^{n\ln x}=x^n$. $e^{\ln\sec x}=\sec x$.
5. $C$ is divided by $\mu$ in the end.
6. $P,Q$ constant: $y\to\frac QP$.

**⭐ Result**

$$\boxed{y\cdot e^{\int P\thinspace dx}=\int Q\thinspace e^{\int P\thinspace dx}dx+C}$$

**🔍 Test it**

$y'+\frac yx=x^2$: $(xy)'=x^3$: $y=\frac{x^3}4+\frac Cx$: $y'+\frac yx=\frac{3x^2}4-\frac C{x^2}+\frac{x^2}4+\frac C{x^2}=x^2$. Correct.

**⚠️ A common wrong idea**

$xy'+2y=x^2$ with IF $=e^{2x}$. First divide by $x$: IF $=x^2$.

</details>

### ✏️ Now you

![Now you: lesson 6](./assets/learn/l6-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 6](./assets/learn/l6-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Why may you leave out the constant in $\int P\thinspace dx$?

*Answer:* It would multiply both sides by the same number.

**Step 1 (easy).** $y'+2y=6$, $y(0)=0$?

*Answer:* $\mathbf{y=3-3e^{-2x}}$.

**Step 2 (medium).** $y'-\frac{2y}x=x^3$?

*Answer:* IF $x^{-2}$: $\frac y{x^2}=\frac{x^2}2+C$: $\mathbf{y=\frac{x^4}2+Cx^2}$.

**Step 3 (hard).** $(1+x^2)y'+2xy=\cos x$, $y(0)=1$?

*Answer:* Left is $\left((1+x^2)y\right)'$: $\mathbf{y=\frac{1+\sin x}{1+x^2}}$.

</details>

🎯 **More of this kind:** [B10](./02-solved-numericals.md#b10--linear) · [B11](./02-solved-numericals.md#b11--first-divide) · [B12](./02-solved-numericals.md#b12--with-tan) · [M6](./02-solved-numericals.md#m6--starting-value-and-maximum) · [M15](./02-solved-numericals.md#m15--value-at-2) · [P8](./03-practice.md#p8--if-1) · [P9](./03-practice.md#p9--if-2) · [P10](./03-practice.md#p10--if-3) · [P23](./03-practice.md#p23--start-at-1) · [P24](./03-practice.md#p24--limit)

---

<a id="l7"></a>
## 7. Turn it round

![7. Turn it round](./assets/learn/l7.webp)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

Sometimes a knot opens only if you hold the string by the other end. If $y$ sits everywhere, but $x$ only once: ask for $x(y)$.


**🤔 Think**

1. $y'=\frac1{x+y}$ is not linear in $y$. Turn: $\frac{dx}{dy}=x+y$: linear in $x$.
2. Same recipe with exchanged roles: IF $=e^{\int P(y)\thinspace dy}$.
3. The answer $x=\ldots$ is as good as $y=\ldots$
4. Sign: $x$ only to the first power, $y$ in squares, logs, arcs.

**⭐ Result**

$$\boxed{\frac{dx}{dy}+P(y)x=Q(y):\quad x\cdot e^{\int P\thinspace dy}=\int Q\thinspace e^{\int P\thinspace dy}dy+C}$$

**🔍 Test it**

$x=Ce^y-y-1$: $\frac{dx}{dy}=Ce^y-1=x+y$. Correct.

**⚠️ A common wrong idea**

Integrating $Q(y)$ with $dx$.

</details>

### ✏️ Now you

![Now you: lesson 7](./assets/learn/l7-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 7](./assets/learn/l7-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** $y\thinspace dx=(x+y^2)\thinspace dy$: linear in what?

*Answer:* In $x$: $\frac{dx}{dy}-\frac xy=y$.

**Step 1 (easy).** Solve it.

*Answer:* IF $\frac1y$: $\mathbf{x=y^2+Cy}$.

**Step 2 (medium).** $y'=\frac1{x+y^2}$: IF?

*Answer:* $\frac{dx}{dy}-x=y^2$: $\mathbf{e^{-y}}$.

**Step 3 (hard).** $y'(x\cos y+\sin2y)=1$: which linear equation?

*Answer:* $\mathbf{\frac{dx}{dy}-x\cos y=\sin2y}$, IF $e^{-\sin y}$.

</details>

🎯 **More of this kind:** [M7](./02-solved-numericals.md#m7--turn-it-round) · [M8](./02-solved-numericals.md#m8--arc-tangent) · [P11](./03-practice.md#p11--in-y-or-in-x) · [P25](./03-practice.md#p25--solve-it)

---

<a id="l8"></a>
## 8. Growth, decay, cooling

![8. Growth, decay, cooling](./assets/learn/l8.webp)

🎬 **Moving picture.** The difference to the room halves again and again.

![Moving picture: cooling](./assets/anim/cooling.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

More bacteria make more bacteria. Hotter tea cools faster. "The change is proportional to what is there" is one of the most common sentences of nature.


**🤔 Think**

1. $N'=kN$: $N=N_0e^{kt}$. In equal times the **same factor**.
2. Doubling time or half-life: $\frac{\ln2}{|k|}$.
3. Cooling: not $T$, but $T-T_0$ follows the law.
4. Often no $e$ is needed: count the halves.
5. Read the sentence: proportional to the **surface**, the **root** of the height…: a new equation each time.

**⭐ Result**

$$\boxed{T-T_0=(T_1-T_0)\thinspace e^{-kt}}$$

**🔍 Test it**

Room $20$: $100\to60\to40\to30$: differences $80,40,20,10$. Correct.

**⚠️ A common wrong idea**

$100\to50\to25$ °C in a warm room. The tea never gets colder than the room.

</details>

### ✏️ Now you

![Now you: lesson 8](./assets/learn/l8-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 8](./assets/learn/l8-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** A ball of ice melts at a rate proportional to its surface. Why does the radius fall evenly?

*Answer:* $V'=S\thinspace r'$ and $V'=-kS$: $r'=-k$.

**Step 1 (easy).** $k=0.1$ per year. Doubling time?

*Answer:* $\mathbf{6.9}$ **years**.

**Step 2 (medium).** After $2$ h $25\%$ are left. Half-life?

*Answer:* Two halves: $\mathbf1$ **h**.

**Step 3 (hard).** $h'=-k\sqrt h$: $h$ falls from $4$ m to $1$ m in $20$ min. Empty after?

*Answer:* $\sqrt h$: $2\to1$ in $20$ min: $\mathbf{40}$ **min**.

</details>

🎯 **More of this kind:** [A7](./02-solved-numericals.md#a7--empty-tank) · [B13](./02-solved-numericals.md#b13--bacteria) · [M9](./02-solved-numericals.md#m9--hot-tea) · [M14](./02-solved-numericals.md#m14--mothball) · [P12](./03-practice.md#p12--half-life) · [P13](./03-practice.md#p13--rate) · [P26](./03-practice.md#p26--cooling)

---

<a id="l9"></a>
## 9. Curves with a property

![9. Curves with a property](./assets/learn/l9.webp)

🎬 **Moving picture.** Which curve halves all its tangents?

![Moving picture: tangent](./assets/anim/tangent.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

"The normal at each point goes through the origin." You feel it: a circle. The equation proves it.


**🤔 Think**

1. Take a point $(x,y)$, slope $m=y'$.
2. Tangent: cuts the x-axis at $x-\frac ym$, the y-axis at $y-mx$.
3. Normal: x-axis at $x+ym$, y-axis at $y+\frac xm$.
4. Translate the sentence into an equation with $m$.
5. Solve, put the given point in.
6. Area up to $x$: $\int_a^xy\thinspace dt$: differentiate.

**⭐ Result**

$$\boxed{\text{midpoint property: }m=-\frac yx\ \to\ xy=c}$$

**🔍 Test it**

Normal through the origin: $x+ym=0$: $x^2+y^2=c$. Circle. Correct.

**⚠️ A common wrong idea**

Taking the length of the subtangent as $\frac xm$. It is $\left\lvert\frac ym\right\rvert$.

</details>

### ✏️ Now you

![Now you: lesson 9](./assets/learn/l9-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 9](./assets/learn/l9-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Which curves have a constant slope of the line to the origin?

*Answer:* The lines $y=cx$ themselves.

**Step 1 (easy).** Slope is $\frac{3y}x$, through $(1,2)$?

*Answer:* $\mathbf{y=2x^3}$.

**Step 2 (medium).** The tangent cuts the x-axis at $\frac x2$. Curve?

*Answer:* $x-\frac ym=\frac x2$: $m=\frac{2y}x$: $\mathbf{y=cx^2}$.

**Step 3 (hard).** The tangent at $(x,y)$ cuts the y-axis at height $-y$. Curve?

*Answer:* $y-mx=-y$: $m=\frac{2y}x$: the same: $\mathbf{y=cx^2}$.

</details>

🎯 **More of this kind:** [A12](./02-solved-numericals.md#a12--one-third-of-the-rectangle) · [B14](./02-solved-numericals.md#b14--slope-and-point) · [M10](./02-solved-numericals.md#m10--halved-tangent) · [M11](./02-solved-numericals.md#m11--slope-is-the-sum) · [P14](./03-practice.md#p14--constant-slope-ratio) · [P15](./03-practice.md#p15--normal-through-the-origin) · [P27](./03-practice.md#p27--subnormal) · [P28](./03-practice.md#p28--subtangent)

---

<a id="l10"></a>
## 10. Hidden linear equations

![10. Hidden linear equations](./assets/learn/l10.webp)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

$y'+\frac yx=xy^2$. The $y^2$ disturbs. Look at $\frac1y$ instead of $y$: suddenly all is linear.


**🤔 Think**

1. $y'+Py=Qy^n$. Divide by $y^n$: $y^{-n}y'+Py^{1-n}=Q$.
2. $z=y^{1-n}$: $z'=(1-n)y^{-n}y'$.
3. $\frac{z'}{1-n}+Pz=Q$: linear.
4. General trick: $f'(y)y'+P\thinspace f(y)=Q$: $z=f(y)$. With $e^y$, $\sin y$, $\tan y$, $\ln y$.
5. Solve for $z$, then go back.

**⭐ Result**

$$\boxed{z=y^{1-n}:\quad z'+(1-n)Pz=(1-n)Q}$$

**🔍 Test it**

$y'+y=y^2$: $z=\frac1y$: $z'-z=-1$: $z=1+Ce^x$: $y=\frac1{1+Ce^x}$. For $C=0$: $y=1$ solves it. Correct.

**⚠️ A common wrong idea**

Forgetting the minus: $z=\frac1y$ gives $z'=-\frac{y'}{y^2}$.

</details>

### ✏️ Now you

![Now you: lesson 10](./assets/learn/l10-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 10](./assets/learn/l10-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** $\sec^2y\cdot y'+x\tan y=x^3$: which $z$?

*Answer:* $z=\tan y$: $z'+xz=x^3$.

**Step 1 (easy).** $y'-y=xy^2$: linear equation for $z$?

*Answer:* $z=\frac1y$: $\mathbf{z'+z=-x}$.

**Step 2 (medium).** Solve it.

*Answer:* $\mathbf{\frac1y=1-x+Ce^{-x}}$.

**Step 3 (hard).** $y'+\frac{\ln y}x\thinspace y=\frac{y(\ln y)^2}{x^2}$: two steps?

*Answer:* $u=\ln y$: $u'+\frac ux=\frac{u^2}{x^2}$; then $z=\frac1u$: $\mathbf{z'-\frac zx=-\frac1{x^2}}$.

</details>

🎯 **More of this kind:** [A1](./02-solved-numericals.md#a1--bernoulli) · [A14](./02-solved-numericals.md#a14--hidden-linear) · [P33](./03-practice.md#p33--which-z) · [P34](./03-practice.md#p34--its-linear-form)

---

<a id="l11"></a>
## 11. Pieces and right angles

![11. Pieces and right angles](./assets/learn/l11.webp)

🎬 **Moving picture.** Rays and circles: at each meeting a right angle.

![Moving picture: ortho](./assets/anim/ortho.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

$x\thinspace dy+y\thinspace dx$: a rectangle $x$ by $y$ grows a little on both sides. The two thin strips are the change of its area: $d(xy)$.


**🤔 Think**

1. Learn the five pieces: product, two quotients, arc tangent, circle.
2. $x\thinspace dy-y\thinspace dx$ needs a partner: divide by $x^2$, $y^2$, $xy$ or $x^2+y^2$. The rest of the equation tells you which.
3. **Trajectories:** slope of the family without its constant, then $-\frac1{y'}$, then solve.
4. Field lines and lines of equal voltage are such a pair.

**⭐ Result**

$$\boxed{d(xy)=x\thinspace dy+y\thinspace dx\qquad d\!\left(\frac yx\right)=\frac{x\thinspace dy-y\thinspace dx}{x^2}}$$

**🔍 Test it**

$xy=c$ has $y'=-\frac yx$; $x^2-y^2=k$ has $y'=\frac xy$: product $-1$. Correct.

**⚠️ A common wrong idea**

Replacing $y'$ by $-\frac1{y'}$ while the family constant is still there: then each member gets its own equation.

</details>

### ✏️ Now you

![Now you: lesson 11](./assets/learn/l11-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 11](./assets/learn/l11-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** $x\thinspace dy-y\thinspace dx=y^2dy$: divide by?

*Answer:* By $y^2$: $-d\left(\frac xy\right)=dy$.

**Step 1 (easy).** $x\thinspace dx+y\thinspace dy=x\thinspace dy-y\thinspace dx$?

*Answer:* Divide by $x^2+y^2$: $\mathbf{\frac12\ln(x^2+y^2)=\tan^{-1}\frac yx+C}$.

**Step 2 (medium).** Trajectories of $y=cx^2$?

*Answer:* $y'=\frac{2y}x\to-\frac x{2y}$: $\mathbf{x^2+2y^2=k}$.

**Step 3 (hard).** Trajectories of the circles $x^2+y^2=2ax$?

*Answer:* $\mathbf{x^2+y^2=2by}$ (circles through the origin, centre on the y-axis).

</details>

🎯 **More of this kind:** [A2](./02-solved-numericals.md#a2--angle-inside) · [A3](./02-solved-numericals.md#a3--at-right-angles) · [A13](./02-solved-numericals.md#a13--jee-main-type) · [M13](./02-solved-numericals.md#m13--see-the-piece) · [P29](./03-practice.md#p29--product) · [P35](./03-practice.md#p35--circle-piece) · [P36](./03-practice.md#p36--quotient) · [P37](./03-practice.md#p37--hyperbolas) · [P38](./03-practice.md#p38--exponentials)

---

<a id="l12"></a>
## 12. Tanks and limits

![12. Tanks and limits](./assets/learn/l12.webp)

🎬 **Moving picture.** In is constant, out grows with the salt. In the end both are equal.

![Moving picture: tank](./assets/anim/tank.svg)

🎬 Growth that sees its limit.

![Moving picture: logistic](./assets/anim/logistic.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

A bath with open tap and open drain. The level rises until as much flows out as in. Salt in a tank, medicine in blood, charge on a capacitor: the same story.


**🤔 Think**

1. **Balance:** change = in $-$ out.
2. In = concentration $\times$ flow. Out $=\frac{m}{V}\times$ flow.
3. Different flows: $V$ changes: $V=V_0+(\text{in}-\text{out})t$. Then IF is a power.
4. **Limit:** put $m'=0$.
5. **Logistic:** $P'=kP\left(1-\frac PM\right)$: partial fractions: $\frac P{M-P}=Ae^{kt}$.
6. Fastest at $\frac M2$.

**⭐ Result**

$$\boxed{m=m_\infty\left(1-e^{-t/\tau}\right),\quad\tau=\frac V{\text{flow}}}$$

**🔍 Test it**

$V=100$, flow $5$: $\tau=20$ min. After $20\ln2=14$ min half the limit. Correct.

**⚠️ A common wrong idea**

Out $=$ concentration of the **inflow** $\times$ flow. What leaves is the mixture.

</details>

### ✏️ Now you

![Now you: lesson 12](./assets/learn/l12-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 12](./assets/learn/l12-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** How long until $99\%$ of the limit?

*Answer:* $e^{-t/\tau}=0.01$: $t=4.6\thinspace \tau$.

**Step 1 (easy).** Limit of $m'=3-0.5m$?

*Answer:* $\mathbf6$.

**Step 2 (medium).** $P$ goes from $\frac M5$ to $\frac M2$ in $2$ days. When is it $\frac{4M}5$?

*Answer:* $\frac P{M-P}$: $\frac14\to1\to4$: **after $\mathbf4$ days**.

**Step 3 (hard).** $100$ L water, $5$ L/min brine ($0.2$ kg/L) in, only $3$ L/min out: equation for $m$?

*Answer:* $V=100+2t$: $\mathbf{m'=1-\frac{3m}{100+2t}}$, IF $(100+2t)^{3/2}$.

</details>

🎯 **More of this kind:** [A4](./02-solved-numericals.md#a4--salt) · [A11](./02-solved-numericals.md#a11--limited-growth) · [P30](./03-practice.md#p30--capacitor) · [P39](./03-practice.md#p39--final-salt) · [P40](./03-practice.md#p40--fastest)

---

<a id="l13"></a>
## 13. Integrals and second derivatives

![13. Integrals and second derivatives](./assets/learn/l13.webp)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

The unknown function hides under an integral. Differentiate, and it comes out. But the integral knew more than the derivative: the **starting value**.


**🤔 Think**

1. $f(x)=g(x)+\int_a^xk(t)f(t)\thinspace dt$: differentiate: $f'=g'+k(x)f$.
2. Put $x=a$: the integral is zero: $f(a)=g(a)$.
3. Is $x$ inside the integral? First take it out.
4. **Functional equation:** make $f'(x)=\lim\frac{f(x+h)-f(x)}h$ from the rule.
5. **Second order without $y$:** $p=y'$. **Without $x$:** $y''=p\frac{dp}{dy}$.
6. $\frac{y'}y=(\ln y)'$, $\frac{yy''-y'^2}{y^2}=\left(\frac{y'}y\right)'$.

**⭐ Result**

$$\boxed{f=g+\int_a^xkf\thinspace dt\ \Rightarrow\ f'=g'+kf,\quad f(a)=g(a)}$$

**🔍 Test it**

$f=1+\int_0^xf\thinspace dt$: $f=e^x$: $1+(e^x-1)=e^x$. Correct.

**⚠️ A common wrong idea**

Forgetting $f(a)$ and leaving a free $C$. The integral equation has only **one** solution.

</details>

### ✏️ Now you

![Now you: lesson 13](./assets/learn/l13-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 13](./assets/learn/l13-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** $f(x)=\int_0^xf(t)\thinspace dt$: solution?

*Answer:* $f'=f$ and $f(0)=0$: only $f=0$.

**Step 1 (easy).** $f(x)=x^2+\int_0^xf\thinspace dt$: which equation and start?

*Answer:* $\mathbf{f'-f=2x,\ f(0)=0}$: $f=2e^x-2x-2$.

**Step 2 (medium).** $y''=2$, $y(0)=1$, $y(1)=4$?

*Answer:* $\mathbf{y=x^2+2x+1}$.

**Step 3 (hard).** $f(x)=e^x+\int_0^x(x-t)f(t)\thinspace dt$: which second order equation?

*Answer:* $f'=e^x+\int_0^xf\thinspace dt$, $\mathbf{f''-f=e^x}$, $f(0)=1$, $f'(0)=1$.

</details>

🎯 **More of this kind:** [A5](./02-solved-numericals.md#a5--integral-inside) · [A6](./02-solved-numericals.md#a6--jee-classic) · [A10](./02-solved-numericals.md#a10--second-order) · [A15](./02-solved-numericals.md#a15--from-a-rule) · [P41](./03-practice.md#p41--simple-one) · [P42](./03-practice.md#p42--with-a-factor) · [P43](./03-practice.md#p43--two-times) · [P44](./03-practice.md#p44--only-y-and-y) · [P45](./03-practice.md#p45--rule)

---

**Next:** [Concepts for revision →](./01-concepts.md) · [Solved Numericals →](./02-solved-numericals.md)
