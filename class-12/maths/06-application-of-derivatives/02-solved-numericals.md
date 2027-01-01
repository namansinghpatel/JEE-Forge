# Application of Derivatives — Solved Numericals

> **45 worked problems**: 🟢 Basic (15) · 🟡 Medium (15, JEE Main level) · 🔴 Advanced (15, two or three ideas in one problem).
> Each problem has three parts: the **question**, the **🧭 Strategy** and the **✅ Solution**. Try 5 minutes alone (10 for Advanced). Stuck? Open the Strategy. The answer is not inside.
> **The help gets smaller on purpose:** Basic shows which idea and why, Medium gives a short strategy, Advanced A1 to A10 the full strategy. In **A11 to A15 you get one hint** and build the strategy yourself, as in the exam.
> **Print it in colour:** [solved-numericals.pdf](./assets/solved-numericals.pdf)

> **Convention:** $\ln$ = natural logarithm. $\dot x=\frac{dx}{dt}$. "Rising" = strictly increasing. Critical point: inside the domain with $f'=0$ or $f'$ missing.

Related: [Concepts](./01-concepts.md) · [Practice Range](./03-practice.md) · [Deep Dive](./04-deep-dive.md) · [Formula Sheet](./05-formula-recap.md) · [🎓 IIT-JEE Zone](./06-iit-jee.md)

---

## 📑 Index

