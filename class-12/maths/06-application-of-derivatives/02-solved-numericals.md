# Application of Derivatives — Solved Numericals

> **45 worked problems**: 🟢 Basic (15) · 🟡 Medium (15, JEE Main level) · 🔴 Advanced (15, two or three ideas in one problem).
> Cover the solution, try for 5 minutes (10 for Advanced), then read **Think first** before the steps.
> **Print it in colour:** [solved-numericals.pdf](./assets/solved-numericals.pdf)

> **Convention:** $\ln$ = natural logarithm. $\dot x=\frac{dx}{dt}$. "Rising" = strictly increasing. Critical point: inside the domain with $f'=0$ or $f'$ missing.

Related: [Concepts](./01-concepts.md) · [Practice Range](./03-practice.md) · [Deep Dive](./04-deep-dive.md) · [Formula Sheet](./05-formula-recap.md)

---

## 📑 Index

**🟢 Basic** — [B1](#b1) Circle grows · [B2](#b2) Stop and turn · [B3](#b3) Ladder · [B4](#b4) Balloon · [B5](#b5) Tangent · [B6](#b6) Parallel to a line · [B7](#b7) Two curves · [B8](#b8) Root without calculator · [B9](#b9) Rising and falling · [B10](#b10) Cubic · [B11](#b11) Local extrema · [B12](#b12) Second test silent · [B13](#b13) On an interval · [B14](#b14) Sum fixed · [B15](#b15) Inflection

**🟡 Medium** — [M1](#m1) Water in a cone · [M2](#m2) Shadow · [M3](#m3) Tangents from outside · [M4](#m4) Right angles · [M5](#m5) With a sine · [M6](#m6) Product with powers · [M7](#m7) Corner on the interval · [M8](#m8) Window · [M9](#m9) Cone in a ball · [M10](#m10) Count the roots · [M11](#m11) Logarithm below a line · [M12](#m12) Rising everywhere · [M13](#m13) Nearest point · [M14](#m14) Fraction · [M15](#m15) Between two zeros

**🔴 Advanced** — [A1](#a1) Angle that changes · [A2](#a2) Triangle with the axes · [A3](#a3) Touch and cut · [A4](#a4) Higher derivatives decide · [A5](#a5) Largest rectangle under a curve · [A6](#a6) Two pieces of wire · [A7](#a7) Exponential and line · [A8](#a8) Rising on a piece · [A9](#a9) Which is larger? · [A10](#a10) Extremum in a given place · [A11](#a11) Line and parabola · [A12](#a12) Three factors · [A13](#a13) Largest absolute value · [A14](#a14) Rolle with a factor · [A15](#a15) Read a curve

**⭐ My own** — [JEE Questions by Me](#jee-questions-by-me)

---

<a id="basic"></a>
## 🟢 Basic

<a id="b1"></a>
### B1 · Circle grows

![B1 Circle grows](./assets/cards/b1.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** The radius of a circle is $6$ cm and grows by $0.5$ cm/s. How fast does the area grow?

**Step 1.** $\dot A=2\pi r\dot r=2\pi\cdot6\cdot0.5$.

**✅ Answer.** $6\pi\ \mathrm{cm^2/s}$

</details>

---

<a id="b2"></a>
### B2 · Stop and turn

![B2 Stop and turn](./assets/cards/b2.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** $s=t^3-6t^2+9t$ (m, s). When does the body stand still, and how large is the acceleration then?

**Step 1.** $v=3(t-1)(t-3)$.

**Step 2.** $a=6t-12$.

**✅ Answer.** $t=1$ s: $-6$; $t=3$ s: $+6\ \mathrm{m/s^2}$

</details>

---

<a id="b3"></a>
### B3 · Ladder

![B3 Ladder](./assets/cards/b3.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** A $5$ m ladder leans on a wall. The foot slides away with $2$ m/s. How fast does the top fall, when the foot is $4$ m from the wall?

**Step 1.** $x\dot x+y\dot y=0$, $y=3$.

**Step 2.** $\dot y=-\dfrac{4\cdot2}3$.

**✅ Answer.** $\dfrac83$ m/s downwards

</details>

---

<a id="b4"></a>
### B4 · Balloon

![B4 Balloon](./assets/cards/b4.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** A ball-shaped balloon gets $900\ \mathrm{cm^3}$ gas per second. How fast does the radius grow at $r=15$ cm?

**Step 1.** $\dot V=4\pi r^2\dot r$: $\dot r=\dfrac{900}{900\pi}$.

**✅ Answer.** $\dfrac1\pi$ cm/s

</details>

---

<a id="b5"></a>
### B5 · Tangent

![B5 Tangent](./assets/cards/b5.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Find the tangent and the normal of $y=x^3$ at $(1,1)$.

**Step 1.** $m=3$.

**✅ Answer.** $y=3x-2$; $x+3y=4$

</details>

---

<a id="b6"></a>
### B6 · Parallel to a line

![B6 Parallel to a line](./assets/cards/b6.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** At which points of $y=\sqrt{4x-3}-1$ is the slope of the tangent $\dfrac23$?

**Step 1.** $\dfrac2{\sqrt{4x-3}}=\dfrac23$: $4x-3=9$.

**✅ Answer.** $(3,2)$

</details>

---

<a id="b7"></a>
### B7 · Two curves

![B7 Two curves](./assets/cards/b7.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** At which angle do $y=x^2$ and $x=y^2$ cut at $(1,1)$?

**Step 1.** Slopes $2$ and $\dfrac12$: $\tan\theta=\dfrac{3/2}{2}$.

**✅ Answer.** $\tan^{-1}\dfrac34$

</details>

---

<a id="b8"></a>
### B8 · Root without calculator

![B8 Root without calculator](./assets/cards/b8.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Estimate $\sqrt{25.3}$ with a tangent.

**Step 1.** $5+\dfrac{0.3}{2\cdot5}$.

**✅ Answer.** $5.03$

</details>

---

<a id="b9"></a>
### B9 · Rising and falling

![B9 Rising and falling](./assets/cards/b9.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Where is $f(x)=x^2-4x+6$ rising, where falling?

**Step 1.** $f'=2(x-2)$.

**✅ Answer.** falling for $x\lt2$, rising for $x\gt2$

</details>

---

<a id="b10"></a>
### B10 · Cubic

![B10 Cubic](./assets/cards/b10.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Find the intervals for $f(x)=4x^3-6x^2-72x+30$.

**Step 1.** $f'=12(x-3)(x+2)$.

**✅ Answer.** rising for $x\lt-2$ and $x\gt3$; falling on $(-2,3)$

</details>

---

<a id="b11"></a>
### B11 · Local extrema

![B11 Local extrema](./assets/cards/b11.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Find the local maximum and minimum of $f(x)=x^3-3x+3$.

**Step 1.** $f'=3(x-1)(x+1)$, $f''=6x$.

**✅ Answer.** maximum $5$ at $-1$, minimum $1$ at $1$

</details>

---

<a id="b12"></a>
### B12 · Second test silent

![B12 Second test silent](./assets/cards/b12.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** What happens at $x=0$ for $f(x)=x^4+2$? And at $x=0$ for $g(x)=x^5$?

**Step 1.** $f'=4x^3$: $-\to+$. $g'=5x^4$: no change.

**✅ Answer.** $f$: minimum $2$; $g$: neither

</details>

---

<a id="b13"></a>
### B13 · On an interval

![B13 On an interval](./assets/cards/b13.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Find the largest and the smallest value of $f(x)=2x^3-15x^2+36x+1$ on $[1,5]$.

**Step 1.** $f'=6(x-2)(x-3)$.

**Step 2.** $f(1)=24,\ f(2)=29,\ f(3)=28,\ f(5)=56$.

**✅ Answer.** $56$ and $24$

</details>

---

<a id="b14"></a>
### B14 · Sum fixed

![B14 Sum fixed](./assets/cards/b14.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Two positive numbers have the sum $15$. The sum of their squares shall be smallest.

**Step 1.** $S=x^2+(15-x)^2$, $S'=4x-30$.

**✅ Answer.** $7.5$ and $7.5$

</details>

---

<a id="b15"></a>
### B15 · Inflection

![B15 Inflection](./assets/cards/b15.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Find the point of inflection of $y=x^3-6x^2+5$.

**Step 1.** $y''=6x-12$ changes its sign at $2$.

**✅ Answer.** $(2,-11)$

</details>

---

<a id="medium"></a>
## 🟡 Medium (JEE Main level)

<a id="m1"></a>
### M1 · Water in a cone

![M1 Water in a cone](./assets/cards/m1.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Water runs with $5\ \mathrm{cm^3/s}$ into a cone (point down) with half angle $\tan^{-1}\frac12$. How fast does the level rise at a depth of $10$ cm?

> [!TIP]
> 🧭 **Think first.** $r=\dfrac h2$.

**Step 1.** $V=\dfrac{\pi h^3}{12}$, $\dot V=\dfrac{\pi h^2}4\dot h$.

**Step 2.** $5=25\pi\dot h$.

**✅ Answer.** $\dfrac1{5\pi}$ cm/s

> [!WARNING]
> **Trap.** Differentiating $\frac13\pi r^2h$ with constant $r$.

</details>

---

<a id="m2"></a>
### M2 · Shadow

![M2 Shadow](./assets/cards/m2.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** A man of $2$ m walks away from a $6$ m lamp post with $5$ km/h. How fast does his shadow get longer? How fast does its tip move?

> [!TIP]
> 🧭 **Think first.** Similar triangles: $\dfrac{x+s}6=\dfrac s2$.

**Step 1.** $x=2s$: $\dot s=\dfrac{\dot x}2$.

**Step 2.** Tip: $\dot x+\dot s$.

**✅ Answer.** $2.5$ km/h; $7.5$ km/h

> [!WARNING]
> **Trap.** Mixing up the shadow and its tip.

</details>

---

<a id="m3"></a>
### M3 · Tangents from outside

![M3 Tangents from outside](./assets/cards/m3.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Find the tangents of $y=x^2$ that pass through $(1,-3)$.

> [!TIP]
> 🧭 **Think first.** Point of contact $(t,t^2)$.

**Step 1.** $y=2tx-t^2$: $-3=2t-t^2$: $t=3,-1$.

**✅ Answer.** $y=6x-9$, $y=-2x-1$

> [!WARNING]
> **Trap.** Using the slope at $x=1$; the point is not on the curve.

</details>

---

<a id="m4"></a>
### M4 · Right angles

![M4 Right angles](./assets/cards/m4.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Show that $xy=2$ and $x^2-y^2=3$ cut at right angles.

> [!TIP]
> 🧭 **Think first.** Slopes at a common point.

**Step 1.** $xy=2$: $y'=-\dfrac yx$. $x^2-y^2=3$: $y'=\dfrac xy$.

**Step 2.** Product $-1$ at every common point, for example $(2,1)$.

**✅ Answer.** $m_1m_2=-1$

> [!WARNING]
> **Trap.** Taking the two slopes at different points.

</details>

---

<a id="m5"></a>
### M5 · With a sine

![M5 With a sine](./assets/cards/m5.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Where on $[0,2\pi]$ is $f(x)=\sin x+\cos x$ falling?

> [!TIP]
> 🧭 **Think first.** $f'=\cos x-\sin x$.

**Step 1.** $f'=\sqrt2\cos\left(x+\dfrac\pi4\right)\lt0$: $\dfrac\pi2\lt x+\dfrac\pi4\lt\dfrac{3\pi}2$.

**✅ Answer.** $\left(\dfrac\pi4,\dfrac{5\pi}4\right)$

> [!WARNING]
> **Trap.** Dividing by $\cos x$ without watching its sign.

</details>

---

<a id="m6"></a>
### M6 · Product with powers

![M6 Product with powers](./assets/cards/m6.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Find all local extrema of $f(x)=(x-1)^3(x+1)^2$.

> [!TIP]
> 🧭 **Think first.** Factor $f'$ completely.

**Step 1.** $f'=(x-1)^2(x+1)(5x+1)$.

**Step 2.** Signs: $+$ for $x\lt-1$, $-$ to $-\frac15$, then $+$, no change at $1$.

**✅ Answer.** maximum $0$ at $-1$; minimum $-\dfrac{3456}{3125}$ at $-\dfrac15$

> [!WARNING]
> **Trap.** Calling $x=1$ an extremum.

</details>

---

<a id="m7"></a>
### M7 · Corner on the interval

![M7 Corner on the interval](./assets/cards/m7.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Find the largest and smallest value of $f(x)=12x^{4/3}-6x^{1/3}$ on $[-1,1]$.

> [!TIP]
> 🧭 **Think first.** $f'$ is missing at $0$.

**Step 1.** $f'=16x^{1/3}-2x^{-2/3}=\dfrac{2(8x-1)}{x^{2/3}}$.

**Step 2.** $f(-1)=18,\ f(0)=0,\ f(\tfrac18)=-\tfrac94,\ f(1)=6$.

**✅ Answer.** $18$ and $-\dfrac94$

> [!WARNING]
> **Trap.** Forgetting the ends.

</details>

---

<a id="m8"></a>
### M8 · Window

![M8 Window](./assets/cards/m8.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** A window is a rectangle with a half circle on top. The perimeter is $10$ m. For which width does most light come in?

> [!TIP]
> 🧭 **Think first.** Radius $x$: perimeter $2x+2y+\pi x=10$.

**Step 1.** $A=2xy+\dfrac{\pi x^2}2=10x-2x^2-\dfrac{\pi x^2}2$.

**Step 2.** $A'=10-(4+\pi)x$.

**✅ Answer.** width $\dfrac{20}{\pi+4}$ m, height of the rectangle $\dfrac{10}{\pi+4}$ m

> [!WARNING]
> **Trap.** Counting the line between rectangle and half circle as perimeter.

</details>

---

<a id="m9"></a>
### M9 · Cone in a ball

![M9 Cone in a ball](./assets/cards/m9.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Find the height of the cone with the largest volume in a ball of radius $R$, and the share of the ball.

> [!TIP]
> 🧭 **Think first.** $h=R+x$, $r^2=R^2-x^2$.

**Step 1.** $V=\dfrac\pi3(R^2-x^2)(R+x)$, $V'=\dfrac\pi3(R+x)(R-3x)$.

**Step 2.** $x=\dfrac R3$: $V=\dfrac{32}{81}\pi R^3$.

**✅ Answer.** $\dfrac43R$; $\dfrac8{27}$

> [!WARNING]
> **Trap.** Taking $x=-R$: the cone has disappeared there.

</details>

---

<a id="m10"></a>
### M10 · Count the roots

![M10 Count the roots](./assets/cards/m10.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** For which $k$ has $x^3-3x+k=0$ three different real roots?

> [!TIP]
> 🧭 **Think first.** $k=3x-x^3$.

**Step 1.** $g=3x-x^3$: minimum $-2$ at $-1$, maximum $2$ at $1$.

**✅ Answer.** $-2\lt k\lt2$

> [!WARNING]
> **Trap.** Including $\pm2$: there are only two different roots.

</details>

---

<a id="m11"></a>
### M11 · Logarithm below a line

![M11 Logarithm below a line](./assets/cards/m11.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Prove for $x\gt0$: $\dfrac x{1+x}\lt\ln(1+x)\lt x$.

> [!TIP]
> 🧭 **Think first.** Two differences, both $0$ at $x=0$.

**Step 1.** $h=x-\ln(1+x)$: $h'=\dfrac x{1+x}\gt0$.

**Step 2.** $k=\ln(1+x)-\dfrac x{1+x}$: $k'=\dfrac x{(1+x)^2}\gt0$.

**✅ Answer.** both rise from $0$

> [!WARNING]
> **Trap.** Forgetting to test the start value.

</details>

---

<a id="m12"></a>
### M12 · Rising everywhere

![M12 Rising everywhere](./assets/cards/m12.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** For which $a$ is $f(x)=x^3+ax^2+3x+5$ rising on $\mathbb R$?

> [!TIP]
> 🧭 **Think first.** $f'=3x^2+2ax+3\ge0$.

**Step 1.** $D=4a^2-36\le0$.

**✅ Answer.** $-3\le a\le3$

> [!WARNING]
> **Trap.** Leaving out $a=\pm3$: there $f'=0$ at one single point only.

</details>

---

<a id="m13"></a>
### M13 · Nearest point

![M13 Nearest point](./assets/cards/m13.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Which point of $y^2=4x$ is nearest to $(2,-8)$?

> [!TIP]
> 🧭 **Think first.** $(t^2,2t)$.

**Step 1.** $D=(t^2-2)^2+(2t+8)^2$, $D'=4t(t^2-2)+4(2t+8)=4(t^3+8)$.

**✅ Answer.** $(4,-4)$

> [!WARNING]
> **Trap.** Working with the root instead of the square.

</details>

---

<a id="m14"></a>
### M14 · Fraction

![M14 Fraction](./assets/cards/m14.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Find the range of $f(x)=\dfrac{x}{x^2+x+4}$.

> [!TIP]
> 🧭 **Think first.** For $x\ne0$ divide by $x$.

**Step 1.** $f=\dfrac1{x+\frac4x+1}$; $x+\dfrac4x\ge4$ or $\le-4$.

**Step 2.** $x=2$: $\dfrac15$; $x=-2$: $-\dfrac13$.

**✅ Answer.** $\left[-\dfrac13,\dfrac15\right]$

> [!WARNING]
> **Trap.** Using AM–GM also for negative $x$.

</details>

---

<a id="m15"></a>
### M15 · Between two zeros

![M15 Between two zeros](./assets/cards/m15.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** $f(x)=(x-1)(x-2)(x-3)(x-4)$. How many real zeros has $f'$, and where?

> [!TIP]
> 🧭 **Think first.** Rolle, three times.

**Step 1.** One in each of $(1,2),(2,3),(3,4)$; degree $3$: not more.

**✅ Answer.** exactly three

> [!WARNING]
> **Trap.** Multiplying out and guessing.

</details>

---

<a id="advanced"></a>
## 🔴 Advanced (JEE Advanced pattern)

<a id="a1"></a>
### A1 · Angle that changes

![A1 Angle that changes](./assets/cards/a1.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** *(Numerical)* A kite is $40$ m high and flies horizontally away with $5$ m/s. The string is straight, $50$ m long at this moment. How fast does the string get longer, and how fast does its angle with the ground fall (rad/s)?

> [!TIP]
> 🧭 **Think first.** $x=30$; $\tan\theta=\dfrac{40}x$.

**Step 1.** $L^2=x^2+40^2$: $\dot L=\dfrac{30\cdot5}{50}$.

**Step 2.** $\sec^2\theta\thinspace \dot\theta=-\dfrac{40}{x^2}\dot x$, $\sec^2\theta=\dfrac{25}{9}$: $\dot\theta=-\dfrac{40\cdot5}{900}\cdot\dfrac9{25}$.

**✅ Answer.** $3$ m/s; $0.08$ rad/s

> [!WARNING]
> **Trap.** Using degrees.

</details>

---

<a id="a2"></a>
### A2 · Triangle with the axes

![A2 Triangle with the axes](./assets/cards/a2.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** *(Numerical)* The tangent of $xy=c^2$ at any point makes a triangle with the axes. Find its area. Where does the point of contact divide the segment?

> [!TIP]
> 🧭 **Think first.** Contact $\left(ct,\frac ct\right)$.

**Step 1.** Tangent: $x+t^2y=2ct$. Axes: $2ct$, $\dfrac{2c}t$.

**✅ Answer.** $2c^2$ for every point; in the middle

> [!WARNING]
> **Trap.** Forgetting $\frac12$.

</details>

---

<a id="a3"></a>
### A3 · Touch and cut

![A3 Touch and cut](./assets/cards/a3.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** *(Numerical)* $y=ax^2+bx+c$ passes through $(-1,0)$ and has the tangent $y=x$ at $(1,1)$. Find $a,b,c$.

> [!TIP]
> 🧭 **Think first.** Three conditions.

**Step 1.** $a-b+c=0$, $a+b+c=1$, $2a+b=1$.

**Step 2.** $b=\dfrac12$, $a=\dfrac14$, $c=\dfrac14$.

**✅ Answer.** $\dfrac14,\dfrac12,\dfrac14$

> [!WARNING]
> **Trap.** Forgetting that $(1,1)$ lies on the curve.

</details>

---

<a id="a4"></a>
### A4 · Higher derivatives decide

![A4 Higher derivatives decide](./assets/cards/a4.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** *(One or more correct)* $f(x)=x^4-4x^3+16x$. (A) $x=2$ is a critical point without extremum (B) $f$ has a minimum at $-1$ (C) $f$ has two points of inflection (D) the smallest value is $-11$.

> [!TIP]
> 🧭 **Think first.** $f'=4x^3-12x^2+16$.

**Step 1.** $f'=4(x-2)^2(x+1)$: $-\to+$ at $-1$, no change at $2$.

**Step 2.** $f''=12x(x-2)$ changes at $0$ and $2$. $f(-1)=1+4-16=-11$.

**✅ Answer.** **A, B, C, D**

> [!WARNING]
> **Trap.** Calling $x=2$ a minimum because $f'(2)=0$.

</details>

---

<a id="a5"></a>
### A5 · Largest rectangle under a curve

![A5 Largest rectangle under a curve](./assets/cards/a5.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** *(Numerical)* A rectangle stands on the $x$-axis, its upper corners are on $y=12-x^2$. Find the largest area.

> [!TIP]
> 🧭 **Think first.** $A=2x(12-x^2)$.

**Step 1.** $A'=24-6x^2$: $x=2$.

**✅ Answer.** $32$

> [!WARNING]
> **Trap.** Answering $16$: only the half.

</details>

---

<a id="a6"></a>
### A6 · Two pieces of wire

![A6 Two pieces of wire](./assets/cards/a6.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** *(Numerical)* A wire of $28$ m is cut. One piece becomes a square, the other a circle. Find the length for the circle, so that the sum of the areas is smallest. When is it largest?

> [!TIP]
> 🧭 **Think first.** Circle length $x$: $A=\dfrac{x^2}{4\pi}+\dfrac{(28-x)^2}{16}$.

**Step 1.** $\dfrac x{2\pi}=\dfrac{28-x}8$: $x=\dfrac{28\pi}{\pi+4}$.

**Step 2.** The graph opens upwards: the largest value is at an end.

**✅ Answer.** $\dfrac{28\pi}{\pi+4}\approx12.3$ m; largest: everything into the circle

> [!WARNING]
> **Trap.** Saying that the critical point gives the maximum.

</details>

---

<a id="a7"></a>
### A7 · Exponential and line

![A7 Exponential and line](./assets/cards/a7.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** *(Numerical)* For which $k\gt0$ has $e^x=kx$ (a) no (b) one (c) two solutions?

> [!TIP]
> 🧭 **Think first.** $k=\dfrac{e^x}x$ for $x\gt0$.

**Step 1.** $g'=\dfrac{e^x(x-1)}{x^2}$: minimum $e$ at $1$; $g\to\infty$ at both ends.

**✅ Answer.** (a) $0\lt k\lt e$ (b) $k=e$ (c) $k\gt e$

> [!WARNING]
> **Trap.** Thinking that a line and $e^x$ always meet.

</details>

---

<a id="a8"></a>
### A8 · Rising on a piece

![A8 Rising on a piece](./assets/cards/a8.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** *(Numerical)* Find the smallest $a$ for which $f(x)=x^2+ax+1$ is rising on $[1,2]$. And the set of $a$ for which $g(x)=\sin x-ax$ is falling on $\mathbb R$.

> [!TIP]
> 🧭 **Think first.** Bring $a$ to one side.

**Step 1.** $2x+a\ge0$ on $[1,2]$: $a\ge-2$.

**Step 2.** $\cos x-a\le0$ for all $x$: $a\ge1$.

**✅ Answer.** $-2$; $a\ge1$

> [!WARNING]
> **Trap.** $a\ge-2x$ must hold for the **worst** $x$, that is $x=1$.

</details>

---

<a id="a9"></a>
### A9 · Which is larger?

![A9 Which is larger?](./assets/cards/a9.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Decide without a calculator: $e^\pi$ or $\pi^e$; $2024^{2025}$ or $2025^{2024}$.

> [!TIP]
> 🧭 **Think first.** $\dfrac{\ln x}x$ falls for $x\gt e$.

**Step 1.** $\dfrac{\ln e}e\gt\dfrac{\ln\pi}\pi$: $\pi\gt e\ln\pi$.

**Step 2.** $\dfrac{\ln2024}{2024}\gt\dfrac{\ln2025}{2025}$.

**✅ Answer.** $e^\pi\gt\pi^e$; $2024^{2025}\gt2025^{2024}$

> [!WARNING]
> **Trap.** Comparing only the bases.

</details>

---

<a id="a10"></a>
### A10 · Extremum in a given place

![A10 Extremum in a given place](./assets/cards/a10.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** *(Numerical)* $f(x)=x^3-3(a-2)x^2+3ax+7$ is rising on $(0,1]$ and falling on $[1,5)$. Solve $\dfrac{f(x)-14}{(x-1)^2}=0$.

> [!TIP]
> 🧭 **Think first.** $f'(1)=0$.

**Step 1.** $3-6(a-2)+3a=0$: $a=5$.

**Step 2.** $f=x^3-9x^2+15x+7$; $f-14=(x-1)^2(x-7)$.

**✅ Answer.** $x=7$

> [!WARNING]
> **Trap.** Forgetting to test: $f'=3(x-1)(x-5)$ fits.

</details>

---

<a id="a11"></a>
### A11 · Line and parabola

![A11 Line and parabola](./assets/cards/a11.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** *(Numerical)* Find the shortest distance between $y=x^2+1$ and $x=y^2+1$.

> [!TIP]
> 🧭 **Think first.** Mirror pictures at $y=x$: tangents of slope $1$.

**Step 1.** $y=x^2+1$: slope $1$ at $\left(\frac12,\frac54\right)$. Mirror point $\left(\frac54,\frac12\right)$.

**Step 2.** $\sqrt2\cdot\dfrac34$.

**✅ Answer.** $\dfrac{3\sqrt2}4\approx1.06$

> [!WARNING]
> **Trap.** Taking the tops of the parabolas.

</details>

---

<a id="a12"></a>
### A12 · Three factors

![A12 Three factors](./assets/cards/a12.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** *(Numerical)* $x,y,z\gt0$ and $x+y+z=12$. Find the largest value of $x\thinspace y^2z^3$.

> [!TIP]
> 🧭 **Think first.** $\dfrac x1=\dfrac y2=\dfrac z3$.

**Step 1.** $x=2,\ y=4,\ z=6$: $2\cdot16\cdot216$.

**✅ Answer.** $6912$

> [!WARNING]
> **Trap.** Taking all equal: $4\cdot16\cdot64=4096$.

</details>

---

<a id="a13"></a>
### A13 · Largest absolute value

![A13 Largest absolute value](./assets/cards/a13.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** *(Numerical)* $M(a)$ is the largest value of $|x^2-a|$ on $[-1,1]$. Find the smallest possible $M(a)$.

> [!TIP]
> 🧭 **Think first.** $x^2$ runs through $[0,1]$: $M=\max(|a|,|1-a|)$.

**Step 1.** Smallest for $a=\frac12$.

**✅ Answer.** $\dfrac12$

> [!WARNING]
> **Trap.** Setting only $f'=0$.

</details>

---

<a id="a14"></a>
### A14 · Rolle with a factor

![A14 Rolle with a factor](./assets/cards/a14.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** *(One or more correct)* $f$ is differentiable on $\mathbb R$, $f(0)=f(1)=0$. Then there is always a $c$ in $(0,1)$ with (A) $f'(c)=0$ (B) $f'(c)=f(c)$ (C) $f'(c)+f(c)=0$ (D) $cf'(c)+f(c)=0$.

> [!TIP]
> 🧭 **Think first.** Rolle for $f$, $fe^{-x}$, $fe^x$, $xf$.

**Step 1.** All four helpers are $0$ at both ends.

**✅ Answer.** **A, B, C, D**

> [!WARNING]
> **Trap.** Believing that each case needs a special $f$.

</details>

---

<a id="a15"></a>
### A15 · Read a curve

![A15 Read a curve](./assets/cards/a15.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** *(One or more correct)* $f(x)=xe^{-x}$. (A) largest value $\dfrac1e$ (B) $f(x)=k$ has two roots for $0\lt k\lt\dfrac1e$ (C) inflection at $x=2$ (D) $f$ is falling on $(0,\infty)$.

> [!TIP]
> 🧭 **Think first.** $f'=(1-x)e^{-x}$, $f''=(x-2)e^{-x}$.

**Step 1.** Rising to $1$, then falling to $0$, but never reaching it.

**Step 2.** D: on $(0,1)$ it rises.

**✅ Answer.** **A, B, C**

> [!WARNING]
> **Trap.** Forgetting the limit $0$ for $x\to\infty$ in B.

</details>

---

<a id="jee-questions-by-me"></a>
## ⭐ JEE Questions by Me

> **How to use this section.** Paste your own problems here (from coaching sheets, PYQs, test
> series). I'll add a full **🧭 Strategy + step-by-step solution** in the same style, and tag each
> with its difficulty and sub-topic.

> [!NOTE]
> _No questions added yet._ Drop a problem in `notes/my-pages/` (photo) or paste the text, and it will
> be solved and logged here with the date.

<!--
TEMPLATE for each entry — copy below when adding one:

### Q1 · <short title> · <🟢/🟡/🔴> · <sub-topic>
> ❓ **Question.** <your question text, added YYYY-MM-DD>

> [!TIP]
> 🧭 **Strategy.** <how to approach>

**Steps.**
1. ...

**✅ Answer.** <boxed result>
-->

---

**Next:** [Practice Range →](./03-practice.md) · [Formula Sheet →](./05-formula-recap.md)
