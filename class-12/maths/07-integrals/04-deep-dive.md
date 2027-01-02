# Integrals — Deep Dive

> **Start at the surface and go down, one step at a time.** Every depth answers a question that the depth above left open. Nothing falls from the sky.
> At each depth: look at the picture, follow the steps, then do **✋ Your turn** on paper. Did it work? Go deeper. Did it not? Go up one depth.
> $F$: antiderivative of $f$, so $F'=f$. $I$: the integral we are looking for.

> 🎮 **Play the chapter:** [The pirate queen's map room](https://namansinghpatel.github.io/JEE-Forge/play/integrals.html) joins the ideas in one story, with points and a boss. It opens in the browser, on the laptop and on the phone.

> 🖨️ **Print it in colour:** [deep-dive.pdf](./assets/deep-dive.pdf)

## 📑 The way down

<img src="./assets/deep/map.webp" width="600" alt="Map of the dive">

1. [The way back from the slope](#1-a-plan-for-every-question)
2. [Substitution](#2-the-same-integral-two-answer)
3. [Squares and sines](#squares-and-sines)
4. [Split the fraction](#partial-fractions)
5. [By parts](#3-quick-table-for-by-parts)
6. [With limits: a number](#4-a-substitution-that-goes-wro)
7. [Look from the other side](#5-three-famous-results)
8. [Moving limits, endless sums, no formula](#6-functions-without-a-formula)
9. [Integrals in space](#8-integrals-in-space)
10. [The bottom: everything together](#bottom)
11. [Check your answer in ten seconds](#8-checks)
12. [Exam traps checklist](#9-exam-traps)

New here? Begin with [Learn](./00-learn.md). Related: [Concepts](./01-concepts.md) · [Solved Numericals](./02-solved-numericals.md) · [Formula Sheet](./05-formula-recap.md)

---

<a id="1-a-plan-for-every-question"></a>
## 🤿 1. The way back from the slope

🟦⬜⬜⬜⬜⬜⬜⬜⬜

**You know:** derivatives.<br>
**The next question:** the slope is known. How do you find the function, and what has this to do with area?

🎬 The yellow area grows by $f\cdot dx$ in every step. So the slope of the red curve is $f$.

<img src="./assets/deep/depth1.svg" width="600" alt="Moving picture: The area grows at the rate f">

<img src="./assets/deep/depth1.webp" width="600" alt="1. Area function">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** $\int f(x)\thinspace dx=F(x)+C$ means $F'(x)=f(x)$.

**Step 2.** Sums and constant factors may be taken apart. Products and quotients may **not**.

**Step 3.** Inside a linear term: $\int f(ax+b)\thinspace dx=\dfrac1aF(ax+b)+C$.

**Step 4.** One given point fixes $C$.

**Step 5.** Test every answer: differentiate it.

**⭐ Result.** $\int x^n\thinspace dx=\dfrac{x^{n+1}}{n+1}+C\ (n\ne-1),\quad\int\dfrac{dx}x=\ln|x|+C$

**📎 Also useful.**

**A plan for every question of this chapter**

1. Limits there? Test $a+b-x$, odd or even, period **first**.
2. Simplify: identity, division, square.
3. Is a derivative standing beside its function?
4. Quadratic: square. Fraction: split. Product: parts.
5. Indefinite: differentiate the answer. Definite: is the size possible?

| $f$ | $\int f\thinspace dx$ | $f$ | $\int f\thinspace dx$ |
|---|---|---|---|
| $a^x$ | $\frac{a^x}{\ln a}$ | $\sec^2x$ | $\tan x$ |
| $\sin x$ | $-\cos x$ | $\cos x$ | $\sin x$ |
| $\tan x$ | $-\ln\lvert\cos x\rvert$ | $\cot x$ | $\ln\lvert\sin x\rvert$ |
| $\sec x$ | $\ln\lvert\sec x+\tan x\rvert$ | $\sec x\tan x$ | $\sec x$ |

</details>

> 🟡 **Key idea:** $F$ is the area function of $f$.

> 🟢 **Tip:** A fraction with one term below: divide every term above.

> 🔴 **Careful:** $+C$ for every indefinite integral, and $\ln|x|$ with the bars.



### ✋ Your turn

$\int\left(3x^2+\dfrac2x\right)dx$?

<details><summary>💡 Hint</summary>

Table.

</details>

<details><summary>✅ Answer</summary>

$\mathbf{x^3+2\ln|x|+C}$.

</details>

### 🎓 Exam level

(a) $f'(x)=6x^2-4$, $f(1)=3$: $f$? (b) $\displaystyle\int\frac{x^4+1}{x^2+1}dx$?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

(b) Divide first.

</details>

<details><summary>✅ <b>Solution</b></summary>

**(a)** $2x^3-4x+C$, $C=5$: $\mathbf{2x^3-4x+5}$.

**(b)** $x^2-1+\dfrac2{x^2+1}$: $\mathbf{\dfrac{x^3}3-x+2\tan^{-1}x+C}$.

**🔍 Test.** (b) $(x^2-1)(x^2+1)+2=x^4+1$. Right.

</details>

🎯 **More of this kind:** [B1](./02-solved-numericals.md#b1) · [B2](./02-solved-numericals.md#b2) · [B3](./02-solved-numericals.md#b3) · [B4](./02-solved-numericals.md#b4) · [P1](./03-practice.md#p1) · [P2](./03-practice.md#p2) · [P3](./03-practice.md#p3) · [P4](./03-practice.md#p4)

⬇️ **Why go deeper?** The table is short. How do you reach all the other functions?

---

<a id="2-the-same-integral-two-answer"></a>
## 🤿 2. Substitution

🟦🟦⬜⬜⬜⬜⬜⬜⬜

**You know:** chain rule.<br>
**The next question:** how do you undo the chain rule?

🎬 Left in $x$, right in $t=x^2$: each strip becomes wider and lower. Its area stays.

<img src="./assets/deep/depth2.svg" width="600" alt="Moving picture: Stretch the axis">

<img src="./assets/deep/depth2.webp" width="600" alt="2. Stretching strips">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** Look for a part whose **derivative** stands beside it: call it $t$.

**Step 2.** Replace $dx$, too: $dt=g'(x)\thinspace dx$. No $x$ may stay.

**Step 3.** $\int\dfrac{g'}g=\ln|g|$, $\int\dfrac{g'}{\sqrt g}=2\sqrt g$, $\int g'e^g=e^g$.

**Step 4.** Roots $\sqrt{ax+b}$: put $t^2=ax+b$. Roots of different order: $x=t^6$.

**Step 5.** No derivative there? Make it: multiply above and below.

**⭐ Result.** $\displaystyle\int f(g(x))\thinspace g'(x)\thinspace dx=\int f(t)\thinspace dt$

**📎 Also useful.**

**The same integral, two answers.** $\int\sin x\cos x\thinspace dx$: with $t=\sin x$: $\dfrac{\sin^2x}2$. With $\sin2x$: $-\dfrac{\cos2x}4$. Both are right: $\dfrac{\sin^2x}2=\dfrac14-\dfrac{\cos2x}4$. They differ by a constant. In a multiple-choice question compare the **derivatives**.

| Form | Put |
|---|---|
| $\frac{x^2\pm1}{x^4+kx^2+1}$ | divide by $x^2$, $t=x\mp\frac1x$ |
| $\frac1{x(x^n+1)}$ | times $\frac{x^{n-1}}{x^{n-1}}$, $t=x^n$ |
| $\sin x\pm\cos x$ above, $\sin2x$ below | $t=\sin x\mp\cos x$ |
| $\frac1{a+b\cos x+c\sin x}$ | $t=\tan\frac x2$ |

</details>

> 🟡 **Key idea:** A new ruler for the axis, the same area.

> 🟢 **Tip:** Missing only a constant factor? Put it in front and correct.

> 🔴 **Careful:** After the substitution count: is every $x$ gone?



### ✋ Your turn

$\int2x\thinspace e^{x^2}dx$?

<details><summary>💡 Hint</summary>

$t=x^2$.

</details>

<details><summary>✅ Answer</summary>

$\mathbf{e^{x^2}+C}$.

</details>

### 🎓 Exam level

(a) $\displaystyle\int\frac{x^3}{\sqrt{1+x^2}}dx$? (b) $\displaystyle\int\frac{dx}{e^x+1}$?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

(a) $t^2=1+x^2$. (b) Divide by $e^x$.

</details>

<details><summary>✅ <b>Solution</b></summary>

**(a)** $x\thinspace dx=t\thinspace dt$: $\int(t^2-1)\thinspace dt=\mathbf{\dfrac{(1+x^2)^{3/2}}3-\sqrt{1+x^2}+C}$.

**(b)** $\displaystyle\int\frac{e^{-x}}{1+e^{-x}}dx=\mathbf{-\ln(1+e^{-x})+C}$.

**🔍 Test.** (b) Derivative: $\dfrac{e^{-x}}{1+e^{-x}}=\dfrac1{e^x+1}$. Right.

</details>

🎯 **More of this kind:** [B5](./02-solved-numericals.md#b5) · [B6](./02-solved-numericals.md#b6) · [M3](./02-solved-numericals.md#m3) · [M4](./02-solved-numericals.md#m4) · [M8](./02-solved-numericals.md#m8) · [P5](./03-practice.md#p5) · [P6](./03-practice.md#p6) · [P21](./03-practice.md#p21) · [P31](./03-practice.md#p31) · [P32](./03-practice.md#p32) · [JM5](./06-iit-jee.md#jm5)

⬇️ **Why go deeper?** Sines, squares and roots have their own tricks.

---

<a id="squares-and-sines"></a>
## 🤿 3. Squares and sines

🟦🟦🟦⬜⬜⬜⬜⬜⬜

**You know:** $\cos2x=1-2\sin^2x$.<br>
**The next question:** what do you do with $\sin^4x$ or with a quadratic below?

🎬 The orange hills fit exactly into the valleys. So the mean of $\sin^2$ is $\frac12$.

<img src="./assets/deep/depth3.svg" width="600" alt="Moving picture: The mean of sin² is one half">

<img src="./assets/deep/depth3.webp" width="600" alt="3. Mean of sine squared">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** **Odd** power of sine or cosine: keep one factor, change the rest, substitute.

**Step 2.** **Both even:** $\sin^2x=\dfrac{1-\cos2x}2$, $\cos^2x=\dfrac{1+\cos2x}2$.

**Step 3.** Product $\sin ax\cos bx$: turn it into a sum. $\tan^2x=\sec^2x-1$.

**Step 4.** **Quadratic:** complete the square, then use the table.

**Step 5.** **Linear above:** $px+q=\lambda\cdot(\text{derivative of the quadratic})+\mu$.

**⭐ Result.** $\displaystyle\int\frac{dx}{x^2+a^2}=\frac1a\tan^{-1}\frac xa,\quad\int\frac{dx}{\sqrt{a^2-x^2}}=\sin^{-1}\frac xa$

**📎 Also useful.**

| Integral | Result |
|---|---|
| $\int\frac{dx}{x^2-a^2}$ | $\frac1{2a}\ln\left\lvert\frac{x-a}{x+a}\right\rvert$ |
| $\int\frac{dx}{\sqrt{x^2\pm a^2}}$ | $\ln\lvert x+\sqrt{x^2\pm a^2}\rvert$ |
| $\int\sqrt{a^2-x^2}\thinspace dx$ | $\frac x2\sqrt{a^2-x^2}+\frac{a^2}2\sin^{-1}\frac xa$ |
| $\int\sec^4x\thinspace dx$ | $t=\tan x$: $\tan x+\frac{\tan^3x}3$ |

- $\dfrac1{a\sin^2x+b\cos^2x}$: divide by $\cos^2x$, $t=\tan x$.
- $\dfrac{p\sin x+q\cos x}{a\sin x+b\cos x}$: above $=\lambda\cdot$ below $+\mu\cdot$ (below)$'$.

</details>

> 🟡 **Key idea:** Plus below: $\tan^{-1}$. Minus below: logarithm. Root with $a^2-x^2$: $\sin^{-1}$.

> 🟢 **Tip:** Over full periods $\sin^2$ and $\cos^2$ count as $\frac12$.

> 🔴 **Careful:** $\sqrt{1-\cos2x}=\sqrt2\thinspace|\sin x|$: with bars.



### ✋ Your turn

$\int\sin^2x\thinspace dx$?

<details><summary>💡 Hint</summary>

Half angle.

</details>

<details><summary>✅ Answer</summary>

$\mathbf{\dfrac x2-\dfrac{\sin2x}4+C}$.

</details>

### 🎓 Exam level

(a) $\displaystyle\int\sin^3x\cos^2x\thinspace dx$? (b) $\displaystyle\int\frac{dx}{x^2+4x+13}$?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

(a) Odd. (b) $(x+2)^2+9$.

</details>

<details><summary>✅ <b>Solution</b></summary>

**(a)** $t=\cos x$: $-\int(1-t^2)t^2\thinspace dt=\mathbf{\dfrac{\cos^5x}5-\dfrac{\cos^3x}3+C}$.

**(b)** $\mathbf{\dfrac13\tan^{-1}\dfrac{x+2}3+C}$.

**🔍 Test.** (a) Derivative: $\sin x\cos^2x(1-\cos^2x)$. Right.

</details>

🎯 **More of this kind:** [B7](./02-solved-numericals.md#b7) · [B9](./02-solved-numericals.md#b9) · [M1](./02-solved-numericals.md#m1) · [M2](./02-solved-numericals.md#m2) · [A1](./02-solved-numericals.md#a1) · [A2](./02-solved-numericals.md#a2) · [A6](./02-solved-numericals.md#a6) · [P7](./03-practice.md#p7) · [P8](./03-practice.md#p8) · [P9](./03-practice.md#p9) · [P10](./03-practice.md#p10) · [P14](./03-practice.md#p14) · [P16](./03-practice.md#p16) · [P18](./03-practice.md#p18) · [P19](./03-practice.md#p19) · [P33](./03-practice.md#p33) · [P34](./03-practice.md#p34) · [P35](./03-practice.md#p35)

⬇️ **Why go deeper?** And if the quadratic can be factored?

---

<a id="partial-fractions"></a>
## 🤿 4. Split the fraction

🟦🟦🟦🟦⬜⬜⬜⬜⬜

**You know:** $\int\dfrac{dx}{x-a}=\ln|x-a|$.<br>
**The next question:** how do you take a fraction apart?

🎬 The brown card covers one factor. The rest gives the number above it.

<img src="./assets/deep/depth4.svg" width="600" alt="Moving picture: Cover up">

<img src="./assets/deep/depth4.webp" width="600" alt="4. Partial fractions">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** Degree above must be **smaller**. Otherwise divide first.

**Step 2.** Factor the denominator.

**Step 3.** **Cover up:** cover $(x-a)$, put $x=a$ into the rest.

**Step 4.** Double factor: $\dfrac A{x-a}+\dfrac B{(x-a)^2}$.

**Step 5.** Quadratic without real zeros: $\dfrac{Ax+B}{x^2+bx+c}$.

**⭐ Result.** $\dfrac{x}{(x-1)(x-2)}=\dfrac{-1}{x-1}+\dfrac2{x-2}$

**📎 Also useful.**

- Only $x^2$ inside: put $y=x^2$ for the splitting (**not** for the integration).
- Two factors with distance $d$: $\dfrac1{(x-a)(x-b)}=\dfrac1{a-b}\left(\dfrac1{x-a}-\dfrac1{x-b}\right)$.
- The missing number of a double factor: compare $x\to\infty$ or put $x=0$.
- $\dfrac1{x(x^n+1)}$: $t=x^n$, then split.

</details>

> 🟡 **Key idea:** One factor, one fraction, one logarithm.

> 🟢 **Tip:** If above is two degrees smaller than below, the numbers $A,B,\ldots$ of simple factors add up to $0$.

> 🔴 **Careful:** Cover up works only for simple factors (and for the highest power of a double one).



### ✋ Your turn

$\displaystyle\int\frac{dx}{x^2-1}$?

<details><summary>💡 Hint</summary>

$\frac12$ and $-\frac12$.

</details>

<details><summary>✅ Answer</summary>

$\mathbf{\dfrac12\ln\left\lvert\dfrac{x-1}{x+1}\right\rvert+C}$.

</details>

### 🎓 Exam level

$\displaystyle\int\frac{3x-1}{(x-1)(x-2)(x-3)}dx$?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Cover up three times.

</details>

<details><summary>✅ <b>Solution</b></summary>

$A=\dfrac2{(-1)(-2)}=1$, $B=\dfrac5{(1)(-1)}=-5$, $C=\dfrac8{(2)(1)}=4$.

$\mathbf{\ln|x-1|-5\ln|x-2|+4\ln|x-3|+C}$.

**🔍 Test.** $1-5+4=0$, as it must be. Right.

</details>

🎯 **More of this kind:** [B8](./02-solved-numericals.md#b8) · [B10](./02-solved-numericals.md#b10) · [M7](./02-solved-numericals.md#m7) · [P11](./03-practice.md#p11) · [P20](./03-practice.md#p20)

⬇️ **Why go deeper?** One kind of product is still missing: $x\cdot e^x$.

---

<a id="3-quick-table-for-by-parts"></a>
## 🤿 5. By parts

🟦🟦🟦🟦🟦⬜⬜⬜⬜

**You know:** product rule.<br>
**The next question:** how do you undo the product rule?

🎬 Blue and red together always fill the rectangle $u\cdot v$ (without the small corner at the start).

<img src="./assets/deep/depth5.svg" width="600" alt="Moving picture: Two areas in one rectangle">

<img src="./assets/deep/depth5.webp" width="600" alt="5. Integration by parts">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** $\int u\thinspace v'\thinspace dx=uv-\int u'\thinspace v\thinspace dx$.

**Step 2.** $u$ in the order **I L A T E**: inverse, logarithm, algebraic, trigonometric, exponential.

**Step 3.** $\ln x$ or $\tan^{-1}x$ alone: take $v'=1$.

**Step 4.** $e^{ax}\sin bx$: twice, then solve for the integral.

**Step 5.** $\int e^x(f+f')\thinspace dx=e^xf+C$.

**⭐ Result.** $\displaystyle\int\ln x\thinspace dx=x\ln x-x+C$

**📎 Also useful.**

**Quick table:** $\int x^3e^{2x}dx$: differentiate one column, integrate the other, signs change.

| Sign | Derivatives | Integrals |
|---|---|---|
| $+$ | $x^3$ | $e^{2x}$ |
| $-$ | $3x^2$ | $\frac12e^{2x}$ |
| $+$ | $6x$ | $\frac14e^{2x}$ |
| $-$ | $6$ | $\frac18e^{2x}$ |
| | $0$ | $\frac1{16}e^{2x}$ |

Multiply along the diagonals: $e^{2x}\left(\frac{x^3}2-\frac{3x^2}4+\frac{6x}8-\frac6{16}\right)+C$.

$$\int e^{ax}\sin bx\thinspace dx=\frac{e^{ax}}{a^2+b^2}(a\sin bx-b\cos bx)$$

**Reduction:** $\displaystyle\int_0^{\pi/2}\sin^nx\thinspace dx=\frac{n-1}n\cdot\frac{n-3}{n-2}\cdots$, ends with $\frac\pi2$ for even $n$, with $1$ for odd $n$.

</details>

> 🟡 **Key idea:** Hand the derivative over to the other factor.

> 🟢 **Tip:** $e^x\cdot$(something strange): look for $f+f'$.

> 🔴 **Careful:** With limits the part $uv$ gets limits, too.



### ✋ Your turn

$\int x\thinspace e^x\thinspace dx$?

<details><summary>💡 Hint</summary>

$u=x$.

</details>

<details><summary>✅ Answer</summary>

$\mathbf{(x-1)e^x+C}$.

</details>

### 🎓 Exam level

(a) $\displaystyle\int_1^ex\ln x\thinspace dx$? (b) $\displaystyle\int e^x\left(\frac1x-\frac1{x^2}\right)dx$?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

(a) $u=\ln x$. (b) $f+f'$.

</details>

<details><summary>✅ <b>Solution</b></summary>

**(a)** $\left[\dfrac{x^2}2\ln x-\dfrac{x^2}4\right]_1^e=\mathbf{\dfrac{e^2+1}4}$.

**(b)** $f=\dfrac1x$: $\mathbf{\dfrac{e^x}x+C}$.

**🔍 Test.** (a) $2.10$; the function rises from $0$ to $2.72$ over a length of $1.72$. Possible. Right.

</details>

🎯 **More of this kind:** [B11](./02-solved-numericals.md#b11) · [B12](./02-solved-numericals.md#b12) · [M5](./02-solved-numericals.md#m5) · [M6](./02-solved-numericals.md#m6) · [A3](./02-solved-numericals.md#a3) · [A14](./02-solved-numericals.md#a14) · [P12](./03-practice.md#p12) · [P22](./03-practice.md#p22) · [P23](./03-practice.md#p23) · [P24](./03-practice.md#p24) · [P41](./03-practice.md#p41) · [JM6](./06-iit-jee.md#jm6) · [JM8](./06-iit-jee.md#jm8) · [JM9](./06-iit-jee.md#jm9)

⬇️ **Why go deeper?** Now limits come in, and with them some traps.

---

<a id="4-a-substitution-that-goes-wro"></a>
## 🤿 6. With limits: a number

🟦🟦🟦🟦🟦🟦⬜⬜⬜

**You know:** antiderivatives.<br>
**The next question:** what can go wrong when you put in the limits?

🎬 The blue function is always positive. The red substitution jumps in the middle.

<img src="./assets/deep/depth6.svg" width="600" alt="Moving picture: The substitution jumps">

<img src="./assets/deep/depth6.webp" width="600" alt="6. Wrong substitution">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** $\int_a^bf\thinspace dx=F(b)-F(a)$: area above the axis minus area below.

**Step 2.** **Substitution:** change the limits, too, and never go back to $x$.

**Step 3.** The substitution must be **continuous** on the whole piece.

**Step 4.** Gap of $f$ inside: the formula is not allowed.

**Step 5.** Endless limits: $\displaystyle\lim_{R\to\infty}\int_a^R$. $\int_1^\infty\dfrac{dx}{x^p}$ is finite only for $p\gt1$.

**⭐ Result.** new variable: new limits

**📎 Also useful.**

**A substitution that goes wrong.** $\int_0^\pi\dfrac{dx}{1+\cos^2x}$ with $t=\tan x$: limits $0$ and $0$, "result $0$". Impossible: the function is positive! $\tan x$ jumps at $\frac\pi2$. Right: $2\int_0^{\pi/2}$, then $t$ runs from $0$ to $\infty$: $\dfrac{\pi}{\sqrt2}$.

- $\int_a^a=0$, $\int_b^a=-\int_a^b$, $\int_a^b=\int_a^c+\int_c^b$.
- $\int_0^\infty$ with $\ln x$: try $x\to\dfrac1x$ (or $\dfrac{a^2}x$).
- The name of the variable does not matter.

</details>

> 🟡 **Key idea:** A definite integral is a number. It has no $x$ and no $C$.

> 🟢 **Tip:** Before you calculate, estimate: height times length.

> 🔴 **Careful:** $\int_{-1}^1\dfrac{dx}{x^2}\ne-2$: gap at $0$.



### ✋ Your turn

$\displaystyle\int_0^1x\thinspace e^{x^2}dx$?

<details><summary>💡 Hint</summary>

$t$ from $0$ to $1$.

</details>

<details><summary>✅ Answer</summary>

$\mathbf{\dfrac{e-1}2}$.

</details>

### 🎓 Exam level

(a) $\displaystyle\int_0^\infty\frac{dx}{(x^2+1)(x^2+4)}$? (b) $\displaystyle\int_0^\infty\frac{\ln x}{x^2+1}dx$?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

(a) Split with $y=x^2$. (b) $x\to\frac1x$.

</details>

<details><summary>✅ <b>Solution</b></summary>

**(a)** $\dfrac13\left(\dfrac1{x^2+1}-\dfrac1{x^2+4}\right)$: $\dfrac13\left(\dfrac\pi2-\dfrac\pi4\right)=\mathbf{\dfrac\pi{12}}$.

**(b)** $I=-I$: $\mathbf0$.

**🔍 Test.** (b) For $x\lt1$ negative, for $x\gt1$ positive, mirror images. Right.

</details>

🎯 **More of this kind:** [B13](./02-solved-numericals.md#b13) · [B14](./02-solved-numericals.md#b14) · [P13](./03-practice.md#p13) · [P25](./03-practice.md#p25) · [JM1](./06-iit-jee.md#jm1) · [JA9](./06-iit-jee.md#ja9)

⬇️ **Why go deeper?** Often you need no antiderivative at all.

---

<a id="5-three-famous-results"></a>
## 🤿 7. Look from the other side

🟦🟦🟦🟦🟦🟦🟦⬜⬜

**You know:** $\int_a^bf(x)\thinspace dx$ is an area.<br>
**The next question:** how do you find an integral without integrating?

🎬 The blue area, turned round, fills the rest of the rectangle. So it is exactly half.

<img src="./assets/deep/depth7.svg" width="600" alt="Moving picture: Look at it from the other side">

<img src="./assets/deep/depth7.webp" width="600" alt="7. Property a plus b minus x">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** $\displaystyle\int_a^bf(x)\thinspace dx=\int_a^bf(a+b-x)\thinspace dx$: walk backwards, same area.

**Step 2.** Write $I$ twice and **add**: often the sum is simple.

**Step 3.** $-a$ to $a$: **odd** gives $0$, **even** gives $2\int_0^a$.

**Step 4.** **Period** $T$: $\int_0^{nT}f=n\int_0^Tf$.

**Step 5.** $|f|$: cut at the zeros. $[f]$: cut where $f$ is a whole number.

**⭐ Result.** $\displaystyle\int_a^b\frac{f(x)}{f(x)+f(a+b-x)}dx=\frac{b-a}2$

**📎 Also useful.**

| Integral | Value | Trick |
|---|---|---|
| $\int_0^{\pi/2}\ln\sin x\thinspace dx$ | $-\frac\pi2\ln2$ | $a+b-x$, then $\sin2x$ |
| $\int_0^{\pi/4}\ln(1+\tan x)dx$ | $\frac\pi8\ln2$ | $a+b-x$ |
| $\int_0^\pi xf(\sin x)dx$ | $\frac\pi2\int_0^\pi f(\sin x)dx$ | $a+b-x$ |

- $\int_0^{2a}f=2\int_0^af$ if $f(2a-x)=f(x)$; $0$ if $f(2a-x)=-f(x)$.
- $\int_{-a}^a\dfrac{g(x)}{1+e^x}dx=\int_0^ag$ for even $g$.
- $\int_0^n\lbrace x\rbrace\thinspace dx=\frac n2$.

</details>

> 🟡 **Key idea:** First symmetry, then calculation.

> 🟢 **Tip:** A lonely $x$ in front of sines? $a+b-x$ removes it.

> 🔴 **Careful:** Odd **and** limits $-a$, $a$: both are needed for zero.



### ✋ Your turn

$\displaystyle\int_{-2}^2\left(x^3\cos x+3\right)dx$?

<details><summary>💡 Hint</summary>

Odd part away.

</details>

<details><summary>✅ Answer</summary>

$\mathbf{12}$.

</details>

### 🎓 Exam level

(a) $\displaystyle\int_{\pi/6}^{\pi/3}\frac{dx}{1+\sqrt{\tan x}}$? (b) $\displaystyle\int_0^\pi\frac{x\sin x}{1+\cos^2x}dx$?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

$a+b-x$.

</details>

<details><summary>✅ <b>Solution</b></summary>

**(a)** $2I=\dfrac\pi6$: $\mathbf{\dfrac\pi{12}}$.

**(b)** $2I=\pi\displaystyle\int_0^\pi\frac{\sin x}{1+\cos^2x}dx=\pi\cdot\frac\pi2$: $\mathbf{\dfrac{\pi^2}4}$.

**🔍 Test.** (a) At the middle $45^\circ$ the function is $\frac12$: length $\frac\pi6$ times $\frac12$. Right.

</details>

🎯 **More of this kind:** [B15](./02-solved-numericals.md#b15) · [M9](./02-solved-numericals.md#m9) · [M10](./02-solved-numericals.md#m10) · [M11](./02-solved-numericals.md#m11) · [M12](./02-solved-numericals.md#m12) · [A4](./02-solved-numericals.md#a4) · [A5](./02-solved-numericals.md#a5) · [A7](./02-solved-numericals.md#a7) · [A8](./02-solved-numericals.md#a8) · [P15](./03-practice.md#p15) · [P17](./03-practice.md#p17) · [P27](./03-practice.md#p27) · [P26](./03-practice.md#p26) · [P28](./03-practice.md#p28) · [P36](./03-practice.md#p36) · [P37](./03-practice.md#p37) · [P38](./03-practice.md#p38) · [P39](./03-practice.md#p39) · [P40](./03-practice.md#p40) · [JM3](./06-iit-jee.md#jm3) · [JM4](./06-iit-jee.md#jm4) · [JA2](./06-iit-jee.md#ja2) · [JA3](./06-iit-jee.md#ja3) · [JA7](./06-iit-jee.md#ja7) · [JA8](./06-iit-jee.md#ja8) · [JA10](./06-iit-jee.md#ja10)

⬇️ **Why go deeper?** What if the limit itself moves?

---

<a id="6-functions-without-a-formula"></a>
## 🤿 8. Moving limits, endless sums, no formula

🟦🟦🟦🟦🟦🟦🟦🟦⬜

**You know:** $F'=f$, limits.<br>
**The next question:** how do you treat integrals that nobody can write down?

🎬 More and more strips: the sum approaches $\frac\pi4$.

<img src="./assets/deep/depth8.svg" width="600" alt="Moving picture: Many strips become an area">

<img src="./assets/deep/depth8.webp" width="600" alt="8. Riemann sums">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** $\dfrac d{dx}\displaystyle\int_{u(x)}^{v(x)}f(t)\thinspace dt=f(v)\thinspace v'-f(u)\thinspace u'$.

**Step 2.** $\frac00$ with an integral: L'Hospital with this rule.

**Step 3.** $\displaystyle\lim_{n\to\infty}\frac1n\sum_{r=1}^nf\left(\frac rn\right)=\int_0^1f(x)\thinspace dx$.

**Step 4.** $\int_0^1f(t)\thinspace dt$ inside an equation is a **number**: call it $c$.

**Step 5.** **Estimate:** $m\le f\le M$ gives $m(b-a)\le\int_a^bf\le M(b-a)$.

**⭐ Result.** $\dfrac1n\to dx,\quad\dfrac rn\to x,\quad\sum\to\int$

**📎 Also useful.**

**Functions without a formula:** $e^{-x^2}$, $\frac{\sin x}x$, $\frac1{\ln x}$, $\sqrt{1+x^3}$ have an integral, but nobody can write it with the known functions. That is proved. So if such an integral has limits in the exam, look for a **property**, a derivative or an estimate.

<a id="7-simpson-numbers-without-a-fo"></a>

**Simpson: numbers without a formula**

$$\int_a^bf\thinspace dx\approx\frac{b-a}6\left(f(a)+4f\left(\frac{a+b}2\right)+f(b)\right)$$

Exact up to degree $3$. $\int_0^1e^{-x^2}dx\approx\frac16(1+4\cdot0.7788+0.3679)=0.747$. True: $0.7468$.

- **Inverse function** $g$ of a rising $f$: $\int_a^bf\thinspace dx+\int_{f(a)}^{f(b)}g\thinspace dy=b\thinspace f(b)-a\thinspace f(a)$: two areas in one rectangle.
- **Mean value:** $\frac1{b-a}\int_a^bf=f(c)$ for some $c$ (continuous $f$).
- Products in a limit: take $\ln$ first.

</details>

> 🟡 **Key idea:** Differentiate the integral, and the unknown function is free.

> 🟢 **Tip:** Limits of a sum: first and last value of $\frac rn$.

> 🔴 **Careful:** Number or function? $\int_0^1f(t)\thinspace dt$ is a number, $\int_0^xf(t)\thinspace dt$ is a function.



### ✋ Your turn

$\dfrac d{dx}\displaystyle\int_0^{x^2}\sin(t^2)\thinspace dt$?

<details><summary>💡 Hint</summary>

Inside $x^2$, times $2x$.

</details>

<details><summary>✅ Answer</summary>

$\mathbf{2x\sin(x^4)}$.

</details>

### 🎓 Exam level

(a) $\displaystyle\lim_{x\to0}\frac1{x^3}\int_0^x\sin(t^2)\thinspace dt$? (b) $\displaystyle\lim_{n\to\infty}\sum_{r=1}^n\frac n{n^2+r^2}$? (c) $f(x)=x+\displaystyle\int_0^1t\thinspace f(t)\thinspace dt$: $f$?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Rule; sum; number $c$.

</details>

<details><summary>✅ <b>Solution</b></summary>

**(a)** $\dfrac{\sin x^2}{3x^2}\to\mathbf{\dfrac13}$. **(b)** $\displaystyle\int_0^1\frac{dx}{1+x^2}=\mathbf{\dfrac\pi4}$.

**(c)** $c=\int_0^1t(t+c)\thinspace dt=\dfrac13+\dfrac c2$: $c=\dfrac23$: $\mathbf{f(x)=x+\dfrac23}$.

**🔍 Test.** (c) $\frac13+\frac13=\frac23$. Right.

</details>

🎯 **More of this kind:** [M13](./02-solved-numericals.md#m13) · [M14](./02-solved-numericals.md#m14) · [M15](./02-solved-numericals.md#m15) · [A9](./02-solved-numericals.md#a9) · [A10](./02-solved-numericals.md#a10) · [A11](./02-solved-numericals.md#a11) · [A12](./02-solved-numericals.md#a12) · [A13](./02-solved-numericals.md#a13) · [A15](./02-solved-numericals.md#a15) · [P29](./03-practice.md#p29) · [P30](./03-practice.md#p30) · [P42](./03-practice.md#p42) · [P43](./03-practice.md#p43) · [P44](./03-practice.md#p44) · [JM2](./06-iit-jee.md#jm2) · [JM7](./06-iit-jee.md#jm7) · [JM10](./06-iit-jee.md#jm10) · [JA1](./06-iit-jee.md#ja1) · [JA4](./06-iit-jee.md#ja4) · [JA5](./06-iit-jee.md#ja5) · [JA6](./06-iit-jee.md#ja6)

⬇️ **Why go deeper?** With integrals people left the Earth.

---

<a id="8-integrals-in-space"></a>
## 🤿 9. Integrals in space

🟦🟦🟦🟦🟦🟦🟦🟦🟦

**You know:** $\int\dfrac{dr}{r^2}$, $\int\dfrac{dm}m$.<br>
**The next question:** how much energy does it take to leave the Earth for ever?

🎬 The way is endless, but the yellow area never passes the line $\frac{GMm}R$.

<img src="./assets/deep/depth9.svg" width="600" alt="Moving picture: An endless way, a finite energy">

<img src="./assets/deep/depth9.webp" width="600" alt="9. Work against gravity">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** **Escape:** work $\displaystyle\int_R^\infty\frac{GMm}{r^2}dr=\frac{GMm}R$: an infinite way, but a finite energy.

**Step 2.** So $\dfrac12mv^2=\dfrac{GMm}R$: $v=\sqrt{2gR}=11.2$ km/s.

**Step 3.** **Rocket:** $dv=-u\dfrac{dm}m$ gives $v=u\ln\dfrac{m_0}m$.

**Step 4.** **Without GPS:** a spacecraft measures its acceleration and integrates twice.

**Step 5.** A constant error $\varepsilon$ becomes $\frac12\varepsilon t^2$: so it must look at the stars from time to time.

**⭐ Result.** $v=u\ln\dfrac{m_0}m$

**📎 Also useful.**

- The logarithm is merciless: twice the speed needs the **square** of the mass ratio. That is why rockets have stages.
- If the force were $\sim\frac1r$, the integral would be infinite: nobody could ever escape.
- The light of a star, added up over all colours, is also an integral: $\sigma T^4$.

</details>

> 🟡 **Key idea:** Infinite way, finite area: $\frac1{r^2}$ falls fast enough.

> 🟢 **Tip:** $\int\frac{dm}m$: whenever a change is proportional to what is there, a logarithm appears.

> 🔴 **Careful:** $\int_1^\infty\frac{dx}x$ is infinite, although $\frac1x\to0$.



### ✋ Your turn

Gas speed $u=4$ km/s, $\dfrac{m_0}m=e^2\approx7.4$: final speed?

<details><summary>💡 Hint</summary>

$u\ln$.

</details>

<details><summary>✅ Answer</summary>

$\mathbf8$ **km/s**.

</details>

### 🎓 Exam level

(a) Check $v=11.2$ km/s with $g=9.8$ m/s$^2$, $R=6370$ km. (b) Which mass ratio does a rocket with $u=4.5$ km/s need for it (without air and gravity loss)? (c) An error of $10^{-5}$ m/s$^2$: how far off after one day?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Formulas above.

</details>

<details><summary>✅ <b>Solution</b></summary>

**(a)** $\sqrt{2\cdot9.8\cdot6.37\cdot10^6}=11\thinspace170$ m/s. ✓

**(b)** $e^{11.2/4.5}=e^{2.49}\approx\mathbf{12}$.

**(c)** $\dfrac12\cdot10^{-5}\cdot86400^2\approx37\thinspace000$ m $=\mathbf{37}$ **km**.

**🔍 Test.** (b) $11$ of $12$ parts are fuel: real rockets look like that. Right.

</details>

🎯 **More of this kind:** [P45](./03-practice.md#p45)

⬇️ **Why go deeper?** You are at the bottom. Now put everything together.

---

<a id="bottom"></a>
## 💎 10. The bottom: everything together

🟦🟦🟦🟦🟦🟦🟦🟦🟦 💎

Nine depths, but only **three ideas**:

| Idea | Depths | In one sentence |
|---|---|---|
| The way back | 1, 2, 3, 4, 5 | Every rule of derivatives read backwards: chain, product, and clever splitting. |
| A number | 6, 7 | Area; look at it from the other side before you calculate. |
| Adding up endless many | 8, 9 | Sums become integrals, and integrals lead into space. |

### 🏁 The last dive

(a) $\displaystyle\int\frac{x}{(x-1)(x+2)}dx$. (b) $\displaystyle\int_0^{\pi/2}x\cos x\thinspace dx$. (c) $\displaystyle\int_0^{\pi/2}\frac{\sin^3x}{\sin^3x+\cos^3x}dx$. (d) $\displaystyle\int_{-1}^1\left(x^5+x^2\right)dx$. (e) $\displaystyle\int_0^3[x]\thinspace dx$. (f) $\displaystyle\lim_{n\to\infty}\frac1{n^3}\sum_{r=1}^nr^2$. (g) $F(x)=\displaystyle\int_0^x(t-1)(t-3)\thinspace dt$: where has $F$ a local maximum?

<details><summary>🧭 <b>Strategy: which depths do I need?</b></summary>

1. Cover up (depth 4).
2. By parts (depth 5).
3. Look from the other side (depth 7).
4. Odd part away (depth 7).
5. Cut at whole numbers (depth 7).
6. Sum as an integral (depth 8).
7. $F'=f$ (depths 1, 8).

</details>

<details><summary>✅ <b>Solution</b></summary>

**(a)** $A=\dfrac13$, $B=\dfrac23$: $\mathbf{\dfrac13\ln|x-1|+\dfrac23\ln|x+2|+C}$.

**(b)** $[x\sin x+\cos x]_0^{\pi/2}=\mathbf{\dfrac\pi2-1}$.

**(c)** $2I=\dfrac\pi2$: $\mathbf{\dfrac\pi4}$.

**(d)** $\mathbf{\dfrac23}$.

**(e)** $0+1+2=\mathbf3$.

**(f)** $\int_0^1x^2dx=\mathbf{\dfrac13}$.

**(g)** $F'$ changes from $+$ to $-$ at $\mathbf{x=1}$.

**🔍 Does it make sense?** (b) $0.57$: a small hill over a length of $1.57$ with height at most $0.56$ ✓

</details>

🎮 **Solved it alone? Now play the boss:** [The pirate queen's map room](https://namansinghpatel.github.io/JEE-Forge/play/integrals.html)

---

<a id="8-checks"></a>
## 🔍 11. Check your answer in ten seconds

<img src="./assets/deep/checks.webp" width="600" alt="Check your answer in ten seconds">

<details><summary>📝 Text version (copy / search)</summary>

- $+C$ and $|\ldots|$ in the logarithm?
- Answer **differentiated**?
- New variable: new limits?
- **Symmetry** tried first?
- Size possible?

</details>

> 🟢 **Tip:** Definite integral: rough mean height times length. Sign and size must fit.

---

<a id="9-exam-traps"></a>
## ⚠️ 12. Exam traps checklist

<img src="./assets/deep/traps.webp" width="600" alt="Exam traps checklist">

<details><summary>📝 Text version (copy / search)</summary>

> 🔴 **Careful:**
>
> - [ ] $+C$ for every indefinite integral.
> - [ ] $\ln|x|$, with the bars.
> - [ ] $\frac1a$ for $f(ax+b)$.
> - [ ] $\sqrt{x^2}=|x|$, $\sqrt{1-\cos2x}=\sqrt2|\sin x|$.
> - [ ] New variable: new limits.
> - [ ] Gap inside the interval?
> - [ ] A positive function has a positive integral.
> - [ ] Number or function? $\int_0^1f(t)dt$ is a number.

</details>

---

**Back to:** [Concepts](./01-concepts.md) · [Practice](./03-practice.md) · [IIT-JEE Zone](./06-iit-jee.md)
