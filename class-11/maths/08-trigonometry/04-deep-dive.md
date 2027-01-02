# Trigonometry — Deep Dive

> **Start at the surface and go down, one step at a time.** Every depth answers a question that the depth above left open. Nothing falls from the sky.
> At each depth: look at the picture, follow the steps, then do **✋ Your turn** on paper. Did it work? Go deeper. Did it not? Go up one depth.
> $180^\circ=\pi$. In a triangle $a$, $b$, $c$ lie opposite the angles $A$, $B$, $C$. $s$ is half of the perimeter.

> 🎮 **Play the chapter:** [The big wheel fair](https://namansinghpatel.github.io/JEE-Forge/play/trigonometry.html) joins the ideas in one story, with points and a boss. It opens in the browser, on the laptop and on the phone.

> 🖨️ **Print it in colour:** [deep-dive.pdf](./assets/deep-dive.pdf)

## 📑 The way down

<img src="./assets/deep/map.webp" width="600" alt="Map of the dive">

1. [The wheel and the wave](#unit-circle)
2. [All formulas from one](#1-all-formulas-from-one)
3. [Melting sums and products](#2-proving-an-identity-a-plan)
4. [The highest point](#6-extreme-values-four-tools)
5. [Endless, but in order](#3-choosing-the-way-for-an-equa)
6. [Counting instead of solving](#4-counting-solutions-with-a-gr)
7. [Triangles, and sometimes two](#5-the-unclear-case-step-by-ste)
8. [Towers, balls and waves](#7-trigonometry-in-physics)
9. [A triangle to the stars](#8-how-astronomers-use-trigonom)
10. [The bottom: everything together](#bottom)
11. [Check your answer in ten seconds](#8-checks)
12. [Exam traps checklist](#9-exam-traps)

New here? Begin with [Learn](./00-learn.md). Related: [Concepts](./01-concepts.md) · [Solved Numericals](./02-solved-numericals.md) · [Formula Sheet](./05-formula-recap.md)

---

<a id="unit-circle"></a>
## 🤿 1. The wheel and the wave

🟦⬜⬜⬜⬜⬜⬜⬜⬜

**You know:** sine and cosine in a right triangle.<br>
**The next question:** what is $\sin200^\circ$? No right triangle has such an angle.

🎬 The red height of the wheel is carried over to the right. So the wave is drawn.

<img src="./assets/deep/depth1.svg" width="600" alt="Moving picture: The wheel draws the wave">

<img src="./assets/deep/depth1.webp" width="600" alt="1. Unit circle">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** Turn a point on a circle with radius $1$. Angle $\theta$, anticlockwise from the right.

**Step 2.** $\cos\theta$ is how far **right** it stands, $\sin\theta$ how **high**. This works for every angle.

**Step 3.** Signs come from the place: up $\sin\gt0$, right $\cos\gt0$.

**Step 4.** **Radian:** the angle measured by the arc, $l=r\theta$. Full turn: $2\pi$.

**Step 5.** Large or negative angle: full turns away, then look at the angle to the **level** axis.

**⭐ Result.** $\sin^2\theta+\cos^2\theta=1,\quad l=r\theta$

**📎 Also useful.**

- $1+\tan^2\theta=\sec^2\theta$, $\quad1+\cot^2\theta=\mathrm{cosec}^2\theta$.
- $\sin(-\theta)=-\sin\theta$, $\cos(-\theta)=\cos\theta$.
- $180^\circ\pm\theta$, $360^\circ-\theta$: the function stays, the sign comes from the quadrant. $90^\circ\pm\theta$, $270^\circ\pm\theta$: $\sin$ and $\cos$ change places.
- $\sec\theta-\tan\theta=\dfrac1{\sec\theta+\tan\theta}$.
- **Period:** $\sin$, $\cos$: $2\pi$; $\tan$: $\pi$; $\sin kx$: $\dfrac{2\pi}{\lvert k\rvert}$; $\lvert\sin x\rvert$ and $\sin^2x$: $\pi$.
- Sector: $\dfrac12r^2\theta$.

</details>

> 🟡 **Key idea:** Draw the point on the circle. Sign and size are seen at once.

> 🟢 **Tip:** Sums like $\cos1^\circ+\cos2^\circ+\dots$: pair $\theta$ with $180^\circ-\theta$.

> 🔴 **Careful:** $l=r\theta$ needs **radians**.



### ✋ Your turn

$\sin210^\circ$?

<details><summary>💡 Hint</summary>

$30^\circ$ below the axis.

</details>

<details><summary>✅ Answer</summary>

$\mathbf{-\dfrac12}$.

</details>

### 🎓 Exam level

Find $\cos1^\circ+\cos2^\circ+\cos3^\circ+\dots+\cos180^\circ$.

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Pairs.

</details>

<details><summary>✅ <b>Solution</b></summary>

$\cos(180^\circ-\theta)=-\cos\theta$: $1^\circ$ cancels $179^\circ$, and so on. $\cos90^\circ=0$.

Only $\cos180^\circ$ is left: $\mathbf{-1}$.

**🔍 Test.** Steps of $60^\circ$: $\dfrac12-\dfrac12-1=-1$. Right.

</details>

🎯 **More of this kind:** [B1](./02-solved-numericals.md#b1) · [B2](./02-solved-numericals.md#b2) · [B3](./02-solved-numericals.md#b3) · [B4](./02-solved-numericals.md#b4) · [B5](./02-solved-numericals.md#b5) · [B6](./02-solved-numericals.md#b6) · [B14](./02-solved-numericals.md#b14) · [M3](./02-solved-numericals.md#m3) · [P1](./03-practice.md#p1) · [P2](./03-practice.md#p2) · [P3](./03-practice.md#p3) · [P5](./03-practice.md#p5) · [P33](./03-practice.md#p33) · [P44](./03-practice.md#p44)

⬇️ **Why go deeper?** One proved formula is enough for the whole chapter. Which one?

---

<a id="1-all-formulas-from-one"></a>
## 🤿 2. All formulas from one

🟦🟦⬜⬜⬜⬜⬜⬜⬜

**You know:** points on the unit circle.<br>
**The next question:** what is $\cos(A-B)$?

🎬 Both points are turned back by the angle B. The green chord keeps its length.

<img src="./assets/deep/depth2.svg" width="600" alt="Moving picture: The same chord, turned">

<img src="./assets/deep/depth2.webp" width="600" alt="2. Compound angles">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** Two points at the angles $A$ and $B$. Chord squared: $2-2(\cos A\cos B+\sin A\sin B)$.

**Step 2.** Turn both back by $B$: now at $A-B$ and $0$. Chord squared: $2-2\cos(A-B)$.

**Step 3.** Same chord: $\cos(A-B)=\cos A\cos B+\sin A\sin B$. That is the only formula to be proved.

**Step 4.** $B\to-B$ gives $\cos(A+B)$, $A\to90^\circ-A$ gives $\sin(A\pm B)$, dividing gives $\tan$.

**Step 5.** $B=A$: double angle. $B=2A$: triple angle.

**⭐ Result.** $\cos(A-B)=\cos A\cos B+\sin A\sin B$

**📎 Also useful.**

| From | You get |
|---|---|
| $B\to-B$ | $\cos(A+B)$ |
| $A\to90^\circ-A$ | $\sin(A\pm B)$ |
| divide | $\tan(A\pm B)$ |
| $B=A$ | double angle |
| $B=2A$ | triple angle |
| $\theta\to\frac\theta2$ | half angle |
| add and subtract | product to sum, sum to product |

- $\cos2\theta=2\cos^2\theta-1=1-2\sin^2\theta=\dfrac{1-\tan^2\theta}{1+\tan^2\theta}$, $\quad\sin2\theta=\dfrac{2\tan\theta}{1+\tan^2\theta}$.
- $\sin3\theta=3\sin\theta-4\sin^3\theta$, $\quad\cos3\theta=4\cos^3\theta-3\cos\theta$.
- $\sin18^\circ=\dfrac{\sqrt5-1}4$, $\quad\cos36^\circ=\dfrac{\sqrt5+1}4$.

</details>

> 🟡 **Key idea:** If you forget a formula in the exam, go back to $A\pm B$. It takes twenty seconds.

> 🟢 **Tip:** $A+B=45^\circ$: then $(1+\tan A)(1+\tan B)=2$.

> 🔴 **Careful:** $\sin(A+B)\ne\sin A+\sin B$.



### ✋ Your turn

$\cos75^\circ$ exactly?

<details><summary>💡 Hint</summary>

$45^\circ+30^\circ$.

</details>

<details><summary>✅ Answer</summary>

$\mathbf{\dfrac{\sqrt6-\sqrt2}4}$.

</details>

### 🎓 Exam level

$A$ and $B$ are acute, $\tan A=\dfrac12$, $\tan B=\dfrac13$. Find $A+B$.

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

$\tan(A+B)$.

</details>

<details><summary>✅ <b>Solution</b></summary>

$\dfrac{\frac12+\frac13}{1-\frac16}=\dfrac{5/6}{5/6}=1$.

$A+B=\mathbf{45^\circ}$.

**🔍 Test.** $26.6^\circ+18.4^\circ=45^\circ$. Right.

</details>

🎯 **More of this kind:** [B8](./02-solved-numericals.md#b8) · [B9](./02-solved-numericals.md#b9) · [B10](./02-solved-numericals.md#b10) · [M1](./02-solved-numericals.md#m1) · [M2](./02-solved-numericals.md#m2) · [M6](./02-solved-numericals.md#m6) · [A2](./02-solved-numericals.md#a2) · [P4](./03-practice.md#p4) · [P8](./03-practice.md#p8) · [P9](./03-practice.md#p9) · [P10](./03-practice.md#p10) · [P16](./03-practice.md#p16) · [P17](./03-practice.md#p17) · [P18](./03-practice.md#p18) · [P30](./03-practice.md#p30) · [JM1](./06-iit-jee.md#jm1) · [JA2](./06-iit-jee.md#ja2)

⬇️ **Why go deeper?** With these tools long sums and products melt away.

---

<a id="2-proving-an-identity-a-plan"></a>
## 🤿 3. Melting sums and products

🟦🟦🟦⬜⬜⬜⬜⬜⬜

**You know:** $A\pm B$.<br>
**The next question:** how do I turn sums into products and back?

🎬 Two arrows of equal length. Their sum lies exactly in the middle between them.

<img src="./assets/deep/depth3.svg" width="600" alt="Moving picture: Two arrows make a rhombus">

<img src="./assets/deep/depth3.webp" width="600" alt="3. Identities, sums and products">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** Add $\sin(A+B)$ and $\sin(A-B)$: one part cancels, $2\sin A\cos B$ is left.

**Step 2.** With $C=A+B$, $D=A-B$: **sum to product**.

**Step 3.** Sums: bring them to products, so that factors cancel or an equation splits.

**Step 4.** Products of cosines with doubled angles: multiply by $2\sin$ of the smallest angle.

**Step 5.** Long sums of fractions: write each as a **difference** (telescope).

**⭐ Result.** $\sin C+\sin D=2\sin\dfrac{C+D}2\cos\dfrac{C-D}2$

**📎 Also useful.**

**Proving an identity: a plan**

1. Look for squares: $\sin^2+\cos^2$, $\sec^2-\tan^2$.
2. Different angles? Bring them to the same angle.
3. Sums of sines or cosines? Make products.
4. A lonely $1$ next to a cosine? Half angle.
5. Tangents and cotangents? Go to $\sin$ and $\cos$.

Never move terms across the equals sign as if the identity were already true. Change one side until it is the other.

- $\cos C+\cos D=2\cos\dfrac{C+D}2\cos\dfrac{C-D}2$, $\quad\cos C-\cos D=-2\sin\dfrac{C+D}2\sin\dfrac{C-D}2$.
- $\sin\theta\sin(60^\circ-\theta)\sin(60^\circ+\theta)=\dfrac14\sin3\theta$, the same with $\cos$, and for $\tan$: $\tan3\theta$.
- $\cot\theta-\tan\theta=2\cot2\theta$.
- **Triangle** $A+B+C=\pi$: $\tan A+\tan B+\tan C=\tan A\tan B\tan C$.

</details>

> 🟡 **Key idea:** Sum and nothing cancels? Make a product. Product and nothing cancels? Make a sum.

> 🟢 **Tip:** Test an identity with one easy angle before you begin: $0^\circ$, $30^\circ$ or $45^\circ$.

> 🔴 **Careful:** $\cos C-\cos D$ has a **minus** sign.



### ✋ Your turn

$\sin75^\circ+\sin15^\circ$?

<details><summary>💡 Hint</summary>

$45^\circ$ and $30^\circ$.

</details>

<details><summary>✅ Answer</summary>

$2\sin45^\circ\cos30^\circ=\mathbf{\dfrac{\sqrt6}2}$.

</details>

### 🎓 Exam level

Find $\cos20^\circ\cos40^\circ\cos80^\circ$.

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Multiply by $2\sin20^\circ$.

</details>

<details><summary>✅ <b>Solution</b></summary>

$P\cdot8\sin20^\circ$: each time $2\sin x\cos x=\sin2x$: $=\sin160^\circ=\sin20^\circ$.

$P=\mathbf{\dfrac18}$.

**🔍 Test.** $0.94\cdot0.77\cdot0.17=0.125$. Right.

</details>

🎯 **More of this kind:** [B7](./02-solved-numericals.md#b7) · [B11](./02-solved-numericals.md#b11) · [M4](./02-solved-numericals.md#m4) · [M5](./02-solved-numericals.md#m5) · [M14](./02-solved-numericals.md#m14) · [M15](./02-solved-numericals.md#m15) · [A1](./02-solved-numericals.md#a1) · [A6](./02-solved-numericals.md#a6) · [A13](./02-solved-numericals.md#a13) · [A14](./02-solved-numericals.md#a14) · [P6](./03-practice.md#p6) · [P7](./03-practice.md#p7) · [P11](./03-practice.md#p11) · [P19](./03-practice.md#p19) · [P20](./03-practice.md#p20) · [P22](./03-practice.md#p22) · [P31](./03-practice.md#p31) · [P32](./03-practice.md#p32) · [P37](./03-practice.md#p37) · [P38](./03-practice.md#p38) · [JM3](./06-iit-jee.md#jm3) · [JM5](./06-iit-jee.md#jm5) · [JM6](./06-iit-jee.md#jm6) · [JA3](./06-iit-jee.md#ja3) · [JA6](./06-iit-jee.md#ja6) · [JA8](./06-iit-jee.md#ja8) · [JA9](./06-iit-jee.md#ja9) · [JA10](./06-iit-jee.md#ja10)

⬇️ **Why go deeper?** How large can such an expression become?

---

<a id="6-extreme-values-four-tools"></a>
## 🤿 4. The highest point

🟦🟦🟦🟦⬜⬜⬜⬜⬜

**You know:** $-1\le\sin x\le1$.<br>
**The next question:** what is the largest value of $3\cos x+4\sin x$? It is not $7$.

🎬 The blue and the green wave have their tops at different places. Together they reach 5.

<img src="./assets/deep/depth4.svg" width="600" alt="Moving picture: Two waves, one wave">

<img src="./assets/deep/depth4.webp" width="600" alt="4. Greatest and least values">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** Divide by $\sqrt{a^2+b^2}$: now $\dfrac a{\sqrt{\ }}=\cos\alpha$, $\dfrac b{\sqrt{\ }}=\sin\alpha$.

**Step 2.** So $a\cos x+b\sin x=\sqrt{a^2+b^2}\thinspace\cos(x-\alpha)$: one single wave.

**Step 3.** It runs from $-\sqrt{a^2+b^2}$ to $+\sqrt{a^2+b^2}$.

**Step 4.** **Quadratic** in $\sin x$ or $\cos x$: put $t$, complete the square, and remember $-1\le t\le1$.

**Step 5.** $\tan^2$ and $\cot^2$ together: AM and GM.

**⭐ Result.** $-\sqrt{a^2+b^2}\le a\cos x+b\sin x\le\sqrt{a^2+b^2}$

**📎 Also useful.**

**Four tools:**

1. $a\cos x+b\sin x$: $\pm\sqrt{a^2+b^2}$
2. Quadratic in $\sin x$ or $\cos x$: complete the square, and remember $-1\le t\le1$
3. $a^2\tan^2x+b^2\cot^2x\ge2ab$: AM and GM
4. $a^2\sec^2x+b^2\mathrm{cosec}^2x\ge(a+b)^2$: write $\sec^2=1+\tan^2$, then tool 3

$\sin^2x+\mathrm{cosec}^2x\ge2$, but $\sin x+\mathrm{cosec}\thinspace x$ can be negative: AM–GM needs positive numbers.

- $\sin x\cos x=\dfrac12\sin2x$: between $-\dfrac12$ and $\dfrac12$.
- $\sin^4x+\cos^4x=1-\dfrac12\sin^22x$: between $\dfrac12$ and $1$.

</details>

> 🟡 **Key idea:** First bring everything to **one** function of **one** angle.

> 🟢 **Tip:** Squares: use $\cos^2x=\dfrac{1+\cos2x}2$, then tool 1.

> 🔴 **Careful:** Is the vertex of your parabola inside $[-1,1]$? If not, the ends count.



### ✋ Your turn

Greatest value of $3\cos x+4\sin x+2$?

<details><summary>💡 Hint</summary>

$5+2$.

</details>

<details><summary>✅ Answer</summary>

$\mathbf7$.

</details>

### 🎓 Exam level

Find the range of $\sin^2x-4\sin x+5$ and the least value of $9\tan^2x+4\cot^2x$.

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Square. AM and GM.

</details>

<details><summary>✅ <b>Solution</b></summary>

$(t-2)^2+1$ with $t\in[-1,1]$: falls from $t=-1$ ($10$) to $t=1$ ($2$): $\mathbf{[2,10]}$.

$9\tan^2x+4\cot^2x\ge2\sqrt{36}=\mathbf{12}$, at $\tan^2x=\dfrac23$.

**🔍 Test.** $\tan^2x=\dfrac23$: $6+6=12$. Right.

</details>

🎯 **More of this kind:** [B12](./02-solved-numericals.md#b12) · [M10](./02-solved-numericals.md#m10) · [A5](./02-solved-numericals.md#a5) · [A15](./02-solved-numericals.md#a15) · [P12](./03-practice.md#p12) · [P24](./03-practice.md#p24) · [P35](./03-practice.md#p35) · [P41](./03-practice.md#p41) · [JM2](./06-iit-jee.md#jm2) · [JA4](./06-iit-jee.md#ja4)

⬇️ **Why go deeper?** Values are known. Now backwards: which $x$ gives this value?

---

<a id="3-choosing-the-way-for-an-equa"></a>
## 🤿 5. Endless, but in order

🟦🟦🟦🟦🟦⬜⬜⬜⬜

**You know:** graph and unit circle.<br>
**The next question:** how do I write down infinitely many solutions?

🎬 The dotted line cuts the wave again and again. On the circle there are only two places.

<img src="./assets/deep/depth5.svg" width="600" alt="Moving picture: Two families of solutions">

<img src="./assets/deep/depth5.webp" width="600" alt="5. Trigonometric equations">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** Find the solutions in **one turn** on the circle.

**Step 2.** $\sin x=\sin\alpha$: two places, $\alpha$ and $\pi-\alpha$. $\cos x=\cos\alpha$: $\pm\alpha$. $\tan$: $\alpha$ in each half turn.

**Step 3.** Add full turns: $+2n\pi$.

**Step 4.** Bring the equation first to **one** function, or to a **product $=0$**.

**Step 5.** Check: did you divide by something that may be $0$? Did you square?

**⭐ Result.** $\sin$: $n\pi+(-1)^n\alpha\quad\cos$: $2n\pi\pm\alpha\quad\tan$: $n\pi+\alpha$

**📎 Also useful.**

| You see | Do |
|---|---|
| $\sin^2$ and $\cos$, or $\cos^2$ and $\sin$ | one function, quadratic |
| $a\cos x+b\sin x=c$ | divide by $\sqrt{a^2+b^2}$ |
| $\sin5x+\sin3x+\dots=0$ | sum to product |
| only degree $2$ in $\sin$ and $\cos$ | divide by $\cos^2x$ (after testing $\cos x=0$) |
| $\sin x+\cos x$ and $\sin x\cos x$ | $t=\sin x+\cos x$, $\sin x\cos x=\dfrac{t^2-1}2$ |
| a sum equal to its greatest possible value | every part must be at its maximum |

**Example of the last row:** $\sin x+\cos4x=2$ needs $\sin x=1$ **and** $\cos4x=1$. $x=\dfrac\pi2$: $\cos2\pi=1$. Solution $2n\pi+\dfrac\pi2$.

- $a\cos x+b\sin x=c$ has solutions only if $\lvert c\rvert\le\sqrt{a^2+b^2}$.
- $\sin^2x=\sin^2\alpha$: $x=n\pi\pm\alpha$.

</details>

> 🟡 **Key idea:** Product $=0$ is the best form. Each factor is an easy equation.

> 🟢 **Tip:** After squaring put every solution back into the original.

> 🔴 **Careful:** Do **not** divide by $\sin x$ or $\cos x$: you lose solutions. Take it out as a factor.



### ✋ Your turn

$\sin x=\dfrac12$ for $0\le x\le2\pi$?

<details><summary>💡 Hint</summary>

Two places.

</details>

<details><summary>✅ Answer</summary>

$\mathbf{\dfrac\pi6}$ and $\mathbf{\dfrac{5\pi}6}$.

</details>

### 🎓 Exam level

Solve $\sqrt3\cos x+\sin x=1$.

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Divide by $2$.

</details>

<details><summary>✅ <b>Solution</b></summary>

$\cos\left(x-\dfrac\pi6\right)=\dfrac12$: $x-\dfrac\pi6=2n\pi\pm\dfrac\pi3$.

$x=\mathbf{2n\pi+\dfrac\pi2}$ or $x=\mathbf{2n\pi-\dfrac\pi6}$.

**🔍 Test.** $90^\circ$: $0+1=1$. $-30^\circ$: $1.5-0.5=1$. Right.

</details>

🎯 **More of this kind:** [B13](./02-solved-numericals.md#b13) · [M7](./02-solved-numericals.md#m7) · [M8](./02-solved-numericals.md#m8) · [M9](./02-solved-numericals.md#m9) · [A7](./02-solved-numericals.md#a7) · [A8](./02-solved-numericals.md#a8) · [A9](./02-solved-numericals.md#a9) · [P13](./03-practice.md#p13) · [P14](./03-practice.md#p14) · [P21](./03-practice.md#p21) · [P23](./03-practice.md#p23) · [P43](./03-practice.md#p43) · [JM4](./06-iit-jee.md#jm4) · [JM7](./06-iit-jee.md#jm7) · [JM8](./06-iit-jee.md#jm8) · [JM10](./06-iit-jee.md#jm10)

⬇️ **Why go deeper?** Some equations cannot be solved at all. But their solutions can be counted.

---

<a id="4-counting-solutions-with-a-gr"></a>
## 🤿 6. Counting instead of solving

🟦🟦🟦🟦🟦🟦⬜⬜⬜

**You know:** graphs of $\sin$, $\cos$, $\tan$.<br>
**The next question:** how many solutions has $\sin x=\dfrac x{10}$?

<img src="./assets/deep/depth6.webp" width="600" alt="6. Number of solutions">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** Draw both sides as graphs. Solutions are meeting points.

**Step 2.** Where can they be? $\lvert\sin x\rvert\le1$ gives $\lvert x\rvert\le10$.

**Step 3.** Count the arches in this interval.

**Step 4.** Look carefully at the **last** arch: does the line still reach it? Compare heights.

**Step 5.** Use symmetry. Do not forget $x=0$.

**⭐ Result.** number of solutions $=$ number of meeting points

**📎 Also useful.**

- In $[0,2\pi]$ an equation in $\sin(kx)$ usually has $2k$ solutions for a value between $-1$ and $1$ (not $0$).
- Change the variable: $0\le x\le2\pi$ becomes $0\le3x\le6\pi$: three turns.
- Ends: is $0$ allowed, is $2\pi$ allowed?

</details>

> 🟡 **Key idea:** No exact solution is needed. A careful drawing is a proof.

> 🟢 **Tip:** Write the numbers under the graph: $\pi\approx3.14$, $\dfrac{5\pi}2\approx7.85$, $3\pi\approx9.42$.

> 🔴 **Careful:** Solutions of a factor and solutions where something is not defined: cross out the forbidden ones.



### ✋ Your turn

How many solutions has $\sin3x=\dfrac12$ in $[0,2\pi]$?

<details><summary>💡 Hint</summary>

Three turns.

</details>

<details><summary>✅ Answer</summary>

$\mathbf6$.

</details>

### 🎓 Exam level

How many real solutions has $\sin x=\dfrac x{10}$?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Right side first, then double.

</details>

<details><summary>✅ <b>Solution</b></summary>

$x\gt0$: in the first arch one. Second arch ($6.28$ to $9.42$): at the top $x=7.85$ the line has $0.785\lt1$: two.

Right side $3$, left side $3$, and $0$: $\mathbf7$.

**🔍 Test.** The next arch begins at $12.57\gt10$: nothing more. Right.

</details>

🎯 **More of this kind:** [A3](./02-solved-numericals.md#a3) · [P36](./03-practice.md#p36) · [JM9](./06-iit-jee.md#jm9) · [JA5](./06-iit-jee.md#ja5)

⬇️ **Why go deeper?** From one angle to three: triangles.

---

<a id="5-the-unclear-case-step-by-ste"></a>
## 🤿 7. Triangles, and sometimes two

🟦🟦🟦🟦🟦🟦🟦⬜⬜

**You know:** Pythagoras.<br>
**The next question:** how do I find all parts of a triangle from three of them?

🎬 The red side swings. It can hit the ground at two places: two triangles.

<img src="./assets/deep/depth7.svg" width="600" alt="Moving picture: The swinging side">

<img src="./assets/deep/depth7.webp" width="600" alt="7. Sine rule, cosine rule, ambiguous case">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** **Cosine rule** (Pythagoras with a correction): $a^2=b^2+c^2-2bc\cos A$. Use it for three sides, or two sides and the angle **between** them.

**Step 2.** **Sine rule:** $\dfrac a{\sin A}=\dfrac b{\sin B}=\dfrac c{\sin C}=2R$. Use it if a side and its opposite angle are known.

**Step 3.** **Area:** $\dfrac12bc\sin A=rs=\dfrac{abc}{4R}=\sqrt{s(s-a)(s-b)(s-c)}$.

**Step 4.** Two sides and an angle **not** between them: the unclear case.

**Step 5.** The height $h=b\sin A$ decides how many triangles there are.

**⭐ Result.** $\dfrac a{\sin A}=2R,\qquad\cos A=\dfrac{b^2+c^2-a^2}{2bc}$

**📎 Also useful.**

**The unclear case** ($a$, $b$ and the acute angle $A$ given, $h=b\sin A$):

| Condition | Triangles |
|---|---|
| $a\lt h$ | $0$ |
| $a=h$ | $1$ (right angle) |
| $h\lt a\lt b$ | $2$ |
| $a\ge b$ | $1$ |

Quadratic way: $a^2=b^2+c^2-2bc\cos A$ is a quadratic in $c$. Count its positive roots.

- $r=4R\sin\dfrac A2\sin\dfrac B2\sin\dfrac C2$, $\quad\tan\dfrac A2=\dfrac r{s-a}$.
- $a=b\cos C+c\cos B$.
- Largest angle: opposite the longest side. Obtuse if $a^2\gt b^2+c^2$.

</details>

> 🟡 **Key idea:** Question with sides and sines mixed: put $a=2R\sin A$ and only angles are left (or the other way round).

> 🟢 **Tip:** Three sides: find the **largest** angle first with the cosine rule.

> 🔴 **Careful:** The sine rule gives an angle and $180^\circ$ minus it. Check both.



### ✋ Your turn

Sides $5$, $7$, $8$. The angle opposite $7$?

<details><summary>💡 Hint</summary>

Cosine rule.

</details>

<details><summary>✅ Answer</summary>

$\dfrac{25+64-49}{80}=\dfrac12$: $\mathbf{60^\circ}$.

</details>

### 🎓 Exam level

$A=30^\circ$, $b=10$, $a=6$. How many triangles, and how long is $c$?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

$h=5$.

</details>

<details><summary>✅ <b>Solution</b></summary>

$5\lt6\lt10$: **two**.

$36=100+c^2-10\sqrt3\thinspace c$: $c^2-10\sqrt3\thinspace c+64=0$.

$c=\mathbf{5\sqrt3\pm\sqrt{11}}$: about $12.0$ and $5.3$.

**🔍 Test.** Product of both $64=12.0\cdot5.3$. Right (rounded).

</details>

🎯 **More of this kind:** [M11](./02-solved-numericals.md#m11) · [M12](./02-solved-numericals.md#m12) · [A4](./02-solved-numericals.md#a4) · [A10](./02-solved-numericals.md#a10) · [A11](./02-solved-numericals.md#a11) · [P25](./03-practice.md#p25) · [P26](./03-practice.md#p26) · [P27](./03-practice.md#p27) · [P39](./03-practice.md#p39) · [P40](./03-practice.md#p40) · [JA1](./06-iit-jee.md#ja1) · [JA7](./06-iit-jee.md#ja7)

⬇️ **Why go deeper?** Now out into the world: towers, balls and waves.

---

<a id="7-trigonometry-in-physics"></a>
## 🤿 8. Towers, balls and waves

🟦🟦🟦🟦🟦🟦🟦🟦⬜

**You know:** $\tan$, sine rule, sum to product.<br>
**The next question:** where do engineers and physicists meet these formulas?

🎬 One ball flies flat, one steep. Both land at the same place.

<img src="./assets/deep/depth8.svg" width="600" alt="Moving picture: Two angles, the same range">

<img src="./assets/deep/depth8.webp" width="600" alt="8. Heights, projectiles, waves">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** **Height:** $h=d\tan\theta$. With two angles: two right triangles with the same height.

**Step 2.** If the foot cannot be reached: $h=\dfrac{\text{way walked}}{\cot\alpha-\cot\beta}$.

**Step 3.** **Ball:** range $\dfrac{u^2\sin2\theta}g$: equal for $\theta$ and $90^\circ-\theta$, greatest at $45^\circ$.

**Step 4.** **Two waves:** $\sin C+\sin D$ is a product: a fast wave with a slow envelope (beats).

**Step 5.** **Small angles:** $\sin\theta\approx\tan\theta\approx\theta$ in radians.

**⭐ Result.** $h=d\tan\theta,\qquad h=\dfrac x{\cot\alpha-\cot\beta}$

**📎 Also useful.**

| Topic | Formula used |
|---|---|
| projectile range $\dfrac{u^2\sin2\theta}g$ | $2\sin\theta\cos\theta$; equal for $\theta$ and $90^\circ-\theta$ |
| adding two waves | $\sin C+\sin D$ |
| beats | the slow factor $\cos\dfrac{C-D}2$ |
| resultant of two forces | cosine rule with the angle between them |
| small angles | $\sin\theta\approx\tan\theta\approx\theta$ (radians) |

Resultant: $R^2=P^2+Q^2+2PQ\cos\theta$. The plus sign: here $\theta$ is the angle between the arrows at **one** starting point. In the force triangle the angle is $180^\circ-\theta$.

</details>

> 🟡 **Key idea:** Draw the level line through the eye. All angles are measured from it.

> 🟢 **Tip:** $30^\circ$: $h=\dfrac d{\sqrt3}$, $45^\circ$: $h=d$, $60^\circ$: $h=d\sqrt3$.

> 🔴 **Careful:** Add the height of the eye, if it is given.



### ✋ Your turn

From $50$ m away you see the top of a tower under $60^\circ$. Its height?

<details><summary>💡 Hint</summary>

$d\tan\theta$.

</details>

<details><summary>✅ Answer</summary>

$50\sqrt3\approx\mathbf{87}$ **m**.

</details>

### 🎓 Exam level

You see a tower under $30^\circ$, walk $20$ m towards it and see it under $45^\circ$. How high is it?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

$\cot30^\circ-\cot45^\circ$.

</details>

<details><summary>✅ <b>Solution</b></summary>

$h\sqrt3-h=20$: $h=\dfrac{20}{\sqrt3-1}=10(\sqrt3+1)\approx\mathbf{27.3}$ **m**.

**🔍 Test.** Distances $27.3\sqrt3=47.3$ and $27.3$: difference $20$. Right.

</details>

🎯 **More of this kind:** [B15](./02-solved-numericals.md#b15) · [M13](./02-solved-numericals.md#m13) · [A12](./02-solved-numericals.md#a12) · [P15](./03-practice.md#p15) · [P28](./03-practice.md#p28) · [P29](./03-practice.md#p29) · [P42](./03-practice.md#p42)

⬇️ **Why go deeper?** The same triangle reaches to the stars.

---

<a id="8-how-astronomers-use-trigonom"></a>
## 🤿 9. A triangle to the stars

🟦🟦🟦🟦🟦🟦🟦🟦🟦

**You know:** tangent of a small angle.<br>
**The next question:** how can one measure the distance of a star without going there?

🎬 The Earth goes round. The near star seems to swing in front of the far ones.

<img src="./assets/deep/depth9.svg" width="600" alt="Moving picture: Parallax">

<img src="./assets/deep/depth9.webp" width="600" alt="9. Trigonometry in astronomy">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** In half a year the Earth moves from one side of its orbit to the other. A **near** star shifts against the far ones.

**Step 2.** Half of this shift is the **parallax** $p$.

**Step 3.** $d=\dfrac{1\text{ AU}}{\tan p}\approx\dfrac{1\text{ AU}}p$ ($p$ in radians).

**Step 4.** For $p=1$ arcsecond $d$ is one **parsec** $=3.26$ light years $\approx206265$ AU.

**Step 5.** The satellite Gaia measured such angles for more than a billion stars.

**⭐ Result.** $d\text{ (parsec)}=\dfrac1{p\text{ (arcseconds)}}$

**📎 Also useful.**

- **Aristarchus** (about $270$ BC) measured the angle between Sun and Moon at half moon, when the triangle Earth–Moon–Sun has a right angle at the Moon. The idea was right. The angle is $89.85^\circ$, but he took $87^\circ$, and his Sun came out about twenty times too near.
- **Aryabhata** (born $476$) gave a table of half chords, *ardha-jya*. The word travelled through Arabic into Latin, and there *jya* became *sinus*: our sine is an Indian idea.
- Height of the Pole Star above the horizon $\approx$ your latitude. In Gurugram about $28^\circ$.

</details>

> 🟡 **Key idea:** Long thin triangle: angle in radians $=$ short side $\div$ long side.

> 🔵 **Note:** Stretch out your arm: your little finger is about $1^\circ$ wide, the Moon only half of it.



### ✋ Your turn

A star has the parallax $0.1$ arcsecond. How far is it?

<details><summary>💡 Hint</summary>

$\dfrac1p$.

</details>

<details><summary>✅ Answer</summary>

$\mathbf{10}$ **parsec**, about $33$ light years.

</details>

### 🎓 Exam level

The Moon is $384\thinspace000$ km away and looks $0.52^\circ$ wide. How large is it?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Arc $=r\theta$ in radians.

</details>

<details><summary>✅ <b>Solution</b></summary>

$0.52^\circ=0.00908$: $384\thinspace000\cdot0.00908\approx\mathbf{3490}$ **km**.

**🔍 Test.** True value $3475$ km. Right.

</details>

🎯 **More of this kind:** [P45](./03-practice.md#p45)

⬇️ **Why go deeper?** You are at the bottom. One dive is left: everything together.

---

<a id="bottom"></a>
## 💎 10. The bottom: everything together

🟦🟦🟦🟦🟦🟦🟦🟦🟦 💎

Nine depths, but only **three ideas**:

| Idea | Depths | In one sentence |
|---|---|---|
| The wheel | 1, 5, 6 | Sine is a height, cosine a width; equations are places on the wheel or meetings of graphs. |
| One formula | 2, 3, 4 | From cos(A − B) come all others: double, half, sum to product, one single wave. |
| The triangle | 7, 8, 9 | Sine rule, cosine rule and tangent reach from a tower to the stars. |

### 🏁 The last dive

$f(x)=\sqrt3\sin x+\cos x$. (a) Write it as one sine. (b) Its range? (c) Its zeros in $[0^\circ,360^\circ]$? (d) Where is $f(x)=1$ in $[0^\circ,360^\circ]$? (e) A triangle has the sides $1$ and $\sqrt3$ with $30^\circ$ between them. Third side and the other angles? (f) Its circumradius?

<details><summary>🧭 <b>Strategy: which depths do I need?</b></summary>

1. Divide by $2$ (depth 4).
2. $\sqrt{a^2+b^2}$ (depth 4).
3. Sine is zero (depth 5).
4. Two families (depth 5).
5. Cosine rule (depth 7).
6. Sine rule (depth 7).

</details>

<details><summary>✅ <b>Solution</b></summary>

**(a)** $2\left(\sin x\cos30^\circ+\cos x\sin30^\circ\right)=\mathbf{2\sin(x+30^\circ)}$.

**(b)** $\mathbf{[-2,2]}$.

**(c)** $x+30^\circ=180^\circ,360^\circ$: $\mathbf{150^\circ}$ and $\mathbf{330^\circ}$.

**(d)** $\sin(x+30^\circ)=\dfrac12$: $x+30^\circ=30^\circ,150^\circ,390^\circ$: $\mathbf{0^\circ,120^\circ,360^\circ}$.

**(e)** $1+3-2\sqrt3\cdot\dfrac{\sqrt3}2=1$: third side $\mathbf1$. Equal sides $1$, $1$: angles $\mathbf{30^\circ}$ and $\mathbf{120^\circ}$.

**(f)** $2R=\dfrac1{\sin30^\circ}=2$: $\mathbf{R=1}$.

**🔍 Does it make sense?** (d) at $0^\circ$: $0+1=1$; at $120^\circ$: $\dfrac32-\dfrac12=1$. ✓

</details>

🎮 **Solved it alone? Now play the boss:** [The big wheel fair](https://namansinghpatel.github.io/JEE-Forge/play/trigonometry.html)

---

<a id="8-checks"></a>
## 🔍 11. Check your answer in ten seconds

<img src="./assets/deep/checks.webp" width="600" alt="Check your answer in ten seconds">

<details><summary>📝 Text version (copy / search)</summary>

- **Sign.** In which quadrant is the angle?
- **Size.** Is your sine between $-1$ and $1$?
- **Easy angle.** Put $0^\circ$, $30^\circ$ or $90^\circ$ into your formula.
- **Put back.** Put each solution into the original equation.
- **Triangle.** Do the angles add up to $180^\circ$, and is the longest side opposite the largest angle?

</details>

> 🟢 **Tip:** Learn only the unit circle and $\cos(A-B)$ really well. From these two you can rebuild the chapter in five minutes.

---

<a id="9-exam-traps"></a>
## ⚠️ 12. Exam traps checklist

<img src="./assets/deep/traps.webp" width="600" alt="Exam traps checklist">

<details><summary>📝 Text version (copy / search)</summary>

> 🔴 **Careful:**
>
> - [ ] **Radians** in $l=r\theta$.
> - [ ] **Quadrant** decides the sign.
> - [ ] $\sin(A+B)\ne\sin A+\sin B$.
> - [ ] $\cos C-\cos D$: **minus** sign.
> - [ ] Do not **divide** by $\sin x$ or $\cos x$.
> - [ ] $\lvert\sin x\rvert\le1$: throw away impossible values.
> - [ ] **Check** after squaring.
> - [ ] $\sin x=\sin\alpha$ has **two families** in one turn.
> - [ ] Two sides and a **not enclosed** angle: up to two triangles.
> - [ ] $\sin^{-1}x$ is an angle, not $\dfrac1{\sin x}$.

</details>

---

**Back to:** [Concepts](./01-concepts.md) · [Practice](./03-practice.md) · [IIT-JEE Zone](./06-iit-jee.md)
