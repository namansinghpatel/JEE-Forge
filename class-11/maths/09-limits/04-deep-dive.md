# Limits and Derivatives — Deep Dive

> **Start at the surface and go down, one step at a time.** Every depth answers a question that the depth above left open. Nothing falls from the sky.
> At each depth: look at the picture, follow the steps, then do **✋ Your turn** on paper. Did it work? Go deeper. Did it not? Go up one depth.
> Angles are in **radians**. $\ln$ is the natural logarithm, $[x]$ the greatest integer $\le x$.

> 🎮 **Play the chapter:** [The slow-motion camera](https://namansinghpatel.github.io/JEE-Forge/play/limits.html) joins the ideas in one story, with points and a boss. It opens in the browser, on the laptop and on the phone.

> 🖨️ **Print it in colour:** [deep-dive.pdf](./assets/deep-dive.pdf)

## 📑 The way down

<img src="./assets/deep/map.webp" width="600" alt="Map of the dive">

1. [Coming near](#coming-near)
2. [The route](#2-a-route-through-every-limit)
3. [Squeezed between two areas](#1-why-sine-x-over-x-goes-to-1)
4. [Twins near zero](#4-small-quantities-what-may-be)
5. [One to the power infinity](#one-to-infinity)
6. [Jumps, holes and a sandwich](#6-continuous-or-not)
7. [From the chord to the tangent](#derivative)
8. [The circle, the drop, the crowd](#7-limits-in-physics)
9. [Infinitely far, with finite energy](#9-how-astronomers-use-limits)
10. [The bottom: everything together](#bottom)
11. [Check your answer in ten seconds](#8-checks)
12. [Exam traps checklist](#9-exam-traps)

New here? Begin with [Learn](./00-learn.md). Related: [Concepts](./01-concepts.md) · [Solved Numericals](./02-solved-numericals.md) · [Formula Sheet](./05-formula-recap.md)

---

<a id="coming-near"></a>
## 🤿 1. Coming near

🟦⬜⬜⬜⬜⬜⬜⬜⬜

**You know:** putting numbers into a function.<br>
**The next question:** what is the value at a place where there is a hole?

🎬 Two walkers come from both sides. Both see the height 4, though nobody can stand there.

<img src="./assets/deep/depth1.svg" width="600" alt="Moving picture: Two walkers and a hole">

<img src="./assets/deep/depth1.webp" width="600" alt="1. What a limit is">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** $\dfrac{x^2-4}{x-2}$ at $x=2$: $\dfrac00$. No value.

**Step 2.** But near $2$: $1.9\to3.9$, $2.01\to4.01$. The heights come to $4$.

**Step 3.** The **limit** asks: where are you heading? Not: where are you?

**Step 4.** It exists only if left and right head for **the same** number.

**Step 5.** What happens at the point itself does not matter at all.

**⭐ Result.** $\lim_{x\to a}f(x)=L$: from both sides the values come as near to $L$ as you like

**📎 Also useful.**

- $\dfrac00$ is not a number and not an answer. It is a request: "look closer".
- Seven forms need work: $\dfrac00,\ \dfrac\infty\infty,\ \infty-\infty,\ 0\cdot\infty,\ 1^\infty,\ 0^0,\ \infty^0$.
- No problem at all: $\dfrac5\infty\to0$, $\infty+\infty$, $0^\infty\to0$.

</details>

> 🟡 **Key idea:** First always put the number in. If a normal number comes out, you are finished.

> 🟢 **Tip:** Not sure? Take a calculator and $x=a+0.001$. It shows you the answer, and then you prove it.

> 🔴 **Careful:** A limit may exist even if $f(a)$ does not, and the other way round.



### ✋ Your turn

$\displaystyle\lim_{x\to3}\dfrac{x^2-9}{x-3}$?

<details><summary>💡 Hint</summary>

Factorise.

</details>

<details><summary>✅ Answer</summary>

$x+3\to\mathbf6$.

</details>

### 🎓 Exam level

$f(x)=x^2+a$ for $x\lt1$ and $f(x)=3x-1$ for $x\gt1$. For which $a$ does $\displaystyle\lim_{x\to1}f(x)$ exist? Do we need $f(1)$?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Left and right.

</details>

<details><summary>✅ <b>Solution</b></summary>

Left: $1+a$. Right: $2$. Equal for $\mathbf{a=1}$.

$f(1)$ is **not** needed.

**🔍 Test.** $x=0.99$: $1.98$. $x=1.01$: $2.03$. Both near $2$. Right.

</details>

🎯 **More of this kind:** [B1](./02-solved-numericals.md#b1) · [B4](./02-solved-numericals.md#b4) · [B11](./02-solved-numericals.md#b11) · [M9](./02-solved-numericals.md#m9) · [A4](./02-solved-numericals.md#a4) · [P1](./03-practice.md#p1) · [P10](./03-practice.md#p10) · [P22](./03-practice.md#p22) · [P35](./03-practice.md#p35)

⬇️ **Why go deeper?** How do I get rid of the $\dfrac00$?

---

<a id="2-a-route-through-every-limit"></a>
## 🤿 2. The route

🟦🟦⬜⬜⬜⬜⬜⬜⬜

**You know:** factorising, conjugates.<br>
**The next question:** which step comes first, which second?

🎬 The red point runs to the right. The small terms die out, 3 remains.

<img src="./assets/deep/depth2.svg" width="600" alt="Moving picture: Far away only the strongest counts">

<img src="./assets/deep/depth2.webp" width="600" alt="2. Algebraic limits and infinity">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** **Fraction, $x\to a$:** factorise, cancel the factor $x-a$.

**Step 2.** **Roots:** multiply by the conjugate.

**Step 3.** **Powers:** $\dfrac{x^n-a^n}{x-a}\to na^{n-1}$.

**Step 4.** **$x\to\infty$:** divide everything by the strongest power. All $\dfrac1x$ die out.

**Step 5.** **$\infty-\infty$:** make **one** fraction (conjugate or common denominator).

**⭐ Result.** far away the strongest power decides

**📎 Also useful.**

**A route through every limit question**

1. Put $x=a$ in. Finished?
2. Which form? $\frac00$, $\frac\infty\infty$, $\infty-\infty$, $1^\infty$, …
3. $x\to a$ with trigonometry: $x=a+h$.
4. Take out factors that have a normal limit (they are harmless).
5. Make the standard limits.
6. Everything cancels? Series or L'Hôpital.
7. $|\cdot|$, $[\cdot]$, $\lbrace \cdot\rbrace$ in it? Left and right separately.

Step 4 saves the most time. In $\dfrac{(\tan x-\sin x)\cos x}{x^3}$ the factor $\cos x\to1$ can be dropped at once.

- **Order of strength** for $x\to\infty$: $\ln x\ll x^n\ll e^x$.
- **L'Hôpital** ($\frac00$ or $\frac\infty\infty$ only): $\lim\dfrac fg=\lim\dfrac{f'}{g'}$, if this exists.

</details>

> 🟡 **Key idea:** Equal degrees: the quotient of the leading numbers. Top smaller: $0$.

> 🟢 **Tip:** $\sqrt{x^2+bx}-x\to\dfrac b2$ for $x\to\infty$.

> 🔴 **Careful:** $x\to-\infty$: $\sqrt{x^2}=-x$.



### ✋ Your turn

$\displaystyle\lim_{x\to0}\dfrac{\sqrt{x+4}-2}x$?

<details><summary>💡 Hint</summary>

Conjugate.

</details>

<details><summary>✅ Answer</summary>

$\dfrac1{\sqrt{x+4}+2}\to\mathbf{\dfrac14}$.

</details>

### 🎓 Exam level

Find $\displaystyle\lim_{x\to\infty}\left(\sqrt{x^2+6x}-x\right)$ and $\displaystyle\lim_{x\to-\infty}\dfrac{3x}{\sqrt{x^2+1}}$.

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Conjugate. Sign.

</details>

<details><summary>✅ <b>Solution</b></summary>

$\dfrac{6x}{\sqrt{x^2+6x}+x}=\dfrac6{\sqrt{1+6/x}+1}\to\mathbf3$.

$x\lt0$: $\sqrt{x^2+1}=-x\sqrt{1+\dfrac1{x^2}}$: $\mathbf{-3}$.

**🔍 Test.** $x=1000$: $\sqrt{1\thinspace006\thinspace000}=1002.996$: difference $2.996$. Right.

</details>

🎯 **More of this kind:** [B2](./02-solved-numericals.md#b2) · [B3](./02-solved-numericals.md#b3) · [B7](./02-solved-numericals.md#b7) · [B8](./02-solved-numericals.md#b8) · [M5](./02-solved-numericals.md#m5) · [M7](./02-solved-numericals.md#m7) · [A5](./02-solved-numericals.md#a5) · [A6](./02-solved-numericals.md#a6) · [A12](./02-solved-numericals.md#a12) · [P2](./03-practice.md#p2) · [P3](./03-practice.md#p3) · [P4](./03-practice.md#p4) · [P7](./03-practice.md#p7) · [P8](./03-practice.md#p8) · [P18](./03-practice.md#p18) · [P21](./03-practice.md#p21) · [P23](./03-practice.md#p23) · [P24](./03-practice.md#p24) · [P28](./03-practice.md#p28) · [P34](./03-practice.md#p34) · [P41](./03-practice.md#p41) · [P42](./03-practice.md#p42) · [P43](./03-practice.md#p43) · [JM8](./06-iit-jee.md#jm8) · [JA2](./06-iit-jee.md#ja2) · [JA4](./06-iit-jee.md#ja4) · [JA5](./06-iit-jee.md#ja5) · [JA8](./06-iit-jee.md#ja8)

⬇️ **Why go deeper?** Fractions with $\sin x$ cannot be factorised. There a picture helps.

---

<a id="1-why-sine-x-over-x-goes-to-1"></a>
## 🤿 3. Squeezed between two areas

🟦🟦🟦⬜⬜⬜⬜⬜⬜

**You know:** area of triangle and sector.<br>
**The next question:** why does $\dfrac{\sin x}x$ go to $1$?

🎬 The angle becomes smaller. Red, green and blue become equally long.

<img src="./assets/deep/depth3.svg" width="600" alt="Moving picture: Three areas">

<img src="./assets/deep/depth3.webp" width="600" alt="3. The limit of sin x over x">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** In the unit circle compare three areas for $0\lt x\lt\dfrac\pi2$: small triangle $\frac12\sin x$, sector $\frac12x$, large triangle $\frac12\tan x$.

**Step 2.** So $\sin x\lt x\lt\tan x$.

**Step 3.** Divide by $\sin x$ and turn over: $\cos x\lt\dfrac{\sin x}x\lt1$.

**Step 4.** For $x\to0$ the left side goes to $1$: squeezed! So the middle goes to $1$, too.

**Step 5.** From it follow $\dfrac{\tan x}x\to1$ and $\dfrac{1-\cos x}{x^2}\to\dfrac12$.

**⭐ Result.** $\lim_{u\to0}\dfrac{\sin u}u=1,\qquad\lim_{u\to0}\dfrac{1-\cos u}{u^2}=\dfrac12$

**📎 Also useful.**

- The sector has the area $\frac12x$ only if $x$ is in radians. This is why calculus uses radians. In degrees: $\dfrac{\sin x^\circ}x\to\dfrac\pi{180}$.
- $\dfrac{\sin ax}{\sin bx}\to\dfrac ab$.
- $x\to\pi$ or $\dfrac\pi2$: put $x=\pi+h$ first.

</details>

> 🟡 **Key idea:** Above and below must stand **the same** $u$, and $u$ must go to $0$.

> 🟢 **Tip:** Write each sine as $\dfrac{\sin u}u\cdot u$. Then only the $u$ are left.

> 🔴 **Careful:** $x\to\infty$: $\dfrac{\sin x}x\to0$, not $1$.



### ✋ Your turn

$\displaystyle\lim_{x\to0}\dfrac{\sin5x}{\sin2x}$?

<details><summary>💡 Hint</summary>

$u=5x$ and $2x$.

</details>

<details><summary>✅ Answer</summary>

$\mathbf{\dfrac52}$.

</details>

### 🎓 Exam level

$\displaystyle\lim_{x\to0}\dfrac{1-\cos4x}{x\sin2x}$?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

$1-\cos u\approx\dfrac{u^2}2$.

</details>

<details><summary>✅ <b>Solution</b></summary>

Top: like $\dfrac{(4x)^2}2=8x^2$. Bottom: like $x\cdot2x=2x^2$.

$\mathbf4$.

**🔍 Test.** $x=0.1$: $\dfrac{1-0.92106}{0.1\cdot0.19867}=3.97$. Right.

</details>

🎯 **More of this kind:** [B5](./02-solved-numericals.md#b5) · [B6](./02-solved-numericals.md#b6) · [B14](./02-solved-numericals.md#b14) · [M1](./02-solved-numericals.md#m1) · [M3](./02-solved-numericals.md#m3) · [M4](./02-solved-numericals.md#m4) · [M15](./02-solved-numericals.md#m15) · [A11](./02-solved-numericals.md#a11) · [P5](./03-practice.md#p5) · [P6](./03-practice.md#p6) · [P16](./03-practice.md#p16) · [P17](./03-practice.md#p17) · [P19](./03-practice.md#p19) · [P29](./03-practice.md#p29) · [P33](./03-practice.md#p33) · [JA3](./06-iit-jee.md#ja3) · [JA7](./06-iit-jee.md#ja7)

⬇️ **Why go deeper?** Sometimes the leading parts cancel. Then one must look deeper.

---

<a id="4-small-quantities-what-may-be"></a>
## 🤿 4. Twins near zero

🟦🟦🟦🟦⬜⬜⬜⬜⬜

**You know:** $\sin u\approx u$ for small $u$.<br>
**The next question:** when may I simply replace, and when is it wrong?

🎬 Far from zero the red and the blue point lie apart. Near zero they are one.

<img src="./assets/deep/depth4.svg" width="600" alt="Moving picture: Near zero they are twins">

<img src="./assets/deep/depth4.webp" width="600" alt="4. Replacing small quantities and series">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** In a **product or quotient** you may replace: $\sin u,\ \tan u,\ e^u-1,\ \ln(1+u)$ by $u$, and $1-\cos u$ by $\dfrac{u^2}2$.

**Step 2.** In a **difference** the leading parts may cancel. Then you need the next term.

**Step 3.** $\sin x=x-\dfrac{x^3}6+\dots$, $\ \tan x=x+\dfrac{x^3}3+\dots$, $\ \cos x=1-\dfrac{x^2}2+\dfrac{x^4}{24}-\dots$

**Step 4.** $e^x=1+x+\dfrac{x^2}2+\dfrac{x^3}6+\dots$, $\ \ln(1+x)=x-\dfrac{x^2}2+\dfrac{x^3}3-\dots$

**Step 5.** Write so many terms that the denominator's power appears.

**⭐ Result.** $\tan x-\sin x\approx\dfrac{x^3}2,\quad x-\sin x\approx\dfrac{x^3}6$

**📎 Also useful.**

**What may be replaced** (for $u\to0$ inside a product or quotient):

| Replace | By |
|---|---|
| $\sin u$, $\tan u$, $e^u-1$, $\ln(1+u)$ | $u$ |
| $1-\cos u$ | $\dfrac{u^2}2$ |
| $(1+u)^n-1$ | $nu$ |
| $a^u-1$ | $u\ln a$ |

**Example:** $\dfrac{1-\cos(1-\cos2x)}{x^4}$: inside $u=1-\cos2x\approx2x^2$, outside $\dfrac{u^2}2=2x^4$. Limit $2$.

**Three ways for one limit,** $\dfrac{\tan x-\sin x}{x^3}$:

- **Factor:** $\dfrac{\tan x}x\cdot\dfrac{1-\cos x}{x^2}\to\dfrac12$
- **Series:** $\left(x+\dfrac{x^3}3\right)-\left(x-\dfrac{x^3}6\right)=\dfrac{x^3}2$
- **L'Hôpital:** three times, long

Choose the shortest way, use a second one to check.

**Constants from a given limit.** $\displaystyle\lim_{x\to0}\frac{ae^x-b\cos x+ce^{-x}}{x\sin x}=2$. The numerator in powers of $x$:

$$(a-b+c)+(a-c)x+\frac{a+b+c}2x^2+\cdots$$

The denominator is like $x^2$. So the first two brackets are $0$, the third part gives $2$: $a=1,b=2,c=1$. In short: denominator $x^k$: all parts below $x^k$ must be $0$.

</details>

> 🟡 **Key idea:** Product: replace. Difference: series.

> 🟢 **Tip:** The power of the denominator tells how many terms you need.

> 🔴 **Careful:** $\dfrac{\tan x-\sin x}{x^3}$ with both replaced by $x$ gives $0$: **wrong**.



### ✋ Your turn

$\displaystyle\lim_{x\to0}\dfrac{e^{3x}-1}{\ln(1+2x)}$?

<details><summary>💡 Hint</summary>

Replace.

</details>

<details><summary>✅ Answer</summary>

$\dfrac{3x}{2x}=\mathbf{\dfrac32}$.

</details>

### 🎓 Exam level

$\displaystyle\lim_{x\to0}\dfrac{e^x-e^{-x}-2x}{x-\sin x}$?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Series up to $x^3$.

</details>

<details><summary>✅ <b>Solution</b></summary>

Top: $2\left(x+\dfrac{x^3}6\right)-2x=\dfrac{x^3}3$. Bottom: $\dfrac{x^3}6$.

$\mathbf2$.

**🔍 Test.** $x=0.5$: $\dfrac{1.04219-1}{0.5-0.47943}=\dfrac{0.04219}{0.02057}=2.05$. Right.

</details>

🎯 **More of this kind:** [B9](./02-solved-numericals.md#b9) · [B10](./02-solved-numericals.md#b10) · [M2](./02-solved-numericals.md#m2) · [M8](./02-solved-numericals.md#m8) · [M11](./02-solved-numericals.md#m11) · [A1](./02-solved-numericals.md#a1) · [A2](./02-solved-numericals.md#a2) · [A3](./02-solved-numericals.md#a3) · [P9](./03-practice.md#p9) · [P31](./03-practice.md#p31) · [P32](./03-practice.md#p32) · [P38](./03-practice.md#p38) · [JM2](./06-iit-jee.md#jm2) · [JM3](./06-iit-jee.md#jm3) · [JM4](./06-iit-jee.md#jm4) · [JM7](./06-iit-jee.md#jm7) · [JM9](./06-iit-jee.md#jm9)

⬇️ **Why go deeper?** One form fools nearly everybody: $1^\infty$.

---

<a id="one-to-infinity"></a>
## 🤿 5. One to the power infinity

🟦🟦🟦🟦🟦⬜⬜⬜⬜

**You know:** $1^n=1$.<br>
**The next question:** why is $1^\infty$ not simply $1$?

🎬 The bars grow more and more slowly. They never cross the red line.

<img src="./assets/deep/depth5.svg" width="600" alt="Moving picture: The number e">

<img src="./assets/deep/depth5.webp" width="600" alt="5. The number e">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** $\left(1+\dfrac1n\right)^n$: the base goes to $1$, the power to infinity. They pull in opposite directions.

**Step 2.** $n=1$: $2$. $n=10$: $2.594$. $n=100$: $2.705$. The limit is $e=2.71828\dots$

**Step 3.** In general $(1+u)^{1/u}\to e$ for $u\to0$.

**Step 4.** For $f^g$ with $f\to1$, $g\to\infty$: the limit is $e^{\lim g(f-1)}$.

**Step 5.** For $0^0$ and $\infty^0$: take the logarithm first.

**⭐ Result.** $1^\infty$: $\lim f^g=e^{\lim g\thinspace(f-1)}$

**📎 Also useful.**

- $(1+ax)^{b/x}\to e^{ab}$, $\quad\left(1+\dfrac an\right)^n\to e^a$.
- $\left(\dfrac{a^x+b^x}2\right)^{1/x}\to\sqrt{ab}$ for $x\to0$: the geometric mean!
- $\dfrac{a^x-1}x\to\ln a$.
- **Money:** interest of $100\thinspace\%$ a year, paid in ever smaller steps: $1$ rupee never becomes more than $2.72$.

</details>

> 🟡 **Key idea:** Only the product $g\cdot(f-1)$ counts: how near to $1$, times how often.

> 🟢 **Tip:** First check that the base really goes to $1$. Otherwise the formula is wrong.

> 🔴 **Careful:** $1^\infty$ is not $1$.



### ✋ Your turn

$\displaystyle\lim_{x\to0}(1+2x)^{1/x}$?

<details><summary>💡 Hint</summary>

$g(f-1)=\dfrac{2x}x$.

</details>

<details><summary>✅ Answer</summary>

$\mathbf{e^2}$.

</details>

### 🎓 Exam level

$\displaystyle\lim_{x\to\infty}\left(\dfrac{x+3}{x-1}\right)^x$?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

$f-1$ as one fraction.

</details>

<details><summary>✅ <b>Solution</b></summary>

$f-1=\dfrac4{x-1}$, times $x$: $\dfrac{4x}{x-1}\to4$: $\mathbf{e^4}$.

**🔍 Test.** $x=1000$: $\left(1+\dfrac4{999}\right)^{1000}\approx54.4$, and $e^4=54.6$. Right.

</details>

🎯 **More of this kind:** [M6](./02-solved-numericals.md#m6) · [A7](./02-solved-numericals.md#a7) · [P37](./03-practice.md#p37) · [P40](./03-practice.md#p40) · [JM5](./06-iit-jee.md#jm5) · [JM6](./06-iit-jee.md#jm6) · [JA10](./06-iit-jee.md#ja10)

⬇️ **Why go deeper?** Some functions jump or tremble. Does a limit exist there?

---

<a id="6-continuous-or-not"></a>
## 🤿 6. Jumps, holes and a sandwich

🟦🟦🟦🟦🟦🟦⬜⬜⬜

**You know:** left and right limit.<br>
**The next question:** what do I do with $[x]$, $\lvert x\rvert$ or $\sin\dfrac1x$?

<img src="./assets/deep/depth6.webp" width="600" alt="6. One-sided limits, squeeze, continuity">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** $\lvert x\rvert$, $[x]$, $\lbrace x\rbrace$ and functions in pieces: left and right **separately**.

**Step 2.** $[x]$ at an integer $n$: from the left $n-1$, from the right $n$. No limit.

**Step 3.** Something that **trembles** but stays bounded, times something that goes to $0$: goes to $0$.

**Step 4.** **Sandwich:** $g\le f\le h$, and $g$, $h$ go to the same $L$. Then $f$ goes to $L$.

**Step 5.** **Continuous** at $a$: the limit exists **and** is $f(a)$. You can draw it without lifting the pen.

**⭐ Result.** continuous at $a$: $\displaystyle\lim_{x\to a}f(x)=f(a)$

**📎 Also useful.**

| Kind of gap | Example |
|---|---|
| hole (can be repaired) | $\dfrac{x^2-9}{x-3}$ at $3$: put $f(3)=6$ |
| jump | $[x]$ at integers |
| runs away | $\dfrac1x$ at $0$ |
| wild | $\sin\dfrac1x$ at $0$ |

- Differentiable implies continuous. The other way is wrong: $|x|$ at $0$. This is the first topic of calculus in Class 12.
- For $[\dots]$ use $u-1\lt[u]\le u$ and squeeze.

</details>

> 🟡 **Key idea:** Inside $[\dots]$ ask: does it come from above or from below to the integer?

> 🟢 **Tip:** $x$ slightly left of $2$: put $x=2-h$ with a small $h\gt0$.

> 🔴 **Careful:** $\left[\dfrac{\sin x}x\right]\to0$ for $x\to0$, because $\dfrac{\sin x}x$ stays **below** $1$.



### ✋ Your turn

Does $\displaystyle\lim_{x\to2}[x]$ exist?

<details><summary>💡 Hint</summary>

Two sides.

</details>

<details><summary>✅ Answer</summary>

Left $1$, right $2$: **no**.

</details>

### 🎓 Exam level

$\displaystyle\lim_{x\to0}x\left[\dfrac1x\right]$?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

$\dfrac1x-1\lt\left[\dfrac1x\right]\le\dfrac1x$.

</details>

<details><summary>✅ <b>Solution</b></summary>

For $x\gt0$: $1-x\lt x\left[\dfrac1x\right]\le1$. Both ends go to $1$.

For $x\lt0$ the signs turn: $1\le x\left[\dfrac1x\right]\lt1-x$. Again $\mathbf1$.

**🔍 Test.** $x=0.03$: $[33.3]=33$: $0.99$. Right.

</details>

🎯 **More of this kind:** [B15](./02-solved-numericals.md#b15) · [M10](./02-solved-numericals.md#m10) · [A10](./02-solved-numericals.md#a10) · [A14](./02-solved-numericals.md#a14) · [JM1](./06-iit-jee.md#jm1)

⬇️ **Why go deeper?** Now the most famous limit of all: the slope.

---

<a id="derivative"></a>
## 🤿 7. From the chord to the tangent

🟦🟦🟦🟦🟦🟦🟦⬜⬜

**You know:** slope $=\dfrac{\text{up}}{\text{right}}$.<br>
**The next question:** how steep is a curve at **one** point?

🎬 The second point slides to the first one. The chord turns into the tangent.

<img src="./assets/deep/depth7.svg" width="600" alt="Moving picture: The chord becomes the tangent">

<img src="./assets/deep/depth7.webp" width="600" alt="7. Derivative by first principle">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** Slope needs two points. Take the second one at the distance $h$: $\dfrac{f(a+h)-f(a)}h$.

**Step 2.** Let $h\to0$. The limit is the **derivative** $f'(a)$, the slope of the tangent.

**Step 3.** For $x^2$: $\dfrac{2ah+h^2}h=2a+h\to2a$.

**Step 4.** Rules: $(x^n)'=nx^{n-1}$, $(\sin x)'=\cos x$, $(\cos x)'=-\sin x$, $(e^x)'=e^x$, $(\ln x)'=\dfrac1x$.

**Step 5.** Product: $(uv)'=u'v+uv'$. Quotient: $\left(\dfrac uv\right)'=\dfrac{u'v-uv'}{v^2}$.

**⭐ Result.** $f'(a)=\lim_{h\to0}\dfrac{f(a+h)-f(a)}h$

**📎 Also useful.**

- $(\tan x)'=\sec^2x$, $(\cot x)'=-\mathrm{cosec}^2x$, $(\sec x)'=\sec x\tan x$.
- Tangent at $(a,f(a))$: $y-f(a)=f'(a)(x-a)$. Level tangent: $f'(a)=0$.
- **Hidden derivative:** a limit $\dfrac{f(x)-f(a)}{x-a}$ is $f'(a)$. Recognise it, and you are finished.
- $\dfrac{f(a+ph)-f(a-qh)}h\to(p+q)f'(a)$.
- $\dfrac{xf(a)-af(x)}{x-a}\to f(a)-af'(a)$.

</details>

> 🟡 **Key idea:** Derivative $=$ limit of a slope $=$ speed of change.

> 🟢 **Tip:** A limit with $\frac00$ and a known function value: look for a hidden derivative.

> 🔴 **Careful:** Quotient rule: $u'v-uv'$ in this order.



### ✋ Your turn

Slope of $y=x^3$ at $x=2$?

<details><summary>💡 Hint</summary>

$3x^2$.

</details>

<details><summary>✅ Answer</summary>

$\mathbf{12}$.

</details>

### 🎓 Exam level

(a) Derive $\sqrt x$ by first principle. (b) $f'(2)=5$. Find $\displaystyle\lim_{h\to0}\dfrac{f(2+3h)-f(2-h)}h$.

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Conjugate. Two steps.

</details>

<details><summary>✅ <b>Solution</b></summary>

**(a)** $\dfrac{\sqrt{x+h}-\sqrt x}h=\dfrac1{\sqrt{x+h}+\sqrt x}\to\mathbf{\dfrac1{2\sqrt x}}$.

**(b)** From $2-h$ to $2+3h$ are $4h$: $4\cdot5=\mathbf{20}$.

**🔍 Test.** (b) with $f=5x$: $\dfrac{15h+5h}h=20$. Right.

</details>

🎯 **More of this kind:** [B12](./02-solved-numericals.md#b12) · [B13](./02-solved-numericals.md#b13) · [M12](./02-solved-numericals.md#m12) · [M13](./02-solved-numericals.md#m13) · [M14](./02-solved-numericals.md#m14) · [A9](./02-solved-numericals.md#a9) · [A13](./02-solved-numericals.md#a13) · [A15](./02-solved-numericals.md#a15) · [P11](./03-practice.md#p11) · [P12](./03-practice.md#p12) · [P13](./03-practice.md#p13) · [P14](./03-practice.md#p14) · [P15](./03-practice.md#p15) · [P20](./03-practice.md#p20) · [P25](./03-practice.md#p25) · [P26](./03-practice.md#p26) · [P27](./03-practice.md#p27) · [P30](./03-practice.md#p30) · [P36](./03-practice.md#p36) · [P39](./03-practice.md#p39) · [P44](./03-practice.md#p44) · [JM10](./06-iit-jee.md#jm10) · [JA1](./06-iit-jee.md#ja1)

⬇️ **Why go deeper?** Where does nature take limits?

---

<a id="7-limits-in-physics"></a>
## 🤿 8. The circle, the drop, the crowd

🟦🟦🟦🟦🟦🟦🟦🟦⬜

**You know:** limits at infinity.<br>
**The next question:** why does a raindrop not fall faster and faster?

🎬 Triangle, square, 6, 12, 24 corners: the polygon fills the circle.

<img src="./assets/deep/depth8.svg" width="600" alt="Moving picture: From polygon to circle">

<img src="./assets/deep/depth8.webp" width="600" alt="8. Limits in physics and geometry">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** **Circle:** a regular $n$-gon has the area $\dfrac n2r^2\sin\dfrac{2\pi}n\to\pi r^2$.

**Step 2.** **Speed** at one moment: $\dfrac{\Delta x}{\Delta t}$ for $\Delta t\to0$. Current, density: the same idea.

**Step 3.** **Raindrop:** $v=v_T\left(1-e^{-kt}\right)\to v_T$: terminal speed.

**Step 4.** For small $t$: $v\approx v_Tkt$: free fall, as it must be.

**Step 5.** **Sum becomes area:** $\dfrac1n\sum f\left(\dfrac kn\right)\to$ area under $f$ from $0$ to $1$.

**⭐ Result.** check every formula at its ends: very small, very large

**📎 Also useful.**

| Quantity | Limit |
|---|---|
| speed | $\displaystyle\lim_{\Delta t\to0}\frac{\Delta x}{\Delta t}$ |
| acceleration | $\displaystyle\lim_{\Delta t\to0}\frac{\Delta v}{\Delta t}$ |
| density at a point | mass over volume of a smaller and smaller piece |
| current | charge over time, $\Delta t\to0$ |

**Area of the circle by limits** ($r=1$):

| $n$ | Area |
|---|---|
| $6$ | $2.598$ |
| $12$ | $3.000$ |
| $96$ | $3.1394$ |
| $n\to\infty$ | $\pi=3.14159\dots$ |

- Archimedes worked with $96$ sides inside and outside, and got $3\frac{10}{71}\lt\pi\lt3\frac17$.
- Around the year $1400$ Madhava of Sangamagrama in Kerala found **series** for $\pi$, sine and cosine, long before Europe.

</details>

> 🟡 **Key idea:** A physics formula must be right at its limits: zero friction, very heavy, very far.

> 🟢 **Tip:** This check finds many mistakes in ten seconds.



### ✋ Your turn

$v=20\left(1-e^{-t/2}\right)$ m/s. Terminal speed and acceleration at the start?

<details><summary>💡 Hint</summary>

$e^{-t/2}\approx1-\dfrac t2$.

</details>

<details><summary>✅ Answer</summary>

$\mathbf{20}$ **m/s**, and $v\approx10t$: $\mathbf{10}$ **m/s²**.

</details>

### 🎓 Exam level

$\displaystyle\lim_{n\to\infty}\dfrac{1^2+2^2+\dots+n^2}{n^3}$? Which area is this?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Formula of the sum.

</details>

<details><summary>✅ <b>Solution</b></summary>

$\dfrac{n(n+1)(2n+1)}{6n^3}\to\dfrac26=\mathbf{\dfrac13}$.

The area under $y=x^2$ from $0$ to $1$.

**🔍 Test.** $n=100$: $\dfrac{338\thinspace350}{1\thinspace000\thinspace000}=0.338$. Right.

</details>

🎯 **More of this kind:** [A8](./02-solved-numericals.md#a8) · [JA6](./06-iit-jee.md#ja6) · [JA9](./06-iit-jee.md#ja9)

⬇️ **Why go deeper?** And in the sky: how much energy is needed to get infinitely far away?

---

<a id="9-how-astronomers-use-limits"></a>
## 🤿 9. Infinitely far, with finite energy

🟦🟦🟦🟦🟦🟦🟦🟦🟦

**You know:** a limit at infinity can be finite.<br>
**The next question:** can a rocket leave the Earth for ever?

🎬 The higher the rocket, the less each further kilometre costs.

<img src="./assets/deep/depth9.svg" width="600" alt="Moving picture: Energy to infinity is finite">

<img src="./assets/deep/depth9.webp" width="600" alt="9. Limits in astronomy">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** Gravity never ends. But it becomes weaker like $\dfrac1{r^2}$.

**Step 2.** The energy from the ground to the height $h$: $\dfrac{GMm}R-\dfrac{GMm}{R+h}$.

**Step 3.** For $h\to\infty$ the second part dies out: a **finite** limit $\dfrac{GMm}R$.

**Step 4.** So the speed $v=\sqrt{\dfrac{2GM}R}$ is enough for ever: $11.2$ km/s for the Earth.

**Step 5.** If this limit were infinite, no spacecraft could leave.

**⭐ Result.** escape speed $=\sqrt{\dfrac{2GM}R}$

**📎 Also useful.**

- **Small angles.** Objects in the sky are far away, their angles $\theta$ are tiny. Then $\sin\theta\approx\tan\theta\approx\theta$, and size $=$ distance $\times$ angle. For the Sun: $1.5\cdot10^{11}\cdot0.0093\approx1.4\cdot10^9$ m.
- **Speed of a planet.** Kepler's second law speaks about area per time. Taken as a limit for a very short time it is the statement: $\frac12r^2\omega$ is constant. So a planet moves fastest when it is nearest to the Sun.

</details>

> 🟡 **Key idea:** Endlessly many steps can have a finite sum. That is the secret of every limit.

> 🔵 **Note:** A black hole is a body from which the escape speed reaches the speed of light.



### ✋ Your turn

Jupiter is $143\thinspace000$ km wide and $630$ million km away. Under which angle do we see it?

<details><summary>💡 Hint</summary>

size $\div$ distance.

</details>

<details><summary>✅ Answer</summary>

$2.27\cdot10^{-4}$ rad, about $\mathbf{47}$ **arcseconds**.

</details>

### 🎓 Exam level

Calculate the escape speed with $g=10$ m/s² and $R=6400$ km only.

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

$\dfrac{GM}{R^2}=g$.

</details>

<details><summary>✅ <b>Solution</b></summary>

$v=\sqrt{2gR}=\sqrt{2\cdot10\cdot6.4\cdot10^6}=\sqrt{1.28\cdot10^8}\approx\mathbf{11.3}$ **km/s**.

**🔍 Test.** Exact value $11.2$ km/s; we rounded $g$ up. Right.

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
| Where are you heading? | 1, 2, 6 | From both sides to the same number; far away only the strongest counts. |
| Near zero all is simple | 3, 4, 5 | sin u is u, cos u is 1 − u²/2, and (1+u)^(1/u) is e. |
| A slope at one point | 7, 8, 9 | The chord becomes the tangent, the polygon the circle, endless ways cost finite energy. |

### 🏁 The last dive

$f(x)=\dfrac{1-\cos2x}{x^2}$ for $x\ne0$. (a) $\displaystyle\lim_{x\to0}f(x)$? (b) Which $f(0)$ makes $f$ continuous? (c) $\displaystyle\lim_{x\to\infty}f(x)$? (d) $\displaystyle\lim_{x\to0}\big(1+x\thinspace f(x)\big)^{1/x}$? (e) $\displaystyle\lim_{x\to0}[f(x)]$? (f) The derivative of $x^2f(x)$ at $x=\dfrac\pi4$?

<details><summary>🧭 <b>Strategy: which depths do I need?</b></summary>

1. $1-\cos u$ (depth 3).
2. Hole (depth 6).
3. Bounded over large (depth 6).
4. $1^\infty$ (depth 5).
5. From below (depth 6).
6. Derivative (depth 7).

</details>

<details><summary>✅ <b>Solution</b></summary>

**(a)** $\dfrac{(2x)^2/2}{x^2}=\mathbf2$.

**(b)** $\mathbf{f(0)=2}$.

**(c)** Top between $0$ and $2$, bottom endless: $\mathbf0$.

**(d)** $\dfrac1x\cdot xf(x)=f(x)\to2$: $\mathbf{e^2}$.

**(e)** $f(x)=2\left(\dfrac{\sin x}x\right)^2\lt2$: it comes from below: $\mathbf1$.

**(f)** $(1-\cos2x)'=2\sin2x=\mathbf2$.

**🔍 Does it make sense?** $x=0.1$: $f=\dfrac{1-0.98007}{0.01}=1.993$: near $2$ and below it. ✓

</details>

🎮 **Solved it alone? Now play the boss:** [The slow-motion camera](https://namansinghpatel.github.io/JEE-Forge/play/limits.html)

---

<a id="8-checks"></a>
## 🔍 11. Check your answer in ten seconds

<img src="./assets/deep/checks.webp" width="600" alt="Check your answer in ten seconds">

<details><summary>📝 Text version (copy / search)</summary>

- **Calculator.** Put $x=a+0.01$ in. Is your limit near?
- **Two sides.** Is there $\lvert\ \rvert$, $[\ ]$ or a root with a sign in it?
- **Same $u$.** Is the sine divided by exactly its own inside?
- **Degree.** For $x\to\infty$: compare the highest powers.
- **Radians.** Degrees bring the factor $\dfrac\pi{180}$.

</details>

> 🟢 **Tip:** A limit can always be tested with one number close to $a$. So you can know in the exam whether you are right.

---

<a id="9-exam-traps"></a>
## ⚠️ 12. Exam traps checklist

<img src="./assets/deep/traps.webp" width="600" alt="Exam traps checklist">

<details><summary>📝 Text version (copy / search)</summary>

> 🔴 **Careful:**
>
> - [ ] **Same expression** above and below in $\frac{\sin u}u$, and $u\to0$.
> - [ ] $x\to\infty$: $\frac{\sin x}x\to0$.
> - [ ] $x\to-\infty$: $\sqrt{x^2}=-x$.
> - [ ] $1^\infty$ is **not** $1$.
> - [ ] Do not replace inside a **difference**.
> - [ ] $[x]$, $\lbrace x\rbrace$, $\lvert x\rvert$: **both sides**.
> - [ ] A limit exists even if $f(a)$ does not.
> - [ ] **L'Hôpital** only for $\frac00$ and $\frac\infty\infty$.
> - [ ] **Quotient rule:** $u'v-uv'$ in this order.
> - [ ] **Degrees:** factor $\frac\pi{180}$.

</details>

---

**Back to:** [Concepts](./01-concepts.md) · [Practice](./03-practice.md) · [IIT-JEE Zone](./06-iit-jee.md)
