# Trigonometry — Solved Numericals

> **45 worked problems**: 🟢 Basic (15) · 🟡 Medium (15, JEE Main level) · 🔴 Advanced (15, two or three ideas in one problem).
> Cover the solution, try for 5 minutes (10 for Advanced), then read **Think first** before the steps.
> **Print it in colour:** [solved-numericals.pdf](./assets/solved-numericals.pdf)

> **Convention:** angles without a degree sign are in radians. $n\in\mathbb Z$. In a triangle $a,b,c$ are the sides opposite to $A,B,C$, $s=\frac{a+b+c}2$, $\Delta$ the area, $R$ the circumradius, $r$ the inradius.

Related: [Concepts](./01-concepts.md) · [Practice Range](./03-practice.md) · [Deep Dive](./04-deep-dive.md) · [Formula Sheet](./05-formula-recap.md)

---

## 📑 Index

**🟢 Basic** — [B1](#b1) Degrees and radians · [B2](#b2) Arc and sector · [B3](#b3) Other ratios · [B4](#b4) Large angles · [B5](#b5) Allied angles · [B6](#b6) Simplify · [B7](#b7) An identity · [B8](#b8) Fifteen degrees · [B9](#b9) Double angle · [B10](#b10) Tangent of a sum · [B11](#b11) Sum into product · [B12](#b12) Greatest value · [B13](#b13) Simple equation · [B14](#b14) Period · [B15](#b15) Height of a tower

**🟡 Medium** — [M1](#m1) Compound angle · [M2](#m2) Known sum · [M3](#m3) Secant and tangent · [M4](#m4) Product of cosines · [M5](#m5) Sum of three · [M6](#m6) Half angle · [M7](#m7) Quadratic equation · [M8](#m8) Do not divide · [M9](#m9) Linear equation · [M10](#m10) Range · [M11](#m11) Sides and angles · [M12](#m12) Two triangles · [M13](#m13) Two angles of elevation · [M14](#m14) Tangent sum in a triangle · [M15](#m15) Fourth powers

**🔴 Advanced** — [A1](#a1) Sine product · [A2](#a2) Eighteen degrees · [A3](#a3) Number of solutions · [A4](#a4) Statements about a triangle · [A5](#a5) Extreme of a fraction · [A6](#a6) Telescoping tangent · [A7](#a7) Matching: general solutions · [A8](#a8) System on a circle · [A9](#a9) When has it a solution? · [A10](#a10) Area and circumradius · [A11](#a11) Which triangle? · [A12](#a12) Tower on a hill · [A13](#a13) Cosines in a row · [A14](#a14) Power sum · [A15](#a15) Least value with tangents

**⭐ My own** — [JEE Questions by Me](#jee-questions-by-me)

---

<a id="basic"></a>
## 🟢 Basic

<a id="b1"></a>
### B1 · Degrees and radians

![B1 Degrees and radians](./assets/cards/b1.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Write $150^\circ$ in radians and $\dfrac{7\pi}4$ in degrees.

**Step 1.** Multiply by $\dfrac\pi{180^\circ}$ or by $\dfrac{180^\circ}\pi$.

**✅ Answer.** $\dfrac{5\pi}6$; $315^\circ$

</details>

---

<a id="b2"></a>
### B2 · Arc and sector

![B2 Arc and sector](./assets/cards/b2.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** A sector has radius $6$ cm and angle $60^\circ$. Find arc length and area.

**Step 1.** $\theta=\dfrac\pi3$.

**Step 2.** $l=r\theta$, $A=\dfrac12r^2\theta$.

**✅ Answer.** $2\pi$ cm; $6\pi\ \mathrm{cm^2}$

</details>

---

<a id="b3"></a>
### B3 · Other ratios

![B3 Other ratios](./assets/cards/b3.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** $\sin\theta=\dfrac35$ and $\theta$ lies in the second quadrant. Find $\cos\theta$ and $\tan\theta$.

**Step 1.** Right triangle $3,4,5$.

**Step 2.** Second quadrant: cosine and tangent are negative.

**✅ Answer.** $-\dfrac45$, $-\dfrac34$

</details>

---

<a id="b4"></a>
### B4 · Large angles

![B4 Large angles](./assets/cards/b4.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Find $\sin765^\circ$, $\cos(-1710^\circ)$ and $\tan\dfrac{19\pi}3$.

**Step 1.** $765=2\cdot360+45$. $1710=4\cdot360+270$.

**Step 2.** $\dfrac{19\pi}3=6\pi+\dfrac\pi3$.

**✅ Answer.** $\dfrac1{\sqrt2}$, $0$, $\sqrt3$

</details>

---

<a id="b5"></a>
### B5 · Allied angles

![B5 Allied angles](./assets/cards/b5.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Find $\sin150^\circ$, $\cos210^\circ$, $\tan315^\circ$.

**Step 1.** Angle to the $x$-axis: $30^\circ,30^\circ,45^\circ$.

**Step 2.** Signs: quadrant II, III, IV.

**✅ Answer.** $\dfrac12$, $-\dfrac{\sqrt3}2$, $-1$

</details>

---

<a id="b6"></a>
### B6 · Simplify

![B6 Simplify](./assets/cards/b6.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Simplify $\dfrac{\sin(180^\circ-A)\cos(90^\circ+A)}{\sin(360^\circ-A)}$.

**Step 1.** $\sin(180^\circ-A)=\sin A$, $\cos(90^\circ+A)=-\sin A$, $\sin(360^\circ-A)=-\sin A$.

**✅ Answer.** $\sin A$

</details>

---

<a id="b7"></a>
### B7 · An identity

![B7 An identity](./assets/cards/b7.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Prove $\dfrac{1-\cos^2\theta}{\sin\theta}=\sin\theta$ and find $\sec^2\theta-\tan^2\theta$.

**Step 1.** $1-\cos^2\theta=\sin^2\theta$ (for $\sin\theta\ne0$).

**Step 2.** Divide $\sin^2+\cos^2=1$ by $\cos^2$.

**✅ Answer.** Second value: $1$

</details>

---

<a id="b8"></a>
### B8 · Fifteen degrees

![B8 Fifteen degrees](./assets/cards/b8.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Find $\sin75^\circ$ and $\cos75^\circ$.

**Step 1.** $75=45+30$.

**Step 2.** $\sin75^\circ=\dfrac1{\sqrt2}\cdot\dfrac{\sqrt3}2+\dfrac1{\sqrt2}\cdot\dfrac12$.

**✅ Answer.** $\dfrac{\sqrt6+\sqrt2}4$; $\dfrac{\sqrt6-\sqrt2}4$

</details>

---

<a id="b9"></a>
### B9 · Double angle

![B9 Double angle](./assets/cards/b9.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** $\cos\theta=\dfrac13$. Find $\cos2\theta$.

**Step 1.** $\cos2\theta=2\cos^2\theta-1$.

**✅ Answer.** $-\dfrac79$

</details>

---

<a id="b10"></a>
### B10 · Tangent of a sum

![B10 Tangent of a sum](./assets/cards/b10.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** $\tan A=\dfrac12$, $\tan B=\dfrac13$, both acute. Find $A+B$.

**Step 1.** $\tan(A+B)=\dfrac{5/6}{1-1/6}=1$.

**✅ Answer.** $45^\circ$

</details>

---

<a id="b11"></a>
### B11 · Sum into product

![B11 Sum into product](./assets/cards/b11.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Write $\sin5x+\sin3x$ as a product.

**Step 1.** $2\sin\dfrac{C+D}2\cos\dfrac{C-D}2$.

**✅ Answer.** $2\sin4x\cos x$

</details>

---

<a id="b12"></a>
### B12 · Greatest value

![B12 Greatest value](./assets/cards/b12.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Find the greatest and the least value of $3\cos x+4\sin x$.

**Step 1.** $\pm\sqrt{3^2+4^2}$.

**✅ Answer.** $5$ and $-5$

</details>

---

<a id="b13"></a>
### B13 · Simple equation

![B13 Simple equation](./assets/cards/b13.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Solve $\sin x=\dfrac12$ for $0\le x<2\pi$.

**Step 1.** Reference angle $\dfrac\pi6$. Sine is positive in quadrants I and II.

**✅ Answer.** $\dfrac\pi6$, $\dfrac{5\pi}6$

</details>

---

<a id="b14"></a>
### B14 · Period

![B14 Period](./assets/cards/b14.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Find the periods of $\sin3x$, $\cos\dfrac x2$ and $\tan2x$.

**Step 1.** $\dfrac{2\pi}{|k|}$ for sine and cosine, $\dfrac\pi{|k|}$ for tangent.

**✅ Answer.** $\dfrac{2\pi}3$, $4\pi$, $\dfrac\pi2$

</details>

---

<a id="b15"></a>
### B15 · Height of a tower

![B15 Height of a tower](./assets/cards/b15.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** From a point $30$ m away the top of a tower is seen under $60^\circ$. How high is it?

**Step 1.** $\tan60^\circ=\dfrac h{30}$.

**✅ Answer.** $30\sqrt3\approx52$ m

</details>

---

<a id="medium"></a>
## 🟡 Medium (JEE Main level)

<a id="m1"></a>
### M1 · Compound angle

![M1 Compound angle](./assets/cards/m1.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** $\sin A=\dfrac35$, $\cos B=-\dfrac{12}{13}$; $A$ and $B$ lie in the second quadrant. Find $\sin(A+B)$.

> [!TIP]
> 🧭 **Think first.** First the missing ratios with the right signs.

**Step 1.** $\cos A=-\dfrac45$, $\sin B=\dfrac5{13}$.

**Step 2.** $\dfrac35\cdot\left(-\dfrac{12}{13}\right)+\left(-\dfrac45\right)\cdot\dfrac5{13}$.

**✅ Answer.** $-\dfrac{56}{65}$

> [!WARNING]
> **Trap.** Taking $\cos A$ positive.

</details>

---

<a id="m2"></a>
### M2 · Known sum

![M2 Known sum](./assets/cards/m2.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** $\sin\theta+\cos\theta=\dfrac15$. Find $\sin2\theta$.

> [!TIP]
> 🧭 **Think first.** Square both sides.

**Step 1.** $1+2\sin\theta\cos\theta=\dfrac1{25}$.

**✅ Answer.** $-\dfrac{24}{25}$

> [!WARNING]
> **Trap.** Looking for $\theta$ itself. It is not needed.

</details>

---

<a id="m3"></a>
### M3 · Secant and tangent

![M3 Secant and tangent](./assets/cards/m3.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** $\sec\theta+\tan\theta=4$. Find $\cos\theta$.

> [!TIP]
> 🧭 **Think first.** $(\sec\theta+\tan\theta)(\sec\theta-\tan\theta)=1$.

**Step 1.** $\sec\theta-\tan\theta=\dfrac14$.

**Step 2.** Add: $2\sec\theta=\dfrac{17}4$.

**✅ Answer.** $\dfrac8{17}$

> [!WARNING]
> **Trap.** Squaring and getting a false second solution.

</details>

---

<a id="m4"></a>
### M4 · Product of cosines

![M4 Product of cosines](./assets/cards/m4.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Find $\cos20^\circ\cos40^\circ\cos80^\circ$.

> [!TIP]
> 🧭 **Think first.** Each angle is double the one before. Multiply and divide by $2\sin20^\circ$.

**Step 1.** $\sin40^\circ=2\sin20^\circ\cos20^\circ$, and so on: product $=\dfrac{\sin160^\circ}{8\sin20^\circ}$.

**Step 2.** $\sin160^\circ=\sin20^\circ$.

**✅ Answer.** $\dfrac18$

> [!WARNING]
> **Trap.** Rounding values. The exact answer is needed.

</details>

---

<a id="m5"></a>
### M5 · Sum of three

![M5 Sum of three](./assets/cards/m5.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Show that $\dfrac{\sin x+\sin3x+\sin5x}{\cos x+\cos3x+\cos5x}=\tan3x$.

> [!TIP]
> 🧭 **Think first.** Pair the outer terms. The middle angle appears.

**Step 1.** Numerator: $2\sin3x\cos2x+\sin3x=\sin3x(2\cos2x+1)$.

**Step 2.** Denominator: $\cos3x(2\cos2x+1)$.

**✅ Answer.** $\tan3x$ (where both sides exist)

> [!WARNING]
> **Trap.** Pairing neighbours. Then nothing cancels.

</details>

---

<a id="m6"></a>
### M6 · Half angle

![M6 Half angle](./assets/cards/m6.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Find $\tan22.5^\circ$ exactly.

> [!TIP]
> 🧭 **Think first.** $\tan\dfrac\theta2=\dfrac{1-\cos\theta}{\sin\theta}$ with $\theta=45^\circ$.

**Step 1.** $\dfrac{1-\frac1{\sqrt2}}{\frac1{\sqrt2}}$.

**✅ Answer.** $\sqrt2-1$

> [!WARNING]
> **Trap.** Halving the tangent: $\dfrac12\tan45^\circ$.

</details>

---

<a id="m7"></a>
### M7 · Quadratic equation

![M7 Quadratic equation](./assets/cards/m7.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Solve $2\cos^2x+3\sin x=0$ (general solution).

> [!TIP]
> 🧭 **Think first.** Write everything with $\sin x$.

**Step 1.** $2-2\sin^2x+3\sin x=0\Rightarrow(2\sin x+1)(\sin x-2)=0$.

**Step 2.** Only $\sin x=-\dfrac12$ is possible.

**✅ Answer.** $x=n\pi+(-1)^{n+1}\dfrac\pi6$, $n\in\mathbb Z$

> [!WARNING]
> **Trap.** Keeping $\sin x=2$.

</details>

---

<a id="m8"></a>
### M8 · Do not divide

![M8 Do not divide](./assets/cards/m8.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Solve $\sin2x=\cos x$ for $0\le x<2\pi$.

> [!TIP]
> 🧭 **Think first.** Bring everything to one side and factorise.

**Step 1.** $\cos x(2\sin x-1)=0$.

**Step 2.** $\cos x=0$: $\dfrac\pi2,\dfrac{3\pi}2$. $\sin x=\dfrac12$: $\dfrac\pi6,\dfrac{5\pi}6$.

**✅ Answer.** $\dfrac\pi6,\dfrac\pi2,\dfrac{5\pi}6,\dfrac{3\pi}2$

> [!WARNING]
> **Trap.** Dividing by $\cos x$ and losing two solutions.

</details>

---

<a id="m9"></a>
### M9 · Linear equation

![M9 Linear equation](./assets/cards/m9.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Solve $\sqrt3\cos x+\sin x=1$.

> [!TIP]
> 🧭 **Think first.** Divide by $\sqrt{3+1}=2$. One cosine appears.

**Step 1.** $\cos\left(x-\dfrac\pi6\right)=\dfrac12$.

**Step 2.** $x-\dfrac\pi6=2n\pi\pm\dfrac\pi3$.

**✅ Answer.** $x=2n\pi+\dfrac\pi2$ or $x=2n\pi-\dfrac\pi6$

> [!WARNING]
> **Trap.** Squaring. That adds false solutions.

</details>

---

<a id="m10"></a>
### M10 · Range

![M10 Range](./assets/cards/m10.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Find the range of $\sin^2x+\cos x$. 

> [!TIP]
> 🧭 **Think first.** Write it as a quadratic in $t=\cos x$ with $-1\le t\le1$.

**Step 1.** $1-t^2+t=\dfrac54-\left(t-\dfrac12\right)^2$.

**Step 2.** Greatest at $t=\dfrac12$, least at $t=-1$.

**✅ Answer.** $\left[-1,\dfrac54\right]$

> [!WARNING]
> **Trap.** Adding the separate greatest values $1+1$.

</details>

---

<a id="m11"></a>
### M11 · Sides and angles

![M11 Sides and angles](./assets/cards/m11.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** In a triangle $a=7$, $b=5$, $c=8$. Find the angle $A$ and the area.

> [!TIP]
> 🧭 **Think first.** Three sides: cosine rule.

**Step 1.** $\cos A=\dfrac{25+64-49}{80}=\dfrac12$.

**Step 2.** Area $\dfrac12\cdot5\cdot8\cdot\sin60^\circ$.

**✅ Answer.** $60^\circ$; $10\sqrt3$

> [!WARNING]
> **Trap.** Using the side next to the angle in place of the opposite one.

</details>

---

<a id="m12"></a>
### M12 · Two triangles

![M12 Two triangles](./assets/cards/m12.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** $A=30^\circ$, $a=7$, $b=10$. How many triangles exist? Find $\sin B$.

> [!TIP]
> 🧭 **Think first.** Two sides and an angle **not** between them: the unclear case.

**Step 1.** $\sin B=\dfrac{10\cdot\frac12}7=\dfrac57$: $B\approx45.6^\circ$ or $134.4^\circ$.

**Step 2.** $134.4^\circ+30^\circ<180^\circ$: both are possible.

**✅ Answer.** $2$ triangles; $\dfrac57$

> [!WARNING]
> **Trap.** Giving only the acute angle.

</details>

---

<a id="m13"></a>
### M13 · Two angles of elevation

![M13 Two angles of elevation](./assets/cards/m13.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** From two points in line with a tower, $20$ m apart, the top is seen under $60^\circ$ (near) and $30^\circ$ (far). Find the height.

> [!TIP]
> 🧭 **Think first.** Write the horizontal distances with $\cot$.

**Step 1.** $h\cot30^\circ-h\cot60^\circ=20$.

**Step 2.** $h\left(\sqrt3-\dfrac1{\sqrt3}\right)=\dfrac{2h}{\sqrt3}=20$.

**✅ Answer.** $10\sqrt3\approx17.3$ m

> [!WARNING]
> **Trap.** Adding the distances instead of subtracting.

</details>

---

<a id="m14"></a>
### M14 · Tangent sum in a triangle

![M14 Tangent sum in a triangle](./assets/cards/m14.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** $A+B+C=180^\circ$, $\tan A=1$, $\tan B=2$. Find $\tan C$.

> [!TIP]
> 🧭 **Think first.** $\tan A+\tan B+\tan C=\tan A\tan B\tan C$.

**Step 1.** $3+t=2t$.

**✅ Answer.** $3$

> [!WARNING]
> **Trap.** Writing $\tan C=\tan(A+B)$ without the minus sign.

</details>

---

<a id="m15"></a>
### M15 · Fourth powers

![M15 Fourth powers](./assets/cards/m15.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Find the least and the greatest value of $\sin^4x+\cos^4x$.

> [!TIP]
> 🧭 **Think first.** $(\sin^2x+\cos^2x)^2$ is $1$.

**Step 1.** $1-2\sin^2x\cos^2x=1-\dfrac12\sin^22x$.

**✅ Answer.** $\dfrac12$ and $1$

> [!WARNING]
> **Trap.** Saying that the sum is always $1$.

</details>

---

<a id="advanced"></a>
## 🔴 Advanced (JEE Advanced pattern)

<a id="a1"></a>
### A1 · Sine product

![A1 Sine product](./assets/cards/a1.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** *(Numerical)* Find $\sin10^\circ\sin50^\circ\sin70^\circ$.

> [!TIP]
> 🧭 **Think first.** $\sin\theta\sin(60^\circ-\theta)\sin(60^\circ+\theta)=\dfrac14\sin3\theta$.

**Step 1.** $\theta=10^\circ$: $50=60-10$, $70=60+10$.

**✅ Answer.** $\dfrac18$

> [!WARNING]
> **Trap.** Not recognising the pattern.

</details>

---

<a id="a2"></a>
### A2 · Eighteen degrees

![A2 Eighteen degrees](./assets/cards/a2.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** *(Numerical)* Find $\sin18^\circ$ exactly.

> [!TIP]
> 🧭 **Think first.** $\theta=18^\circ$: $5\theta=90^\circ$, so $2\theta=90^\circ-3\theta$.

**Step 1.** $\sin2\theta=\cos3\theta\Rightarrow2\sin\theta=4\cos^2\theta-3$ (after dividing by $\cos\theta\ne0$).

**Step 2.** $4s^2+2s-1=0$, $s>0$.

**✅ Answer.** $\dfrac{\sqrt5-1}4$

> [!WARNING]
> **Trap.** Taking the negative root.

</details>

---

<a id="a3"></a>
### A3 · Number of solutions

![A3 Number of solutions](./assets/cards/a3.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** *(Numerical)* How many solutions has $\sin x=\dfrac x{10}$ for real $x$? The figure shows both graphs. *(See the figure on the card.)*

> [!TIP]
> 🧭 **Think first.** $|\sin x|\le1$, so $|x|\le10$. Count the meeting points for $x>0$.

**Step 1.** $3\pi\approx9.42<10$. Arches above the axis: $(0,\pi)$ and $(2\pi,3\pi)$.

**Step 2.** First arch: one more point besides $0$. Second arch: the line is at $0.79$ at its top: two points.

**Step 3.** Together $3$ for $x>0$, the same for $x<0$, and $x=0$.

**✅ Answer.** $7$

> [!WARNING]
> **Trap.** Forgetting $x=0$ or the negative side.

</details>

---

<a id="a4"></a>
### A4 · Statements about a triangle

![A4 Statements about a triangle](./assets/cards/a4.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** *(One or more correct)* In triangle $ABC$. Which are always true?<br>(A) $\sin(A+B)=\sin C$<br>(B) $\cos(A+B)=\cos C$<br>(C) $\tan\dfrac{A+B}2=\cot\dfrac C2$<br>(D) $\sin A+\sin B>\sin C$

> [!TIP]
> 🧭 **Think first.** $A+B=180^\circ-C$.

**Step 1.** **(A) true.** $\sin(180^\circ-C)=\sin C$.

**Step 2.** **(B) false.** It is $-\cos C$.

**Step 3.** **(C) true.** $\dfrac{A+B}2=90^\circ-\dfrac C2$.

**Step 4.** **(D) true.** Sine rule: this is $a+b>c$.

**✅ Answer.** (A), (C), (D)

> [!WARNING]
> **Trap.** Carrying the rule for sine over to cosine.

</details>

---

<a id="a5"></a>
### A5 · Extreme of a fraction

![A5 Extreme of a fraction](./assets/cards/a5.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** *(Numerical)* Find the greatest value of $\dfrac1{\sin^2x+3\sin x\cos x+5\cos^2x}$.

> [!TIP]
> 🧭 **Think first.** Write the denominator with $2x$. Find its least value.

**Step 1.** $\dfrac{1-\cos2x}2+\dfrac32\sin2x+\dfrac{5(1+\cos2x)}2=3+2\cos2x+\dfrac32\sin2x$.

**Step 2.** Least: $3-\sqrt{4+\dfrac94}=3-\dfrac52$.

**✅ Answer.** $2$

> [!WARNING]
> **Trap.** Taking the greatest value of the denominator.

</details>

---

<a id="a6"></a>
### A6 · Telescoping tangent

![A6 Telescoping tangent](./assets/cards/a6.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** *(Numerical)* Find $\tan9^\circ-\tan27^\circ-\tan63^\circ+\tan81^\circ$.

> [!TIP]
> 🧭 **Think first.** $\tan\theta+\cot\theta=\dfrac2{\sin2\theta}$. Pair $9$ with $81$, $27$ with $63$.

**Step 1.** $\dfrac2{\sin18^\circ}-\dfrac2{\sin54^\circ}$.

**Step 2.** $\sin18^\circ=\dfrac{\sqrt5-1}4$, $\sin54^\circ=\dfrac{\sqrt5+1}4$: $\dfrac8{\sqrt5-1}-\dfrac8{\sqrt5+1}=\dfrac{16}4$.

**✅ Answer.** $4$

> [!WARNING]
> **Trap.** Pairing neighbours.

</details>

---

<a id="a7"></a>
### A7 · Matching: general solutions

![A7 Matching: general solutions](./assets/cards/a7.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** *(Matching)* Match each equation with its general solution ($n\in\mathbb Z$).
>
> | Equation | Solution |
> |---|---|
> | (P) $\sin x=0$ | (1) $2n\pi$ |
> | (Q) $\cos x=1$ | (2) $n\pi+\frac\pi4$ |
> | (R) $\tan x=1$ | (3) $n\pi$ |
> | (S) $\cos^2x=\frac12$ | (4) $n\pi\pm\frac\pi4$ |

> [!TIP]
> 🧭 **Think first.** Mark the points on the unit circle.

**Step 1.** P: two points, distance $\pi$. Q: one point.

**Step 2.** R: two opposite points. S: four points.

**✅ Answer.** P→3, Q→1, R→2, S→4

> [!WARNING]
> **Trap.** Writing $2n\pi\pm\frac\pi4$ for S. That is only $\cos x=+\frac1{\sqrt2}$.

</details>

---

<a id="a8"></a>
### A8 · System on a circle

![A8 System on a circle](./assets/cards/a8.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** *(Numerical)* $\sin\alpha+\sin\beta=1$, $\cos\alpha+\cos\beta=\dfrac12$. Find $\cos(\alpha-\beta)$ and $\tan\dfrac{\alpha+\beta}2$.

> [!TIP]
> 🧭 **Think first.** Square and add. Then divide the product forms.

**Step 1.** $2+2\cos(\alpha-\beta)=\dfrac54$.

**Step 2.** $\dfrac{2\sin\frac{\alpha+\beta}2\cos\frac{\alpha-\beta}2}{2\cos\frac{\alpha+\beta}2\cos\frac{\alpha-\beta}2}=\dfrac1{1/2}$.

**✅ Answer.** $-\dfrac38$; $2$

> [!WARNING]
> **Trap.** Looking for $\alpha$ and $\beta$ separately.

</details>

---

<a id="a9"></a>
### A9 · When has it a solution?

![A9 When has it a solution?](./assets/cards/a9.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** *(Numerical)* For which real $k$ has $\cos2x+k\sin x=2k-7$ a solution?

> [!TIP]
> 🧭 **Think first.** Quadratic in $t=\sin x$. It factorises.

**Step 1.** $1-2t^2+kt=2k-7\Rightarrow2t^2-kt+2k-8=0$.

**Step 2.** $(t-2)(2t+4-k)=0$: $t=\dfrac{k-4}2$.

**Step 3.** $-1\le\dfrac{k-4}2\le1$.

**✅ Answer.** $2\le k\le6$

> [!WARNING]
> **Trap.** Using only $D\ge0$. $t$ must also lie in $[-1,1]$.

</details>

---

<a id="a10"></a>
### A10 · Area and circumradius

![A10 Area and circumradius](./assets/cards/a10.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** *(Numerical)* A triangle has the sides $13,14,15$. Find area, inradius and circumradius.

> [!TIP]
> 🧭 **Think first.** Heron, then $\Delta=rs$ and $\Delta=\dfrac{abc}{4R}$.

**Step 1.** $s=21$, $\Delta=\sqrt{21\cdot8\cdot7\cdot6}=84$.

**Step 2.** $r=\dfrac{84}{21}$, $R=\dfrac{13\cdot14\cdot15}{336}$.

**✅ Answer.** $84$; $4$; $\dfrac{65}8$

> [!WARNING]
> **Trap.** Using the whole perimeter for $s$.

</details>

---

<a id="a11"></a>
### A11 · Which triangle?

![A11 Which triangle?](./assets/cards/a11.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** *(Numerical)* In a triangle $a\cos A=b\cos B$. What kind of triangle is it?

> [!TIP]
> 🧭 **Think first.** Sine rule: $a=2R\sin A$.

**Step 1.** $\sin2A=\sin2B$.

**Step 2.** $2A=2B$ or $2A=180^\circ-2B$.

**✅ Answer.** Isosceles ($A=B$) or right-angled ($C=90^\circ$)

> [!WARNING]
> **Trap.** Giving only the first case.

</details>

---

<a id="a12"></a>
### A12 · Tower on a hill

![A12 Tower on a hill](./assets/cards/a12.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** *(Numerical)* A flagpole of height $5$ m stands on a tower. From a point on the ground the bottom of the pole is seen under $45^\circ$ and its top under $60^\circ$. How high is the tower?

> [!TIP]
> 🧭 **Think first.** The same horizontal distance in both triangles.

**Step 1.** Distance $d=h$ ($45^\circ$).

**Step 2.** $h+5=\sqrt3h$, $h=\dfrac5{\sqrt3-1}$.

**✅ Answer.** $\dfrac{5(\sqrt3+1)}2\approx6.8$ m

> [!WARNING]
> **Trap.** Taking $15^\circ$ into a right triangle.

</details>

---

<a id="a13"></a>
### A13 · Cosines in a row

![A13 Cosines in a row](./assets/cards/a13.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** *(Numerical)* Find $\cos\dfrac\pi7\cos\dfrac{2\pi}7\cos\dfrac{4\pi}7$.

> [!TIP]
> 🧭 **Think first.** Doubling angles: multiply with $\sin\dfrac\pi7$.

**Step 1.** $=\dfrac{\sin\frac{8\pi}7}{8\sin\frac\pi7}$.

**Step 2.** $\sin\dfrac{8\pi}7=-\sin\dfrac\pi7$.

**✅ Answer.** $-\dfrac18$

> [!WARNING]
> **Trap.** Losing the sign: $\dfrac{8\pi}7>\pi$.

</details>

---

<a id="a14"></a>
### A14 · Power sum

![A14 Power sum](./assets/cards/a14.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** *(Numerical)* $\sin x+\sin^2x=1$. Find $\cos^2x+\cos^4x$ and $\cos^{12}x+3\cos^{10}x+3\cos^8x+\cos^6x$.

> [!TIP]
> 🧭 **Think first.** $\sin x=1-\sin^2x=\cos^2x$.

**Step 1.** $\cos^2x+\cos^4x=\sin x+\sin^2x=1$.

**Step 2.** The long term is $(\cos^4x+\cos^2x)^3$.

**✅ Answer.** $1$ and $1$

> [!WARNING]
> **Trap.** Solving for $x$.

</details>

---

<a id="a15"></a>
### A15 · Least value with tangents

![A15 Least value with tangents](./assets/cards/a15.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** *(Numerical)* $A,B$ are acute, $A+B=\dfrac\pi3$. Find the greatest value of $\tan A\tan B$.

> [!TIP]
> 🧭 **Think first.** $\tan A\tan B=\dfrac{\cos(A-B)-\cos(A+B)}{\cos(A-B)+\cos(A+B)}$.

**Step 1.** With $c=\cos(A-B)$: $\dfrac{c-\frac12}{c+\frac12}=1-\dfrac1{c+\frac12}$ grows with $c$.

**Step 2.** $c=1$: $A=B=\dfrac\pi6$.

**✅ Answer.** $\dfrac13$

> [!WARNING]
> **Trap.** Guessing the end of the range: there the product goes to $0$.

</details>

---

<a id="jee-questions-by-me"></a>
## ⭐ JEE Questions by Me

> **How to use this section.** Paste your own problems here (coaching sheets, PYQs, test series). I'll add a
> full **🧭 Strategy + step-by-step solution** in this style and tag each with its difficulty and sub-topic
> (identities / compound / multiple / sum-product / general-solution / R-form).

> [!NOTE]
> _No questions added yet._ Drop a problem in `notes/my-pages/` (photo) or paste the text, and it will be solved
> and logged here with the date.

<!--
TEMPLATE for each entry:

### Q1 · <short title> · <🟢/🟡/🔴> · <identities/compound/multiple/sum-product/general-solution/R-form>
> ❓ **Question.** <your question text, added YYYY-MM-DD>

> [!TIP]
> 🧭 **Strategy.** <how to approach>

**Steps.**
1. ...

**✅ Answer.** <boxed result>
-->

---

**Next:** [Practice Range →](./03-practice.md) · [Formula Sheet →](./05-formula-recap.md)
