# Application of Derivatives — Learn It Step by Step

> **Start here if the chapter is new for you.** From a growing balloon to the best shape of a tin and the number of roots of an equation.
> You need only: how to differentiate (chain rule, product rule), the slope of a line, and factorising a quadratic.
> Already know it? Use [Concepts](./01-concepts.md) for revision.

> 🖨️ **Print it in colour:** [learn.pdf](./assets/learn.pdf)

## 📑 Lessons

1. [How fast does it grow?](#l1) 🎬
2. [One equation, two speeds](#l2) 🎬
3. [Tangent and normal](#l3)
4. [Small steps: the tangent instead of the curve](#l4)
5. [Rising and falling](#l5) 🎬
6. [Tops and valleys](#l6)
7. [Bending: the second derivative](#l7) 🎬
8. [The largest value on an interval](#l8)
9. [The best shape](#l9) 🎬
10. [How many solutions?](#l10) 🎬
11. [Inequalities, and conditions for a parameter](#l11)
12. [The nearest point](#l12) 🎬
13. [Clever tools: means, Rolle, Lagrange, sketch](#l13)

**How to use it:** one or two lessons a day. Guess before you read on. Solve the three steps on paper, then open the answers.

![The road of this chapter](./assets/learn/l0.webp)

---

<a id="l1"></a>
## 1. How fast does it grow?

![1. How fast does it grow?](./assets/learn/l1.webp)

🎬 **Moving picture.** The same air every second. The radius grows fast at first, then slower and slower.

![Moving picture: balloon](./assets/anim/balloon.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

Blow up a balloon with the same breath each second. At first it gets big quickly, later you hardly see a change. The same air must cover a larger and larger skin.


**🤔 Think**

1. The derivative is a speed: how much $y$ changes when $x$ changes by $1$.
2. Here everything depends on **time** $t$. We write $\dot r=\frac{dr}{dt}$.
3. $V=\frac43\pi r^3$. Chain rule: $\dot V=4\pi r^2\cdot\dot r$.
4. Read it: new air = surface times thickness of the new layer. Of course!
5. $\dot V$ fixed, $r$ large: $\dot r$ small.

**⭐ Result**

$$\boxed{\dot V=4\pi r^2\thinspace \dot r\qquad\dot A=2\pi r\thinspace \dot r}$$

**🔍 Test it**

$r$ from $10$ to $10.01$: volume grows by $4\pi\cdot100\cdot0.01=12.57$. Exact: $12.58$. Correct.

**⚠️ A common wrong idea**

Putting in $r=10$ **before** differentiating. Then $V$ is a fixed number and its derivative $0$.

</details>

### ✏️ Now you

![Now you: lesson 1](./assets/learn/l1-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 1](./assets/learn/l1-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** The side of a square grows with $1$ cm/s. Does its area grow evenly?

*Answer:* No. $\dot A=2x\dot x$: the larger, the faster.

**Step 1 (easy).** A cube: edge $5$ cm, $\dot x=0.2$ cm/s. Find $\dot V$.

*Answer:* $3x^2\dot x=\mathbf{15}\ \mathrm{cm^3/s}$.

**Step 2 (medium).** A circle: the area grows with $20\pi\ \mathrm{cm^2/s}$. How fast does the radius grow at $r=5$ cm?

*Answer:* $2\pi\cdot5\thinspace \dot r=20\pi$: $\mathbf2$ cm/s.

**Step 3 (hard).** A cone (point down) has $r=h$. Water: $\dot V=9\pi\ \mathrm{cm^3/s}$. How fast does the level rise at $h=3$ cm?

*Answer:* $V=\frac\pi3h^3$, $\dot V=\pi h^2\dot h$: $\mathbf1$ cm/s.

</details>

🎯 **More of this kind:** [B1](./02-solved-numericals.md#b1--circle-grows) · [B2](./02-solved-numericals.md#b2--stop-and-turn) · [B4](./02-solved-numericals.md#b4--balloon) · [P1](./03-practice.md#p1--cube) · [P2](./03-practice.md#p2--marginal-cost) · [P3](./03-practice.md#p3--wave) · [P16](./03-practice.md#p16--distance-and-speed) · [M1](./02-solved-numericals.md#m1--water-in-a-cone) · [P31](./03-practice.md#p31--sand)

---

<a id="l2"></a>
## 2. One equation, two speeds

![2. One equation, two speeds](./assets/learn/l2.webp)

🎬 **Moving picture.** The foot moves evenly. The top falls slowly at first, then very fast.

![Moving picture: ladder](./assets/anim/ladder.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

A ladder leans on a wall. Pull the foot away. The top must come down, because the ladder keeps its length. The **equation** ties the two speeds together.


**🤔 Think**

1. What stays true all the time? Pythagoras: $x^2+y^2=L^2$.
2. Differentiate both sides by $t$: $2x\dot x+2y\dot y=0$.
3. Now put in the moment: $x$, $y$ and the speed you know.
4. Minus sign: the top goes down.
5. Other equations: similar triangles (shadow, cone), $\tan\theta$ (angle).

**⭐ Result**

$$\boxed{x\dot x+y\dot y=0\ \Rightarrow\ \dot y=-\frac xy\thinspace \dot x}$$

**🔍 Test it**

At $45°$ is $x=y$: both speeds are equal. By symmetry it must be so. Correct.

**⚠️ A common wrong idea**

"The foot moves $1$ m, so the top falls $1$ m." Only at $45°$ are the speeds equal.

</details>

### ✏️ Now you

![Now you: lesson 2](./assets/learn/l2-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 2](./assets/learn/l2-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Where does the top fall slower than the foot moves?

*Answer:* While the ladder stands steep: $x\lt y$.

**Step 1 (easy).** $L=10$ m, foot at $6$ m, $\dot x=2$ m/s. Find $\dot y$.

*Answer:* $y=8$: $-\frac{6\cdot2}8=\mathbf{-1.5}$ m/s.

**Step 2 (medium).** A lamp hangs $5$ m high. A child of $1$ m walks away with $2$ m/s. How fast does the shadow grow?

*Answer:* $\frac{x+s}5=s$: $s=\frac x4$: $\mathbf{0.5}$ m/s.

**Step 3 (hard).** A plane flies $6$ km high with $600$ km/h over you. How fast does the distance to you grow, when it is $10$ km away?

*Answer:* $x=8$: $\dot L=\frac{8\cdot600}{10}=\mathbf{480}$ km/h.

</details>

🎯 **More of this kind:** [B3](./02-solved-numericals.md#b3--ladder) · [M2](./02-solved-numericals.md#m2--shadow) · [A1](./02-solved-numericals.md#a1--angle-that-changes) · [P17](./03-practice.md#p17--falling-ladder) · [P32](./03-practice.md#p32--two-ships)

---

<a id="l3"></a>
## 3. Tangent and normal

![3. Tangent and normal](./assets/learn/l3.webp)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

A stone on a string flies away along the **tangent** when the string breaks. A ball thrown at a curved wall straight on comes along the **normal**.


**🤔 Think**

1. Two things fix a line: a point and a slope.
2. The point $(x_1,f(x_1))$ is on the curve. The slope is $f'(x_1)$.
3. The normal stands at right angles: slope $-\frac1{f'}$.
4. The point is **not** on the curve? Then call the contact point $(t,f(t))$, write the tangent there and let it pass through the given point. Solve for $t$.
5. Angle between two curves = angle between their tangents at the common point.

**⭐ Result**

$$\boxed{y-y_1=f'(x_1)(x-x_1)\qquad m_n=-\frac1{f'(x_1)}\qquad\tan\theta=\left|\frac{m_1-m_2}{1+m_1m_2}\right|}$$

**🔍 Test it**

$y=x^2$ at $x=1$: $y=2x-1$. Common points with the curve: $x^2-2x+1=0$: only $x=1$, twice. It touches. Correct.

**⚠️ A common wrong idea**

"A tangent meets the curve only once." The tangent of $x^3$ at $1$ meets it again at $-2$.

</details>

### ✏️ Now you

![Now you: lesson 3](./assets/learn/l3-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 3](./assets/learn/l3-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** What is the normal at a point with horizontal tangent?

*Answer:* A vertical line $x=x_1$.

**Step 1 (easy).** Tangent of $y=x^2+1$ at $x=2$?

*Answer:* Point $(2,5)$, slope $4$: $\mathbf{y=4x-3}$.

**Step 2 (medium).** Where is the tangent of $y=x^3$ parallel to $y=12x$?

*Answer:* $3x^2=12$: $\mathbf{(2,8),\ (-2,-8)}$.

**Step 3 (hard).** Find the tangents of $y=x^2$ through $(0,-4)$.

*Answer:* $y=2tx-t^2$, $-4=-t^2$: $\mathbf{y=4x-4,\ y=-4x-4}$.

</details>

🎯 **More of this kind:** [B5](./02-solved-numericals.md#b5--tangent) · [B6](./02-solved-numericals.md#b6--parallel-to-a-line) · [B7](./02-solved-numericals.md#b7--two-curves) · [P4](./03-practice.md#p4--horizontal-tangents) · [P5](./03-practice.md#p5--normal) · [P18](./03-practice.md#p18--tangent-through-zero) · [P19](./03-practice.md#p19--right-angle) · [P33](./03-practice.md#p33--common-tangent) · [M3](./02-solved-numericals.md#m3--tangents-from-outside) · [M4](./02-solved-numericals.md#m4--right-angles) · [A2](./02-solved-numericals.md#a2--triangle-with-the-axes) · [A3](./02-solved-numericals.md#a3--touch-and-cut)

---

<a id="l4"></a>
## 4. Small steps: the tangent instead of the curve

![4. Small steps: the tangent instead of the curve](./assets/learn/l4.webp)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

On a map of your street the Earth is flat. Near a point every smooth curve is as good as its tangent. So we can calculate roots without a calculator.


**🤔 Think**

1. Near $x$ the curve climbs with slope $f'(x)$.
2. A step $h$ to the right: climb about $f'(x)\cdot h$.
3. Start at a number you know: $\sqrt{25}=5$, then walk a little.
4. Errors work the same way: an error $dx$ of the measure makes $dy=f'(x)dx$.
5. $V=x^3$: $\frac{dV}V=3\frac{dx}x$: $1\%$ in length is $3\%$ in volume.

**⭐ Result**

$$\boxed{f(x+h)\approx f(x)+h\thinspace f'(x)}$$

**🔍 Test it**

$\sqrt{26}\approx5+\frac1{10}=5.1$. Exact: $5.099$. Correct.

**⚠️ A common wrong idea**

Big steps: $\sqrt{36}\approx5+\frac{11}{10}=6.1$ instead of $6$. The curve has already bent away.

</details>

### ✏️ Now you

![Now you: lesson 4](./assets/learn/l4-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 4](./assets/learn/l4-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** The tangent value for $\sqrt x$ is always too large. Why?

*Answer:* The curve opens downwards: it lies below its tangents.

**Step 1 (easy).** Estimate $(2.01)^3$.

*Answer:* $8+12\cdot0.01=\mathbf{8.12}$ (exact $8.1206$).

**Step 2 (medium).** The radius of a circle is measured $2\%$ too large. Error of the area?

*Answer:* $\mathbf{4\%}$.

**Step 3 (hard).** Estimate $\sin31°$ ($\sqrt3=1.732$).

*Answer:* $1°=0.01745$: $0.5+0.866\cdot0.01745=\mathbf{0.5151}$.

</details>

🎯 **More of this kind:** [B8](./02-solved-numericals.md#b8--root-without-calculator) · [P6](./03-practice.md#p6--error-of-a-ball) · [P20](./03-practice.md#p20--fourth-root)

---

<a id="l5"></a>
## 5. Rising and falling

![5. Rising and falling](./assets/learn/l5.webp)

🎬 **Moving picture.** Above: the curve with its tangent. Below: the slope. Sign plus: rising, minus: falling.

![Moving picture: slope](./assets/anim/slope.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

You walk from left to right over a hill. Uphill the slope is positive, downhill negative. The derivative tells you what your feet feel.


**🤔 Think**

1. $f'\gt0$ on a piece: rising there. $f'\lt0$: falling.
2. So we need only the **sign** of $f'$. Write $f'$ in factors.
3. Zeros of $f'$ and gaps of the domain cut the line into pieces. Test one number in each.
4. Domain first: with $\ln x$ only $x\gt0$.
5. A single point with $f'=0$ does not stop the rise: $x^3$.

**⭐ Result**

$$\boxed{f'\gt0:\ \text{rising}\qquad f'\lt0:\ \text{falling}}$$

**🔍 Test it**

$f=x^2$: $f'=2x$. Falling left of $0$, rising right. The picture says the same. Correct.

**⚠️ A common wrong idea**

"$\frac1x$ falls, so $f(-1)\gt f(1)$." It falls on each side, but $f(-1)=-1\lt1$. There is a gap at $0$.

</details>

### ✏️ Now you

![Now you: lesson 5](./assets/learn/l5-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 5](./assets/learn/l5-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** $f'(x)=-(x-3)^2$. Where does $f$ rise?

*Answer:* Nowhere. It falls everywhere.

**Step 1 (easy).** $f(x)=x^2-6x$: rising where?

*Answer:* $2x-6\gt0$: $\mathbf{x\gt3}$.

**Step 2 (medium).** $f(x)=x^3-12x$: intervals?

*Answer:* $3(x-2)(x+2)$: rising for $\mathbf{x\lt-2}$ and $\mathbf{x\gt2}$, falling on $\mathbf{(-2,2)}$.

**Step 3 (hard).** $f(x)=x^2\ln x$: where falling?

*Answer:* Domain $x\gt0$. $f'=x(2\ln x+1)\lt0$: $\mathbf{0\lt x\lt\frac1{\sqrt e}}$.

</details>

🎯 **More of this kind:** [B9](./02-solved-numericals.md#b9--rising-and-falling) · [B10](./02-solved-numericals.md#b10--cubic) · [P7](./03-practice.md#p7--always-rising) · [P8](./03-practice.md#p8--falling-with-an-exponential) · [P21](./03-practice.md#p21--rising-logarithm) · [P34](./03-practice.md#p34--rising-where) · [M5](./02-solved-numericals.md#m5--with-a-sine)

---

<a id="l6"></a>
## 6. Tops and valleys

![6. Tops and valleys](./assets/learn/l6.webp)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

On the top of a hill you stand level for a moment. But level ground is not always a top: it can also be a terrace on the way up.


**🤔 Think**

1. At a top or a valley the slope cannot be positive or negative. So $f'=0$, or there is a corner without slope.
2. These candidates are called **critical points**.
3. Look left and right: $+$ then $-$: top. $-$ then $+$: valley. Same sign: terrace.
4. The place is $x$; the value is $f(x)$. Read what is asked.
5. Count the power: $(x-2)^2$ in $f'$: no change. $(x-2)$ or $(x-2)^3$: change.

**⭐ Result**

$$\boxed{f':\ +\to-\ \text{maximum}\qquad-\to+\ \text{minimum}}$$

**🔍 Test it**

$|x|$: slope $-1$, then $+1$: minimum at the corner. No derivative there, and still right. Correct.

**⚠️ A common wrong idea**

"$f'(c)=0$, so extremum." $x^3$ at $0$: terrace.

</details>

### ✏️ Now you

![Now you: lesson 6](./assets/learn/l6-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 6](./assets/learn/l6-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** $f'(x)=(x-1)^3$. What is at $1$?

*Answer:* A minimum: the sign goes from $-$ to $+$.

**Step 1 (easy).** Extrema of $x^3-3x^2$?

*Answer:* $3x(x-2)$: maximum $\mathbf0$ at $0$, minimum $\mathbf{-4}$ at $2$.

**Step 2 (medium).** Extrema of $xe^{-x}$?

*Answer:* $(1-x)e^{-x}$: maximum $\mathbf{\frac1e}$ at $1$.

**Step 3 (hard).** $f'(x)=x^2(x-1)(x-3)^2(x+2)^3$. Where are extrema of $f$, which kind?

*Answer:* Odd powers: $1$ and $-2$. Far right: $+$. On $(-2,1)$: $-$; left of $-2$: $+$. **Maximum at** $\mathbf{-2}$**, minimum at** $\mathbf1$.

</details>

🎯 **More of this kind:** [B11](./02-solved-numericals.md#b11--local-extrema) · [P9](./03-practice.md#p9--extrema) · [P10](./03-practice.md#p10--bars) · [P15](./03-practice.md#p15--true-or-false) · [P22](./03-practice.md#p22--powers) · [M6](./02-solved-numericals.md#m6--product-with-powers) · [A4](./02-solved-numericals.md#a4--higher-derivatives-decide)

---

<a id="l7"></a>
## 7. Bending: the second derivative

![7. Bending: the second derivative](./assets/learn/l7.webp)

🎬 **Moving picture.** Red: the tangent gets flatter. Green: it gets steeper again. Between them is the point of inflection.

![Moving picture: bend](./assets/anim/bend.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

Ride a bicycle along the curve. If you must turn left, the curve opens upwards. If you turn right, it opens downwards. Where the handlebar is straight for a moment: point of inflection.


**🤔 Think**

1. $f''$ is the change of the slope. $f''\gt0$: slope grows: opens upwards like a cup.
2. Level place **and** cup: valley. Level place and cap: top. That is the second test.
3. $f''=0$ at the level place: no answer. Go back to the signs of $f'$.
4. Inflection: $f''$ **changes** its sign. $f''=0$ alone is not enough.

**⭐ Result**

$$\boxed{f'(c)=0:\quad f''(c)\lt0\ \text{maximum},\quad f''(c)\gt0\ \text{minimum}}$$

**🔍 Test it**

$x^2$: $f''=2$: valley. $-x^2$: $f''=-2$: top. Correct.

**⚠️ A common wrong idea**

The coaching notes say that $x^4$ has a point of inflection at $0$. $f''=12x^2$ is $0$ there, but never negative. It is a **minimum**.

</details>

### ✏️ Now you

![Now you: lesson 7](./assets/learn/l7-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 7](./assets/learn/l7-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** $f''(3)=0$. Is there an inflection at $3$?

*Answer:* Not sure. The sign of $f''$ must change.

**Step 1 (easy).** $f=x^3-3x$: test the critical points with $f''$.

*Answer:* $f''=6x$: at $1$: $6$, **minimum**; at $-1$: $-6$, **maximum**.

**Step 2 (medium).** Inflections of $x^4-4x^3$?

*Answer:* $12x(x-2)$: at $\mathbf{x=0}$ and $\mathbf{x=2}$.

**Step 3 (hard).** $f=x^2e^{x}$: kinds of the critical points?

*Answer:* $f'=xe^x(x+2)$, $f''=e^x(x^2+4x+2)$. $f''(0)=2$: **minimum**. $f''(-2)=-2e^{-2}$: **maximum**.

</details>

🎯 **More of this kind:** [B12](./02-solved-numericals.md#b12--second-test-silent) · [B15](./02-solved-numericals.md#b15--inflection) · [P14](./03-practice.md#p14--bending) · [P26](./03-practice.md#p26--three-conditions) · [P38](./03-practice.md#p38--inflection-of-a-bell)

---

<a id="l8"></a>
## 8. The largest value on an interval

![8. The largest value on an interval](./assets/learn/l8.webp)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

Where is the highest point of your walk today? On a hilltop, or simply at the start or the end. You only have to compare a few places.


**🤔 Think**

1. A continuous function on $[a,b]$ always has a highest and a lowest value.
2. Inside it can only be at a critical point.
3. So: list $f(a)$, $f(b)$ and all critical values. Take the largest and the smallest. No test needed!
4. Open interval or whole $\mathbb R$: look at the limits. Maybe the value is never reached.

**⭐ Result**

$$\boxed{\max f=\text{largest of }f(a),\ f(b),\ f(\text{critical points})}$$

**🔍 Test it**

$x^3-3x$ on $[-2,3]$: $-2,\ 2,\ -2,\ 18$. Largest $18$ at the end, not the hilltop $2$. Correct.

**⚠️ A common wrong idea**

Stopping at the local maximum. The ends win surprisingly often.

</details>

### ✏️ Now you

![Now you: lesson 8](./assets/learn/l8-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 8](./assets/learn/l8-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Has $f(x)=x$ a largest value on the open interval $(0,1)$?

*Answer:* No. It comes near $1$, but never reaches it.

**Step 1 (easy).** Largest and smallest value of $x^2-4x$ on $[0,5]$?

*Answer:* $0,\ -4,\ 5$: $\mathbf5$ and $\mathbf{-4}$.

**Step 2 (medium).** $x+\frac4x$ on $[1,8]$?

*Answer:* $f(1)=5$, $f(2)=4$, $f(8)=8.5$: $\mathbf{8.5}$ and $\mathbf4$.

**Step 3 (hard).** $|x^2-2x|$ on $[0,3]$?

*Answer:* $f(0)=0$, $f(1)=1$, $f(2)=0$, $f(3)=3$: $\mathbf3$ and $\mathbf0$.

</details>

🎯 **More of this kind:** [B13](./02-solved-numericals.md#b13--on-an-interval) · [P11](./03-practice.md#p11--interval) · [P23](./03-practice.md#p23--sine-on-an-interval) · [P35](./03-practice.md#p35--tangent-segment) · [M7](./02-solved-numericals.md#m7--corner-on-the-interval)

---

<a id="l9"></a>
## 9. The best shape

![9. The best shape](./assets/learn/l9.webp)

🎬 **Moving picture.** The same fence, always 40 m. The square has the largest area.

![Moving picture: fence](./assets/anim/fence.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

$40$ m of fence for your garden. Long and thin: nearly no area. Somewhere between lies the best shape.


**🤔 Think**

1. Draw it. Give names: $x$, $y$.
2. Write what shall be largest: $A=xy$.
3. Two variables are one too many. The fence helps: $2x+2y=40$, $y=20-x$.
4. $A(x)=x(20-x)$ with $0\lt x\lt20$. Now $A'=20-2x=0$: $x=10$.
5. Test it, and answer in words: a square of $10$ m.
6. Always look at the ends of the domain.

**⭐ Result**

$$\boxed{\text{quantity}\to\text{one variable}\to f'=0\to\text{test and ends}}$$

**🔍 Test it**

$x=9$: $99$. $x=10$: $100$. $x=11$: $99$. Correct.

**⚠️ A common wrong idea**

Coaching notes, box from $12\times8$ cm: they factorise wrongly and get $x=\frac43$. Always put the result back: $3\cdot\frac{16}9-20\cdot\frac43+24=2.67$, not $0$. Right is $x=1.57$ cm.

</details>

### ✏️ Now you

![Now you: lesson 9](./assets/learn/l9-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 9](./assets/learn/l9-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Why does nobody ask for the **smallest** area with $40$ m of fence?

*Answer:* It gets as near to $0$ as you like, but no rectangle has it.

**Step 1 (easy).** Two positive numbers with product $36$. Smallest sum?

*Answer:* $x+\frac{36}x$: $x=6$: $\mathbf{12}$.

**Step 2 (medium).** An open box with square base holds $32$ L. Smallest surface?

*Answer:* $S=x^2+\frac{128}x$ (dm): $x^3=64$, $x=4$, $h=2$: $\mathbf{48\ dm^2}$.

**Step 3 (hard).** A cone has slant height $s$. Which height gives the largest volume?

*Answer:* $V=\frac\pi3(s^2-h^2)h$: $s^2=3h^2$: $\mathbf{h=\frac s{\sqrt3}}$.

</details>

🎯 **More of this kind:** [B14](./02-solved-numericals.md#b14--sum-fixed) · [P12](./03-practice.md#p12--fence-at-a-wall) · [P13](./03-practice.md#p13--two-numbers) · [P24](./03-practice.md#p24--box) · [P25](./03-practice.md#p25--cylinder-in-a-ball) · [P36](./03-practice.md#p36--cone-with-least-volume) · [P37](./03-practice.md#p37--way-over-the-river) · [P43](./03-practice.md#p43--tin) · [M8](./02-solved-numericals.md#m8--window) · [M9](./02-solved-numericals.md#m9--cone-in-a-ball) · [A5](./02-solved-numericals.md#a5--largest-rectangle-under-a-curve) · [A6](./02-solved-numericals.md#a6--two-pieces-of-wire)

---

<a id="l10"></a>
## 10. How many solutions?

![10. How many solutions?](./assets/learn/l10.webp)

🎬 **Moving picture.** The line moves up. The number of cuts jumps at the valley and at the top.

![Moving picture: level](./assets/anim/level.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

How often does a flat water surface touch the mountains in the picture? It depends on the water level. The level is $k$, the mountains are the graph.


**🤔 Think**

1. Equation with a parameter: bring $k$ alone to one side: $f(x)=k$.
2. Find the tops, the valleys and what happens far left and right.
3. Draw a rough graph. Move the line $y=k$.
4. The number of roots changes only at the heights of tops, valleys and asymptotes.
5. On a piece where $f$ is monotone there is at most one root.

**⭐ Result**

$$\boxed{\text{roots of }f(x)=k\ =\ \text{cuts of the graph with the line }y=k}$$

**🔍 Test it**

$x^3-3x=0$: $k=0$ lies between $-2$ and $2$: three roots: $0,\pm\sqrt3$. Correct.

**⚠️ A common wrong idea**

"Degree $3$, so three roots." Only complex numbers make three sure. Real: one, two or three.

</details>

### ✏️ Now you

![Now you: lesson 10](./assets/learn/l10-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 10](./assets/learn/l10-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** How many roots has $e^x=-1$?

*Answer:* None: the graph lies above the axis.

**Step 1 (easy).** $x^2-4x=k$: for which $k$ two roots?

*Answer:* Valley $-4$: $\mathbf{k\gt-4}$.

**Step 2 (medium).** $x^3-12x+k=0$: three different roots for?

*Answer:* Extreme values of $x^3-12x$: $\pm16$: $\mathbf{-16\lt k\lt16}$.

**Step 3 (hard).** $x^2e^{-x}=k$: number of roots for $k\gt0$?

*Answer:* Top $\frac4{e^2}$ at $2$, valley $0$ at $0$; far left $\infty$, far right $0$. $\mathbf{0\lt k\lt\frac4{e^2}}$**: three;** $\mathbf{k=\frac4{e^2}}$**: two; larger: one.**

</details>

🎯 **More of this kind:** [M10](./02-solved-numericals.md#m10--count-the-roots) · [P27](./03-practice.md#p27--cubic-roots) · [P39](./03-practice.md#p39--roots-with-logarithm) · [A7](./02-solved-numericals.md#a7--exponential-and-line)

---

<a id="l11"></a>
## 11. Inequalities, and conditions for a parameter

![11. Inequalities, and conditions for a parameter](./assets/learn/l11.webp)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

Two runners start together. One is always faster. So he is ahead all the time. That is a complete proof!


**🤔 Think**

1. To show $f\gt g$ for $x\gt a$: look at the lead $h=f-g$.
2. Start: $h(a)\ge0$. Faster: $h'\gt0$. Then $h\gt0$ for ever.
3. $h'$ has no clear sign? Do the same with $h'$ itself.
4. "Rising for all $x$" with a parameter: $f'\ge0$ for all $x$.
5. $f'$ quadratic: opens upwards and $D\le0$.
6. Only on an interval: parameter alone on one side, then the worst $x$ decides.

**⭐ Result**

$$\boxed{h(a)\ge0,\ h'\gt0\ \Rightarrow\ h\gt0\qquad f'=Ax^2+Bx+C\ge0:\ A\gt0,\ D\le0}$$

**🔍 Test it**

$e^x\gt1+x$: $h(0)=0$, $h'=e^x-1\gt0$. At $x=1$: $2.718\gt2$. Correct.

**⚠️ A common wrong idea**

"$D\lt0$" for rising. $D=0$ is allowed: $x^3$ rises although $f'(0)=0$.

</details>

### ✏️ Now you

![Now you: lesson 11](./assets/learn/l11-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 11](./assets/learn/l11-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** $h'\gt0$, but $h(a)=-5$. Is $h\gt0$?

*Answer:* Not at once. He starts behind and must first catch up.

**Step 1 (easy).** Show $x\gt\sin x$ for $x\gt0$.

*Answer:* $h=x-\sin x$, $h(0)=0$, $h'=1-\cos x\ge0$, zero only at single points. **Done.**

**Step 2 (medium).** $x^3+3x^2+ax$ rising on $\mathbb R$: $a$?

*Answer:* $3x^2+6x+a$: $36-12a\le0$: $\mathbf{a\ge3}$.

**Step 3 (hard).** $f(x)=x^3-ax$ rising for all $x\gt1$: $a$?

*Answer:* $a\le3x^2$ for all $x\gt1$: $\mathbf{a\le3}$.

</details>

🎯 **More of this kind:** [M11](./02-solved-numericals.md#m11--logarithm-below-a-line) · [M12](./02-solved-numericals.md#m12--rising-everywhere) · [P28](./03-practice.md#p28--tangent-bound) · [P29](./03-practice.md#p29--no-extremum) · [P40](./03-practice.md#p40--between-sine-and-line) · [P41](./03-practice.md#p41--maximum-before-minimum) · [A8](./02-solved-numericals.md#a8--rising-on-a-piece) · [A9](./02-solved-numericals.md#a9--which-is-larger) · [A10](./02-solved-numericals.md#a10--extremum-in-a-given-place)

---

<a id="l12"></a>
## 12. The nearest point

![12. The nearest point](./assets/learn/l12.webp)

🎬 **Moving picture.** The distance is smallest when the connection meets the curve at a right angle.

![Moving picture: near](./assets/anim/near.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

You stand in a field and want to reach the road on the shortest way. You walk straight at it, at a right angle. For a curved road it is the same at the point where you arrive.


**🤔 Think**

1. A point of the curve is $(t,f(t))$. Distance to $P(a,b)$: $D=(t-a)^2+(f(t)-b)^2$. The square is enough.
2. $D'=0$: $(t-a)+(f(t)-b)f'(t)=0$.
3. This says: slope of the connection times slope of the tangent $=-1$. Right angle!
4. Line and curve: find the tangent parallel to the line, then distance point to line.

**⭐ Result**

$$\boxed{(t-a)+(f(t)-b)\thinspace f'(t)=0}$$

**🔍 Test it**

Circle and its centre: every connection stands at right angles, all distances are equal. Correct.

**⚠️ A common wrong idea**

Taking the point straight below $P$. That is the shortest **vertical** way only.

</details>

### ✏️ Now you

![Now you: lesson 12](./assets/learn/l12-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 12](./assets/learn/l12-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Why may we use the square of the distance?

*Answer:* Squares of positive numbers have the same order.

**Step 1 (easy).** Which point of $y=x$ is nearest to $(4,0)$?

*Answer:* $(t-4)+t=0$: $\mathbf{(2,2)}$.

**Step 2 (medium).** Shortest distance from $y=x^2$ to $y=x-1$?

*Answer:* $2t=1$: $\left(\frac12,\frac14\right)$: $\frac{|\frac12-\frac14-1|}{\sqrt2}=\mathbf{\frac{3\sqrt2}8}$.

**Step 3 (hard).** Which points of $y=x^2$ are nearest to $(0,2)$?

*Answer:* $t+(t^2-2)2t=0$: $t=0$ or $t^2=\frac32$. $D(0)=4$, $D=\frac32+\frac14=\frac74$: $\mathbf{\left(\pm\sqrt{\tfrac32},\tfrac32\right)}$.

</details>

🎯 **More of this kind:** [M13](./02-solved-numericals.md#m13--nearest-point) · [A11](./02-solved-numericals.md#a11--line-and-parabola) · [P42](./03-practice.md#p42--from-a-point-to-a-line-like-curve)

---

<a id="l13"></a>
## 13. Clever tools: means, Rolle, Lagrange, sketch

![13. Clever tools: means, Rolle, Lagrange, sketch](./assets/learn/l13.webp)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

You drive $120$ km in $2$ hours. At some moment your speedometer showed **exactly** $60$ km/h. Nobody saw it, but it is certain.


**🤔 Think**

1. **Lagrange:** somewhere the slope is equal to the average slope.
2. **Rolle:** equal heights at both ends: somewhere the slope is $0$.
3. So between two zeros of $f$ lies a zero of $f'$. With $n$ zeros: at least $n-1$.
4. Hidden Rolle: $f'+f=0$ belongs to $e^xf$. $xf'+f=0$ belongs to $xf$.
5. **AM–GM:** for positive numbers $a+b\ge2\sqrt{ab}$. Faster than a derivative.
6. **Sketch:** domain, zeros, limits, $f'$, $f''$. Then draw.

**⭐ Result**

$$\boxed{f'(c)=\frac{f(b)-f(a)}{b-a}\qquad\frac{a+b}2\ge\sqrt{ab}}$$

**🔍 Test it**

$x^2$ on $[1,3]$: average slope $\frac{9-1}2=4$, $2c=4$, $c=2$. Between $1$ and $3$. Correct.

**⚠️ A common wrong idea**

Rolle for $|x|$ on $[-1,1]$: equal ends, but no level tangent. The corner destroys the condition.

</details>

### ✏️ Now you

![Now you: lesson 13](./assets/learn/l13-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 13](./assets/learn/l13-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** $f$ has $5$ real zeros. How many has $f'$ at least?

*Answer:* Four.

**Step 1 (easy).** Smallest value of $4x+\frac9x$ for $x\gt0$?

*Answer:* $2\sqrt{36}=\mathbf{12}$.

**Step 2 (medium).** $f(0)=2$, $f'(x)\le3$. How large can $f(4)$ be?

*Answer:* $2+3\cdot4=\mathbf{14}$.

**Step 3 (hard).** Show that $x^3+x-1=0$ has exactly one real root.

*Answer:* $f(0)=-1$, $f(1)=1$: at least one. $f'=3x^2+1\gt0$: at most one. **Exactly one.**

</details>

🎯 **More of this kind:** [M14](./02-solved-numericals.md#m14--fraction) · [M15](./02-solved-numericals.md#m15--between-two-zeros) · [P30](./03-practice.md#p30--sum-of-squares) · [P44](./03-practice.md#p44--bound-of-a-function) · [P45](./03-practice.md#p45--read-the-function) · [A12](./02-solved-numericals.md#a12--three-factors) · [A13](./02-solved-numericals.md#a13--largest-absolute-value) · [A14](./02-solved-numericals.md#a14--rolle-with-a-factor) · [A15](./02-solved-numericals.md#a15--read-a-curve)

---

**Next:** [Concepts for revision →](./01-concepts.md) · [Solved Numericals →](./02-solved-numericals.md)
