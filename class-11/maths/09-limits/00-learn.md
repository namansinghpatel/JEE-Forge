# Limits and Derivatives — Learn It Step by Step

> **Start here if the chapter is new for you.** From "coming close" to speed, tangents and the hardest zero over zero.
> You need only: factorising, $\sin$, $\cos$, $\tan$, powers and roots. Angles are in radians.
> Already know it? Use [Concepts](./01-concepts.md) for revision.

> 🖨️ **Print it in colour:** [learn.pdf](./assets/learn.pdf)

## 📑 Lessons

1. [Coming close without arriving](#l1) 🎬
2. [From the left, from the right](#l2) 🎬
3. [Zero over zero: find the guilty factor](#l3)
4. [The sine limit](#l4) 🎬
5. [Growth and its number e](#l5)
6. [Far, far away](#l6) 🎬
7. [Caught in the middle](#l7) 🎬
8. [The slope at one point](#l8) 🎬
9. [Rules, so that you need no limit](#l9)
10. [Reading the slope: tangent, speed, summit](#l10) 🎬
11. [One to the infinity](#l11) 🎬
12. [Replace the function by a polynomial](#l12) 🎬
13. [L'Hôpital: compare the speeds](#l13)
14. [Endless sums, and which tool?](#l14) 🎬

**How to use it:** one or two lessons a day. Guess before you read on. Solve the three steps on paper, then open the answers.

![The road of this chapter](./assets/learn/l0.webp)

---

<a id="l1"></a>
## 1. Coming close without arriving

![1. Coming close without arriving](./assets/learn/l1.webp)

🎬 **Moving picture.** x comes nearer to 3 from both sides. At 3 there is a hole. But the height comes ever closer to 6.

![Moving picture: near](./assets/anim/near.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

$\frac{x^2-9}{x-3}$ at $x=3$: $\frac00$. The calculator says "error". But try $2.9$: $5.9$. $2.99$: $5.99$. $3.01$: $6.01$. The function clearly **wants** to be $6$ there.


**🤔 Think**

1. We ask: where do the values go if $x$ comes close to $3$?
2. Not: what happens **at** $3$. There may be a hole, or even a wrong value.
3. For $x\ne3$: $\frac{(x-3)(x+3)}{x-3}=x+3$. Close to $3$ this is close to $6$.
4. How close? As close as anybody demands. If you want an error under $0.001$, go nearer than $0.001$.
5. A function without a jump or hole (polynomial, $\sin$, root inside its domain): just put $x$ in.

**⭐ Result**

$$\boxed{\lim_{x\to a}f(x)=L:\ \text{near }a\text{ (not at }a)\text{ the values come as close to }L\text{ as you like}}$$

**🔍 Test it**

$x=3+h$: $\frac{6h+h^2}h=6+h$: the error is exactly $h$. Correct.

**⚠️ A common wrong idea**

"The limit is a value that is never reached." It **may** be reached: $\lim_{x\to2}x^2=4$, and $2^2=4$. This is simply not the question.

</details>

### ✏️ Now you

![Now you: lesson 1](./assets/learn/l1-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 1](./assets/learn/l1-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** $f(x)=x+3$ for $x\ne3$ and $f(3)=100$. What is the limit at $3$?

*Answer:* $6$. The single point at $3$ does not matter.

**Step 1 (easy).** Find $\lim_{x\to2}(x^3-3x+1)$ and $\lim_{x\to0}\frac{x+5}{\cos x}$.

*Answer:* Put in: $8-6+1=\mathbf3$. $\frac51=\mathbf5$.

**Step 2 (medium).** Find $\lim_{x\to-2}\frac{x^2+5x+6}{x+2}$.

*Answer:* $\frac00$. $\frac{(x+2)(x+3)}{x+2}=x+3\to\mathbf1$.

**Step 3 (hard).** How near to $2$ must $x$ be, so that $5x-3$ differs from $7$ by less than $0.01$?

*Answer:* $|5x-3-7|=5|x-2|\lt0.01$: $|x-2|\lt\mathbf{0.002}$.

This is the real meaning of "as close as you like": for every wish there is an answer.

</details>

🎯 **More of this kind:** [B1](./02-solved-numericals.md#b1--just-put-it-in) · [B11](./02-solved-numericals.md#b11--a-limit-without-the-value) · [P1](./03-practice.md#p1--direct)

---

<a id="l2"></a>
## 2. From the left, from the right

![2. From the left, from the right](./assets/learn/l2.webp)

🎬 **Moving picture.** Two walkers come from the left and from the right. In the first picture they meet. In the second there is a step: no limit.

![Moving picture: sides](./assets/anim/sides.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

Two friends walk on a mountain path towards the same place, one from the left, one from the right. On a smooth path they meet. If there is a cliff, one stands above, one below.


**🤔 Think**

1. Left limit: only $x\lt a$. Right limit: only $x\gt a$.
2. Equal: this is the limit. Different: there is **none**.
3. You must look at both sides when the formula changes at $a$: pieces, $|x|$, $[x]$, $\frac1x$.
4. Safe way: put $x=a-h$ and $x=a+h$ with a small positive $h$.
5. $[x]$ (greatest integer): just below $3$ it is $2$, just above it is $3$.

**⭐ Result**

$$\boxed{\lim_{x\to a}f\text{ exists}\iff\text{left limit}=\text{right limit}}$$

**🔍 Test it**

$\frac{|x|}x$ at $0$: left $\frac hh\cdot(-1)=-1$, right $+1$: no limit. Correct.

**⚠️ A common wrong idea**

"$[x]$ is an integer, so near $3$ it is $3$." $[2.999]=2$.

</details>

### ✏️ Now you

![Now you: lesson 2](./assets/learn/l2-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 2](./assets/learn/l2-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Has $\lim_{x\to0}\sqrt x$ to be examined from the left?

*Answer:* No. There is no function on the left. One takes only the side that exists: $0$.

**Step 1 (easy).** $f(x)=x^2+1$ for $x\lt2$, $f(x)=3x-1$ for $x\ge2$. Has it a limit at $2$?

*Answer:* Left $5$, right $5$: **yes**, $\mathbf5$.

**Step 2 (medium).** Find $\lim_{x\to3^-}$ and $\lim_{x\to3^+}$ of $x-[x]$.

*Answer:* Left: $3-2=\mathbf1$. Right: $3-3=\mathbf0$. So no limit at $3$.

**Step 3 (hard).** Find the left and the right limit of $\frac{1}{1+2^{1/x}}$ at $0$.

*Answer:* Right: $\frac1x\to+\infty$, $2^{1/x}\to\infty$: $\mathbf0$.

Left: $\frac1x\to-\infty$, $2^{1/x}\to0$: $\mathbf1$. No limit.

</details>

🎯 **More of this kind:** [B4](./02-solved-numericals.md#b4--left-and-right) · [M9](./02-solved-numericals.md#m9--piecewise-function) · [M10](./02-solved-numericals.md#m10--greatest-integer) · [P10](./03-practice.md#p10--sides) · [P35](./03-practice.md#p35--which-are-true) · [A4](./02-solved-numericals.md#a4--statements-about-one-sided-limits) · [A10](./02-solved-numericals.md#a10--fractional-part)

---

<a id="l3"></a>
## 3. Zero over zero: find the guilty factor

![3. Zero over zero: find the guilty factor](./assets/learn/l3.webp)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

$\frac00$ is not a number. It is a message: "above and below something goes to zero. Tell me who wins." Often the same guilty factor hides on both sides.


**🤔 Think**

1. If a polynomial is $0$ at $a$, then $(x-a)$ is a factor. Take it out above and below, and cancel. You may: $x\ne a$.
2. **Roots:** multiply by the conjugate. $(\sqrt A-B)(\sqrt A+B)=A-B^2$: the root is gone, the factor appears.
3. **Powers:** $x^n-a^n=(x-a)(x^{n-1}+x^{n-2}a+\dots+a^{n-1})$: $n$ terms, each goes to $a^{n-1}$.
4. **Constants wanted:** if the denominator goes to $0$ and the limit is finite, the numerator must go to $0$, too. This gives an equation.

**⭐ Result**

$$\boxed{\lim_{x\to a}\frac{x^n-a^n}{x-a}=na^{n-1}}$$

(also for fractions and negative $n$)

**🔍 Test it**

$n=2$, $a=3$: $2\cdot3=6$: the limit of lesson 1. Correct.

**⚠️ A common wrong idea**

"$\frac00=1$" or "$=0$". $\frac{2x}x\to2$, $\frac{x^2}x\to0$, $\frac x{x^2}$ grows without limit. All are $\frac00$.

</details>

### ✏️ Now you

![Now you: lesson 3](./assets/learn/l3-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 3](./assets/learn/l3-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** $\frac50$ and $\frac05$: are they of the same kind as $\frac00$?

*Answer:* No. $\frac05=0$ is a normal number. $\frac5{\text{small}}$ becomes huge: no finite limit. Only $\frac00$ is open.

**Step 1 (easy).** Find $\lim_{x\to4}\frac{\sqrt x-2}{x-4}$.

*Answer:* $x-4=(\sqrt x-2)(\sqrt x+2)$: $\frac1{\sqrt x+2}\to\mathbf{\frac14}$.

**Step 2 (medium).** Find $\lim_{x\to1}\frac{x^{10}-1}{x^4-1}$.

*Answer:* Divide both by $x-1$: $\frac{10}4=\mathbf{\frac52}$.

**Step 3 (hard).** $\lim_{x\to1}\frac{x^2+ax+b}{x-1}=5$. Find $a$ and $b$. And find $\lim_{x\to2}\frac{\sqrt{x+7}-3}{\sqrt{x+2}-2}$.

*Answer:* $1+a+b=0$. Then $\frac{(x-1)(x+1+a)}{x-1}\to2+a=5$: $a=\mathbf3$, $b=\mathbf{-4}$.

Two conjugates: $\frac{x-2}{x-2}\cdot\frac{\sqrt{x+2}+2}{\sqrt{x+7}+3}\to\frac46=\mathbf{\frac23}$.

</details>

🎯 **More of this kind:** [B2](./02-solved-numericals.md#b2--factorise) · [B3](./02-solved-numericals.md#b3--conjugate) · [B7](./02-solved-numericals.md#b7--power-form) · [M8](./02-solved-numericals.md#m8--find-the-constants) · [P2](./03-practice.md#p2--cancel) · [P3](./03-practice.md#p3--both-quadratic) · [P4](./03-practice.md#p4--powers) · [P8](./03-practice.md#p8--root) · [P18](./03-practice.md#p18--two-roots) · [P22](./03-practice.md#p22--constants) · [P23](./03-practice.md#p23--unknown-exponent) · [P43](./03-practice.md#p43--nested-roots)

---

<a id="l4"></a>
## 4. The sine limit

![4. The sine limit](./assets/learn/l4.webp)

🎬 **Moving picture.** The angle gets smaller. The arc x and the height sin x can hardly be told apart. Their ratio goes to 1.

![Moving picture: chord](./assets/anim/chord.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

$\sin0.1=0.0998$. $\sin0.01=0.0099998$. For small angles sine and angle are nearly the same. The whole of the pendulum formula rests on this.


**🤔 Think**

1. In the unit circle draw the angle $x$: the height is $\sin x$, the arc is $x$, the tangent piece outside is $\tan x$.
2. Three areas inside each other: $\frac12\sin x\lt\frac12x\lt\frac12\tan x$.
3. Divide by $\frac12\sin x$: $1\lt\frac x{\sin x}\lt\frac1{\cos x}$.
4. For $x\to0$ the right side goes to $1$. The middle is caught: it goes to $1$, too.
5. $1-\cos x=2\sin^2\frac x2\approx2\cdot\frac{x^2}4$: so $\frac{1-\cos x}{x^2}\to\frac12$.

**⭐ Result**

$$\boxed{\lim_{x\to0}\frac{\sin x}x=1\qquad\lim_{x\to0}\frac{\tan x}x=1\qquad\lim_{x\to0}\frac{1-\cos x}{x^2}=\frac12}$$

Above and below must stand the **same** small thing.

**🔍 Test it**

$\frac{1-\cos0.1}{0.01}=0.4996$. Correct.

**⚠️ A common wrong idea**

"$\frac{\sin x}x\to1$ always." For $x\to\infty$ it goes to $0$: the sine stays small, $x$ grows.

</details>

### ✏️ Now you

![Now you: lesson 4](./assets/learn/l4-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 4](./assets/learn/l4-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Why does this need radians?

*Answer:* Step 2 uses the sector area $\frac12x$. In degrees $\sin x^\circ=\sin\frac{\pi x}{180}$, and the limit would be $\frac\pi{180}$.

**Step 1 (easy).** Find $\lim_{x\to0}\frac{\sin5x}{3x}$ and $\lim_{x\to0}\frac{\tan2x}{\sin7x}$.

*Answer:* $\frac{\sin5x}{5x}\cdot\frac53\to\mathbf{\frac53}$. $\mathbf{\frac27}$.

**Step 2 (medium).** Find $\lim_{x\to0}\frac{\cos3x-\cos5x}{x^2}$.

*Answer:* $2\sin4x\sin x$ above: $2\cdot4\cdot1=\mathbf8$.

**Step 3 (hard).** Find $\lim_{x\to0}\frac{\tan x-\sin x}{x^3}$ and $\lim_{x\to\frac\pi2}\frac{1-\sin x}{\left(\frac\pi2-x\right)^2}$.

*Answer:* $\tan x-\sin x=\tan x(1-\cos x)$: $\frac{\tan x}x\cdot\frac{1-\cos x}{x^2}\to\mathbf{\frac12}$.

$x=\frac\pi2-h$: $\sin x=\cos h$: $\frac{1-\cos h}{h^2}\to\mathbf{\frac12}$.

</details>

🎯 **More of this kind:** [B5](./02-solved-numericals.md#b5--standard-sine) · [B6](./02-solved-numericals.md#b6--sine-over-sine) · [M1](./02-solved-numericals.md#m1--one-minus-cosine) · [M2](./02-solved-numericals.md#m2--tangent-minus-sine) · [M3](./02-solved-numericals.md#m3--move-to-zero) · [M4](./02-solved-numericals.md#m4--degrees) · [P5](./03-practice.md#p5--tangent) · [P6](./03-practice.md#p6--sine-squared) · [P16](./03-practice.md#p16--cosines) · [P17](./03-practice.md#p17--difference-of-cosines) · [P19](./03-practice.md#p19--near-pi) · [P33](./03-practice.md#p33--cotangent) · [A1](./02-solved-numericals.md#a1--cosine-of-a-cosine) · [A8](./02-solved-numericals.md#a8--triangle-in-a-circle) · [A11](./02-solved-numericals.md#a11--product-of-cosines)

---

<a id="l5"></a>
## 5. Growth and its number e

![5. Growth and its number e](./assets/learn/l5.webp)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

$2^x$ and $3^x$ both start at $1$ for $x=0$. How steeply do they start? $2^x$ with slope $0.69$, $3^x$ with $1.10$. In between there must be a base that starts exactly with slope $1$.


**🤔 Think**

1. $\frac{a^x-1}x$ is the starting slope of $a^x$ at $0$. It is different for each base.
2. The base with slope exactly $1$ is called $e=2.718\dots$. So $\frac{e^x-1}x\to1$.
3. Any other base: $a=e^{\ln a}$, so $a^x=e^{x\ln a}$: $x\ln a$ times faster: slope $\ln a$.
4. $\ln$ is the mirror image of $e^x$: at $1$ it also has slope $1$: $\frac{\ln(1+x)}x\to1$.
5. The trick: subtract $1$ and add it again.

**⭐ Result**

$$\boxed{\lim_{x\to0}\frac{e^x-1}x=1\qquad\lim_{x\to0}\frac{a^x-1}x=\ln a\qquad\lim_{x\to0}\frac{\ln(1+x)}x=1}$$

**🔍 Test it**

$\frac{e^{0.01}-1}{0.01}=1.005$. Correct.

**⚠️ A common wrong idea**

$\frac{e^{3x}-1}x\to1$. Above stands $3x$, below $x$. It must be the same: $3\cdot\frac{e^{3x}-1}{3x}\to3$.

</details>

### ✏️ Now you

![Now you: lesson 5](./assets/learn/l5-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 5](./assets/learn/l5-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Without a calculator: about how much is $e^{0.02}$ and $\ln1.03$?

*Answer:* $1.02$ and $0.03$. For small $x$: $e^x\approx1+x$, $\ln(1+x)\approx x$.

**Step 1 (easy).** Find $\lim_{x\to0}\frac{e^{4x}-1}{\sin2x}$.

*Answer:* $\frac42=\mathbf2$.

**Step 2 (medium).** Find $\lim_{x\to0}\frac{5^x-2^x}{x}$.

*Answer:* $\frac{(5^x-1)-(2^x-1)}x\to\ln5-\ln2=\mathbf{\ln\frac52}$.

**Step 3 (hard).** Find $\lim_{x\to0}\frac{6^x-3^x-2^x+1}{x^2}$ and $\lim_{x\to e}\frac{\ln x-1}{x-e}$.

*Answer:* $6^x-3^x-2^x+1=(3^x-1)(2^x-1)$: $\mathbf{\ln3\cdot\ln2}$.

$x=e+h$: $\ln\frac{e+h}e=\ln\left(1+\frac he\right)$: divided by $h$: $\mathbf{\frac1e}$.

</details>

🎯 **More of this kind:** [B9](./02-solved-numericals.md#b9--exponential) · [B10](./02-solved-numericals.md#b10--logarithm) · [M11](./02-solved-numericals.md#m11--exponentials-with-different-bases) · [P9](./03-practice.md#p9--base-two) · [P20](./03-practice.md#p20--quotient) · [P38](./03-practice.md#p38--logarithm)

---

<a id="l6"></a>
## 6. Far, far away

![6. Far, far away](./assets/learn/l6.webp)

🎬 **Moving picture.** We go further and further out. The small terms fade. Only the highest powers decide: the curve settles at 3.

![Moving picture: zoom](./assets/anim/zoom.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

You have $1\thinspace000\thinspace000$ rupees and $3$ more. Who cares for the $3$? For huge $x$ it is the same: $x^2+5x+7$ is practically $x^2$. Far away only the biggest one counts.


**🤔 Think**

1. $x\to\infty$: $\frac1x,\frac1{x^2},\dots\to0$.
2. Divide above and below by the **highest power** of the denominator. Everything small vanishes.
3. Same degree: the ratio of the leading numbers. Higher below: $0$. Higher above: no finite limit.
4. $\infty-\infty$ with roots: conjugate, then step 2.
5. $x\to-\infty$: put $x=-t$. Then nothing can go wrong with $\sqrt{x^2}=|x|$.

**⭐ Result**

$$\boxed{\frac{ax^n+\dots}{bx^n+\dots}\to\frac ab\qquad\text{speed: }\ln x\ll x^n\ll e^x}$$

**🔍 Test it**

$\frac{3x^2+5}{x^2+2x}$ at $x=1000$: $\frac{3000005}{1002000}=2.994$. Near $3$. Correct.

**⚠️ A common wrong idea**

"$\infty-\infty=0$." $\sqrt{x^2+6x}-x$: both huge, but the difference goes to $3$. Which infinity is larger, and by how much?

</details>

### ✏️ Now you

![Now you: lesson 6](./assets/learn/l6-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 6](./assets/learn/l6-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Why can you not simply say $\sqrt{x^2+6x}\approx x$?

*Answer:* The error is about $3$. Compared with $x$ this is nothing, but after subtracting $x$ just this error is left.

**Step 1 (easy).** Find $\lim_{x\to\infty}\frac{4x^3-x}{2x^3+7}$ and $\lim_{x\to\infty}\frac{5x+1}{x^2+1}$.

*Answer:* $\mathbf2$. $\mathbf0$.

**Step 2 (medium).** Find $\lim_{x\to\infty}\left(\sqrt{x^2+8x}-\sqrt{x^2-2x}\right)$.

*Answer:* $\frac{10x}{\sqrt{x^2+8x}+\sqrt{x^2-2x}}\to\frac{10}2=\mathbf5$.

**Step 3 (hard).** Find $\lim_{x\to-\infty}\frac{\sqrt{9x^2+1}}{2x-1}$ and $\lim_{n\to\infty}\frac{3^{n+1}+2^n}{3^n-2^n}$.

*Answer:* $x=-t$: $\frac{\sqrt{9t^2+1}}{-2t-1}\to\mathbf{-\frac32}$.

Divide by $3^n$: $\frac{3+(2/3)^n}{1-(2/3)^n}\to\mathbf3$.

</details>

🎯 **More of this kind:** [B8](./02-solved-numericals.md#b8--infinity) · [M5](./02-solved-numericals.md#m5--difference-of-roots-at-infinity) · [P7](./03-practice.md#p7--at-infinity) · [P24](./03-practice.md#p24--difference-of-roots) · [P34](./03-practice.md#p34--large-powers) · [P41](./03-practice.md#p41--left-minus-infinity) · [A12](./02-solved-numericals.md#a12--root-at-infinity-with-a-sign)

---

<a id="l7"></a>
## 7. Caught in the middle

![7. Caught in the middle](./assets/learn/l7.webp)

🎬 **Moving picture.** x² · sin(1/x) wriggles faster and faster. But it stays between −x² and x², and these go to 0.

![Moving picture: squeeze](./assets/anim/squeeze.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

Two policemen lead a man between them. Both go to the police station. Where does the man go? He may stagger as he likes: he will also arrive at the station.


**🤔 Think**

1. A function $f$ is wild, for example $\sin\frac1x$ near $0$: it swings without end. No formula helps.
2. But you can put it between two tame ones: $g\le f\le h$.
3. If $g$ and $h$ go to the same $L$, $f$ has no choice.
4. Most frequent: something that goes to $0$, times something that stays bounded: goes to $0$.
5. For $[u]$: $u-1\lt[u]\le u$. This is always a good pair of policemen.

**⭐ Result**

$$\boxed{g\le f\le h,\ g\to L,\ h\to L\ \Rightarrow\ f\to L}$$

**🔍 Test it**

$x\sin\frac1x$: between $-|x|$ and $|x|$: goes to $0$. At $x=0.01$: at most $0.01$. Correct.

**⚠️ A common wrong idea**

$\lim_{x\to0}x\sin\frac1x=\lim x\cdot\lim\sin\frac1x$. The second limit does **not exist**. The product rule needs both.

</details>

### ✏️ Now you

![Now you: lesson 7](./assets/learn/l7-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 7](./assets/learn/l7-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Why does $\sin\frac1x$ alone have no limit at $0$?

*Answer:* As near to $0$ as you like it takes the value $1$ and the value $-1$. It never decides.

**Step 1 (easy).** Find $\lim_{x\to\infty}\frac{\cos x}{x}$ and $\lim_{x\to0}x^2\cos\frac5x$.

*Answer:* Both: small times bounded: $\mathbf0$ and $\mathbf0$.

**Step 2 (medium).** Find $\lim_{x\to\infty}\frac{[3x]}{x}$.

*Answer:* $\frac{3x-1}x\lt\frac{[3x]}x\le3$: both sides to $3$: $\mathbf3$.

**Step 3 (hard).** Find $\lim_{n\to\infty}\left(\frac1{\sqrt{n^2+1}}+\frac1{\sqrt{n^2+2}}+\dots+\frac1{\sqrt{n^2+n}}\right)$.

*Answer:* $n$ terms. The largest is the first, the smallest the last:

$\frac n{\sqrt{n^2+n}}\le\text{sum}\le\frac n{\sqrt{n^2+1}}$. Both go to $1$: $\mathbf1$.

</details>

🎯 **More of this kind:** [B15](./02-solved-numericals.md#b15--zero-times-bounded) · [A14](./02-solved-numericals.md#a14--squeeze-with-the-greatest-integer)

---

<a id="l8"></a>
## 8. The slope at one point

![8. The slope at one point](./assets/learn/l8.webp)

🎬 **Moving picture.** The second point slides towards the first. The line through both turns into the tangent. Its slope goes to 2.

![Moving picture: secant](./assets/anim/secant.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

The speedometer shows $60$ km/h **now**. But in a single moment the car covers no way in no time: $\frac00$. And still the number makes sense. That is what limits were invented for.


**🤔 Think**

1. Two points on a curve: the slope of the line through them is $\frac{f(a+h)-f(a)}h$.
2. With $h=0$ you get $\frac00$. So let $h$ go **to** $0$.
3. For $x^2$: $\frac{(a+h)^2-a^2}h=2a+h\to2a$.
4. The line through two points has turned into the **tangent**.
5. If $x$ is time and $f$ the way: the slope is the speed at this moment.

**⭐ Result**

$$\boxed{f'(a)=\lim_{h\to0}\frac{f(a+h)-f(a)}h}$$

**🔍 Test it**

$x^2$ at $1$: $2$. With $h=0.001$: $\frac{1.002001-1}{0.001}=2.001$. Correct.

**⚠️ A common wrong idea**

"A tangent touches only once and does not cut." At $x=0$ the tangent of $x^3$ goes **through** the curve. What counts is only: the limit of the lines.

</details>

### ✏️ Now you

![Now you: lesson 8](./assets/learn/l8-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 8](./assets/learn/l8-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Has $|x|$ a derivative at $0$?

*Answer:* No. From the right the slope is $1$, from the left $-1$. A corner has no tangent.

**Step 1 (easy).** Find with the definition the derivative of $f(x)=x^2-3x$.

*Answer:* $\frac{2xh+h^2-3h}h=2x+h-3\to\mathbf{2x-3}$.

**Step 2 (medium).** Find with the definition the derivative of $\frac1x$.

*Answer:* $\frac1h\left(\frac1{x+h}-\frac1x\right)=\frac{-1}{x(x+h)}\to\mathbf{-\frac1{x^2}}$.

**Step 3 (hard).** $f'(2)=3$. Find $\lim_{h\to0}\frac{f(2+5h)-f(2-h)}h$. And with $f(2)=4$: $\lim_{x\to2}\frac{xf(2)-2f(x)}{x-2}$.

*Answer:* $5\cdot\frac{f(2+5h)-f(2)}{5h}+\frac{f(2-h)-f(2)}{-h}\to15+3=\mathbf{18}$.

$xf(2)-2f(2)+2f(2)-2f(x)$: $f(2)-2f'(2)=4-6=\mathbf{-2}$.

</details>

🎯 **More of this kind:** [B12](./02-solved-numericals.md#b12--first-principle) · [M13](./02-solved-numericals.md#m13--derivative-of-sine) · [M14](./02-solved-numericals.md#m14--limit-as-a-derivative) · [P39](./03-practice.md#p39--hidden-derivative) · [P40](./03-practice.md#p40--product-at-one) · [A9](./02-solved-numericals.md#a9--hidden-derivative)

---

<a id="l9"></a>
## 9. Rules, so that you need no limit

![9. Rules, so that you need no limit](./assets/learn/l9.webp)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

Nobody works with $h\to0$ every time. You do it once for the simple functions, once for sum, product, quotient. After that you only build with these stones.


**🤔 Think**

1. $x^n$: lesson 3 says it: $\frac{x^n-a^n}{x-a}\to na^{n-1}$. So $(x^n)'=nx^{n-1}$.
2. $\sin(x+h)-\sin x=2\cos\left(x+\frac h2\right)\sin\frac h2$: divided by $h$: $\cos x$.
3. $e^{x+h}-e^x=e^x(e^h-1)$: slope $=e^x$: it is its own derivative.
4. **Product:** a rectangle $u\cdot v$ grows on two sides: $u'v+uv'$. The little corner $u'v'h^2$ is too small to count.
5. **Quotient:** follows from the product.

**⭐ Result**

$$\boxed{(uv)'=u'v+uv'\qquad\left(\frac uv\right)'=\frac{u'v-uv'}{v^2}}$$

$(x^n)'=nx^{n-1}$, $(\sin x)'=\cos x$, $(\cos x)'=-\sin x$, $(e^x)'=e^x$, $(\ln x)'=\frac1x$

**🔍 Test it**

$x^2\cdot x^3$: $2x\cdot x^3+x^2\cdot3x^2=5x^4=(x^5)'$. Correct.

**⚠️ A common wrong idea**

"$(uv)'=u'v'$." Then $(x\cdot x)'$ would be $1$. But it is $2x$.

</details>

### ✏️ Now you

![Now you: lesson 9](./assets/learn/l9-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 9](./assets/learn/l9-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Why has $\cos x$ a minus in its derivative?

*Answer:* Near $0$ to $\pi$ the cosine falls. A falling curve has a negative slope, and $\sin x$ is positive there.

**Step 1 (easy).** Differentiate $4x^3-\frac2x+5\sqrt x$.

*Answer:* $\mathbf{12x^2+\frac2{x^2}+\frac5{2\sqrt x}}$.

**Step 2 (medium).** Differentiate $x^2\sin x$ and $\frac{x}{x^2+1}$.

*Answer:* $\mathbf{2x\sin x+x^2\cos x}$. $\frac{(x^2+1)-x\cdot2x}{(x^2+1)^2}=\mathbf{\frac{1-x^2}{(x^2+1)^2}}$.

**Step 3 (hard).** $f(x)=1+x+\frac{x^2}2+\dots+\frac{x^{100}}{100}$. Find $f'(1)$ and $f'(-1)$.

*Answer:* $f'(x)=1+x+x^2+\dots+x^{99}$: $100$ terms. $f'(1)=\mathbf{100}$.

$f'(-1)=1-1+1-1\dots=\mathbf0$.

</details>

🎯 **More of this kind:** [B13](./02-solved-numericals.md#b13--differentiate-a-polynomial) · [M12](./02-solved-numericals.md#m12--product-rule) · [P11](./03-practice.md#p11--derivative) · [P12](./03-practice.md#p12--negative-power) · [P13](./03-practice.md#p13--root-function) · [P15](./03-practice.md#p15--sum) · [P25](./03-practice.md#p25--product-rule) · [P26](./03-practice.md#p26--quotient-rule) · [P27](./03-practice.md#p27--tangent-function) · [P36](./03-practice.md#p36--matching-derivatives)

---

<a id="l10"></a>
## 10. Reading the slope: tangent, speed, summit

![10. Reading the slope: tangent, speed, summit](./assets/learn/l10.webp)

🎬 **Moving picture.** The ball flies up and comes back. The arrow is the derivative of the height. At the top it is zero.

![Moving picture: speed](./assets/anim/speed.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

A ball is thrown upwards. At the highest point it does not stand still for a second, but for a **moment** its speed is $0$. The derivative finds this moment without any drawing.


**🤔 Think**

1. $f'(a)$ is the slope of the tangent. So the tangent is $y=f(a)+f'(a)(x-a)$: point and slope.
2. $f'\gt0$: the curve rises. $f'\lt0$: it falls.
3. $f'=0$: horizontal tangent: often a summit or a valley.
4. Way $s(t)$: $s'(t)$ is the velocity, and its derivative the acceleration.
5. A tangent through an **outside** point: let $a$ be the unknown contact point.

**⭐ Result**

$$\boxed{y=f(a)+f'(a)(x-a)\qquad v=s'(t)\qquad\text{horizontal: }f'=0}$$

**🔍 Test it**

$h=20t-5t^2$: $h'=20-10t=0$ at $t=2$. It starts at $0$ and lands at $4$: the middle. Correct.

**⚠️ A common wrong idea**

"At $f'=0$ there is always a summit or valley." $x^3$ has slope $0$ at $0$ and goes on rising.

</details>

### ✏️ Now you

![Now you: lesson 10](./assets/learn/l10-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 10](./assets/learn/l10-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** The velocity is negative. Is the body slowing down?

*Answer:* Not necessarily. Minus means: it moves backwards. Slowing down depends on whether velocity and acceleration have different signs.

**Step 1 (easy).** Find the tangent to $y=x^2-4x+5$ at $x=3$.

*Answer:* $y=2$, $y'=2x-4=2$: $y=2+2(x-3)$: $\mathbf{y=2x-4}$.

**Step 2 (medium).** $s=t^3-6t^2+9t$ (m, s). When does the body rest, and how far does it go in the first $3$ s?

*Answer:* $s'=3(t-1)(t-3)=0$: $t=\mathbf1$ and $\mathbf3$ s. $s(1)=4$, $s(3)=0$: forward $4$, back $4$: $\mathbf8$ **m**.

**Step 3 (hard).** Find the tangents to $y=x^2$ through $(1,-3)$.

*Answer:* At $a$: $y=2ax-a^2$. With $(1,-3)$: $a^2-2a-3=0$: $a=3$ or $-1$.

$\mathbf{y=6x-9}$ and $\mathbf{y=-2x-1}$.

</details>

🎯 **More of this kind:** [B14](./02-solved-numericals.md#b14--tangent) · [P14](./03-practice.md#p14--horizontal-tangent) · [P30](./03-practice.md#p30--velocity) · [P44](./03-practice.md#p44--tangent-through-a-point) · [A15](./02-solved-numericals.md#a15--speed-at-one-moment)

---

<a id="l11"></a>
## 11. One to the infinity

![11. One to the infinity](./assets/learn/l11.webp)

🎬 **Moving picture.** 100 % interest per year, paid in n parts. More and more parts, but the money does not grow without limit: it goes to e.

![Moving picture: interest](./assets/anim/interest.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

A bank pays $100\thinspace\%$ per year. After one year $1$ becomes $2$. Paid in two halves: $1.5^2=2.25$. Monthly: $2.61$. Every second? Not infinitely rich: $2.718\dots$


**🤔 Think**

1. $\left(1+\frac1n\right)^n$: the base goes to $1$, the exponent to $\infty$. One pulls down, the other up: a fight, $1^\infty$.
2. Take the logarithm: $g\cdot\ln f$. Now the exponent is a factor.
3. $f$ is near $1$: write $f=1+(f-1)$. Then $\ln f\approx f-1$ (lesson 5).
4. So $g\ln f\to\lim\thinspace(f-1)g$: an easier limit.
5. Back with $e$.

**⭐ Result**

$$\boxed{f\to1,\ g\to\infty:\quad\lim f^{\thinspace g}=e^{\lim(f-1)g}}$$

**🔍 Test it**

$\left(1+\frac1n\right)^n$: $(f-1)g=\frac1n\cdot n=1$: $e^1$. Correct.

**⚠️ A common wrong idea**

"$1$ to any power is $1$." The base is never exactly $1$. $1.01^{1000}$ is about $21\thinspace000$.

</details>

### ✏️ Now you

![Now you: lesson 11](./assets/learn/l11-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 11](./assets/learn/l11-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Is $\lim_{x\to0}(2+x)^{1/x}$ of this kind?

*Answer:* No. The base goes to $2$. From the right it grows without limit, from the left it goes to $0$. First check that the base goes to $1$.

**Step 1 (easy).** Find $\lim_{x\to0}(1+3x)^{2/x}$.

*Answer:* $(f-1)g=3x\cdot\frac2x=6$: $\mathbf{e^6}$.

**Step 2 (medium).** Find $\lim_{x\to\infty}\left(\frac{x+5}{x-1}\right)^{x}$.

*Answer:* $f-1=\frac6{x-1}$. Times $x$: $\to6$: $\mathbf{e^6}$.

**Step 3 (hard).** Find $\lim_{x\to0}(\cos x)^{1/x^2}$ and $\lim_{x\to0}\left(\frac{2^x+8^x}2\right)^{1/x}$.

*Answer:* $\frac{\cos x-1}{x^2}\to-\frac12$: $\mathbf{\frac1{\sqrt e}}$.

$\frac{(2^x-1)+(8^x-1)}{2x}\to\frac{\ln2+\ln8}2=\ln4$: $e^{\ln4}=\mathbf4$: the geometric mean of $2$ and $8$.

</details>

🎯 **More of this kind:** [M6](./02-solved-numericals.md#m6--one-to-the-infinity) · [M7](./02-solved-numericals.md#m7--fraction-to-the-power) · [P21](./03-practice.md#p21--power-of-a-sum) · [P37](./03-practice.md#p37--one-to-infinity) · [A5](./02-solved-numericals.md#a5--mean-of-powers) · [A6](./02-solved-numericals.md#a6--factorial-ratio)

---

<a id="l12"></a>
## 12. Replace the function by a polynomial

![12. Replace the function by a polynomial](./assets/learn/l12.webp)

🎬 **Moving picture.** First a line, then a cubic, then degree five and seven. Each one clings to the sine a little longer.

![Moving picture: taylor](./assets/anim/taylor.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

$\frac{x-\sin x}{x^3}$. If you put $\sin x\approx x$, you get $\frac0{x^3}=0$. Wrong! $x$ and $\sin x$ are nearly equal, but we ask just for the small **difference**. We need a better photo.


**🤔 Think**

1. Near $0$ choose a polynomial with the same value, the same slope, the same bend … as the function.
2. $\sin x$: $x$, better $x-\frac{x^3}6$, still better $+\frac{x^5}{120}$.
3. In the limit look at the power below. Go **up to this power** above. Everything higher vanishes.
4. $\frac{x-\left(x-\frac{x^3}6+\dots\right)}{x^3}\to\frac16$.
5. In a **product** the first term is enough. In a **difference** where it cancels, take the next.

**⭐ Result**

$$\boxed{\begin{aligned}\sin x&=x-\tfrac{x^3}6+\dots&\cos x&=1-\tfrac{x^2}2+\tfrac{x^4}{24}-\dots\\e^x&=1+x+\tfrac{x^2}2+\tfrac{x^3}6+\dots&\ln(1+x)&=x-\tfrac{x^2}2+\tfrac{x^3}3-\dots\end{aligned}}$$

$\tan x=x+\frac{x^3}3+\dots$

**🔍 Test it**

$x=0.1$: $\frac{0.1-0.0998334}{0.001}=0.1666$. Correct.

**⚠️ A common wrong idea**

Replacing $\sin x$ by $x$ in $\tan x-\sin x$. Then only $0$ is left. First see whether the first terms cancel.

</details>

### ✏️ Now you

![Now you: lesson 12](./assets/learn/l12-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 12](./assets/learn/l12-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Differentiate the series of $\sin x$ term by term. What do you get?

*Answer:* $1-\frac{x^2}2+\dots$: the series of $\cos x$. It must be so.

**Step 1 (easy).** Find $\lim_{x\to0}\frac{e^x-1-x}{x^2}$.

*Answer:* Above $\frac{x^2}2+\dots$: $\mathbf{\frac12}$.

**Step 2 (medium).** Find $\lim_{x\to0}\frac{\tan x-x}{x-\sin x}$.

*Answer:* $\frac{x^3/3}{x^3/6}=\mathbf2$.

**Step 3 (hard).** $\lim_{x\to0}\frac{a\sin x+bx+x^3}{x^5}$ is finite. Find $a$, $b$ and the limit.

*Answer:* $x$: $a+b=0$. $x^3$: $-\frac a6+1=0$: $a=\mathbf6$, $b=\mathbf{-6}$.

$x^5$: $\frac a{120}=\mathbf{\frac1{20}}$.

</details>

🎯 **More of this kind:** [P31](./03-practice.md#p31--third-order) · [P32](./03-practice.md#p32--second-order) · [A2](./02-solved-numericals.md#a2--series-needed) · [A3](./02-solved-numericals.md#a3--three-constants)

---

<a id="l13"></a>
## 13. L'Hôpital: compare the speeds

![13. L'Hôpital: compare the speeds](./assets/learn/l13.webp)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

Two runners arrive at zero at the same moment. The ratio of their distances just before is the ratio of their **speeds**. That is the whole rule.


**🤔 Think**

1. $f(a)=g(a)=0$. Close to $a$: $f(x)\approx f'(a)(x-a)$ and $g(x)\approx g'(a)(x-a)$.
2. Divide: $(x-a)$ cancels: $\frac{f'(a)}{g'(a)}$.
3. Still $\frac00$? Do it again.
4. It holds also for $\frac\infty\infty$. Other forms you first bring to a fraction: $0\cdot\infty=\frac0{1/\infty}$.
5. Compare: factorise and standard limits are often faster. After two steps look for the series.

**⭐ Result**

$$\boxed{\frac00\text{ or }\frac\infty\infty:\quad\lim\frac fg=\lim\frac{f'}{g'}}$$

(if the right side exists)

**🔍 Test it**

$\frac{\sin x}x\to\frac{\cos x}1\to1$. Correct. (But this is no proof: $(\sin x)'$ was found with this limit.)

**⚠️ A common wrong idea**

Using the quotient rule. Above and below are differentiated **separately**. And: using the rule when it is not $\frac00$. $\frac{x+1}x$ at $0$ is not $\frac11$.

</details>

### ✏️ Now you

![Now you: lesson 13](./assets/learn/l13-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 13](./assets/learn/l13-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** $\frac{x+\sin x}x$ for $x\to\infty$: L'Hôpital gives $1+\cos x$, without limit. So no limit?

*Answer:* Wrong. The rule only speaks if the right side has a limit. Directly: $1+\frac{\sin x}x\to1$.

**Step 1 (easy).** Find $\lim_{x\to1}\frac{\ln x}{x^2-1}$.

*Answer:* $\frac{1/x}{2x}\to\mathbf{\frac12}$.

**Step 2 (medium).** Find $\lim_{x\to0^+}x\ln x$.

*Answer:* $\frac{\ln x}{1/x}$: $\frac\infty\infty$ (with minus): $\frac{1/x}{-1/x^2}=-x\to\mathbf0$.

**Step 3 (hard).** Find $\lim_{x\to0}\left(\frac1x-\frac1{e^x-1}\right)$.

*Answer:* One fraction: $\frac{e^x-1-x}{x(e^x-1)}$. Series: $\frac{x^2/2}{x\cdot x}=\mathbf{\frac12}$.

(With L'Hôpital you need two steps: $\frac{e^x-1}{e^x-1+xe^x}\to\frac{e^x}{2e^x+xe^x}$.)

</details>

🎯 **More of this kind:** [A7](./02-solved-numericals.md#a7--matching-forms)

---

<a id="l14"></a>
## 14. Endless sums, and which tool?

![14. Endless sums, and which tool?](./assets/learn/l14.webp)

🎬 **Moving picture.** ½ + ¼ + ⅛ + … fills the square more and more. Endlessly many pieces, but together never more than 1.

![Moving picture: sum](./assets/anim/sum.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

Achilles gives the tortoise a start. When he gets there, it has gone on a bit. When he gets there, again … Endlessly many steps, so he never catches it? He does. Endlessly many numbers can have a finite sum.


**🤔 Think**

1. The number of terms grows with $n$. So you may **not** take the limit of each term alone.
2. First **one** formula for the sum: $1+2+\dots+n=\frac{n(n+1)}2$, squares $\frac{n(n+1)(2n+1)}6$.
3. Or a geometric row: $\frac a{1-r}$ for $|r|\lt1$.
4. Or a chain that collapses: $\frac1{k(k+1)}=\frac1k-\frac1{k+1}$. Then lesson 6.

**⭐ Result**


| Form | Tool |
|---|---|
| $\frac00$ | factor, conjugate, standard limits, series |
| $\frac\infty\infty$ | divide by the largest |
| $\infty-\infty$ | one fraction, conjugate |
| $1^\infty$ | $e^{\lim(f-1)g}$ |
| wild but bounded | squeeze |

$$\boxed{\text{put in}\to\text{name the form}\to\text{choose the tool}}$$

**🔍 Test it**

$\frac{1+2+\dots+n}{n^2}=\frac{n+1}{2n}\to\frac12$. For $n=100$: $0.505$. Correct.

**⚠️ A common wrong idea**

"Each term $\frac k{n^2}\to0$, so the sum goes to $0$." There are more and more of them: together $\frac12$.

</details>

### ✏️ Now you

![Now you: lesson 14](./assets/learn/l14-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 14](./assets/learn/l14-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** $0.999\dots$ with endlessly many nines: a bit less than $1$?

*Answer:* Exactly $1$. It is the row $0.9+0.09+\dots=\frac{0.9}{1-0.1}=1$.

**Step 1 (easy).** Find $\lim_{n\to\infty}\frac{1^2+2^2+\dots+n^2}{n^3}$.

*Answer:* $\frac{n(n+1)(2n+1)}{6n^3}\to\frac26=\mathbf{\frac13}$.

**Step 2 (medium).** Find $\frac1{1\cdot3}+\frac1{3\cdot5}+\frac1{5\cdot7}+\dots$ without end.

*Answer:* $\frac12\left(\frac1{2k-1}-\frac1{2k+1}\right)$: only the first stays: $\mathbf{\frac12}$.

**Step 3 (hard).** Find $\lim_{n\to\infty}\cos\frac x2\cos\frac x4\cdots\cos\frac x{2^n}$.

*Answer:* Multiply by $\sin\frac x{2^n}$: it collapses to $\frac{\sin x}{2^n\sin\frac x{2^n}}$.

$2^n\sin\frac x{2^n}\to x$: $\mathbf{\frac{\sin x}x}$.

</details>

🎯 **More of this kind:** [M15](./02-solved-numericals.md#m15--sum-in-the-numerator) · [P28](./03-practice.md#p28--geometric-sum) · [P29](./03-practice.md#p29--sum-over-square) · [P42](./03-practice.md#p42--sum-of-fractions) · [A11](./02-solved-numericals.md#a11--product-of-cosines) · [A13](./02-solved-numericals.md#a13--function-from-its-limit)

---

**Next:** [Concepts for revision →](./01-concepts.md) · [Solved Numericals →](./02-solved-numericals.md)