**🟢 Basic** — [B1](#b1) Circle grows · [B2](#b2) Stop and turn · [B3](#b3) Ladder · [B4](#b4) Balloon · [B5](#b5) Tangent · [B6](#b6) Parallel to a line · [B7](#b7) Two curves · [B8](#b8) Root without calculator · [B9](#b9) Rising and falling · [B10](#b10) Cubic · [B11](#b11) Local extrema · [B12](#b12) Second test silent · [B13](#b13) On an interval · [B14](#b14) Sum fixed · [B15](#b15) Inflection

**🟡 Medium** — [M1](#m1) Water in a cone · [M2](#m2) Shadow · [M3](#m3) Tangents from outside · [M4](#m4) Right angles · [M5](#m5) With a sine · [M6](#m6) Product with powers · [M7](#m7) Corner on the interval · [M8](#m8) Window · [M9](#m9) Cone in a ball · [M10](#m10) Count the roots · [M11](#m11) Logarithm below a line · [M12](#m12) Rising everywhere · [M13](#m13) Nearest point · [M14](#m14) Fraction · [M15](#m15) Between two zeros

**🔴 Advanced** — [A1](#a1) Angle that changes · [A2](#a2) Triangle with the axes · [A3](#a3) Touch and cut · [A4](#a4) Higher derivatives decide · [A5](#a5) Largest rectangle under a curve · [A6](#a6) Two pieces of wire · [A7](#a7) Exponential and line · [A8](#a8) Rising on a piece · [A9](#a9) Which is larger? · [A10](#a10) Extremum in a given place · [A11](#a11) Line and parabola · [A12](#a12) Three factors · [A13](#a13) Largest absolute value · [A14](#a14) Rolle with a factor · [A15](#a15) Read a curve

**🎓 Real exam questions** — [IIT-JEE Zone: JEE Main and JEE Advanced](./06-iit-jee.md)

**⭐ My own** — [JEE Questions by Me](./06-iit-jee.md#jee-questions-by-me)

---

<a id="basic"></a>
## 🟢 Basic

<a id="b1"></a>
### B1 · Circle grows

![B1 Circle grows](./assets/cards/b1.webp)

<details><summary>📝 Question as text</summary>

The radius of a circle is $6$ cm and grows by $0.5$ cm/s. How fast does the area grow?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B1 how to think](./assets/cards/b1-think.webp)

**1. What do the words tell me?**

- "grows by ... per second" → derive by time

**2. Which idea, and why?** $A$ depends on $r$, $r$ on $t$.

📖 **Not clear yet? Read:** [Lesson 1: How fast does it grow?](./00-learn.md#l1)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B1 solution](./assets/cards/b1-solution.webp)

**Step 1.** $\dot A=2\pi r\dot r=2\pi\cdot6\cdot0.5$.

**✅ Answer.** $6\pi\ \mathrm{cm^2/s}$

**🔍 Does it make sense?** $2\cdot6\cdot0.5=6$. ✓

</details>

---

<a id="b2"></a>
### B2 · Stop and turn

![B2 Stop and turn](./assets/cards/b2.webp)

<details><summary>📝 Question as text</summary>

$s=t^3-6t^2+9t$ (m, s). When does the body stand still, and how large is the acceleration then?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B2 how to think](./assets/cards/b2-think.webp)

**1. What do the words tell me?**

- "stands still" → $v=0$

**2. Which idea, and why?** Then the acceleration at these times.

📖 **Not clear yet? Read:** [Lesson 1: How fast does it grow?](./00-learn.md#l1)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B2 solution](./assets/cards/b2-solution.webp)

**Step 1.** $v=3(t-1)(t-3)$.

**Step 2.** $a=6t-12$.

**✅ Answer.** $t=1$ s: $-6$; $t=3$ s: $+6\ \mathrm{m/s^2}$

**🔍 Does it make sense?** $6-12=-6$, $18-12=6$. ✓

</details>

---

<a id="b3"></a>
### B3 · Ladder

![B3 Ladder](./assets/cards/b3.webp)

<details><summary>📝 Question as text</summary>

A $5$ m ladder leans on a wall. The foot slides away with $2$ m/s. How fast does the top fall, when the foot is $4$ m from the wall?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B3 how to think](./assets/cards/b3-think.webp)

**1. What do the words tell me?**

- ladder → $x^2+y^2=25$

**2. Which idea, and why?** The length stays, both ends move.

📖 **Not clear yet? Read:** [Lesson 2: One equation, two speeds](./00-learn.md#l2)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B3 solution](./assets/cards/b3-solution.webp)

**Step 1.** $x\dot x+y\dot y=0$, $y=3$.

**Step 2.** $\dot y=-\dfrac{4\cdot2}3$.

**✅ Answer.** $\dfrac83$ m/s downwards

**🔍 Does it make sense?** $4\cdot2=3\cdot\dfrac83$. ✓

</details>

---

<a id="b4"></a>
### B4 · Balloon

![B4 Balloon](./assets/cards/b4.webp)

<details><summary>📝 Question as text</summary>

A ball-shaped balloon gets $900\ \mathrm{cm^3}$ gas per second. How fast does the radius grow at $r=15$ cm?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B4 how to think](./assets/cards/b4-think.webp)

**1. What do the words tell me?**

- $\dot V$ given, $\dot r$ asked → derive the volume

**2. Which idea, and why?** $\dot V=$ surface times $\dot r$.

📖 **Not clear yet? Read:** [Lesson 1: How fast does it grow?](./00-learn.md#l1)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B4 solution](./assets/cards/b4-solution.webp)

**Step 1.** $\dot V=4\pi r^2\dot r$: $\dot r=\dfrac{900}{900\pi}$.

**✅ Answer.** $\dfrac1\pi$ cm/s

**🔍 Does it make sense?** $4\pi\cdot225=900\pi$. ✓

</details>

---

<a id="b5"></a>
### B5 · Tangent

![B5 Tangent](./assets/cards/b5.webp)

<details><summary>📝 Question as text</summary>

Find the tangent and the normal of $y=x^3$ at $(1,1)$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B5 how to think](./assets/cards/b5-think.webp)

**1. What do the words tell me?**

- tangent at a point → $f'(1)$

**2. Which idea, and why?** The normal has the slope $-\dfrac13$.

📖 **Not clear yet? Read:** [Lesson 3: Tangent and normal](./00-learn.md#l3)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B5 solution](./assets/cards/b5-solution.webp)

**Step 1.** $m=3$.

**✅ Answer.** $y=3x-2$; $x+3y=4$

**🔍 Does it make sense?** Both lines contain $(1,1)$. ✓

</details>

---

<a id="b6"></a>
### B6 · Parallel to a line

![B6 Parallel to a line](./assets/cards/b6.webp)

<details><summary>📝 Question as text</summary>

At which points of $y=\sqrt{4x-3}-1$ is the slope of the tangent $\dfrac23$?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B6 how to think](./assets/cards/b6-think.webp)

**1. What do the words tell me?**

- slope of the tangent given → $f'(x)=\dfrac23$

**2. Which idea, and why?** Then the point on the curve.

📖 **Not clear yet? Read:** [Lesson 3: Tangent and normal](./00-learn.md#l3)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B6 solution](./assets/cards/b6-solution.webp)

**Step 1.** $\dfrac2{\sqrt{4x-3}}=\dfrac23$: $4x-3=9$.

**✅ Answer.** $(3,2)$

**🔍 Does it make sense?** $x=3$: $\sqrt9-1=2$. ✓

</details>

---

<a id="b7"></a>
### B7 · Two curves

![B7 Two curves](./assets/cards/b7.webp)

<details><summary>📝 Question as text</summary>

At which angle do $y=x^2$ and $x=y^2$ cut at $(1,1)$?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B7 how to think](./assets/cards/b7-think.webp)

**1. What do the words tell me?**

- angle between curves → two slopes

**2. Which idea, and why?** Derive both at $(1,1)$.

📖 **Not clear yet? Read:** [Lesson 3: Tangent and normal](./00-learn.md#l3)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B7 solution](./assets/cards/b7-solution.webp)

**Step 1.** Slopes $2$ and $\dfrac12$: $\tan\theta=\dfrac{3/2}{2}$.

**✅ Answer.** $\tan^{-1}\dfrac34$

**🔍 Does it make sense?** $\dfrac{2-\frac12}{1+1}=\dfrac34$. ✓

</details>

---

<a id="b8"></a>
### B8 · Root without calculator

![B8 Root without calculator](./assets/cards/b8.webp)

<details><summary>📝 Question as text</summary>

Estimate $\sqrt{25.3}$ with a tangent.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B8 how to think](./assets/cards/b8-think.webp)

**1. What do the words tell me?**

- near $25$ → tangent at $25$

**2. Which idea, and why?** $f'=\dfrac1{2\sqrt x}=\dfrac1{10}$.

📖 **Not clear yet? Read:** [Lesson 4: Small steps: the tangent instead of the curve](./00-learn.md#l4)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B8 solution](./assets/cards/b8-solution.webp)

**Step 1.** $5+\dfrac{0.3}{2\cdot5}$.

**✅ Answer.** $5.03$

**🔍 Does it make sense?** $5.03^2=25.30$. ✓

</details>

---

<a id="b9"></a>
### B9 · Rising and falling

![B9 Rising and falling](./assets/cards/b9.webp)

<details><summary>📝 Question as text</summary>

Where is $f(x)=x^2-4x+6$ rising, where falling?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B9 how to think](./assets/cards/b9-think.webp)

**1. What do the words tell me?**

- rising, falling → sign of $f'$

**2. Which idea, and why?** The sign changes at $2$.

📖 **Not clear yet? Read:** [Lesson 5: Rising and falling](./00-learn.md#l5)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B9 solution](./assets/cards/b9-solution.webp)

**Step 1.** $f'=2(x-2)$.

**✅ Answer.** falling for $x\lt2$, rising for $x\gt2$

**🔍 Does it make sense?** $f(1)=3$, $f(2)=2$, $f(3)=3$. ✓

</details>

---

<a id="b10"></a>
### B10 · Cubic

![B10 Cubic](./assets/cards/b10.webp)

<details><summary>📝 Question as text</summary>

Find the intervals for $f(x)=4x^3-6x^2-72x+30$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B10 how to think](./assets/cards/b10-think.webp)

**1. What do the words tell me?**

- cubic → factor $f'$

**2. Which idea, and why?** Two zeros make three intervals.

📖 **Not clear yet? Read:** [Lesson 5: Rising and falling](./00-learn.md#l5)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B10 solution](./assets/cards/b10-solution.webp)

**Step 1.** $f'=12(x-3)(x+2)$.

**✅ Answer.** rising for $x\lt-2$ and $x\gt3$; falling on $(-2,3)$

**🔍 Does it make sense?** $x=0$: $12\cdot(-3)\cdot2\lt0$. ✓

</details>

---

<a id="b11"></a>
### B11 · Local extrema

![B11 Local extrema](./assets/cards/b11.webp)

<details><summary>📝 Question as text</summary>

Find the local maximum and minimum of $f(x)=x^3-3x+3$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B11 how to think](./assets/cards/b11-think.webp)

**1. What do the words tell me?**

- local extrema → $f'=0$, then $f''$

**2. Which idea, and why?** $f''$ has different signs at $\pm1$.

📖 **Not clear yet? Read:** [Lesson 6: Tops and valleys](./00-learn.md#l6)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B11 solution](./assets/cards/b11-solution.webp)

**Step 1.** $f'=3(x-1)(x+1)$, $f''=6x$.

**✅ Answer.** maximum $5$ at $-1$, minimum $1$ at $1$

**🔍 Does it make sense?** $-1+3+3=5$; $1-3+3=1$. ✓

</details>

---

<a id="b12"></a>
### B12 · Second test silent

![B12 Second test silent](./assets/cards/b12.webp)

<details><summary>📝 Question as text</summary>

What happens at $x=0$ for $f(x)=x^4+2$? And at $x=0$ for $g(x)=x^5$?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B12 how to think](./assets/cards/b12-think.webp)

**1. What do the words tell me?**

- $f''=0$ → first test

**2. Which idea, and why?** Only the change of sign decides.

📖 **Not clear yet? Read:** [Lesson 7: Bending: the second derivative](./00-learn.md#l7)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B12 solution](./assets/cards/b12-solution.webp)

**Step 1.** $f'=4x^3$: $-\to+$. $g'=5x^4$: no change.

**✅ Answer.** $f$: minimum $2$; $g$: neither

**🔍 Does it make sense?** $x^4\ge0$; $x^5$ goes through. ✓

</details>

---

<a id="b13"></a>
### B13 · On an interval

![B13 On an interval](./assets/cards/b13.webp)

<details><summary>📝 Question as text</summary>

Find the largest and the smallest value of $f(x)=2x^3-15x^2+36x+1$ on $[1,5]$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B13 how to think](./assets/cards/b13-think.webp)

**1. What do the words tell me?**

- closed interval → compare values

**2. Which idea, and why?** Inside points and both ends.

📖 **Not clear yet? Read:** [Lesson 8: The largest value on an interval](./00-learn.md#l8)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B13 solution](./assets/cards/b13-solution.webp)

**Step 1.** $f'=6(x-2)(x-3)$.

**Step 2.** $f(1)=24,\ f(2)=29,\ f(3)=28,\ f(5)=56$.

**✅ Answer.** $56$ and $24$

**🔍 Does it make sense?** $250-375+180+1=56$. ✓

**🩺 Where students slip.** Only the local extrema.

</details>

---

<a id="b14"></a>
### B14 · Sum fixed

![B14 Sum fixed](./assets/cards/b14.webp)

<details><summary>📝 Question as text</summary>

Two positive numbers have the sum $15$. The sum of their squares shall be smallest.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B14 how to think](./assets/cards/b14-think.webp)

**1. What do the words tell me?**

- sum fixed → one letter

**2. Which idea, and why?** The second number is $15-x$.

📖 **Not clear yet? Read:** [Lesson 9: The best shape](./00-learn.md#l9)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B14 solution](./assets/cards/b14-solution.webp)

**Step 1.** $S=x^2+(15-x)^2$, $S'=4x-30$.

**✅ Answer.** $7.5$ and $7.5$

**🔍 Does it make sense?** $56.25\cdot2=112.5\lt7^2+8^2=113$. ✓

</details>

---

<a id="b15"></a>
### B15 · Inflection

![B15 Inflection](./assets/cards/b15.webp)

<details><summary>📝 Question as text</summary>

Find the point of inflection of $y=x^3-6x^2+5$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B15 how to think](./assets/cards/b15-think.webp)

**1. What do the words tell me?**

- inflection → $y''=0$ with change

**2. Which idea, and why?** The bend changes there.

📖 **Not clear yet? Read:** [Lesson 7: Bending: the second derivative](./00-learn.md#l7)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B15 solution](./assets/cards/b15-solution.webp)

**Step 1.** $y''=6x-12$ changes its sign at $2$.

**✅ Answer.** $(2,-11)$

**🔍 Does it make sense?** $8-24+5=-11$. ✓

</details>

---

<a id="medium"></a>
## 🟡 Medium (JEE Main level)

<a id="m1"></a>
### M1 · Water in a cone

![M1 Water in a cone](./assets/cards/m1.webp)

<details><summary>📝 Question as text</summary>

Water runs with $5\ \mathrm{cm^3/s}$ into a cone (point down) with half angle $\tan^{-1}\frac12$. How fast does the level rise at a depth of $10$ cm?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M1 how to think](./assets/cards/m1-think.webp)

**1. What do the words tell me?**

- cone, level → $r$ and $h$ in a fixed ratio

**2. Which idea, and why?** Otherwise there are two unknown speeds.

**3. My strategy.** $V(h)$, derive, put in $h=10$.

📖 **Not clear yet? Read:** [Lesson 1: How fast does it grow?](./00-learn.md#l1)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M1 solution](./assets/cards/m1-solution.webp)

> **Key idea.** $r=\dfrac h2$.

**Step 1.** $V=\dfrac{\pi h^3}{12}$, $\dot V=\dfrac{\pi h^2}4\dot h$.

**Step 2.** $5=25\pi\dot h$.

**✅ Answer.** $\dfrac1{5\pi}$ cm/s

**🔍 Does it make sense?** $25\pi\cdot\dfrac1{5\pi}=5$. ✓

**🩺 Where students slip.** Differentiating $\frac13\pi r^2h$ with constant $r$.

</details>

---

<a id="m2"></a>
### M2 · Shadow

![M2 Shadow](./assets/cards/m2.webp)

<details><summary>📝 Question as text</summary>

A man of $2$ m walks away from a $6$ m lamp post with $5$ km/h. How fast does his shadow get longer? How fast does its tip move?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M2 how to think](./assets/cards/m2-think.webp)

**1. What do the words tell me?**

- lamp and man → similar triangles

**2. Which idea, and why?** Two lengths grow together.

**3. My strategy.** Relation of $x$ and $s$, derive, add for the tip.

📖 **Not clear yet? Read:** [Lesson 2: One equation, two speeds](./00-learn.md#l2)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M2 solution](./assets/cards/m2-solution.webp)

> **Key idea.** Similar triangles: $\dfrac{x+s}6=\dfrac s2$.

**Step 1.** $x=2s$: $\dot s=\dfrac{\dot x}2$.

**Step 2.** Tip: $\dot x+\dot s$.

**✅ Answer.** $2.5$ km/h; $7.5$ km/h

**🔍 Does it make sense?** $5+2.5=7.5$. ✓

**🩺 Where students slip.** Mixing up the shadow and its tip.

</details>

---

<a id="m3"></a>
### M3 · Tangents from outside

![M3 Tangents from outside](./assets/cards/m3.webp)

<details><summary>📝 Question as text</summary>

Find the tangents of $y=x^2$ that pass through $(1,-3)$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M3 how to think](./assets/cards/m3-think.webp)

**1. What do the words tell me?**

- point outside → unknown contact point

**2. Which idea, and why?** The slope belongs to the contact point.

**3. My strategy.** Tangent with $t$, put the point in, solve.

📖 **Not clear yet? Read:** [Lesson 3: Tangent and normal](./00-learn.md#l3)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M3 solution](./assets/cards/m3-solution.webp)

> **Key idea.** Point of contact $(t,t^2)$.

**Step 1.** The point $(1,-3)$ is not on the parabola. Contact point: $(t,t^2)$, slope $2t$.

**Step 2.** Tangent: $y=2tx-t^2$.

**Step 3.** Through $(1,-3)$: $-3=2t-t^2$: $t^2-2t-3=0$: $t=3$ or $-1$.

**Step 4.** $y=6x-9$ and $y=-2x-1$.

**✅ Answer.** $y=6x-9$, $y=-2x-1$

**🔍 Does it make sense?** $6-9=-3$; $-2-1=-3$. ✓

**🩺 Where students slip.** Using the slope at $x=1$; the point is not on the curve.

</details>

---

<a id="m4"></a>
### M4 · Right angles

![M4 Right angles](./assets/cards/m4.webp)

<details><summary>📝 Question as text</summary>

Show that $xy=2$ and $x^2-y^2=3$ cut at right angles.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M4 how to think](./assets/cards/m4-think.webp)

**1. What do the words tell me?**

- "right angles" → product of slopes

**2. Which idea, and why?** At a common point $x$ and $y$ are the same.

**3. My strategy.** Derive both implicitly, multiply.

📖 **Not clear yet? Read:** [Lesson 3: Tangent and normal](./00-learn.md#l3)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M4 solution](./assets/cards/m4-solution.webp)

> **Key idea.** Slopes at a common point.

**Step 1.** $xy=2$: $y'=-\dfrac yx$. $x^2-y^2=3$: $y'=\dfrac xy$.

**Step 2.** Product $-1$ at every common point, for example $(2,1)$.

**✅ Answer.** $m_1m_2=-1$

**🔍 Does it make sense?** At $(2,1)$: $-\dfrac12\cdot2=-1$. ✓

**🩺 Where students slip.** Taking the two slopes at different points.

</details>

---

<a id="m5"></a>
### M5 · With a sine

![M5 With a sine](./assets/cards/m5.webp)

<details><summary>📝 Question as text</summary>

Where on $[0,2\pi]$ is $f(x)=\sin x+\cos x$ falling?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M5 how to think](./assets/cards/m5-think.webp)

**1. What do the words tell me?**

- sine and cosine → one wave

**2. Which idea, and why?** Then the sign is easy to read.

**3. My strategy.** $f'$, one cosine, interval.

📖 **Not clear yet? Read:** [Lesson 5: Rising and falling](./00-learn.md#l5)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M5 solution](./assets/cards/m5-solution.webp)

> **Key idea.** $f'=\cos x-\sin x$.

**Step 1.** $f'=\sqrt2\cos\left(x+\dfrac\pi4\right)\lt0$: $\dfrac\pi2\lt x+\dfrac\pi4\lt\dfrac{3\pi}2$.

**✅ Answer.** $\left(\dfrac\pi4,\dfrac{5\pi}4\right)$

**🔍 Does it make sense?** $f\left(\dfrac\pi4\right)=\sqrt2$, $f\left(\dfrac{5\pi}4\right)=-\sqrt2$. ✓

**🩺 Where students slip.** Dividing by $\cos x$ without watching its sign.

</details>

---

<a id="m6"></a>
### M6 · Product with powers

![M6 Product with powers](./assets/cards/m6.webp)

<details><summary>📝 Question as text</summary>

Find all local extrema of $f(x)=(x-1)^3(x+1)^2$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M6 how to think](./assets/cards/m6-think.webp)

**1. What do the words tell me?**

- product of powers → take out common factors

**2. Which idea, and why?** The sign line needs factors.

**3. My strategy.** Product rule, factor, signs.

📖 **Not clear yet? Read:** [Lesson 6: Tops and valleys](./00-learn.md#l6)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M6 solution](./assets/cards/m6-solution.webp)

> **Key idea.** Factor $f'$ completely.

**Step 1.** $f'=(x-1)^2(x+1)(5x+1)$.

**Step 2.** Signs: $+$ for $x\lt-1$, $-$ to $-\frac15$, then $+$, no change at $1$.

**✅ Answer.** maximum $0$ at $-1$; minimum $-\dfrac{3456}{3125}$ at $-\dfrac15$

**🔍 Does it make sense?** $\left(-\dfrac65\right)^3\left(\dfrac45\right)^2=-\dfrac{3456}{3125}$. ✓

**🩺 Where students slip.** Calling $x=1$ an extremum.

</details>

---

<a id="m7"></a>
### M7 · Corner on the interval

![M7 Corner on the interval](./assets/cards/m7.webp)

<details><summary>📝 Question as text</summary>

Find the largest and smallest value of $f(x)=12x^{4/3}-6x^{1/3}$ on $[-1,1]$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M7 how to think](./assets/cards/m7-think.webp)

**1. What do the words tell me?**

- powers $\dfrac13$ → $f'$ may be missing

**2. Which idea, and why?** Such points also count.

**3. My strategy.** All critical points and ends, compare.

📖 **Not clear yet? Read:** [Lesson 8: The largest value on an interval](./00-learn.md#l8)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M7 solution](./assets/cards/m7-solution.webp)

> **Key idea.** $f'$ is missing at $0$.

**Step 1.** $f'=16x^{1/3}-2x^{-2/3}=\dfrac{2(8x-1)}{x^{2/3}}$.

**Step 2.** $f(-1)=18,\ f(0)=0,\ f(\tfrac18)=-\tfrac94,\ f(1)=6$.

**✅ Answer.** $18$ and $-\dfrac94$

**🔍 Does it make sense?** $12+6=18$; $\dfrac{12}{16}-3=-\dfrac94$. ✓

**🩺 Where students slip.** Forgetting the ends.

</details>

---

<a id="m8"></a>
### M8 · Window

![M8 Window](./assets/cards/m8.webp)

<details><summary>📝 Question as text</summary>

A window is a rectangle with a half circle on top. The perimeter is $10$ m. For which width does most light come in?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M8 how to think](./assets/cards/m8-think.webp)

**1. What do the words tell me?**

- perimeter fixed, area largest → one letter

**2. Which idea, and why?** The condition removes $y$.

**3. My strategy.** $y$ by $x$, $A(x)$, derive.

📖 **Not clear yet? Read:** [Lesson 9: The best shape](./00-learn.md#l9)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M8 solution](./assets/cards/m8-solution.webp)

> **Key idea.** Radius $x$: perimeter $2x+2y+\pi x=10$.

**Step 1.** $A=2xy+\dfrac{\pi x^2}2=10x-2x^2-\dfrac{\pi x^2}2$.

**Step 2.** $A'=10-(4+\pi)x$.

**✅ Answer.** width $\dfrac{20}{\pi+4}$ m, height of the rectangle $\dfrac{10}{\pi+4}$ m

**🔍 Does it make sense?** Width $2x$; $y=5-x-\dfrac{\pi x}2=x$. ✓

**🩺 Where students slip.** Counting the line between rectangle and half circle as perimeter.

</details>

---

<a id="m9"></a>
### M9 · Cone in a ball

![M9 Cone in a ball](./assets/cards/m9.webp)

<details><summary>📝 Question as text</summary>

Find the height of the cone with the largest volume in a ball of radius $R$, and the share of the ball.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M9 how to think](./assets/cards/m9-think.webp)

**1. What do the words tell me?**

- cone in a ball → distance $x$ of the base from the centre

**2. Which idea, and why?** Height and radius both depend on it.

**3. My strategy.** $V(x)$, factor $V'$, compare with the ball.

📖 **Not clear yet? Read:** [Lesson 9: The best shape](./00-learn.md#l9)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M9 solution](./assets/cards/m9-solution.webp)

> **Key idea.** $h=R+x$, $r^2=R^2-x^2$.

**Step 1.** $V=\dfrac\pi3(R^2-x^2)(R+x)$, $V'=\dfrac\pi3(R+x)(R-3x)$.

**Step 2.** $x=\dfrac R3$: $V=\dfrac{32}{81}\pi R^3$.

**✅ Answer.** $\dfrac43R$; $\dfrac8{27}$

**🔍 Does it make sense?** $\dfrac{32}{81}:\dfrac43=\dfrac8{27}$. ✓

**🩺 Where students slip.** Taking $x=-R$: the cone has disappeared there.

</details>

---

<a id="m10"></a>
### M10 · Count the roots

![M10 Count the roots](./assets/cards/m10.webp)

<details><summary>📝 Question as text</summary>

For which $k$ has $x^3-3x+k=0$ three different real roots?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M10 how to think](./assets/cards/m10-think.webp)

**1. What do the words tell me?**

- "for which $k$" → $k$ on one side

**2. Which idea, and why?** A level line cuts the curve.

**3. My strategy.** Extreme values of the other side.

📖 **Not clear yet? Read:** [Lesson 10: How many solutions?](./00-learn.md#l10)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M10 solution](./assets/cards/m10-solution.webp)

> **Key idea.** $k=3x-x^3$.

**Step 1.** $g=3x-x^3$: minimum $-2$ at $-1$, maximum $2$ at $1$.

**✅ Answer.** $-2\lt k\lt2$

**🔍 Does it make sense?** $g(1)=2$, $g(-1)=-2$. ✓

**🩺 Where students slip.** Including $\pm2$: there are only two different roots.

</details>

---

<a id="m11"></a>
### M11 · Logarithm below a line

![M11 Logarithm below a line](./assets/cards/m11.webp)

<details><summary>📝 Question as text</summary>

Prove for $x\gt0$: $\dfrac x{1+x}\lt\ln(1+x)\lt x$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M11 how to think](./assets/cards/m11-think.webp)

**1. What do the words tell me?**

- double inequality → two differences

**2. Which idea, and why?** Each starts at $0$ and rises.

**3. My strategy.** $h(0)$, $h'$; the same for $k$.

📖 **Not clear yet? Read:** [Lesson 11: Inequalities, and conditions for a parameter](./00-learn.md#l11)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M11 solution](./assets/cards/m11-solution.webp)

> **Key idea.** Two differences, both $0$ at $x=0$.

**Step 1.** $h=x-\ln(1+x)$: $h'=\dfrac x{1+x}\gt0$.

**Step 2.** $k=\ln(1+x)-\dfrac x{1+x}$: $k'=\dfrac x{(1+x)^2}\gt0$.

**✅ Answer.** both rise from $0$

**🔍 Does it make sense?** $x=1$: $0.5\lt0.693\lt1$. ✓

**🩺 Where students slip.** Forgetting to test the start value.

</details>

---

<a id="m12"></a>
### M12 · Rising everywhere

![M12 Rising everywhere](./assets/cards/m12.webp)

<details><summary>📝 Question as text</summary>

For which $a$ is $f(x)=x^3+ax^2+3x+5$ rising on $\mathbb R$?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M12 how to think](./assets/cards/m12-think.webp)

**1. What do the words tell me?**

- "rising on $\mathbb R$" → $f'\ge0$ everywhere

**2. Which idea, and why?** A quadratic above the axis has $D\le0$.

**3. My strategy.** $f'$, discriminant, limits.

📖 **Not clear yet? Read:** [Lesson 11: Inequalities, and conditions for a parameter](./00-learn.md#l11)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M12 solution](./assets/cards/m12-solution.webp)

> **Key idea.** $f'=3x^2+2ax+3\ge0$.

**Step 1.** $f'=3x^2+2ax+3$, opens upwards.

**Step 2.** $f'\ge0$ for all $x$: at most one zero: $D\le0$.

**Step 3.** $4a^2-36\le0$: $-3\le a\le3$.

**✅ Answer.** $-3\le a\le3$

**🔍 Does it make sense?** $a=3$: $3(x+1)^2\ge0$. ✓

**🩺 Where students slip.** Leaving out $a=\pm3$: there $f'=0$ at one single point only.

</details>

---

<a id="m13"></a>
### M13 · Nearest point

![M13 Nearest point](./assets/cards/m13.webp)

<details><summary>📝 Question as text</summary>

Which point of $y^2=4x$ is nearest to $(2,-8)$?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M13 how to think](./assets/cards/m13-think.webp)

**1. What do the words tell me?**

- nearest point on a parabola → $(t^2,2t)$

**2. Which idea, and why?** One letter for both coordinates.

**3. My strategy.** Square of the distance, derive.

📖 **Not clear yet? Read:** [Lesson 12: The nearest point](./00-learn.md#l12)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M13 solution](./assets/cards/m13-solution.webp)

> **Key idea.** $(t^2,2t)$.

**Step 1.** $D=(t^2-2)^2+(2t+8)^2$, $D'=4t(t^2-2)+4(2t+8)=4(t^3+8)$.

**✅ Answer.** $(4,-4)$

**🔍 Does it make sense?** $t=-2$: $-8+8=0$. ✓

**🩺 Where students slip.** Working with the root instead of the square.

</details>

---

<a id="m14"></a>
### M14 · Fraction

![M14 Fraction](./assets/cards/m14.webp)

<details><summary>📝 Question as text</summary>

Find the range of $f(x)=\dfrac{x}{x^2+x+4}$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M14 how to think](./assets/cards/m14-think.webp)

**1. What do the words tell me?**

- $x$ above, quadratic below → divide by $x$

**2. Which idea, and why?** Then only $x+\dfrac4x$ matters.

**3. My strategy.** Two cases for the sign of $x$, and $x=0$.

📖 **Not clear yet? Read:** [Lesson 13: Clever tools: means, Rolle, Lagrange, sketch](./00-learn.md#l13)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M14 solution](./assets/cards/m14-solution.webp)

> **Key idea.** For $x\ne0$ divide by $x$.

**Step 1.** $f=\dfrac1{x+\frac4x+1}$; $x+\dfrac4x\ge4$ or $\le-4$.

**Step 2.** $x=2$: $\dfrac15$; $x=-2$: $-\dfrac13$.

**✅ Answer.** $\left[-\dfrac13,\dfrac15\right]$

**🔍 Does it make sense?** $\dfrac2{4+2+4}=\dfrac15$; $\dfrac{-2}{4-2+4}=-\dfrac13$. ✓

**🩺 Where students slip.** Using AM–GM also for negative $x$.

</details>

---

<a id="m15"></a>
### M15 · Between two zeros

![M15 Between two zeros](./assets/cards/m15.webp)

<details><summary>📝 Question as text</summary>

$f(x)=(x-1)(x-2)(x-3)(x-4)$. How many real zeros has $f'$, and where?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M15 how to think](./assets/cards/m15-think.webp)

**1. What do the words tell me?**

- four zeros → Rolle between neighbours

**2. Which idea, and why?** Equal heights, so a flat place.

**3. My strategy.** Count the gaps, compare with the degree.

📖 **Not clear yet? Read:** [Lesson 13: Clever tools: means, Rolle, Lagrange, sketch](./00-learn.md#l13)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M15 solution](./assets/cards/m15-solution.webp)

> **Key idea.** Rolle, three times.

**Step 1.** One in each of $(1,2),(2,3),(3,4)$; degree $3$: not more.

**✅ Answer.** exactly three

**🔍 Does it make sense?** $4-1=3$. ✓

**🩺 Where students slip.** Multiplying out and guessing.

</details>

---

<a id="advanced"></a>
## 🔴 Advanced (JEE Advanced pattern)

<a id="a1"></a>
### A1 · Angle that changes

![A1 Angle that changes](./assets/cards/a1.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* A kite is $40$ m high and flies horizontally away with $5$ m/s. The string is straight, $50$ m long at this moment. How fast does the string get longer, and how fast does its angle with the ground fall (rad/s)?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A1 how to think](./assets/cards/a1-think.webp)

**1. What is happening?** A kite flies away; string and angle change together.

**2. What do the words tell me?**

- "how fast" twice → two equations

**3. What do I want, and what is my plan?**

- I want: $\dot L$, $\dot\theta$.
- **My strategy:** Triangle at this moment, derive each relation.

**4. Which idea, and why?** The height is **constant**, so its speed is zero.

📖 **Not clear yet? Read:** [Lesson 2: One equation, two speeds](./00-learn.md#l2)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A1 solution](./assets/cards/a1-solution.webp)

> **Key idea.** $x=30$; $\tan\theta=\dfrac{40}x$.

**Step 1.** $L^2=x^2+40^2$: $\dot L=\dfrac{30\cdot5}{50}$.

**Step 2.** $\sec^2\theta\thinspace \dot\theta=-\dfrac{40}{x^2}\dot x$, $\sec^2\theta=\dfrac{25}{9}$: $\dot\theta=-\dfrac{40\cdot5}{900}\cdot\dfrac9{25}$.

**✅ Answer.** $3$ m/s; $0.08$ rad/s

**🔍 Does it make sense?** $\dfrac{40\cdot5}{50^2}=0.08$. ✓

**🩺 Where students slip.** Using degrees.

</details>

---

<a id="a2"></a>
### A2 · Triangle with the axes

![A2 Triangle with the axes](./assets/cards/a2.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* The tangent of $xy=c^2$ at any point makes a triangle with the axes. Find its area. Where does the point of contact divide the segment?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A2 how to think](./assets/cards/a2-think.webp)

**1. What is happening?** A tangent cuts off a triangle, always the same size.

**2. What do the words tell me?**

- "any point" → parameter $t$

**3. What do I want, and what is my plan?**

- I want: Area and ratio.
- **My strategy:** Tangent, cuts with the axes, half product.

**4. Which idea, and why?** $t$ must **cancel** in the area.

📖 **Not clear yet? Read:** [Lesson 3: Tangent and normal](./00-learn.md#l3)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A2 solution](./assets/cards/a2-solution.webp)

> **Key idea.** Contact $\left(ct,\frac ct\right)$.

**Step 1.** Tangent: $x+t^2y=2ct$. Axes: $2ct$, $\dfrac{2c}t$.

**✅ Answer.** $2c^2$ for every point; in the middle

**🔍 Does it make sense?** Middle of $(2ct,0)$ and $\left(0,\frac{2c}t\right)$: $\left(ct,\frac ct\right)$. ✓

**🩺 Where students slip.** Forgetting $\frac12$.

</details>

---

<a id="a3"></a>
### A3 · Touch and cut

![A3 Touch and cut](./assets/cards/a3.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* $y=ax^2+bx+c$ passes through $(-1,0)$ and has the tangent $y=x$ at $(1,1)$. Find $a,b,c$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A3 how to think](./assets/cards/a3-think.webp)

**1. What is happening?** A parabola is tied down by three conditions.

**2. What do the words tell me?**

- tangent at $(1,1)$ → point and slope

**3. What do I want, and what is my plan?**

- I want: $a,b,c$.
- **My strategy:** Three equations, subtract the first two.

**4. Which idea, and why?** A tangent gives **two** conditions.

📖 **Not clear yet? Read:** [Lesson 3: Tangent and normal](./00-learn.md#l3)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A3 solution](./assets/cards/a3-solution.webp)

> **Key idea.** Three conditions.

**Step 1.** $a-b+c=0$, $a+b+c=1$, $2a+b=1$.

**Step 2.** $b=\dfrac12$, $a=\dfrac14$, $c=\dfrac14$.

**✅ Answer.** $\dfrac14,\dfrac12,\dfrac14$

**🔍 Does it make sense?** $\dfrac14-\dfrac12+\dfrac14=0$; $\dfrac12+\dfrac12=1$. ✓

**🩺 Where students slip.** Forgetting that $(1,1)$ lies on the curve.

</details>

---

<a id="a4"></a>
### A4 · Higher derivatives decide

![A4 Higher derivatives decide](./assets/cards/a4.webp)

<details><summary>📝 Question as text</summary>

*(One or more correct)* $f(x)=x^4-4x^3+16x$. (A) $x=2$ is a critical point without extremum (B) $f$ has a minimum at $-1$ (C) $f$ has two points of inflection (D) the smallest value is $-11$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A4 how to think](./assets/cards/a4-think.webp)

**1. What is happening?** A curve with a flat place that is no top.

**2. What do the words tell me?**

- four statements → $f'$ and $f''$ with factors

**3. What do I want, and what is my plan?**

- I want: True ones.
- **My strategy:** Sign lines of $f'$ and $f''$, one value.

**4. Which idea, and why?** A **double** zero of $f'$ gives no change.

📖 **Not clear yet? Read:** [Lesson 6: Tops and valleys](./00-learn.md#l6)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A4 solution](./assets/cards/a4-solution.webp)

> **Key idea.** $f'=4x^3-12x^2+16$.

**Step 1.** $f'=4(x-2)^2(x+1)$: $-\to+$ at $-1$, no change at $2$.

**Step 2.** $f''=12x(x-2)$ changes at $0$ and $2$. $f(-1)=1+4-16=-11$.

**✅ Answer.** **A, B, C, D**

**🔍 Does it make sense?** $4(x^2-4x+4)(x+1)=4(x^3-3x^2+4)$. ✓

**🩺 Where students slip.** Calling $x=2$ a minimum because $f'(2)=0$.

</details>

---

<a id="a5"></a>
### A5 · Largest rectangle under a curve

![A5 Largest rectangle under a curve](./assets/cards/a5.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* A rectangle stands on the $x$-axis, its upper corners are on $y=12-x^2$. Find the largest area.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A5 how to think](./assets/cards/a5-think.webp)

**1. What is happening?** A box grows under an arch: wide but flat, or tall but narrow.

**2. What do the words tell me?**

- corners on the curve → height is $y$

**3. What do I want, and what is my plan?**

- I want: Largest area.
- **My strategy:** $A(x)$, derive, check the ends.

**4. Which idea, and why?** Symmetry: the width is **twice** $x$.

📖 **Not clear yet? Read:** [Lesson 9: The best shape](./00-learn.md#l9)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A5 solution](./assets/cards/a5-solution.webp)

> **Key idea.** $A=2x(12-x^2)$.

**Step 1.** Corner $(x,\thinspace 12-x^2)$ with $x\gt0$: width $2x$, height $12-x^2$.

**Step 2.** $A=24x-2x^3$, $A'=24-6x^2=0$: $x=2$.

**Step 3.** $A=4\cdot8=32$. At $x=0$ and $x=\sqrt{12}$ the area is $0$: a maximum.

**✅ Answer.** $32$

**🔍 Does it make sense?** $2\cdot2\cdot(12-4)=32$. ✓

**🩺 Where students slip.** Answering $16$: only the half.

</details>

---

<a id="a6"></a>
### A6 · Two pieces of wire

![A6 Two pieces of wire](./assets/cards/a6.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* A wire of $28$ m is cut. One piece becomes a square, the other a circle. Find the length for the circle, so that the sum of the areas is smallest. When is it largest?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A6 how to think](./assets/cards/a6-think.webp)

**1. What is happening?** One wire, two shapes: who gets how much?

**2. What do the words tell me?**

- lengths are perimeters → radius and side from them

**3. What do I want, and what is my plan?**

- I want: Smallest and largest.
- **My strategy:** Area with $x$, derive, then look at the ends.

**4. Which idea, and why?** Squares add: the sum has a **valley**, no top inside.

📖 **Not clear yet? Read:** [Lesson 9: The best shape](./00-learn.md#l9)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A6 solution](./assets/cards/a6-solution.webp)

> **Key idea.** Circle length $x$: $A=\dfrac{x^2}{4\pi}+\dfrac{(28-x)^2}{16}$.

**Step 1.** $\dfrac x{2\pi}=\dfrac{28-x}8$: $x=\dfrac{28\pi}{\pi+4}$.

**Step 2.** The graph opens upwards: the largest value is at an end.

**✅ Answer.** $\dfrac{28\pi}{\pi+4}\approx12.3$ m; largest: everything into the circle

**🔍 Does it make sense?** $\dfrac{87.96}{7.14}=12.3$. ✓

**🩺 Where students slip.** Saying that the critical point gives the maximum.

</details>

---

<a id="a7"></a>
### A7 · Exponential and line

![A7 Exponential and line](./assets/cards/a7.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* For which $k\gt0$ has $e^x=kx$ (a) no (b) one (c) two solutions?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A7 how to think](./assets/cards/a7-think.webp)

**1. What is happening?** A line turns and meets the exponential curve.

**2. What do the words tell me?**

- "how many solutions" → free $k$

**3. What do I want, and what is my plan?**

- I want: Limits for $k$.
- **My strategy:** $g=\dfrac{e^x}x$, its minimum, its ends.

**4. Which idea, and why?** $k=e$ is the **tangent** through the origin.

📖 **Not clear yet? Read:** [Lesson 10: How many solutions?](./00-learn.md#l10)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A7 solution](./assets/cards/a7-solution.webp)

> **Key idea.** $k=\dfrac{e^x}x$ for $x\gt0$.

**Step 1.** $g'=\dfrac{e^x(x-1)}{x^2}$: minimum $e$ at $1$; $g\to\infty$ at both ends.

**✅ Answer.** (a) $0\lt k\lt e$ (b) $k=e$ (c) $k\gt e$

**🔍 Does it make sense?** $g(1)=e$. ✓

**🩺 Where students slip.** Thinking that a line and $e^x$ always meet.

</details>

---

<a id="a8"></a>
### A8 · Rising on a piece

![A8 Rising on a piece](./assets/cards/a8.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* Find the smallest $a$ for which $f(x)=x^2+ax+1$ is rising on $[1,2]$. And the set of $a$ for which $g(x)=\sin x-ax$ is falling on $\mathbb R$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A8 how to think](./assets/cards/a8-think.webp)

**1. What is happening?** A letter must help at the weakest place.

**2. What do the words tell me?**

- "rising on $[1,2]$" → for every $x$ there

**3. What do I want, and what is my plan?**

- I want: Limits for $a$.
- **My strategy:** $f'$, free $a$, worst $x$.

**4. Which idea, and why?** If it holds for the **worst**, it holds for all.

📖 **Not clear yet? Read:** [Lesson 11: Inequalities, and conditions for a parameter](./00-learn.md#l11)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A8 solution](./assets/cards/a8-solution.webp)

> **Key idea.** Bring $a$ to one side.

**Step 1.** $2x+a\ge0$ on $[1,2]$: $a\ge-2$.

**Step 2.** $\cos x-a\le0$ for all $x$: $a\ge1$.

**✅ Answer.** $-2$; $a\ge1$

**🔍 Does it make sense?** $a=-2$: $f'=2x-2\ge0$ on $[1,2]$. ✓

**🩺 Where students slip.** $a\ge-2x$ must hold for the **worst** $x$, that is $x=1$.

</details>

---

<a id="a9"></a>
### A9 · Which is larger?

![A9 Which is larger?](./assets/cards/a9.webp)

<details><summary>📝 Question as text</summary>

Decide without a calculator: $e^\pi$ or $\pi^e$; $2024^{2025}$ or $2025^{2024}$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A9 how to think](./assets/cards/a9-think.webp)

**1. What is happening?** Huge numbers are compared by one small curve.

**2. What do the words tell me?**

- $a^b$ and $b^a$ → $\dfrac{\ln x}x$

**3. What do I want, and what is my plan?**

- I want: The larger one.
- **My strategy:** Logarithm, divide, monotony beyond $e$.

**4. Which idea, and why?** Beyond $e$ the **smaller base** with the larger exponent wins.

📖 **Not clear yet? Read:** [Lesson 11: Inequalities, and conditions for a parameter](./00-learn.md#l11)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A9 solution](./assets/cards/a9-solution.webp)

> **Key idea.** $\dfrac{\ln x}x$ falls for $x\gt e$.

**Step 1.** $\dfrac{\ln e}e\gt\dfrac{\ln\pi}\pi$: $\pi\gt e\ln\pi$.

**Step 2.** $\dfrac{\ln2024}{2024}\gt\dfrac{\ln2025}{2025}$.

**✅ Answer.** $e^\pi\gt\pi^e$; $2024^{2025}\gt2025^{2024}$

**🔍 Does it make sense?** $3^4=81\gt4^3=64$. ✓

**🩺 Where students slip.** Comparing only the bases.

</details>

---

<a id="a10"></a>
### A10 · Extremum in a given place

![A10 Extremum in a given place](./assets/cards/a10.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* $f(x)=x^3-3(a-2)x^2+3ax+7$ is rising on $(0,1]$ and falling on $[1,5)$. Solve $\dfrac{f(x)-14}{(x-1)^2}=0$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A10 how to think](./assets/cards/a10-think.webp)

**1. What is happening?** A hill is fixed at one place.

**2. What do the words tell me?**

- rising, then falling at $1$ → $f'(1)=0$

**3. What do I want, and what is my plan?**

- I want: Solution.
- **My strategy:** $a$, then $f$, then factor $f-14$.

**4. Which idea, and why?** $f(1)=14$: the level line **touches** there.

📖 **Not clear yet? Read:** [Lesson 11: Inequalities, and conditions for a parameter](./00-learn.md#l11)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A10 solution](./assets/cards/a10-solution.webp)

> **Key idea.** $f'(1)=0$.

**Step 1.** $3-6(a-2)+3a=0$: $a=5$.

**Step 2.** $f=x^3-9x^2+15x+7$; $f-14=(x-1)^2(x-7)$.

**✅ Answer.** $x=7$

**🔍 Does it make sense?** $1-9+15+7=14$. ✓

**🩺 Where students slip.** Forgetting to test: $f'=3(x-1)(x-5)$ fits.

</details>

---

<a id="a11"></a>
### A11 · Line and parabola

![A11 Line and parabola](./assets/cards/a11.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* Find the shortest distance between $y=x^2+1$ and $x=y^2+1$.

</details>

<details><summary>🧭 <b>One hint</b> (build the strategy yourself)</summary>

![A11 hint](./assets/cards/a11-think.webp)

What happens to the first curve when you exchange $x$ and $y$? Where is the mirror?

📖 **Not clear yet? Read:** [Lesson 12: The nearest point](./00-learn.md#l12)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A11 solution](./assets/cards/a11-solution.webp)

> **Compare with your strategy.** Point with slope $1$, its mirror point, distance of both.

> **Key idea.** Mirror pictures at $y=x$: tangents of slope $1$.

**Step 1.** $y=x^2+1$: slope $1$ at $\left(\frac12,\frac54\right)$. Mirror point $\left(\frac54,\frac12\right)$.

**Step 2.** $\sqrt2\cdot\dfrac34$.

**✅ Answer.** $\dfrac{3\sqrt2}4\approx1.06$

**🔍 Does it make sense?** $\dfrac54-\dfrac12=\dfrac34$. ✓

**🩺 Where students slip.** Taking the tops of the parabolas.

</details>

---

<a id="a12"></a>
### A12 · Three factors

![A12 Three factors](./assets/cards/a12.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* $x,y,z\gt0$ and $x+y+z=12$. Find the largest value of $x\thinspace y^2z^3$.

</details>

<details><summary>🧭 <b>One hint</b> (build the strategy yourself)</summary>

![A12 hint](./assets/cards/a12-think.webp)

How can the sum be cut into six parts that belong to the product?

📖 **Not clear yet? Read:** [Lesson 13: Clever tools: means, Rolle, Lagrange, sketch](./00-learn.md#l13)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A12 solution](./assets/cards/a12-solution.webp)

> **Compare with your strategy.** Equal parts, then back to $x,y,z$.

> **Key idea.** $\dfrac x1=\dfrac y2=\dfrac z3$.

**Step 1.** Write $x+\dfrac y2+\dfrac y2+\dfrac z3+\dfrac z3+\dfrac z3=12$: six parts.

**Step 2.** Their product $\dfrac{xy^2z^3}{4\cdot27}$ is largest when all are equal: each $2$.

**Step 3.** $x=2$, $y=4$, $z=6$: $2\cdot16\cdot216=6912$.

**✅ Answer.** $6912$

**🔍 Does it make sense?** $2+4+6=12$. ✓

**🩺 Where students slip.** Taking all equal: $4\cdot16\cdot64=4096$.

</details>

---

<a id="a13"></a>
### A13 · Largest absolute value

![A13 Largest absolute value](./assets/cards/a13.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* $M(a)$ is the largest value of $|x^2-a|$ on $[-1,1]$. Find the smallest possible $M(a)$.

</details>

<details><summary>🧭 <b>One hint</b> (build the strategy yourself)</summary>

![A13 hint](./assets/cards/a13-think.webp)

Which values does $x^2$ take? Where should $a$ stand to be near to all?

📖 **Not clear yet? Read:** [Lesson 13: Clever tools: means, Rolle, Lagrange, sketch](./00-learn.md#l13)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A13 solution](./assets/cards/a13-solution.webp)

> **Compare with your strategy.** Interval of $u$, distances to the ends, middle.

> **Key idea.** $x^2$ runs through $[0,1]$: $M=\max(|a|,|1-a|)$.

**Step 1.** $u=x^2$ runs through $[0,1]$. $\lvert u-a\rvert$ is largest at an end: $M=\max(\lvert a\rvert,\lvert1-a\rvert)$.

**Step 2.** If $a$ moves to one end, the other distance grows. Best: the middle: $a=\dfrac12$.

**Step 3.** $M=\dfrac12$.

**✅ Answer.** $\dfrac12$

**🔍 Does it make sense?** $a=0.4$: $M=0.6$. ✓

**🩺 Where students slip.** Setting only $f'=0$.

</details>

---

<a id="a14"></a>
### A14 · Rolle with a factor

![A14 Rolle with a factor](./assets/cards/a14.webp)

<details><summary>📝 Question as text</summary>

*(One or more correct)* $f$ is differentiable on $\mathbb R$, $f(0)=f(1)=0$. Then there is always a $c$ in $(0,1)$ with (A) $f'(c)=0$ (B) $f'(c)=f(c)$ (C) $f'(c)+f(c)=0$ (D) $cf'(c)+f(c)=0$.

</details>

<details><summary>🧭 <b>One hint</b> (build the strategy yourself)</summary>

![A14 hint](./assets/cards/a14-think.webp)

Which product has the given expression as its derivative?

📖 **Not clear yet? Read:** [Lesson 13: Clever tools: means, Rolle, Lagrange, sketch](./00-learn.md#l13)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A14 solution](./assets/cards/a14-solution.webp)

> **Compare with your strategy.** A helper for each, zero at both ends, Rolle.

> **Key idea.** Rolle for $f$, $fe^{-x}$, $fe^x$, $xf$.

**Step 1.** (A) $f$ itself: $f(0)=f(1)$: Rolle.

**Step 2.** (B) $g=fe^{-x}$: $g'=(f'-f)e^{-x}$, $g(0)=g(1)=0$.

**Step 3.** (C) $g=fe^x$: $g'=(f'+f)e^x$.

**Step 4.** (D) $g=xf$: $g'=xf'+f$, zero at both ends.

**Step 5.** In each case $g'(c)=0$ gives the claim.

**✅ Answer.** **A, B, C, D**

**🔍 Does it make sense?** $e^{-x}$ is never zero, so it can be cancelled. ✓

**🩺 Where students slip.** Believing that each case needs a special $f$.

</details>

---

<a id="a15"></a>
### A15 · Read a curve

![A15 Read a curve](./assets/cards/a15.webp)

<details><summary>📝 Question as text</summary>

*(One or more correct)* $f(x)=xe^{-x}$. (A) largest value $\dfrac1e$ (B) $f(x)=k$ has two roots for $0\lt k\lt\dfrac1e$ (C) inflection at $x=2$ (D) $f$ is falling on $(0,\infty)$.

</details>

<details><summary>🧭 <b>One hint</b> (build the strategy yourself)</summary>

![A15 hint](./assets/cards/a15-think.webp)

Make a small table: signs of $f'$ and $f''$, value at the top, limits.

📖 **Not clear yet? Read:** [Lesson 13: Clever tools: means, Rolle, Lagrange, sketch](./00-learn.md#l13)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A15 solution](./assets/cards/a15-solution.webp)

> **Compare with your strategy.** Sketch, then test each statement.

> **Key idea.** $f'=(1-x)e^{-x}$, $f''=(x-2)e^{-x}$.

**Step 1.** Rising to $1$, then falling to $0$, but never reaching it.

**Step 2.** D: on $(0,1)$ it rises.

**✅ Answer.** **A, B, C**

**🔍 Does it make sense?** $f(0)=0$, $f(1)=\dfrac1e$, $f\to0$. ✓

**🩺 Where students slip.** Forgetting the limit $0$ for $x\to\infty$ in B.

</details>

---

**Next:** [Practice Range →](./03-practice.md) · [IIT-JEE Zone →](./06-iit-jee.md) · [Formula Sheet →](./05-formula-recap.md)
