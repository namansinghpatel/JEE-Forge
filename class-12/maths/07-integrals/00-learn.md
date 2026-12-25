# Integrals — Learn It Step by Step

> **Start here if the chapter is new for you.** From "which function has this slope?" to integrals that solve themselves by a mirror.
> You need only: derivatives of $x^n$, $e^x$, $\ln x$, $\sin x$, $\cos x$, $\tan x$, $\tan^{-1}x$ and the chain rule.
> Already know it? Use [Concepts](./01-concepts.md) for revision.

> 🖨️ **Print it in colour:** [learn.pdf](./assets/learn.pdf)

## 📑 Lessons

1. [The way back](#l1) 🎬
2. [Substitution: the chain rule backwards](#l2)
3. [Powers of sine and cosine](#l3)
4. [Quadratics: complete the square](#l4)
5. [Partial fractions](#l5)
6. [By parts: two areas in a rectangle](#l6) 🎬
7. [With limits: the area](#l7) 🎬
8. [Mirrors that solve integrals](#l8) 🎬
9. [Bars, brackets and periods](#l9) 🎬
10. [An integral with a moving limit](#l10)
11. [From a sum to an integral](#l11) 🎬
12. [Clever substitutions and powers](#l12)
13. [Without a formula: estimate, turn, go to infinity](#l13) 🎬

**How to use it:** one or two lessons a day. Guess before you read on. Solve the three steps on paper, then open the answers.

![The road of this chapter](./assets/learn/l0.webp)

---

<a id="l1"></a>
## 1. The way back

![1. The way back](./assets/learn/l1.webp)

🎬 **Moving picture.** The curve moves up and down. The slope at one place never changes.

![Moving picture: family](./assets/anim/family.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

Someone tells you the speed of a car at every moment. Where is the car? You can find out how far it has gone, but not where it **started**. Integrating is exactly this: from the slope back to the function.


**🤔 Think**

1. We look for $F$ with $F'=f$. For $f=2x$ this is $F=x^2$.
2. But $x^2+5$ also has the derivative $2x$. So we write $+C$.
3. Read the table of derivatives backwards.
4. $x^n$: the derivative lowers the power, so going back **raises** it: $\frac{x^{n+1}}{n+1}$. Test: the new power comes down and cancels.
5. $n=-1$ would divide by $0$. There the answer is $\ln|x|$.
6. Sums: term by term. Products: **not** factor by factor!

**⭐ Result**

$$\boxed{\int x^ndx=\frac{x^{n+1}}{n+1}+C\ (n\ne-1)\qquad\int\frac{dx}x=\ln|x|+C}$$

**🔍 Test it**

$\int\sqrt x\thinspace dx=\frac23x^{3/2}$. Derivative: $\frac23\cdot\frac32\sqrt x=\sqrt x$. Correct.

**⚠️ A common wrong idea**

$\int x\cdot x\thinspace dx=\frac{x^2}2\cdot\frac{x^2}2$. The right one is $\frac{x^3}3$. First multiply out.

</details>

### ✏️ Now you

![Now you: lesson 1](./assets/learn/l1-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 1](./assets/learn/l1-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Why do $x^3$ and $x^3-7$ belong to the same integral?

*Answer:* Both have the derivative $3x^2$.

**Step 1 (easy).** $\int(6x^2-4x+1)dx$

*Answer:* $\mathbf{2x^3-2x^2+x+C}$.

**Step 2 (medium).** $\int\frac{(x+1)^2}xdx$

*Answer:* $x+2+\frac1x$: $\mathbf{\frac{x^2}2+2x+\ln|x|+C}$.

**Step 3 (hard).** $F'(x)=\cos x+e^x$ and $F(0)=3$. Find $F$.

*Answer:* $\sin x+e^x+C$, $1+C=3$: $\mathbf{\sin x+e^x+2}$.

</details>

🎯 **More of this kind:** [B1](./02-solved-numericals.md#b1--powers) · [B2](./02-solved-numericals.md#b2--from-the-table) · [B3](./02-solved-numericals.md#b3--divide-first) · [B4](./02-solved-numericals.md#b4--split-a-fraction) · [P1](./03-practice.md#p1--square-of-roots) · [P2](./03-practice.md#p2--secant) · [P3](./03-practice.md#p3--shorten) · [P4](./03-practice.md#p4--find-c)

---

<a id="l2"></a>
## 2. Substitution: the chain rule backwards

![2. Substitution: the chain rule backwards](./assets/learn/l2.webp)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

A parcel inside a parcel. If you see $\cos(x^2)$ and beside it $2x$, somebody has used the chain rule: the $2x$ is the derivative of the **inner** part. Give the inner part a new name and the parcel is simple.


**🤔 Think**

1. $\int2x\cos(x^2)dx$: inner part $t=x^2$.
2. Its derivative: $\frac{dt}{dx}=2x$, so $dt=2x\thinspace dx$. This piece stands there!
3. Replace everything: $\int\cos t\thinspace dt=\sin t$.
4. Go back: $\sin(x^2)+C$.
5. Only a **number** may be missing: $\int x\cos(x^2)dx=\frac12\sin(x^2)$. A missing $x$ cannot be repaired so.
6. Above the derivative of what is below: $\int\frac{g'}g=\ln|g|$.

**⭐ Result**

$$\boxed{\int f(g(x))\thinspace g'(x)\thinspace dx=\int f(t)\thinspace dt\qquad\int f(ax+b)dx=\frac1aF(ax+b)}$$

**🔍 Test it**

$\int\cos3x\thinspace dx=\frac13\sin3x$. Derivative: $\frac13\cdot3\cos3x$. Correct.

**⚠️ A common wrong idea**

$\int\cos(x^2)dx=\frac{\sin(x^2)}{2x}$. Dividing by $2x$ is not allowed: test it by differentiating.

</details>

### ✏️ Now you

![Now you: lesson 2](./assets/learn/l2-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 2](./assets/learn/l2-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Which $t$ for $\int\frac{\ln x}xdx$?

*Answer:* $t=\ln x$, because $\frac1x$ stands beside it.

**Step 1 (easy).** $\int(3x+1)^4dx$

*Answer:* $\mathbf{\frac{(3x+1)^5}{15}+C}$.

**Step 2 (medium).** $\int\frac{e^x}{1+e^x}dx$

*Answer:* $t=1+e^x$: $\mathbf{\ln(1+e^x)+C}$.

**Step 3 (hard).** $\int\frac x{\sqrt{x+1}}dx$

*Answer:* $t^2=x+1$, $dx=2t\thinspace dt$: $\int2(t^2-1)dt$: $\mathbf{\frac23(x+1)^{3/2}-2\sqrt{x+1}+C}$.

</details>

🎯 **More of this kind:** [B5](./02-solved-numericals.md#b5--derivative-above) · [B6](./02-solved-numericals.md#b6--logarithm-inside) · [P5](./03-practice.md#p5--root) · [P6](./03-practice.md#p6--exponent) · [P31](./03-practice.md#p31--fourth-power-under-the-root) · [M8](./02-solved-numericals.md#m8--two-roots)

---

<a id="l3"></a>
## 3. Powers of sine and cosine

![3. Powers of sine and cosine](./assets/learn/l3.webp)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

$\sin^2x$ swings between $0$ and $1$, always around the middle $\frac12$. It is simply a wave with double speed, moved up. So a square can be written **without** a square.


**🤔 Think**

1. **Odd power:** $\sin^3x=\sin x(1-\cos^2x)$. One $\sin x$ is kept: it is the derivative partner of $\cos x$. $t=\cos x$.
2. **Even power:** $\sin^2x=\frac{1-\cos2x}2$, $\cos^2x=\frac{1+\cos2x}2$.
3. **Different angles:** $2\sin A\cos B=\sin(A+B)+\sin(A-B)$. A product becomes a sum.
4. **Tangent:** $\tan^2x=\sec^2x-1$.
5. $\frac1{1\pm\sin x}$: multiply by $1\mp\sin x$.

**⭐ Result**

$$\boxed{\int\sin^2x\thinspace dx=\frac x2-\frac{\sin2x}4+C\qquad\int\tan^2x\thinspace dx=\tan x-x+C}$$

**🔍 Test it**

Over a full period the mean of $\sin^2x$ is $\frac12$. The formula: $\frac{2\pi}2-0=\pi$ for the length $2\pi$. Correct.

**⚠️ A common wrong idea**

$\int\sin^2x\thinspace dx=\frac{\sin^3x}3$. For this a factor $\cos x$ must stand there.

</details>

### ✏️ Now you

![Now you: lesson 3](./assets/learn/l3-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 3](./assets/learn/l3-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Which way for $\int\sin^2x\cos^3x\thinspace dx$?

*Answer:* The cosine has the odd power: keep one $\cos x$, $t=\sin x$.

**Step 1 (easy).** $\int\sin^3x\thinspace dx$

*Answer:* $t=\cos x$: $\mathbf{-\cos x+\frac{\cos^3x}3+C}$.

**Step 2 (medium).** $\int\sin5x\cos3x\thinspace dx$

*Answer:* $\frac12(\sin8x+\sin2x)$: $\mathbf{-\frac{\cos8x}{16}-\frac{\cos2x}4+C}$.

**Step 3 (hard).** $\int\sin^3x\cos^3x\thinspace dx$ (the album has a wrong answer)

*Answer:* $\frac18\sin^32x=\frac{3\sin2x-\sin6x}{32}$: $\mathbf{-\frac{3\cos2x}{64}+\frac{\cos6x}{192}+C}$.

</details>

🎯 **More of this kind:** [B7](./02-solved-numericals.md#b7--sine-squared) · [P7](./03-practice.md#p7--odd-power) · [P8](./03-practice.md#p8--product) · [P16](./03-practice.md#p16--tangent-to-the-fourth) · [P17](./03-practice.md#p17--one-plus-tangent) · [P18](./03-practice.md#p18--wrong-in-the-album) · [M1](./02-solved-numericals.md#m1--fourth-power)

---

<a id="l4"></a>
## 4. Quadratics: complete the square

![4. Quadratics: complete the square](./assets/learn/l4.webp)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

$x^2+a^2$ looks like Pythagoras. Draw the triangle, use its **angle** as the new variable, and the root disappears.


**🤔 Think**

1. $\sqrt{a^2-x^2}$: $x=a\sin\theta$. Then the root is $a\cos\theta$.
2. $\int\frac{dx}{\sqrt{a^2-x^2}}=\int\frac{a\cos\theta\thinspace d\theta}{a\cos\theta}=\theta=\sin^{-1}\frac xa$.
3. $x^2+a^2$: $x=a\tan\theta$ gives $\frac1a\tan^{-1}\frac xa$.
4. $x^2-a^2$ has real zeros: split into two fractions: a logarithm.
5. Middle term $bx$? First complete the square: $x^2-6x+13=(x-3)^2+4$.
6. $x$ above: split it into the derivative of the quadratic and a number.

**⭐ Result**

$$\boxed{\int\frac{dx}{x^2+a^2}=\frac1a\tan^{-1}\frac xa\qquad\int\frac{dx}{\sqrt{a^2-x^2}}=\sin^{-1}\frac xa\qquad\int\frac{dx}{x^2-a^2}=\frac1{2a}\ln\left|\frac{x-a}{x+a}\right|}$$

**🔍 Test it**

$a=2$: derivative of $\frac12\tan^{-1}\frac x2$: $\frac12\cdot\frac{1/2}{1+x^2/4}=\frac1{4+x^2}$. Correct.

**⚠️ A common wrong idea**

Forgetting $\frac1a$ for $\tan^{-1}$, or writing it for $\sin^{-1}$ where none belongs.

</details>

### ✏️ Now you

![Now you: lesson 4](./assets/learn/l4-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 4](./assets/learn/l4-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Logarithm or $\tan^{-1}$ for $\int\frac{dx}{x^2+2x+5}$?

*Answer:* $(x+1)^2+4$: no real zeros: $\tan^{-1}$.

**Step 1 (easy).** $\int\frac{dx}{x^2+9}$

*Answer:* $\mathbf{\frac13\tan^{-1}\frac x3+C}$.

**Step 2 (medium).** $\int\frac{dx}{\sqrt{3+2x-x^2}}$

*Answer:* $4-(x-1)^2$: $\mathbf{\sin^{-1}\frac{x-1}2+C}$.

**Step 3 (hard).** $\int\frac{2x+5}{x^2+2x+5}dx$

*Answer:* $(2x+2)+3$: $\mathbf{\ln(x^2+2x+5)+\frac32\tan^{-1}\frac{x+1}2+C}$.

</details>

🎯 **More of this kind:** [B8](./02-solved-numericals.md#b8--difference-of-squares) · [B9](./02-solved-numericals.md#b9--inverse-sine) · [P9](./03-practice.md#p9--sum-of-squares) · [P10](./03-practice.md#p10--complete-the-square) · [P19](./03-practice.md#p19--quadratic-under-the-root) · [P21](./03-practice.md#p21--root-of-a-quadratic) · [M3](./02-solved-numericals.md#m3--linear-over-a-root)

---

<a id="l5"></a>
## 5. Partial fractions

![5. Partial fractions](./assets/learn/l5.webp)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

$\frac12+\frac13=\frac56$. Now backwards: from $\frac56$ to $\frac12+\frac13$. With $x$ we do the same: one difficult fraction becomes two easy ones.


**🤔 Think**

1. Degree above not smaller? Divide first.
2. Factor the denominator.
3. For each factor one fraction with an unknown number: $\frac A{x-1}+\frac B{x-2}$.
4. **Cover up:** to find $A$, cover $(x-1)$ in the given fraction and put $x=1$ into the rest.
5. A double factor needs two terms. A quadratic without zeros gets $Ax+B$ above.
6. Integrate: logarithms, and for double factors $-\frac1{x-a}$.

**⭐ Result**

$$\boxed{\frac{px+q}{(x-a)(x-b)}=\frac A{x-a}+\frac B{x-b},\quad A=\frac{pa+q}{a-b},\ B=\frac{pb+q}{b-a}}$$

**🔍 Test it**

$\frac1{(x-1)(x-2)}$ at $x=0$: $\frac12$. Split: $-\frac1{x-1}+\frac1{x-2}$ at $0$: $1-\frac12=\frac12$. Correct.

**⚠️ A common wrong idea**

Coaching notes, page 17: $2x+3=2(x^2+x)-2x+3$. The right side has an $x^2$ that the left has not. Always test with one number.

</details>

### ✏️ Now you

![Now you: lesson 5](./assets/learn/l5-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 5](./assets/learn/l5-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** How many unknown numbers for $\frac{1}{x(x-1)^2}$?

*Answer:* Three: $\frac Ax+\frac B{x-1}+\frac C{(x-1)^2}$.

**Step 1 (easy).** $\int\frac{dx}{x(x+3)}$

*Answer:* $\mathbf{\frac13\ln\left|\frac x{x+3}\right|+C}$.

**Step 2 (medium).** $\int\frac{2x+3}{x^2+x}dx$

*Answer:* $\frac3x-\frac1{x+1}$: $\mathbf{3\ln|x|-\ln|x+1|+C}$.

**Step 3 (hard).** $\int\frac{dx}{x(x^2+1)}$

*Answer:* $\frac1x-\frac x{x^2+1}$: $\mathbf{\ln|x|-\frac12\ln(x^2+1)+C}$.

</details>

🎯 **More of this kind:** [B10](./02-solved-numericals.md#b10--split) · [P11](./03-practice.md#p11--cover-up) · [P20](./03-practice.md#p20--double-factor) · [M2](./02-solved-numericals.md#m2--only-squares)

---

<a id="l6"></a>
## 6. By parts: two areas in a rectangle

![6. By parts: two areas in a rectangle](./assets/learn/l6.webp)

🎬 **Moving picture.** The rectangle uv is made of two areas. If one is easy, you know the other.

![Moving picture: parts](./assets/anim/parts.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

$\int xe^xdx$: no function stands beside its derivative. The product rule helps. A rectangle $u\cdot v$ consists of the area under the curve and the area beside it. Whoever knows one, knows the other.


**🤔 Think**

1. Product rule: $(uv)'=u'v+uv'$.
2. Integrate: $uv=\int u'v+\int uv'$.
3. So: $\int uv'=uv-\int u'v$. The derivative has moved from $v$ to $u$.
4. Choose $u$ so that $u'$ is **simpler**: $\ln x$, $\tan^{-1}x$, then powers of $x$.
5. $\ln x$ alone: $1\cdot\ln x$ with $v'=1$.
6. $e^x$ times $(f+f')$: that is just $(e^xf)'$.

**⭐ Result**

$$\boxed{\int uv'dx=uv-\int u'v\thinspace dx\qquad\int e^x(f+f')dx=e^xf+C}$$

**🔍 Test it**

$\int xe^xdx=xe^x-e^x$. Derivative: $e^x+xe^x-e^x=xe^x$. Correct.

**⚠️ A common wrong idea**

$u=e^x$, $v'=x$: then $\int\frac{x^2}2e^xdx$ remains. That is harder, so change the roles.

</details>

### ✏️ Now you

![Now you: lesson 6](./assets/learn/l6-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 6](./assets/learn/l6-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** What is $u$ in $\int x^2\ln x\thinspace dx$?

*Answer:* $\ln x$ (its derivative $\frac1x$ is simple).

**Step 1 (easy).** $\int x\cos x\thinspace dx$

*Answer:* $\mathbf{x\sin x+\cos x+C}$.

**Step 2 (medium).** $\int x^2\ln x\thinspace dx$

*Answer:* $\frac{x^3}3\ln x-\int\frac{x^2}3dx$: $\mathbf{\frac{x^3}3\ln x-\frac{x^3}9+C}$.

**Step 3 (hard).** $\int e^x\left(\frac1x-\frac1{x^2}\right)dx$

*Answer:* $f=\frac1x$: $\mathbf{\frac{e^x}x+C}$.

</details>

🎯 **More of this kind:** [B11](./02-solved-numericals.md#b11--by-parts) · [B12](./02-solved-numericals.md#b12--function-and-derivative) · [P12](./03-practice.md#p12--logarithm-alone) · [P22](./03-practice.md#p22--pattern) · [P23](./03-practice.md#p23--logarithm-squared) · [M4](./02-solved-numericals.md#m4--hidden-derivative) · [M5](./02-solved-numericals.md#m5--inverse-first) · [M6](./02-solved-numericals.md#m6--twice-by-parts)

---

<a id="l7"></a>
## 7. With limits: the area

![7. With limits: the area](./assets/learn/l7.webp)

🎬 **Moving picture.** The right edge moves. The area grows as fast as the curve is high.

![Moving picture: sweep](./assets/anim/sweep.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

Water runs into a tank. The curve shows how much per second. How much is in after an hour? The area under the curve! And this area grows, at every moment, with the speed that the curve shows.


**🤔 Think**

1. $A(x)$ = area from $a$ to $x$. A small step $dx$ adds a strip $f(x)dx$. So $A'=f$.
2. Therefore $A$ is an antiderivative: $A=F(x)+C$. At $x=a$ the area is $0$: $C=-F(a)$.
3. Area up to $b$: $F(b)-F(a)$. The $C$ disappears.
4. Below the axis the strips count **negative**.
5. Substitution: give the limits the new names at once. No way back needed.

**⭐ Result**

$$\boxed{\int_a^bf(x)dx=F(b)-F(a)}$$

**🔍 Test it**

$\int_0^3x\thinspace dx=\frac92$. Triangle: $\frac12\cdot3\cdot3=\frac92$. Correct.

**⚠️ A common wrong idea**

"$\int_0^{2\pi}\sin x\thinspace dx=0$, so there is no area." The two halves cancel. The area is $4$.

</details>

### ✏️ Now you

![Now you: lesson 7](./assets/learn/l7-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 7](./assets/learn/l7-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** $v(t)$ is a velocity. What is $\int v\thinspace dt$, what $\int|v|dt$?

*Answer:* Displacement; distance.

**Step 1 (easy).** $\int_1^2(3x^2+2x)dx$

*Answer:* $[x^3+x^2]=12-2=\mathbf{10}$.

**Step 2 (medium).** $\int_0^{\pi/2}\sin^2x\cos x\thinspace dx$

*Answer:* $t=\sin x$ from $0$ to $1$: $\mathbf{\frac13}$.

**Step 3 (hard).** $\int_0^1xe^xdx$

*Answer:* $[xe^x-e^x]_0^1=0-(-1)=\mathbf1$.

</details>

🎯 **More of this kind:** [B13](./02-solved-numericals.md#b13--with-limits) · [B14](./02-solved-numericals.md#b14--new-limits) · [P13](./03-practice.md#p13--simple-limits) · [P14](./03-practice.md#p14--cosine-squared) · [P24](./03-practice.md#p24--pattern-with-limits) · [P25](./03-practice.md#p25--double-angle)

---

<a id="l8"></a>
## 8. Mirrors that solve integrals

![8. Mirrors that solve integrals](./assets/learn/l8.webp)

🎬 **Moving picture.** The region is turned over. Its area stays the same.

![Moving picture: mirror](./assets/anim/mirror.svg)

🎬 An odd function: what the left side gives, the right side takes away.

![Moving picture: odd](./assets/anim/odd.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

Look at a picture in a mirror: left and right change, the area stays. So we may replace $x$ by $a+b-x$. That sounds useless, but if you **add** both pictures, the difficult parts often cancel.


**🤔 Think**

1. $I=\int_a^bf(x)dx=\int_a^bf(a+b-x)dx$.
2. Example: $I=\int_0^{\pi/2}\frac{\sin x}{\sin x+\cos x}dx$. Mirror: $\sin\leftrightarrow\cos$.
3. $I=\int_0^{\pi/2}\frac{\cos x}{\cos x+\sin x}dx$. Add: $2I=\int_0^{\pi/2}1\thinspace dx=\frac\pi2$.
4. A factor $x$ with $0$ to $\pi$: mirror gives $\pi-x$, and in the sum $x$ disappears.
5. Limits $-a$ to $a$: odd functions give $0$. For an even function: twice the right half.

**⭐ Result**

$$\boxed{\int_a^bf(x)dx=\int_a^bf(a+b-x)dx\qquad\int_{-a}^a\text{odd}=0}$$

**🔍 Test it**

$\int_0^1x^2dx=\frac13$, and $\int_0^1(1-x)^2dx=\frac13$. Correct.

**⚠️ A common wrong idea**

Forgetting to halve at the end: $2I=\frac\pi2$, so $I=\frac\pi4$.

</details>

### ✏️ Now you

![Now you: lesson 8](./assets/learn/l8-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 8](./assets/learn/l8-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** $\int_{-3}^3x^5\cos x\thinspace dx$?

*Answer:* $0$: odd times even is odd.

**Step 1 (easy).** $\int_{-1}^1(x^3+3x^2)dx$

*Answer:* $2\int_0^13x^2=\mathbf2$.

**Step 2 (medium).** $\int_0^{\pi/2}\frac{dx}{1+\tan x}$

*Answer:* $\frac{\cos x}{\cos x+\sin x}$: $\mathbf{\frac\pi4}$.

**Step 3 (hard).** $\int_0^\pi x\sin^3x\thinspace dx$

*Answer:* $\frac\pi2\int_0^\pi\sin^3x\thinspace dx=\frac\pi2\cdot\frac43=\mathbf{\frac{2\pi}3}$.

</details>

🎯 **More of this kind:** [B15](./02-solved-numericals.md#b15--odd-and-even) · [P15](./03-practice.md#p15--no-work) · [P27](./03-practice.md#p27--add-to-itself) · [P28](./03-practice.md#p28--half-the-length) · [P36](./03-practice.md#p36--remove-x) · [P37](./03-practice.md#p37--known-result) · [M9](./02-solved-numericals.md#m9--add-to-itself) · [M10](./02-solved-numericals.md#m10--get-rid-of-x) · [A5](./02-solved-numericals.md#a5--logarithm-of-the-sine) · [A6](./02-solved-numericals.md#a6--tangent-substitution) · [A8](./02-solved-numericals.md#a8--exponential-below)

---

<a id="l9"></a>
## 9. Bars, brackets and periods

![9. Bars, brackets and periods](./assets/learn/l9.webp)

🎬 **Moving picture.** The bars fold the lower part up. Then every area counts plus.

![Moving picture: flip](./assets/anim/flip.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

$|x|$ and $[x]$ are stairs and folds. Nobody has one formula for them. So cut the way into pieces, and on each piece the function is simple.


**🤔 Think**

1. $|f|$: find the zeros of $f$. Between them the sign is fixed: take $f$ or $-f$.
2. $[x]$: constant between whole numbers. $\int$ = sum of rectangles.
3. $[x^2]$: the cuts are where $x^2$ is whole: $1,\sqrt2,\sqrt3,2,\ldots$
4. **Period** $T$: each period gives the same area. $\int_0^{nT}=n\int_0^T$.
5. $\sqrt{\sin^2x}=|\sin x|$, not $\sin x$!

**⭐ Result**

$$\boxed{\int_a^b=\int_a^c+\int_c^b\qquad\int_0^{nT}f=n\int_0^Tf}$$

**🔍 Test it**

$\int_0^3[x]dx=0+1+2=3$. $\int_0^3x\thinspace dx=4.5$, and the triangles $\int\{x\}=1.5$. Together $4.5$. Correct.

**⚠️ A common wrong idea**

$\int_{-1}^1|x|dx=\left[\frac{x^2}2\right]=0$. A positive function cannot give $0$. The right value is $1$.

</details>

### ✏️ Now you

![Now you: lesson 9](./assets/learn/l9-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 9](./assets/learn/l9-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** $\int_0^{2\pi}|\sin x|dx$?

*Answer:* $2+2=4$.

**Step 1 (easy).** $\int_0^4|x-1|dx$

*Answer:* Triangles: $\frac12+\frac92=\mathbf5$.

**Step 2 (medium).** $\int_0^2[x^2]dx$

*Answer:* $(\sqrt2-1)+2(\sqrt3-\sqrt2)+3(2-\sqrt3)=\mathbf{5-\sqrt2-\sqrt3}$.

**Step 3 (hard).** $\int_0^{20\pi}|\cos x|dx$

*Answer:* Period $\pi$, each $2$: $\mathbf{40}$.

</details>

🎯 **More of this kind:** [P26](./03-practice.md#p26--two-triangles) · [P38](./03-practice.md#p38--sign-changes) · [P39](./03-practice.md#p39--fraction-part) · [M11](./02-solved-numericals.md#m11--absolute-value) · [M12](./02-solved-numericals.md#m12--greatest-integer) · [A7](./02-solved-numericals.md#a7--a-hundred-arches)

---

<a id="l10"></a>
## 10. An integral with a moving limit

![10. An integral with a moving limit](./assets/learn/l10.webp)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

The tank again. How fast does the water rise **now**? That is simply the flow now. So the derivative of $\int_a^xf(t)dt$ is $f(x)$: the integral is undone.


**🤔 Think**

1. $\frac d{dx}\int_a^xf(t)dt=f(x)$.
2. Upper limit $x^2$: chain rule: $f(x^2)\cdot2x$.
3. The lower limit moves too: it takes area away: minus.
4. A limit $\frac00$ with an integral above: L'Hôpital.
5. An equation with $\int_0^xf(t)dt$: differentiate, and you get an ordinary equation for $f$. Put $x=0$ into the original for the constant.
6. $\int_0^1f(t)dt$ has fixed limits: it is just a number $c$.

**⭐ Result**

$$\boxed{\frac d{dx}\int_{u(x)}^{v(x)}f(t)dt=f(v)\thinspace v'-f(u)\thinspace u'}$$

**🔍 Test it**

$\int_x^{2x}t\thinspace dt=\frac{4x^2-x^2}2=\frac32x^2$, derivative $3x$. Rule: $2x\cdot2-x\cdot1=3x$. Correct.

**⚠️ A common wrong idea**

Looking for the integral of $e^{t^2}$. It has no formula, and you do not need it.

</details>

### ✏️ Now you

![Now you: lesson 10](./assets/learn/l10-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 10](./assets/learn/l10-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** $\frac d{dx}\int_0^5e^{t^2}dt$?

*Answer:* $0$. It is a fixed number.

**Step 1 (easy).** $\frac d{dx}\int_0^x\sin(t^2)dt$

*Answer:* $\mathbf{\sin(x^2)}$.

**Step 2 (medium).** $\lim\limits_{x\to0}\frac1{x^3}\int_0^xt^2\cos t\thinspace dt$

*Answer:* $\frac{x^2\cos x}{3x^2}\to\mathbf{\frac13}$.

**Step 3 (hard).** $f$ continuous, $f(x)=2+\int_0^xf(t)dt$. Find $f$.

*Answer:* $f'=f$, $f(0)=2$: $\mathbf{2e^x}$.

</details>

🎯 **More of this kind:** [P29](./03-practice.md#p29--upper-limit) · [P40](./03-practice.md#p40--x-and-1x) · [P43](./03-practice.md#p43--number-in-the-equation) · [P44](./03-practice.md#p44--extremum) · [M13](./02-solved-numericals.md#m13--two-moving-limits) · [A9](./02-solved-numericals.md#a9--unknown-function) · [A10](./02-solved-numericals.md#a10--limit-with-an-integral)

---

<a id="l11"></a>
## 11. From a sum to an integral

![11. From a sum to an integral](./assets/learn/l11.webp)

🎬 **Moving picture.** More and thinner bars. The sum comes to 1/3.

![Moving picture: sumbars](./assets/anim/sumbars.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

A photo consists of small squares. The more there are, the smoother the picture. A sum of very many thin bars **is** the area.


**🤔 Think**

1. Cut $[0,1]$ into $n$ parts. Width $\frac1n$. The $r$-th point is $\frac rn$.
2. Bar: $\frac1n\cdot f\left(\frac rn\right)$. All bars: $\frac1n\sum f\left(\frac rn\right)$.
3. In an exam: bring the sum into this form. Take $\frac1n$ out, then only $\frac rn$ may remain.
4. $\frac rn\to x$, $\frac1n\to dx$, $\sum\to\int$.
5. $r$ from $1$ to $2n$: then $x$ from $0$ to $2$.
6. $n$-th root of a product: take $\ln$, it becomes a sum. At the end $e^{\ldots}$.

**⭐ Result**

$$\boxed{\lim_{n\to\infty}\frac1n\sum_{r=1}^nf\left(\frac rn\right)=\int_0^1f(x)dx}$$

**🔍 Test it**

$\frac1n\sum\frac rn=\frac{n+1}{2n}\to\frac12=\int_0^1x\thinspace dx$. Correct.

**⚠️ A common wrong idea**

"Each term goes to $0$, so the sum goes to $0$." There are also more and more terms.

</details>

### ✏️ Now you

![Now you: lesson 11](./assets/learn/l11-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 11](./assets/learn/l11-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** What is $f$ in $\frac1n\sum\frac1{1+r/n}$?

*Answer:* $f(x)=\frac1{1+x}$.

**Step 1 (easy).** $\lim\frac1n\sum_{r=1}^n\left(\frac rn\right)^2$

*Answer:* $\mathbf{\frac13}$.

**Step 2 (medium).** $\lim\sum_{r=1}^n\frac1{n+r}$

*Answer:* $\frac1n\cdot\frac1{1+r/n}$: $\mathbf{\ln2}$.

**Step 3 (hard).** $\lim\sum_{r=1}^{3n}\frac n{n^2+r^2}$

*Answer:* $\int_0^3\frac{dx}{1+x^2}=\mathbf{\tan^{-1}3}$.

</details>

🎯 **More of this kind:** [P30](./03-practice.md#p30--cubes) · [P42](./03-practice.md#p42--roots) · [M14](./02-solved-numericals.md#m14--sum-as-an-integral) · [A11](./02-solved-numericals.md#a11--limit-of-a-product)

---

<a id="l12"></a>
## 12. Clever substitutions and powers

![12. Clever substitutions and powers](./assets/learn/l12.webp)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

A lock has one key that fits. Each of these forms has its key, too. You need not invent it, only **recognise** the lock.


**🤔 Think**

1. $\frac1{a+b\cos x}$: $t=\tan\frac x2$ turns every such fraction into one with $t$ only.
2. $\frac{x^2+1}{x^4+1}$: divide by $x^2$. Above stands $1+\frac1{x^2}$, the derivative of $x-\frac1x$. Below: $\left(x-\frac1x\right)^2+2$.
3. $\frac1{x(x^n+1)}$: multiply by $x^{n-1}$ above and below, $t=x^n$.
4. $\sin x+\cos x$ is the derivative of $\sin x-\cos x$. And $(\sin x-\cos x)^2=1-\sin2x$.
5. **Wallis:** $\int_0^{\pi/2}\sin^nx$: go down in steps of two: $\frac{n-1}n\cdot\frac{n-3}{n-2}\cdots$, for even $n$ times $\frac\pi2$.

**⭐ Result**

$$\boxed{t=\tan\frac x2:\ \sin x=\frac{2t}{1+t^2},\ \cos x=\frac{1-t^2}{1+t^2},\ dx=\frac{2\thinspace dt}{1+t^2}}$$

**🔍 Test it**

$t=1$: $x=\frac\pi2$, $\sin=1$, $\cos=0$. Correct.

**⚠️ A common wrong idea**

Using $\frac\pi2$ for odd powers in Wallis: $\int_0^{\pi/2}\sin x\thinspace dx=1$, not $\frac\pi2$.

</details>

### ✏️ Now you

![Now you: lesson 12](./assets/learn/l12-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 12](./assets/learn/l12-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Which key for $\frac{x^2-1}{x^4+1}$?

*Answer:* $t=x+\frac1x$, its derivative is $1-\frac1{x^2}$.

**Step 1 (easy).** $\int_0^{\pi/2}\sin^4x\thinspace dx$

*Answer:* $\frac34\cdot\frac12\cdot\frac\pi2=\mathbf{\frac{3\pi}{16}}$.

**Step 2 (medium).** $\int\frac{dx}{1+\cos x}$

*Answer:* $\int\frac{2dt}{2}=t$: $\mathbf{\tan\frac x2+C}$.

**Step 3 (hard).** $\int\frac{x^2-1}{x^4+1}dx$

*Answer:* $t=x+\frac1x$: $\int\frac{dt}{t^2-2}$: $\mathbf{\frac1{2\sqrt2}\ln\left|\frac{x^2-\sqrt2x+1}{x^2+\sqrt2x+1}\right|+C}$.

</details>

🎯 **More of this kind:** [P32](./03-practice.md#p32--album-part-27) · [P33](./03-practice.md#p33--album-part-18) · [P34](./03-practice.md#p34--divide-by-the-square) · [P35](./03-practice.md#p35--half-angle) · [P41](./03-practice.md#p41--both-even) · [M7](./02-solved-numericals.md#m7--a-clever-factor) · [M15](./02-solved-numericals.md#m15--wallis) · [A1](./02-solved-numericals.md#a1--root-of-the-tangent) · [A2](./02-solved-numericals.md#a2--fourth-power-below) · [A3](./02-solved-numericals.md#a3--take-the-power-out) · [A4](./02-solved-numericals.md#a4--two-shifted-sines) · [A14](./02-solved-numericals.md#a14--powers-of-the-tangent)

---

<a id="l13"></a>
## 13. Without a formula: estimate, turn, go to infinity

![13. Without a formula: estimate, turn, go to infinity](./assets/learn/l13.webp)

🎬 **Moving picture.** Area under the curve and area beside it fill the rectangle.

![Moving picture: rect](./assets/anim/rect.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

You want to know how much an elephant weighs, but you have no scale. "More than a cow, less than a house" is also knowledge. Many exam questions ask exactly this.


**🤔 Think**

1. $m\le f\le M$: then the area lies between two rectangles.
2. Better: find simple functions below and above $f$ and integrate them.
3. **Inverse function** $g$: turn the paper. $\int g\thinspace dy$ is the area beside the curve. Together with $\int f\thinspace dx$ it is a rectangle.
4. **Infinite limit:** integrate to $R$, then $R\to\infty$. $\int_1^\infty\frac{dx}{x^2}=1$, but $\int_1^\infty\frac{dx}x=\infty$.
5. $x\to\frac1x$ changes $0..1$ into $1..\infty$.

**⭐ Result**

$$\boxed{m(b-a)\le\int_a^bf\thinspace dx\le M(b-a)\qquad\int_0^bf\thinspace dx+\int_0^{f(b)}g\thinspace dy=b\thinspace f(b)\ \ (f(0)=0)}$$

**🔍 Test it**

$f=x^2$, $g=\sqrt y$, $b=1$: $\frac13+\frac23=1$. Correct.

**⚠️ A common wrong idea**

"An infinitely long region has an infinite area." $\frac1{x^2}$ from $1$ to $\infty$: area $1$.

</details>

### ✏️ Now you

![Now you: lesson 13](./assets/learn/l13-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 13](./assets/learn/l13-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Which is larger: $\int_0^1x^2dx$ or $\int_0^1x^3dx$?

*Answer:* $x^2\gt x^3$ on $(0,1)$: the first.

**Step 1 (easy).** Show $1\le\int_0^1e^{x^2}dx\le e$.

*Answer:* $1\le e^{x^2}\le e$ on $[0,1]$, length $1$. **Done.**

**Step 2 (medium).** $\int_0^\infty e^{-2x}dx$

*Answer:* $\mathbf{\frac12}$.

**Step 3 (hard).** $f(x)=x+\sin x$ on $[0,\pi]$, inverse $g$. Find $\int_0^\pi g(y)dy$.

*Answer:* $\pi\cdot\pi-\int_0^\pi(x+\sin x)dx=\pi^2-\frac{\pi^2}2-2=\mathbf{\frac{\pi^2}2-2}$.

</details>

🎯 **More of this kind:** [P45](./03-practice.md#p45--to-infinity) · [A12](./02-solved-numericals.md#a12--without-a-formula) · [A13](./02-solved-numericals.md#a13--inverse-function) · [A15](./02-solved-numericals.md#a15--pi-and-a-fraction)

---

**Next:** [Concepts for revision →](./01-concepts.md) · [Solved Numericals →](./02-solved-numericals.md)
