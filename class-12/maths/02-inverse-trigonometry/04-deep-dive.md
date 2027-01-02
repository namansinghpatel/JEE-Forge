# Inverse Trigonometric Functions — Deep Dive

> **Start at the surface and go down, one step at a time.** Every depth answers a question that the depth above left open. Nothing falls from the sky.
> At each depth: look at the picture, follow the steps, then do **✋ Your turn** on paper. Did it work? Go deeper. Did it not? Go up one depth.
> Angles in radians: $\pi=180^\circ$, $\frac\pi2=1.57$, $\pi=3.14$, $2\pi=6.28$. $\sin^{-1}$ always means the principal value.

> 🎮 **Play the chapter:** [The stone observatory](https://namansinghpatel.github.io/JEE-Forge/play/inverse-trigonometry.html) joins the ideas in one story, with points and a boss. It opens in the browser, on the laptop and on the phone.

> 🖨️ **Print it in colour:** [deep-dive.pdf](./assets/deep-dive.pdf)

## 📑 The way down

<img src="./assets/deep/map.webp" width="600" alt="Map of the dive">

1. [Cut, so that there is a way back](#2-why-just-these-ranges)
2. [Values and negative inputs](#3-values-worth-knowing)
3. [There and back: the zigzag](#zigzag)
4. [Partners and the triangle](#partners-and-triangle)
5. [Where does the π come from?](#4-where-does-the-come-from)
6. [Double angles and clever letters](#5-graph-of-the-double-angle)
7. [Equations and extreme values](#6-largest-and-smallest-values)
8. [Sums that swallow themselves](#7-factor-then-telescope)
9. [Angles in the sky](#9-angles-in-the-sky)
10. [The bottom: everything together](#bottom)
11. [Check your answer in ten seconds](#8-checks)
12. [Exam traps checklist](#9-exam-traps)

New here? Begin with [Learn](./00-learn.md). Related: [Concepts](./01-concepts.md) · [Solved Numericals](./02-solved-numericals.md) · [Formula Sheet](./05-formula-recap.md)

---

<a id="2-why-just-these-ranges"></a>
## 🤿 1. Cut, so that there is a way back

🟦⬜⬜⬜⬜⬜⬜⬜⬜

**You know:** an inverse needs a one-one function.<br>
**The next question:** sine repeats for ever. How can it have an inverse?

🎬 The red line meets the wave again and again, but the yellow piece only once.

<img src="./assets/deep/depth1.svg" width="600" alt="Moving picture: Cut one clean piece out of the wave">

<img src="./assets/deep/depth1.webp" width="600" alt="1. Principal ranges">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** $\sin\theta=\frac12$ has endless solutions. For $\sin^{-1}$ keep **one** piece.

**Step 2.** Three wishes: every value is reached, only once, and the acute angles are inside.

**Step 3.** $\sin^{-1}$: $[-1,1]\to\left[-\frac\pi2,\frac\pi2\right]$, $\ \cos^{-1}$: $[-1,1]\to[0,\pi]$.

**Step 4.** $\tan^{-1}$: $\mathbb R\to\left(-\frac\pi2,\frac\pi2\right)$, $\ \cot^{-1}$: $\mathbb R\to(0,\pi)$.

**Step 5.** $\sec^{-1}x=\cos^{-1}\frac1x$ and $\mathrm{cosec}^{-1}x=\sin^{-1}\frac1x$ for $|x|\ge1$.

**⭐ Result.** $\sin^{-1}x$ = the angle **in the home piece** whose sine is $x$

**📎 Also useful.**

<a id="1-a-plan-for-every-question"></a>

**A plan for every question of this chapter**

| Seen | First step |
|---|---|
| $\sin^{-1}(\sin\ldots)$ | bring the angle into the range |
| negative input | pull out the minus: odd, or $\pi-\ldots$ |
| $\sin^{-1}$ and $\cos^{-1}$ together | $\frac\pi2-\ldots$ |
| different functions | triangle, all to $\tan^{-1}$ |
| two $\tan^{-1}$ | look at $xy$ against $1$ |
| $\sqrt{1\pm x^2}$ | substitution |
| equation | solve, then **test** |
| long sum | telescope |

**Why just these pieces?**

- $\sin$: from $-\frac\pi2$ to $\frac\pi2$ rises from $-1$ to $1$.
- $\cos$: from $0$ to $\pi$ falls from $1$ to $-1$. On $\left[-\frac\pi2,\frac\pi2\right]$ it would never be negative.
- $\sec$ takes the range of $\cos^{-1}$ without $\frac\pi2$; $\mathrm{cosec}$ that of $\sin^{-1}$ without $0$.
- Some old books give $\sec^{-1}$ the range $\left[0,\frac\pi2\right)\cup\left[\pi,\frac{3\pi}2\right)$. NCERT and JEE use $[0,\pi]\setminus\lbrace\frac\pi2\rbrace$.

</details>

> 🟡 **Key idea:** Two families: sin, tan, cosec live around $0$; cos, cot, sec between $0$ and $\pi$.

> 🟢 **Tip:** Domain question: write $-1\le\text{input}\le1$ and solve both sides.

> 🔴 **Careful:** $\sin^{-1}x\ne\dfrac1{\sin x}$.



### ✋ Your turn

Domain of $\sin^{-1}(2x-1)$?

<details><summary>💡 Hint</summary>

$-1\le2x-1\le1$.

</details>

<details><summary>✅ Answer</summary>

$\mathbf{[0,1]}$.

</details>

### 🎓 Exam level

(a) Domain of $\sin^{-1}\dfrac{x^2-5}4$? (b) Range of $2\sin^{-1}x+\cos^{-1}x$?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Two inequalities. Partners.

</details>

<details><summary>✅ <b>Solution</b></summary>

**(a)** $1\le x^2\le9$: $\mathbf{[-3,-1]\cup[1,3]}$.

**(b)** $=\dfrac\pi2+\sin^{-1}x$: $\mathbf{[0,\pi]}$.

**🔍 Test.** (b) $x=-1$: $-\pi+\pi=0$. $x=1$: $\pi+0$. Right.

</details>

🎯 **More of this kind:** [B4](./02-solved-numericals.md#b4) · [M1](./02-solved-numericals.md#m1) · [A2](./02-solved-numericals.md#a2) · [A9](./02-solved-numericals.md#a9) · [P4](./03-practice.md#p4) · [P18](./03-practice.md#p18) · [JM8](./06-iit-jee.md#jm8)

⬇️ **Why go deeper?** The pieces are fixed. What happens to negative inputs?

---

<a id="3-values-worth-knowing"></a>
## 🤿 2. Values and negative inputs

🟦🟦⬜⬜⬜⬜⬜⬜⬜

**You know:** the home pieces.<br>
**The next question:** what is $\cos^{-1}$ of a negative number?

🎬 $x$ and $-x$ are mirror images. Their two angles together are a straight line: $180^\circ$.

<img src="./assets/deep/depth2.svg" width="600" alt="Moving picture: Negative input: odd or from π">

<img src="./assets/deep/depth2.webp" width="600" alt="2. Values and negative inputs">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** **Odd:** $\sin^{-1}(-x)=-\sin^{-1}x$, likewise $\tan^{-1}$, $\mathrm{cosec}^{-1}$.

**Step 2.** **From $\pi$:** $\cos^{-1}(-x)=\pi-\cos^{-1}x$, likewise $\cot^{-1}$, $\sec^{-1}$.

**Step 3.** First pull out the minus, then read the table.

**Step 4.** The result must lie in the home piece. Check it!

**Step 5.** $\cot^{-1}$ of a negative number is larger than $\dfrac\pi2$.

**⭐ Result.** $\cos^{-1}\left(-\frac12\right)=\pi-\dfrac\pi3=\dfrac{2\pi}3$

**📎 Also useful.**

| $x$ | $\sin^{-1}x$ | $\cos^{-1}x$ | $\tan^{-1}x$ |
|---|---|---|---|
| $0$ | $0$ | $\frac\pi2$ | $0$ |
| $\frac12$ | $\frac\pi6$ | $\frac\pi3$ | |
| $\frac1{\sqrt3}$ | | | $\frac\pi6$ |
| $\frac1{\sqrt2}$ | $\frac\pi4$ | $\frac\pi4$ | |
| $\frac{\sqrt3}2$ | $\frac\pi3$ | $\frac\pi6$ | |
| $1$ | $\frac\pi2$ | $0$ | $\frac\pi4$ |
| $\sqrt3$ | | | $\frac\pi3$ |

- $\tan^{-1}(2-\sqrt3)=\frac\pi{12}$, $\ \tan^{-1}(\sqrt2-1)=\frac\pi8$, $\ \sin^{-1}\frac{\sqrt5-1}4=\frac\pi{10}$.
- $\cot^{-1}x=\tan^{-1}\dfrac1x$ only for $x\gt0$; for $x\lt0$: $\pi+\tan^{-1}\dfrac1x$.
- So $\tan^{-1}x+\tan^{-1}\dfrac1x=\dfrac\pi2$ for $x\gt0$, but $-\dfrac\pi2$ for $x\lt0$.

</details>

> 🟡 **Key idea:** Around $0$: odd. Between $0$ and $\pi$: take from $\pi$.

> 🟢 **Tip:** Say it as a question: "Which angle in the piece has this cosine?"

> 🔴 **Careful:** $\cos^{-1}(-x)=-\cos^{-1}x$ is never right: the range has no negative angles.



### ✋ Your turn

$\cos^{-1}\left(-\frac12\right)+\sin^{-1}\left(-\frac12\right)$?

<details><summary>💡 Hint</summary>

$\frac{2\pi}3$ and $-\frac\pi6$.

</details>

<details><summary>✅ Answer</summary>

$\mathbf{\dfrac\pi2}$.

</details>

### 🎓 Exam level

$\tan^{-1}(-\sqrt3)+\cot^{-1}\left(-\dfrac1{\sqrt3}\right)+\sec^{-1}(-2)$?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

One after the other.

</details>

<details><summary>✅ <b>Solution</b></summary>

$-\dfrac\pi3+\left(\pi-\dfrac\pi3\right)+\left(\pi-\dfrac\pi3\right)=\mathbf\pi$.

**🔍 Test.** $\cot\dfrac{2\pi}3=-\dfrac1{\sqrt3}$ and $\sec\dfrac{2\pi}3=-2$. Right.

</details>

🎯 **More of this kind:** [B1](./02-solved-numericals.md#b1) · [B2](./02-solved-numericals.md#b2) · [B3](./02-solved-numericals.md#b3) · [A6](./02-solved-numericals.md#a6) · [P1](./03-practice.md#p1) · [P2](./03-practice.md#p2) · [P3](./03-practice.md#p3) · [P8](./03-practice.md#p8) · [P10](./03-practice.md#p10)

⬇️ **Why go deeper?** There and back: does one always come home?

---

<a id="zigzag"></a>
## 🤿 3. There and back: the zigzag

🟦🟦🟦⬜⬜⬜⬜⬜⬜

**You know:** the home piece.<br>
**The next question:** what is $\sin^{-1}(\sin10)$?

🎬 The orange point below is $\theta$, the one on the zigzag is the answer.

<img src="./assets/deep/depth3.svg" width="600" alt="Moving picture: The zigzag">

<img src="./assets/deep/depth3.webp" width="600" alt="3. Zigzag graph">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** **Always:** $\sin(\sin^{-1}x)=x$ for allowed $x$.

**Step 2.** **Other way round:** $\sin^{-1}(\sin\theta)=\theta$ only in the home piece.

**Step 3.** Outside: find the **twin** in the home piece with the same sine.

**Step 4.** $\cos^{-1}(\cos\theta)$: $\theta$ on $[0,\pi]$, $2\pi-\theta$ on $[\pi,2\pi]$, then repeat.

**Step 5.** $\tan^{-1}(\tan\theta)=\theta-n\pi$: subtract the nearest multiple of $\pi$.

**⭐ Result.** $\sin^{-1}(\sin\theta)=\pi-\theta$ on $\left[\frac\pi2,\frac{3\pi}2\right]$, $\quad\theta-2\pi$ on $\left[\frac{3\pi}2,\frac{5\pi}2\right]$

**📎 Also useful.**

- In numbers: $\frac\pi2=1.57$, $\pi=3.14$, $\frac{3\pi}2=4.71$, $2\pi=6.28$, $\frac{5\pi}2=7.85$, $3\pi=9.42$.
- $\sin^{-1}\left(\sin\frac{2\pi}3\right)=\frac\pi3$. $\ \cos^{-1}(\cos5)=2\pi-5$, not $5$.
- **Mixed:** $\sin^{-1}(\cos\theta)=\dfrac\pi2-\cos^{-1}(\cos\theta)$: first the partner, then the zigzag.
- Equations with a zigzag: draw it and lay the other graph over it.

</details>

> 🟡 **Key idea:** The answer must lie in the home piece and have the same sine.

> 🟢 **Tip:** No $\pi$ in the angle? Then it is radians: compare with the numbers above.

> 🔴 **Careful:** $\sin^{-1}(\sin10)=3\pi-10$, a **negative** number. $10$ is wrong and $10-3\pi$, too.



### ✋ Your turn

$\sin^{-1}\left(\sin\frac{3\pi}4\right)$?

<details><summary>💡 Hint</summary>

Twin: $\pi-\theta$.

</details>

<details><summary>✅ Answer</summary>

$\mathbf{\dfrac\pi4}$.

</details>

### 🎓 Exam level

(a) $\sin^{-1}(\sin10)+\cos^{-1}(\cos10)+\tan^{-1}(\tan10)$? (b) How many solutions has $\sin^{-1}(\sin x)=\dfrac x5$?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Each to its own piece. Then draw.

</details>

<details><summary>✅ <b>Solution</b></summary>

**(a)** $(3\pi-10)+(4\pi-10)+(10-3\pi)=\mathbf{4\pi-10}$.

**(b)** The line reaches the height $\frac\pi2$ at $x=\frac{5\pi}2$: just a peak. Falling piece: $\pi-x=\frac x5$: $x=\frac{5\pi}6$. So $0,\ \pm\frac{5\pi}6,\ \pm\frac{5\pi}2$: $\mathbf5$.

**🔍 Test.** (a) $-0.58+2.57+0.58=2.57$; each lies in its piece. Right.

</details>

🎯 **More of this kind:** [B5](./02-solved-numericals.md#b5) · [B6](./02-solved-numericals.md#b6) · [M2](./02-solved-numericals.md#m2) · [M3](./02-solved-numericals.md#m3) · [A1](./02-solved-numericals.md#a1) · [P5](./03-practice.md#p5) · [P6](./03-practice.md#p6) · [P19](./03-practice.md#p19) · [P20](./03-practice.md#p20) · [P33](./03-practice.md#p33) · [JM1](./06-iit-jee.md#jm1) · [JM9](./06-iit-jee.md#jm9) · [JA5](./06-iit-jee.md#ja5) · [JA6](./06-iit-jee.md#ja6) · [JA10](./06-iit-jee.md#ja10)

⬇️ **Why go deeper?** One angle, but many names. How do you change the name?

---

<a id="partners-and-triangle"></a>
## 🤿 4. Partners and the triangle

🟦🟦🟦🟦⬜⬜⬜⬜⬜

**You know:** $\sin$, $\cos$, $\tan$ in a right triangle.<br>
**The next question:** how do you turn $\sin^{-1}$ into $\tan^{-1}$?

🎬 One triangle: $\alpha$ has three names, and $\beta$ is its partner.

<img src="./assets/deep/depth4.svg" width="600" alt="Moving picture: One triangle, all functions">

<img src="./assets/deep/depth4.webp" width="600" alt="4. Triangle, partners">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** **Partners:** $\sin^{-1}x+\cos^{-1}x=\dfrac\pi2$, also $\tan^{-1}+\cot^{-1}$ and $\sec^{-1}+\mathrm{cosec}^{-1}$.

**Step 2.** $\alpha=\sin^{-1}x$: opposite $x$, hypotenuse $1$, adjacent $\sqrt{1-x^2}$.

**Step 3.** Read off every other function.

**Step 4.** $\tan^{-1}x$: opposite $x$, adjacent $1$, hypotenuse $\sqrt{1+x^2}$.

**Step 5.** Negative input? First pull out the minus, then draw.

**⭐ Result.** $\sin^{-1}x=\cos^{-1}\sqrt{1-x^2}=\tan^{-1}\dfrac x{\sqrt{1-x^2}}\quad(0\le x\lt1)$

**📎 Also useful.**

- $\cos(\sin^{-1}x)=\sqrt{1-x^2}$ for **all** $x$ in $[-1,1]$.
- $\sin(\tan^{-1}x)=\dfrac x{\sqrt{1+x^2}}$, $\ \cos(\tan^{-1}x)=\dfrac1{\sqrt{1+x^2}}$.
- Nested terms: begin inside, one triangle per step.
- Both kinds in one equation: replace $\cos^{-1}x$ by $\dfrac\pi2-\sin^{-1}x$.
- Triangles worth knowing: $3,4,5$; $5,12,13$; $8,15,17$; $7,24,25$.

</details>

> 🟡 **Key idea:** An inverse function **is** an angle. Give it a letter and draw it.

> 🟢 **Tip:** $\sin^{-1}\frac35=\cos^{-1}\frac45=\tan^{-1}\frac34$.

> 🔴 **Careful:** $\sin^{-1}x=\cos^{-1}\sqrt{1-x^2}$ fails for negative $x$: left negative, right positive.



### ✋ Your turn

$\sin\left(\tan^{-1}\frac34\right)$?

<details><summary>💡 Hint</summary>

Triangle $3,4,5$.

</details>

<details><summary>✅ Answer</summary>

$\mathbf{\dfrac35}$.

</details>

### 🎓 Exam level

(a) $\cos\left(2\sin^{-1}\frac13\right)$? (b) $\tan\left(\cos^{-1}\left(-\frac35\right)\right)$? (c) Solve $\sin^{-1}x=\cos^{-1}x+\dfrac\pi6$.

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Letter, triangle, sign.

</details>

<details><summary>✅ <b>Solution</b></summary>

**(a)** $1-2\sin^2\alpha=1-\dfrac29=\mathbf{\dfrac79}$.

**(b)** Angle between $\frac\pi2$ and $\pi$: $\tan$ negative: $\mathbf{-\dfrac43}$.

**(c)** $2u=\dfrac\pi2+\dfrac\pi6$: $u=\dfrac\pi3$, $x=\mathbf{\dfrac{\sqrt3}2}$.

**🔍 Test.** (c) $\dfrac\pi3=\dfrac\pi6+\dfrac\pi6$. Right.

</details>

🎯 **More of this kind:** [B7](./02-solved-numericals.md#b7) · [B8](./02-solved-numericals.md#b8) · [B9](./02-solved-numericals.md#b9) · [M4](./02-solved-numericals.md#m4) · [M5](./02-solved-numericals.md#m5) · [M6](./02-solved-numericals.md#m6) · [M10](./02-solved-numericals.md#m10) · [A11](./02-solved-numericals.md#a11) · [A12](./02-solved-numericals.md#a12) · [P7](./03-practice.md#p7) · [P9](./03-practice.md#p9) · [P11](./03-practice.md#p11) · [P13](./03-practice.md#p13) · [P14](./03-practice.md#p14) · [P16](./03-practice.md#p16) · [P17](./03-practice.md#p17) · [P21](./03-practice.md#p21) · [P22](./03-practice.md#p22) · [P28](./03-practice.md#p28) · [P35](./03-practice.md#p35) · [P37](./03-practice.md#p37) · [JM3](./06-iit-jee.md#jm3) · [JA1](./06-iit-jee.md#ja1) · [JA8](./06-iit-jee.md#ja8)

⬇️ **Why go deeper?** All names lead to $\tan^{-1}$. Now two of them are added.

---

<a id="4-where-does-the-come-from"></a>
## 🤿 5. Where does the π come from?

🟦🟦🟦🟦🟦⬜⬜⬜⬜

**You know:** $\tan(A+B)=\dfrac{\tan A+\tan B}{1-\tan A\tan B}$.<br>
**The next question:** why is the formula sometimes wrong by $\pi$?

🎬 The two slopes add up. When the green line passes $90^\circ$, the calculator answers with a negative angle.

<img src="./assets/deep/depth5.svg" width="600" alt="Moving picture: Two slopes on top of each other">

<img src="./assets/deep/depth5.webp" width="600" alt="5. Sum of two arctangents">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** $\tan(A+B)=\dfrac{x+y}{1-xy}$ is always right.

**Step 2.** But tangent knows the angle only **up to a multiple of** $\pi$.

**Step 3.** $A+B\lt\dfrac\pi2\iff\tan A\lt\cot B\iff xy\lt1$ (for $x,y\gt0$).

**Step 4.** $xy\gt1$: the sum is past $\dfrac\pi2$: **add $\pi$** (both negative: subtract $\pi$).

**Step 5.** Difference: $\tan^{-1}\dfrac{x-y}{1+xy}$ for $xy\gt-1$.

**⭐ Result.** $\tan^{-1}2+\tan^{-1}3=\pi+\tan^{-1}(-1)=\dfrac{3\pi}4$

**📎 Also useful.**

| Case | $\tan^{-1}x+\tan^{-1}y$ |
|---|---|
| $xy\lt1$ | $\tan^{-1}\frac{x+y}{1-xy}$ |
| $xy\gt1$, both positive | the same $+\pi$ |
| $xy\gt1$, both negative | the same $-\pi$ |
| $xy=1$ | $\pm\frac\pi2$ |

> [!IMPORTANT]
> The coaching notes have the sign of this correction the wrong way round. Test: $\tan^{-1}2+\tan^{-1}3$ must be above $90^\circ$.

**Three angles:** all positive: sum $\pi$ if $x+y+z=xyz$; sum $\dfrac\pi2$ if $xy+yz+zx=1$. Known: $\tan^{-1}1+\tan^{-1}2+\tan^{-1}3=\pi$.

**Sines and cosines:**

- $\sin^{-1}x+\sin^{-1}y=\sin^{-1}\left(x\sqrt{1-y^2}+y\sqrt{1-x^2}\right)$ for $x^2+y^2\le1$ or $xy\le0$. Both positive and $x^2+y^2\gt1$: $\pi-\sin^{-1}(\ldots)$.
- $\cos^{-1}x+\cos^{-1}y=\cos^{-1}\left(xy-\sqrt{1-x^2}\sqrt{1-y^2}\right)$ for $x+y\ge0$.
- Safer: change both to $\tan^{-1}$ with triangles.

</details>

> 🟡 **Key idea:** First estimate the sum, then use the formula.

> 🟢 **Tip:** Each $\tan^{-1}$ of a number above $1$ is more than $45^\circ$.

> 🔴 **Careful:** A negative answer for the sum of two positive angles cannot be right.



### ✋ Your turn

$\tan^{-1}\frac12+\tan^{-1}\frac13$?

<details><summary>💡 Hint</summary>

$xy=\frac16$.

</details>

<details><summary>✅ Answer</summary>

$\mathbf{\dfrac\pi4}$.

</details>

### 🎓 Exam level

$\sin^{-1}\dfrac45+\sin^{-1}\dfrac{12}{13}$ with one $\tan^{-1}$?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Triangles: $\frac43$ and $\frac{12}5$.

</details>

<details><summary>✅ <b>Solution</b></summary>

$xy=\dfrac{16}5\gt1$: $\pi+\tan^{-1}\dfrac{\frac43+\frac{12}5}{1-\frac{16}5}=\pi+\tan^{-1}\left(-\dfrac{56}{33}\right)=\mathbf{\pi-\tan^{-1}\dfrac{56}{33}}$.

**🔍 Test.** $53.1^\circ+67.4^\circ=120.5^\circ$; $180^\circ-59.5^\circ=120.5^\circ$. Right.

</details>

🎯 **More of this kind:** [B11](./02-solved-numericals.md#b11) · [B12](./02-solved-numericals.md#b12) · [M7](./02-solved-numericals.md#m7) · [M8](./02-solved-numericals.md#m8) · [M13](./02-solved-numericals.md#m13) · [A3](./02-solved-numericals.md#a3) · [A7](./02-solved-numericals.md#a7) · [A8](./02-solved-numericals.md#a8) · [P12](./03-practice.md#p12) · [P24](./03-practice.md#p24) · [P27](./03-practice.md#p27) · [P29](./03-practice.md#p29) · [P38](./03-practice.md#p38) · [P42](./03-practice.md#p42) · [JM4](./06-iit-jee.md#jm4) · [JM7](./06-iit-jee.md#jm7) · [JA4](./06-iit-jee.md#ja4)

⬇️ **Why go deeper?** And if both angles are equal?

---

<a id="5-graph-of-the-double-angle"></a>
## 🤿 6. Double angles and clever letters

🟦🟦🟦🟦🟦🟦⬜⬜⬜

**You know:** $\sin2\theta=\dfrac{2\tan\theta}{1+\tan^2\theta}$.<br>
**The next question:** how do you simplify terms with $1+x^2$ or $1-x^2$?

🎬 Blue: twice the arctangent. Past $x=1$ the angle $2\theta$ leaves the home piece, and the curve turns back.

<img src="./assets/deep/depth6.svg" width="600" alt="Moving picture: The double angle has corners">

<img src="./assets/deep/depth6.webp" width="600" alt="6. Double angle graph">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** See $1+x^2$: put $x=\tan\theta$. See $1-x^2$: $x=\sin\theta$. See $x^2-1$: $x=\sec\theta$.

**Step 2.** See $\sqrt{\dfrac{1-x}{1+x}}$: $x=\cos2\theta$.

**Step 3.** For $|x|\le1$: $2\tan^{-1}x=\sin^{-1}\dfrac{2x}{1+x^2}$; for $|x|\lt1$ also $=\tan^{-1}\dfrac{2x}{1-x^2}$.

**Step 4.** Outside it is a zigzag: $\pi-2\tan^{-1}x$ for $x\gt1$.

**Step 5.** After substituting, always ask: in which piece lies the new angle?

**⭐ Result.** $\sin^{-1}\dfrac{2x}{1+x^2}=\pi-2\tan^{-1}x\quad(x\ge1)$

**📎 Also useful.**

| Expression | For $x\gt1$ | For $x\lt-1$ |
|---|---|---|
| $\tan^{-1}\frac{2x}{1-x^2}$ | $2\tan^{-1}x-\pi$ | $2\tan^{-1}x+\pi$ |
| $\sin^{-1}\frac{2x}{1+x^2}$ | $\pi-2\tan^{-1}x$ | $-\pi-2\tan^{-1}x$ |

- $\cos^{-1}\dfrac{1-x^2}{1+x^2}=2|\tan^{-1}x|$ for all $x$.
- $2\sin^{-1}x=\sin^{-1}\left(2x\sqrt{1-x^2}\right)$ for $|x|\le\frac1{\sqrt2}$.
- $3\sin^{-1}x=\sin^{-1}(3x-4x^3)$ for $|x|\le\frac12$.
- $3\tan^{-1}x=\tan^{-1}\dfrac{3x-x^3}{1-3x^2}$ for $|x|\lt\frac1{\sqrt3}$.
- $\tan^{-1}\dfrac{\cos x}{1-\sin x}=\dfrac\pi4+\dfrac x2$ for $-\frac{3\pi}2\lt x\lt\frac\pi2$.

**Graph of** $\sin^{-1}\dfrac{2x}{1+x^2}$: highest and lowest point $\pm\frac\pi2$ at $x=\pm1$, sharp corners there. **Derivative:** $\dfrac2{1+x^2}$ inside, $-\dfrac2{1+x^2}$ outside, none at $\pm1$.

</details>

> 🟡 **Key idea:** Substitute so that the root or the fraction disappears.

> 🟢 **Tip:** "Number of solutions" or "not differentiable at": draw this graph.

> 🔴 **Careful:** $\sqrt{1+\cos2x}=\sqrt2\thinspace|\cos x|$: do not forget the bars.



### ✋ Your turn

$2\tan^{-1}\frac13$ as one $\tan^{-1}$?

<details><summary>💡 Hint</summary>

$\dfrac{2x}{1-x^2}$.

</details>

<details><summary>✅ Answer</summary>

$\mathbf{\tan^{-1}\dfrac34}$.

</details>

### 🎓 Exam level

(a) Simplify $\tan^{-1}\dfrac{\sqrt{1+x^2}-1}x$. (b) $\sin^{-1}\dfrac{2x}{1+x^2}$ at $x=\sqrt3$: compare with $2\tan^{-1}x$.

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

(a) $x=\tan\theta$.

</details>

<details><summary>✅ <b>Solution</b></summary>

**(a)** $\dfrac{\sec\theta-1}{\tan\theta}=\dfrac{1-\cos\theta}{\sin\theta}=\tan\dfrac\theta2$: $\mathbf{\dfrac12\tan^{-1}x}$.

**(b)** $\sin^{-1}\dfrac{\sqrt3}2=\mathbf{\dfrac\pi3}$, but $2\tan^{-1}\sqrt3=\dfrac{2\pi}3$.

**🔍 Test.** (b) $\pi-\dfrac{2\pi}3=\dfrac\pi3$. Right.

</details>

🎯 **More of this kind:** [B10](./02-solved-numericals.md#b10) · [B13](./02-solved-numericals.md#b13) · [B14](./02-solved-numericals.md#b14) · [M9](./02-solved-numericals.md#m9) · [A13](./02-solved-numericals.md#a13) · [P23](./03-practice.md#p23) · [P25](./03-practice.md#p25) · [P26](./03-practice.md#p26) · [P31](./03-practice.md#p31) · [P39](./03-practice.md#p39) · [P45](./03-practice.md#p45) · [JM2](./06-iit-jee.md#jm2) · [JA7](./06-iit-jee.md#ja7)

⬇️ **Why go deeper?** Now the unknown stands inside. What does one have to watch?

---

<a id="6-largest-and-smallest-values"></a>
## 🤿 7. Equations and extreme values

🟦🟦🟦🟦🟦🟦🟦⬜⬜

**You know:** partners, sum formula.<br>
**The next question:** which solutions are false, and how large can an expression become?

🎬 The orange point rolls through the bowl. It may not leave the two ends.

<img src="./assets/deep/depth7.svg" width="600" alt="Moving picture: A bowl for the squares">

<img src="./assets/deep/depth7.webp" width="600" alt="7. Largest and smallest values">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** Domain first.

**Step 2.** Bring all to one kind, take $\tan$ or $\sin$ of both sides, solve.

**Step 3.** **Test every solution:** taking the sine can bring in false ones.

**Step 4.** Extreme values: put $u=\sin^{-1}x$; then it is a parabola in $u$.

**Step 5.** $u$ has **ends**: look at the vertex and at both ends.

**⭐ Result.** $\dfrac{\pi^2}8\le(\sin^{-1}x)^2+(\cos^{-1}x)^2\le\dfrac{5\pi^2}4$

**📎 Also useful.**

$$S=u^2+\left(\frac\pi2-u\right)^2=2\left(u-\frac\pi4\right)^2+\frac{\pi^2}8$$

- Smallest $\dfrac{\pi^2}8$ at $u=\dfrac\pi4$, largest $\dfrac{5\pi^2}4$ at $u=-\dfrac\pi2$. At $u=\dfrac\pi2$ it is only $\dfrac{\pi^2}4$.
- **All at the maximum:** $\sin^{-1}x+\sin^{-1}y+\sin^{-1}z=\dfrac{3\pi}2$: each is $\dfrac\pi2$, so $x=y=z=1$. The same with $\cos^{-1}$ and $3\pi$: all $-1$.

</details>

> 🟡 **Key idea:** A sum that reaches its largest possible value leaves no freedom.

> 🟢 **Tip:** Test with a rough estimate: signs and size in degrees.

> 🔴 **Careful:** The last step, testing, is where most marks are lost.



### ✋ Your turn

$\sin^{-1}x+\sin^{-1}y=\pi$: $x$ and $y$?

<details><summary>💡 Hint</summary>

Largest value of each: $\frac\pi2$.

</details>

<details><summary>✅ Answer</summary>

$\mathbf{x=y=1}$.

</details>

### 🎓 Exam level

Solve $\tan^{-1}2x+\tan^{-1}3x=\dfrac\pi4$.

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Tangent of both sides.

</details>

<details><summary>✅ <b>Solution</b></summary>

$\dfrac{5x}{1-6x^2}=1$: $6x^2+5x-1=0$: $x=\dfrac16$ or $-1$.

$x=-1$: the left side is negative: false. $x=\mathbf{\dfrac16}$.

**🔍 Test.** $\tan^{-1}\frac13+\tan^{-1}\frac12=\frac\pi4$. Right.

</details>

🎯 **More of this kind:** [B15](./02-solved-numericals.md#b15) · [M11](./02-solved-numericals.md#m11) · [M12](./02-solved-numericals.md#m12) · [M14](./02-solved-numericals.md#m14) · [A4](./02-solved-numericals.md#a4) · [A5](./02-solved-numericals.md#a5) · [A10](./02-solved-numericals.md#a10) · [A14](./02-solved-numericals.md#a14) · [P15](./03-practice.md#p15) · [P32](./03-practice.md#p32) · [P34](./03-practice.md#p34) · [P40](./03-practice.md#p40) · [P41](./03-practice.md#p41) · [JM6](./06-iit-jee.md#jm6) · [JA2](./06-iit-jee.md#ja2) · [JA9](./06-iit-jee.md#ja9)

⬇️ **Why go deeper?** From two angles to endless many.

---

<a id="7-factor-then-telescope"></a>
## 🤿 8. Sums that swallow themselves

🟦🟦🟦🟦🟦🟦🟦🟦⬜

**You know:** $\tan^{-1}b-\tan^{-1}a=\tan^{-1}\dfrac{b-a}{1+ab}$.<br>
**The next question:** how do you add endless many arctangents?

🎬 Each step climbs the wall by one brick. The angles get smaller, the sum stays below $90^\circ$.

<img src="./assets/deep/depth8.svg" width="600" alt="Moving picture: Steps that swallow each other">

<img src="./assets/deep/depth8.webp" width="600" alt="8. Telescoping arctangents">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** Make the denominator $1+\ldots$.

**Step 2.** Split the rest into two factors $a\cdot b$ whose **difference is the numerator**.

**Step 3.** Each term becomes $\tan^{-1}b-\tan^{-1}a$.

**Step 4.** Neighbours cancel: last $-$ first.

**Step 5.** Without end: $\tan^{-1}(\text{huge})\to\dfrac\pi2$.

**⭐ Result.** $\displaystyle\sum_{n=1}^N\tan^{-1}\frac1{1+n+n^2}=\tan^{-1}(N+1)-\frac\pi4$

**📎 Also useful.**

| Term | Trick | Sum to $\infty$ |
|---|---|---|
| $\tan^{-1}\frac1{n^2+n+1}$, $n\ge1$ | $n,\ n+1$ | $\frac\pi4$ |
| $\tan^{-1}\frac1{2n^2}$, $n\ge1$ | $\frac2{4n^2}$: $2n-1,\ 2n+1$ | $\frac\pi4$ |
| $\tan^{-1}\frac{2^{n-1}}{1+2^{2n-1}}$, $n\ge1$ | $2^{n-1},\ 2^n$ | $\frac\pi4$ |
| $\cot^{-1}(n^2+\frac34)$, $n\ge1$ | $n-\frac12,\ n+\frac12$ | $\tan^{-1}2$ |

**Method for** $\frac1{2n^2}$: multiply by $2$: $\dfrac2{4n^2}=\dfrac{(2n+1)-(2n-1)}{1+(2n+1)(2n-1)}$.

<a id="8-arctangent-makes-pi"></a>

**Arctangent makes pi.** $\tan^{-1}x=x-\dfrac{x^3}3+\dfrac{x^5}5-\ldots$ for $|x|\le1$: known in India since Madhava, around $1400$. At $x=1$ it is very slow. Better with small numbers:

$$\frac\pi4=\tan^{-1}\frac12+\tan^{-1}\frac13$$

$$\frac\pi4=4\tan^{-1}\frac15-\tan^{-1}\frac1{239}$$

**Check:** $2\tan^{-1}\frac15=\tan^{-1}\frac5{12}$, $4\tan^{-1}\frac15=\tan^{-1}\frac{120}{119}$, minus $\tan^{-1}1$: $\tan^{-1}\frac1{239}$.

</details>

> 🟡 **Key idea:** Difference on top, product plus $1$ below.

> 🟢 **Tip:** Write down the first three terms: you see what cancels.

> 🔴 **Careful:** Does the sum begin at $n=0$ or $n=1$? It changes the first term.



### ✋ Your turn

$\tan^{-1}\frac13+\tan^{-1}\frac17+\tan^{-1}\frac1{13}$ as one $\tan^{-1}$?

<details><summary>💡 Hint</summary>

$\tan^{-1}4-\tan^{-1}1$.

</details>

<details><summary>✅ Answer</summary>

$\mathbf{\tan^{-1}\dfrac35}$.

</details>

### 🎓 Exam level

$S_N=\displaystyle\sum_{n=1}^N\tan^{-1}\frac1{2n^2}$: one $\tan^{-1}$, and the limit?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Factors $2n-1$, $2n+1$.

</details>

<details><summary>✅ <b>Solution</b></summary>

$S_N=\tan^{-1}(2N+1)-\tan^{-1}1=\tan^{-1}\dfrac{2N}{2N+2}=\mathbf{\tan^{-1}\dfrac N{N+1}}\to\mathbf{\dfrac\pi4}$.

**🔍 Test.** $N=1$: $\tan^{-1}\frac12$: the first term. Right.

</details>

🎯 **More of this kind:** [M15](./02-solved-numericals.md#m15) · [P30](./03-practice.md#p30) · [P36](./03-practice.md#p36) · [P43](./03-practice.md#p43) · [P44](./03-practice.md#p44) · [JM5](./06-iit-jee.md#jm5) · [JM10](./06-iit-jee.md#jm10) · [JA3](./06-iit-jee.md#ja3)

⬇️ **Why go deeper?** Angles from lengths: that is the daily work of astronomy.

---

<a id="9-angles-in-the-sky"></a>
## 🤿 9. Angles in the sky

🟦🟦🟦🟦🟦🟦🟦🟦🟦

**You know:** $\tan^{-1}$, $\cos^{-1}$ and their domains.<br>
**The next question:** how large is the Moon, and how long is the day?

🎬 The Sun runs along the orange arc. In summer the arc is longer than half a circle.

<img src="./assets/deep/depth9.svg" width="600" alt="Moving picture: The arc of the day">

<img src="./assets/deep/depth9.webp" width="600" alt="9. Length of the day">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** **How large does it look?** Width $D$ at distance $d$: $2\tan^{-1}\dfrac D{2d}$.

**Step 2.** Moon: $3476$ km at $384400$ km: $0.52^\circ$. The Sun: nearly the same: total eclipses are possible.

**Step 3.** Small angles: $\tan^{-1}x\approx x$ (radians). The nearest star shifts by $0.77$ arc seconds.

**Step 4.** **Day:** half the arc is $H=\cos^{-1}(-\tan\varphi\tan\delta)$; $15^\circ$ are one hour.

**Step 5.** **Moon phase:** lit part $\dfrac{1+\cos\alpha}2$; from a photograph $\cos^{-1}$ gives $\alpha$.

**⭐ Result.** length of the day $=\dfrac{2H}{15^\circ}$ hours

**📎 Also useful.**

- At the equator $\varphi=0$: $\cos^{-1}0=90^\circ$: always $12$ hours.
- If the input leaves $[-1,1]$, the Sun does not set (or not rise) at all: the domain of $\cos^{-1}$ explains the polar day.
- $\alpha$ is the angle between Sun and Earth, seen from the Moon. Full Moon: $\alpha=0$; half: $90^\circ$.

</details>

> 🟡 **Key idea:** Inverse functions turn lengths into angles.

> 🟢 **Tip:** Your thumb at arm's length covers about $2^\circ$: four Moons.

> 🔴 **Careful:** Calculator: degrees or radians? Check with $\tan^{-1}1$.



### ✋ Your turn

How far away must a ball of $3$ cm be to just cover the Moon?

<details><summary>💡 Hint</summary>

Same ratio: $\frac{3476}{384400}=0.00904$.

</details>

<details><summary>✅ Answer</summary>

$\dfrac{0.03}{0.00904}=\mathbf{3.3\ m}$.

</details>

### 🎓 Exam level

$21$ June, $\delta=23.4^\circ$. Length of the day at (a) $28^\circ$ north (near Delhi), (b) $70^\circ$ north?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

$\tan23.4^\circ=0.433$.

</details>

<details><summary>✅ <b>Solution</b></summary>

**(a)** $\cos^{-1}(-0.532\cdot0.433)=\cos^{-1}(-0.230)=103.3^\circ$: $\dfrac{206.6}{15}=\mathbf{13.8\ h}$.

**(b)** $-2.75\cdot0.433=-1.19$: no angle: the Sun **does not set**.

**🔍 Test.** In the calendar Delhi has about $13$ h $58$ min: the air bends the light and the Sun is a disc, not a point. Right.

</details>

🎯 **More of this kind:** [A15](./02-solved-numericals.md#a15)

⬇️ **Why go deeper?** You are at the bottom. Now put everything together.

---

<a id="bottom"></a>
## 💎 10. The bottom: everything together

🟦🟦🟦🟦🟦🟦🟦🟦🟦 💎

Nine depths, but only **three ideas**:

| Idea | Depths | In one sentence |
|---|---|---|
| The home piece | 1, 2, 3 | The answer is the one angle in the piece; outside live only its twins. |
| One angle, many names | 4, 5, 6 | Triangle, sum, double angle: then bring it home with $\pi$. |
| Use it | 7, 8, 9 | Solve and test, let sums collapse, measure the sky. |

### 🏁 The last dive

Let $f(x)=\sin^{-1}\dfrac{2x}{1+x^2}$. (a) Domain and range? (b) $f(\sqrt3)$, and why is it not $2\tan^{-1}\sqrt3$? (c) Where has $f$ no derivative? (d) Solve $f(x)=\dfrac\pi3$. (e) $\sin^{-1}(\sin5)+\cos^{-1}(\cos5)$? (f) $\tan^{-1}1+\tan^{-1}2+\tan^{-1}3$? (g) $\displaystyle\sum_{n=1}^\infty\tan^{-1}\frac1{n^2+n+1}$?

<details><summary>🧭 <b>Strategy: which depths do I need?</b></summary>

1. Home piece (depth 1).
2. Put $x=\tan\theta$ (depth 6).
3. Corners (depth 6).
4. Take the sine, test (depth 7).
5. Zigzag in radians (depth 3).
6. Add and repair (depth 5).
7. Telescope (depth 8).

</details>

<details><summary>✅ <b>Solution</b></summary>

**(a)** $|2x|\le1+x^2$ always: $\mathbb R$; range $\left[-\dfrac\pi2,\dfrac\pi2\right]$ (ends at $x=\pm1$).

**(b)** $\mathbf{\dfrac\pi3}$. $2\theta=\dfrac{2\pi}3$ is outside the home piece; its twin is $\pi-\dfrac{2\pi}3$.

**(c)** At $\mathbf{x=\pm1}$: corners.

**(d)** $\dfrac{2x}{1+x^2}=\dfrac{\sqrt3}2$: $\sqrt3x^2-4x+\sqrt3=0$: $x=\mathbf{\sqrt3}$ or $\mathbf{\dfrac1{\sqrt3}}$.

**(e)** $(5-2\pi)+(2\pi-5)=\mathbf0$.

**(f)** $\dfrac\pi4+\dfrac{3\pi}4=\mathbf\pi$.

**(g)** $\dfrac\pi2-\dfrac\pi4=\mathbf{\dfrac\pi4}$.

**🔍 Does it make sense?** (f) $45^\circ+63.4^\circ+71.6^\circ=180^\circ$ ✓

</details>

🎮 **Solved it alone? Now play the boss:** [The stone observatory](https://namansinghpatel.github.io/JEE-Forge/play/inverse-trigonometry.html)

---

<a id="8-checks"></a>
## 🔍 11. Check your answer in ten seconds

<img src="./assets/deep/checks.webp" width="600" alt="Check your answer in ten seconds">

<details><summary>📝 Text version (copy / search)</summary>

- **Range:** does the answer lie in the home piece?
- **Sign:** minus pulled out correctly?
- **Estimate** in degrees before every sum?
- $xy\gt1$?
- Every solution **tested**?

</details>

> 🟢 **Tip:** Turn the answer into degrees: you see at once whether it can be right.

---

<a id="9-exam-traps"></a>
## ⚠️ 12. Exam traps checklist

<img src="./assets/deep/traps.webp" width="600" alt="Exam traps checklist">

<details><summary>📝 Text version (copy / search)</summary>

> 🔴 **Careful:**
>
> - [ ] $\cos^{-1}(-x)=\pi-\cos^{-1}x$, not $-\cos^{-1}x$.
> - [ ] $\sin^{-1}(\sin\theta)=\theta$ only in $\left[-\frac\pi2,\frac\pi2\right]$.
> - [ ] $xy\gt1$: correction $\pm\pi$.
> - [ ] $\tan^{-1}x+\tan^{-1}\frac1x=-\frac\pi2$ for negative $x$.
> - [ ] $\cot^{-1}x$ of a negative number is larger than $\frac\pi2$.
> - [ ] $\sin^{-1}x=\cos^{-1}\sqrt{1-x^2}$ only for $x\ge0$.
> - [ ] Test the solutions of equations.
> - [ ] $\sqrt{1+\cos2x}=\sqrt2\thinspace |\cos x|$: the bars.
> - [ ] $\sin^{-1}x+\cos^{-1}x$ exists only for $|x|\le1$.
> - [ ] Angles in radians: $\sin^{-1}(\sin10)=3\pi-10$.

</details>

---

**Back to:** [Concepts](./01-concepts.md) · [Practice](./03-practice.md) · [IIT-JEE Zone](./06-iit-jee.md)
