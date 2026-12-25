# Continuity and Differentiability — Learn It Step by Step

> **Start here if the chapter is new for you.** From "draw it without lifting the pen" to joints, corners, hidden equations and the mean value theorem.
> You need only: limits and the first derivatives of Class 11 ($x^n$, $\sin x$, $\cos x$), and logarithm rules. The inverse trigonometric functions are used in a few examples.
> Already know it? Use [Concepts](./01-concepts.md) for revision.

> 🖨️ **Print it in colour:** [learn.pdf](./assets/learn.pdf)

## 📑 Lessons

1. [Three numbers that must agree](#l1) 🎬
2. [Four kinds of breaks](#l2)
3. [Find k: limits in disguise](#l3)
4. [Derivative: the slope at one point](#l4) 🎬
5. [Smooth or corner?](#l5) 🎬
6. [Rules: product, quotient, chain](#l6) 🎬
7. [Simplify before you differentiate](#l7)
8. [Hidden functions: implicit](#l8)
9. [Variable below and above: the logarithm](#l9)
10. [Two hands of a clock: parameter](#l10) 🎬
11. [Again and again: higher derivatives](#l11)
12. [Joining two pieces](#l12) 🎬
13. [Bars, brackets, the larger one](#l13) 🎬
14. [Rolle and Lagrange](#l14) 🎬
15. [Rules that contain f and its slope](#l15)

**How to use it:** one or two lessons a day. Guess before you read on. Solve the three steps on paper, then open the answers.

![The road of this chapter](./assets/learn/l0.webp)

---

<a id="l1"></a>
## 1. Three numbers that must agree

![1. Three numbers that must agree](./assets/learn/l1.webp)

🎬 **Moving picture.** Two points walk to x = a from both sides. Three pictures: continuous, a hole, a jump.

![Moving picture: approach](./assets/anim/approach.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

You walk along a path in the dark. From the left you come to a place $a$, a friend comes from the right. If you can shake hands **and** the ground is just there, the path has no break at $a$.


**🤔 Think**

1. **Left limit:** where does $f(x)$ go, if $x$ comes from the left to $a$? **Right limit:** the same from the right.
2. **Value:** what is $f(a)$ itself?
3. Continuous at $a$: all three are **the same number**.
4. For a function in pieces take the left formula for the left limit, the right formula for the right limit, and the formula with $\le$ or $\ge$ for the value.
5. Only joints and forbidden places need a test. Between them the usual functions have no breaks.

**⭐ Result**

$$\boxed{\lim_{x\to a^-}f(x)=\lim_{x\to a^+}f(x)=f(a)}$$

**🔍 Test it**

$f(x)=x+1$ for $x\ge1$, $x^2+1$ for $x\lt1$: left $2$, right $2$, value $2$. Continuous. Correct: both pieces meet in $(1,2)$.

**⚠️ A common wrong idea**

"The limit exists, so it is continuous." The value may lie somewhere else, or be missing.

</details>

### ✏️ Now you

![Now you: lesson 1](./assets/learn/l1-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 1](./assets/learn/l1-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Is $\frac1x$ a continuous function?

*Answer:* Yes, on its domain: at every $x\ne0$. At $0$ it is not defined, so the question of continuity does not arise there. (It cannot be repaired.)

**Step 1 (easy).** $f(x)=3x-5$ for $x\le3$ and $2k$ for $x\gt3$ is continuous. Find $k$.

*Answer:* $4=2k$: $\mathbf2$.

**Step 2 (medium).** $f(x)=5$ for $x\le2$, $ax+b$ for $2\lt x\lt10$, $21$ for $x\ge10$ is continuous. Find $a$ and $b$.

*Answer:* $2a+b=5$, $10a+b=21$: $\mathbf{a=2,\ b=1}$.

**Step 3 (hard).** $f(x)=x$ for rational $x$, $x^2$ for irrational $x$. Where is $f$ continuous?

*Answer:* Near every point there are both kinds of numbers. So $x=x^2$: only at $\mathbf0$ and $\mathbf1$.

</details>

🎯 **More of this kind:** [B1](./02-solved-numericals.md#b1--a-simple-joint) · [P1](./03-practice.md#p1--polynomial-joint) · [P2](./03-practice.md#p2--find-k) · [P3](./03-practice.md#p3--points-of-discontinuity)

---

<a id="l2"></a>
## 2. Four kinds of breaks

![2. Four kinds of breaks](./assets/learn/l2.webp)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

A road can fail in four ways. A stone is missing (**hole**): put it in. The road goes on one storey higher (**jump**). It runs up to the sky (**infinite**). Or it shakes faster and faster, and never decides (**oscillating**).


**🤔 Think**

1. Calculate left and right limit.
2. Equal and finite, but $f(a)$ missing or different: **removable**. New value = limit.
3. Finite and different: **jump**.
4. One of them $\pm\infty$: **infinite**.
5. No limit at all: $\sin\frac1x$ near $0$ takes all values from $-1$ to $1$ again and again.
6. $[x]$ jumps at every whole number, by $1$.

**⭐ Result**

$$\boxed{\text{only a hole can be repaired}}$$

**🔍 Test it**

$\frac{x+1}{x^2-x-2}=\frac{x+1}{(x+1)(x-2)}$: at $-1$ the limit is $-\frac13$ (hole), at $2$ infinite. Correct.

**⚠️ A common wrong idea**

"$\frac{x^2-4}{x-2}=x+2$, so there is no break." The first one has a hole at $2$. Only if you **define** $f(2)=4$, it is gone.

</details>

### ✏️ Now you

![Now you: lesson 2](./assets/learn/l2-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 2](./assets/learn/l2-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** $f$ and $g$ both have a break at $a$. Must $f+g$ have one?

*Answer:* No. $g=-f$: the sum is $0$ everywhere.

**Step 1 (easy).** Name the break of $\frac{|x-3|}{x-3}$ at $3$ and give its height.

*Answer:* Left $-1$, right $1$: **jump** of height $\mathbf2$.

**Step 2 (medium).** Where is $\frac1{\ln|x|}$ not continuous, and which breaks can be repaired?

*Answer:* $x=0$: $\ln|x|\to-\infty$, limit $0$: a hole, repair with $0$. $x=\pm1$: denominator $0$: infinite. **Three places, only $0$ can be repaired.**

**Step 3 (hard).** At how many points of $[0,2]$ is $[x]+[2-x]$ not continuous?

*Answer:* Between whole numbers: $1.5$: $1+0=1$, $0.5$: $0+1=1$. At $0,1,2$ the value is $2$.

At $\mathbf{3}$ points (holes: limit $1$, value $2$).

</details>

🎯 **More of this kind:** [B3](./02-solved-numericals.md#b3--which-kind-of-break) · [P4](./03-practice.md#p4--repair) · [P17](./03-practice.md#p17--height-of-the-jump) · [P18](./03-practice.md#p18--composition-with-a-gap) · [P31](./03-practice.md#p31--continuous-where) · [P32](./03-practice.md#p32--two-breaks)

---

<a id="l3"></a>
## 3. Find k: limits in disguise

![3. Find k: limits in disguise](./assets/learn/l3.webp)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

"Find $k$ so that $f$ is continuous" sounds like a new kind of question. It is not. It says: **calculate the limit**, that is $k$.


**🤔 Think**

1. Put $x=a$ in. $\frac00$? Then one of the tools: factor, conjugate, standard limits.
2. Standard limits for $x\to0$: $\frac{\sin ax}x\to a$, $\frac{1-\cos ax}{x^2}\to\frac{a^2}2$, $\frac{e^{ax}-1}x\to a$, $\frac{\ln(1+ax)}x\to a$.
3. Divide above and below by the same power of $x$, so that these pieces appear.
4. $1^\infty$: $\lim(1+u)^v=e^{\lim uv}$.
5. Left and right formula different? Then two limits, and both must be equal to $k$.

**⭐ Result**

$$\boxed{k=\lim_{x\to a}f(x)}$$

**🔍 Test it**

$\frac{\sin5x}{x^2+2x}=\frac{\sin5x}x\cdot\frac1{x+2}\to\frac52$. For $x=0.01$: $\frac{0.04998}{0.0201}=2.49$. Correct.

**⚠️ A common wrong idea**

"$\frac{\tan3x}{5x}$ at $0$ is $\frac00=1$." $\frac00$ is a question, not a number. Here: $\frac35$.

</details>

### ✏️ Now you

![Now you: lesson 3](./assets/learn/l3-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 3](./assets/learn/l3-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Why must $k$ sometimes be found from only one of the two sides?

*Answer:* If the other side contains $k$ in its formula. Then one side gives a number and the other an equation.

**Step 1 (easy).** $f(x)=\frac{x^2-5x+6}{x-2}$ for $x\ne2$, $f(2)=k$. Find $k$.

*Answer:* $x-3$ at $2$: $\mathbf{-1}$.

**Step 2 (medium).** $f(x)=\frac{1-\cos kx}{x\sin x}$ for $x\ne0$, $f(0)=\frac12$. Find $k$.

*Answer:* $\frac{k^2}2=\frac12$: $\mathbf{k=\pm1}$.

**Step 3 (hard).** $f(x)=(1+|\sin x|)^{\frac a{|\sin x|}}$ for $x\lt0$, $b$ for $x=0$, $e^{\frac{\tan2x}{\tan3x}}$ for $x\gt0$ is continuous at $0$. Find $a$ and $b$.

*Answer:* Left: $e^a$. Right: $e^{2/3}$. $\mathbf{a=\frac23}$, $\mathbf{b=e^{2/3}}$.

</details>

🎯 **More of this kind:** [B2](./02-solved-numericals.md#b2--fill-the-hole) · [M1](./02-solved-numericals.md#m1--cosine-at-the-joint) · [M2](./02-solved-numericals.md#m2--three-to-the-x) · [P16](./03-practice.md#p16--two-limits) · [P33](./03-practice.md#p33--with-an-exponent) · [A1](./02-solved-numericals.md#a1--two-constants-three-pieces)

---

<a id="l4"></a>
## 4. Derivative: the slope at one point

![4. Derivative: the slope at one point](./assets/learn/l4.webp)

🎬 **Moving picture.** The second point comes nearer. The red line turns into the tangent.

![Moving picture: secant](./assets/anim/secant.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

The speedometer shows $60$ km/h **now**. How can there be a speed at one instant, without any distance? Take a short time, then a shorter one, and look where the quotient goes.


**🤔 Think**

1. Two points: $a$ and $a+h$. Slope of the line through them: $\frac{f(a+h)-f(a)}h$.
2. Let $h\to0$: the line becomes the **tangent**, the quotient becomes $f'(a)$.
3. From the left ($h\lt0$) and from the right ($h\gt0$) the result must be the same and finite.
4. Other quotients: insert $f(a)$. $\frac{f(a+3h)-f(a-h)}h=\frac{f(a+3h)-f(a)}h+\frac{f(a)-f(a-h)}h\to3f'(a)+f'(a)$.

**⭐ Result**

$$\boxed{f'(a)=\lim_{h\to0}\frac{f(a+h)-f(a)}h}$$

**🔍 Test it**

$f(x)=x^2$, $a=3$: $\frac{(3+h)^2-9}h=6+h\to6$. The rule $2x$ gives $6$. Correct.

**⚠️ A common wrong idea**

"Derivative of $\sin2$ is $\cos2$." $\sin2$ is a number: derivative $0$. First differentiate, then put in.

</details>

### ✏️ Now you

![Now you: lesson 4](./assets/learn/l4-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 4](./assets/learn/l4-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** What does $f'(a)=0$ mean in the picture?

*Answer:* The tangent is horizontal.

**Step 1 (easy).** $f'(4)=-2$. Find $\lim_{h\to0}\frac{f(4+5h)-f(4)}h$.

*Answer:* $5\cdot(-2)=\mathbf{-10}$.

**Step 2 (medium).** $f(1)=3$, $f'(1)=2$. Find $\lim_{x\to1}\frac{f(x)^2-9}{x-1}$.

*Answer:* $(f(x)+3)\cdot\frac{f(x)-3}{x-1}\to6\cdot2=\mathbf{12}$.

**Step 3 (hard).** $f'(2)=6$, $f'(1)=4$. Find $\lim_{h\to0}\frac{f(2+2h+h^2)-f(2)}{f(1+h-h^2)-f(1)}$.

*Answer:* Above: $f'(2)\cdot(2h+h^2)$, below: $f'(1)\cdot(h-h^2)$ in the limit. $\frac{6\cdot2}{4\cdot1}=\mathbf3$.

</details>

🎯 **More of this kind:** [B4](./02-solved-numericals.md#b4--from-the-definition) · [P5](./03-practice.md#p5--slope-by-definition) · [P19](./03-practice.md#p19--difference-quotient) · [M3](./02-solved-numericals.md#m3--shifted-steps)

---

<a id="l5"></a>
## 5. Smooth or corner?

![5. Smooth or corner?](./assets/learn/l5.webp)

🎬 **Moving picture.** We look closer and closer. The smooth curve becomes straight, the corner stays.

![Moving picture: zoom](./assets/anim/zoom.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

Look at a road from very near. A smooth curve seems straight. A corner stays a corner, however near you go. **Differentiable** means: from near it looks like a straight line, and not a vertical one.


**🤔 Think**

1. Smooth at $a$ implies no break at $a$: if the quotient $\frac{f(a+h)-f(a)}h$ has a finite limit, then $f(a+h)-f(a)\to0$.
2. Not the other way round: $|x|$ has no break at $0$, but the slopes $-1$ and $+1$.
3. Four reasons for "no derivative": break, corner, cusp, vertical tangent.
4. Test at $a$: first continuity. Then $f'(a^-)$ and $f'(a^+)$ from the definition.
5. $x|x|$ is smooth at $0$: right $x^2$, left $-x^2$, both slopes $0$.

**⭐ Result**

$$\boxed{\text{differentiable}\Rightarrow\text{continuous}\qquad\text{continuous}\not\Rightarrow\text{differentiable}}$$

**🔍 Test it**

$x^{1/3}$ at $0$: $\frac{h^{1/3}}h=h^{-2/3}\to\infty$: vertical tangent, no derivative. Correct.

**⚠️ A common wrong idea**

"$[x]$ is differentiable nowhere." (It stands in the coaching notes.) Between the whole numbers it is flat: $f'=0$ there.

</details>

### ✏️ Now you

![Now you: lesson 5](./assets/learn/l5-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 5](./assets/learn/l5-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** $f$ is not continuous at $5$. What about $f'(5)$?

*Answer:* Does not exist. Otherwise $f$ would be continuous.

**Step 1 (easy).** Where is $|x+2|+|x-5|$ not differentiable?

*Answer:* $\mathbf{-2}$ and $\mathbf5$.

**Step 2 (medium).** $f(x)=x^2\sin\frac1x$, $f(0)=0$. Find $f'(0)$.

*Answer:* $\frac{h^2\sin\frac1h}h=h\sin\frac1h\to\mathbf0$.

**Step 3 (hard).** $f(x)=\frac{x}{1+e^{1/x}}$ for $x\ne0$, $f(0)=0$. Is $f$ continuous, differentiable at $0$?

*Answer:* $|f|\le|x|$: **continuous**. Quotient $\frac1{1+e^{1/h}}$: right $0$, left $1$: **not differentiable**.

</details>

🎯 **More of this kind:** [B5](./02-solved-numericals.md#b5--the-corner) · [B6](./02-solved-numericals.md#b6--product-with-a-bar) · [P6](./03-practice.md#p6--corners) · [P20](./03-practice.md#p20--two-bars) · [M4](./02-solved-numericals.md#m4--how-many-corners) · [A4](./02-solved-numericals.md#a4--smooth-exponential) · [A7](./02-solved-numericals.md#a7--which-statements-hold)

---

<a id="l6"></a>
## 6. Rules: product, quotient, chain

![6. Rules: product, quotient, chain](./assets/learn/l6.webp)

🎬 **Moving picture.** The first wheel turns once, the second twice, the third six times. Factors of a chain are multiplied.

![Moving picture: gears](./assets/anim/gears.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

Three wheels. The second turns $2$ times as fast as the first, the third $3$ times as fast as the second. So the third turns $6$ times as fast. **Speeds of a chain are multiplied.**


**🤔 Think**

1. **Sum:** each part alone.
2. **Product** (rectangle $u\cdot v$ grows on two sides): $u'v+uv'$.
3. **Quotient:** $\frac{u'v-uv'}{v^2}$: above first, with the minus.
4. **Chain:** outside · inside. $\sin^3(x^2)$: third power, then sine, then square. Three layers, three factors: $3\sin^2(x^2)\cdot\cos(x^2)\cdot2x$.
5. Before the quotient rule look if you can divide: $\frac{x^2+1}x=x+\frac1x$.

**⭐ Result**

$$\boxed{(uv)'=u'v+uv'\qquad\left(\frac uv\right)'=\frac{u'v-uv'}{v^2}\qquad\big(f(g)\big)'=f'(g)\cdot g'}$$

**🔍 Test it**

$(x^2)^3$ by chain: $3(x^2)^2\cdot2x=6x^5$. Direct: $(x^6)'=6x^5$. Correct.

**⚠️ A common wrong idea**

"$(uv)'=u'v'$." Then $(x\cdot x)'=1$, but it is $2x$.

</details>

### ✏️ Now you

![Now you: lesson 6](./assets/learn/l6-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 6](./assets/learn/l6-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Why has $\sin x^\circ$ not the derivative $\cos x^\circ$?

*Answer:* $x^\circ=\frac{\pi x}{180}$ radians: the inner function has the slope $\frac\pi{180}$.

**Step 1 (easy).** Differentiate $x^2\sin x$ and $\frac{x}{x+1}$.

*Answer:* $\mathbf{2x\sin x+x^2\cos x}$; $\mathbf{\frac1{(x+1)^2}}$.

**Step 2 (medium).** Differentiate $\ln\left(x+\sqrt{x^2+1}\right)$.

*Answer:* $\frac{1+\frac x{\sqrt{x^2+1}}}{x+\sqrt{x^2+1}}=\mathbf{\frac1{\sqrt{x^2+1}}}$.

**Step 3 (hard).** $f(1)=1$, $f'(1)=3$. Find the derivative of $f(f(f(x)))+f(x)^2$ at $x=1$.

*Answer:* $3\cdot3\cdot3+2f(1)f'(1)=27+6=\mathbf{33}$.

</details>

🎯 **More of this kind:** [B7](./02-solved-numericals.md#b7--three-layers) · [B8](./02-solved-numericals.md#b8--root-and-logarithm) · [P7](./03-practice.md#p7--chain) · [P8](./03-practice.md#p8--two-logarithms) · [P9](./03-practice.md#p9--degrees) · [P35](./03-practice.md#p35--product-of-many)

---

<a id="l7"></a>
## 7. Simplify before you differentiate

![7. Simplify before you differentiate](./assets/learn/l7.webp)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

$\tan^{-1}\frac{\sqrt{1+x^2}-1}x$ looks terrible. With $x=\tan\theta$ it is just $\frac\theta2$. So its derivative is half of $\frac1{1+x^2}$. Two lines instead of two pages.


**🤔 Think**

1. $(\sin^{-1}x)'$: $\sin y=x$, so $\cos y\cdot y'=1$, $y'=\frac1{\cos y}=\frac1{\sqrt{1-x^2}}$. The same way: $(\tan^{-1}x)'=\frac1{1+x^2}$.
2. Co-functions: the same with a minus.
3. Before differentiating: substitution ($x=\sin\theta$, $\tan\theta$, $\cos\theta$), logarithm rules, half-angle formulas.
4. Watch the range: $\sin^{-1}\frac{2x}{1+x^2}=2\tan^{-1}x$ only for $|x|\le1$. Beyond: $\pi-2\tan^{-1}x$, so the slope changes its sign.
5. **Inverse function:** the graph is mirrored, the slope turns over: $(f^{-1})'(b)=\frac1{f'(a)}$ with $f(a)=b$.

**⭐ Result**

$$\boxed{(\sin^{-1}x)'=\frac1{\sqrt{1-x^2}}\qquad(\tan^{-1}x)'=\frac1{1+x^2}\qquad(f^{-1})'(b)=\frac1{f'(a)}}$$

**🔍 Test it**

$f(x)=x^3$, $f(2)=8$, $f'(2)=12$: $(f^{-1})'(8)=\frac1{12}$. Direct: $\frac13\cdot8^{-2/3}=\frac1{12}$. Correct.

**⚠️ A common wrong idea**

"$(f^{-1})'(8)=\frac1{f'(8)}$." The slope must be taken at the **partner** $a=2$, not at $8$.

</details>

### ✏️ Now you

![Now you: lesson 7](./assets/learn/l7-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 7](./assets/learn/l7-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Why have $\tan^{-1}x$ and $\tan^{-1}\frac{5+x}{1-5x}$ the same derivative?

*Answer:* They differ only by a constant, $\tan^{-1}5$ (and perhaps $\pi$).

**Step 1 (easy).** Differentiate $\sin^{-1}(3x)$ and $\tan^{-1}\sqrt x$.

*Answer:* $\mathbf{\frac3{\sqrt{1-9x^2}}}$; $\mathbf{\frac1{2\sqrt x(1+x)}}$.

**Step 2 (medium).** Differentiate $\cos^{-1}\frac{1-x^2}{1+x^2}$ for $x\gt0$ and for $x\lt0$.

*Answer:* $2|\tan^{-1}x|$: $\mathbf{\frac2{1+x^2}}$ and $\mathbf{-\frac2{1+x^2}}$.

**Step 3 (hard).** Differentiate $\sin^{-1}\left(x\sqrt{1-x}-\sqrt x\sqrt{1-x^2}\right)$ for $0\lt x\lt1$.

*Answer:* $x=\sin A$, $\sqrt x=\sin B$: $\sin A\cos B-\cos A\sin B=\sin(A-B)$.

$y=\sin^{-1}x-\sin^{-1}\sqrt x$: $\mathbf{\frac1{\sqrt{1-x^2}}-\frac1{2\sqrt{x-x^2}}}$.

</details>

🎯 **More of this kind:** [B15](./02-solved-numericals.md#b15--first-simplify) · [P15](./03-practice.md#p15--hidden-straight-line) · [P21](./03-practice.md#p21--simplify-first) · [P28](./03-practice.md#p28--arctangent-of-a-fraction) · [P41](./03-practice.md#p41--inverse-at-a-point) · [M9](./02-solved-numericals.md#m9--arctangent-against-arcsine) · [M13](./02-solved-numericals.md#m13--arcsine-beyond-one) · [M14](./02-solved-numericals.md#m14--without-the-inverse) · [A5](./02-solved-numericals.md#a5--match-the-derivative) · [A11](./02-solved-numericals.md#a11--derivative-of-the-inverse)

---

<a id="l8"></a>
## 8. Hidden functions: implicit

![8. Hidden functions: implicit](./assets/learn/l8.webp)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

On the circle $x^2+y^2=25$ a point moves. If $x$ grows, $y$ must fall, so that the sum stays. The equation itself tells the slope. You need not solve for $y$.


**🤔 Think**

1. $y$ is a function of $x$, we only do not see its formula.
2. Differentiate **both sides**. $x^2\to2x$. $y^2\to2y\cdot y'$ (chain rule!). $xy\to y+xy'$.
3. Collect all $y'$, solve.
4. Shortcut: all to one side, $F(x,y)=0$: $y'=-\frac{F_x}{F_y}$.
5. Endless expressions contain themselves: $y=\sqrt{x+\sqrt{x+\ldots}}$ means $y^2=x+y$.
6. Sometimes it is easier to solve for $x$ and take $\frac{dx}{dy}$, then turn over.

**⭐ Result**

$$\boxed{\frac{dy}{dx}=-\frac{F_x}{F_y}}$$

**🔍 Test it**

Circle at $(3,4)$: $y'=-\frac34$. The radius has the slope $\frac43$: product $-1$, at right angles. Correct.

**⚠️ A common wrong idea**

"$(y^2)'=2y$." With respect to $y$, yes. With respect to $x$: $2y\thinspace y'$.

</details>

### ✏️ Now you

![Now you: lesson 8](./assets/learn/l8-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 8](./assets/learn/l8-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Where on the circle does $y'$ not exist?

*Answer:* Where $y=0$: at $(\pm5,0)$ the tangent is vertical.

**Step 1 (easy).** $xy=12$. Find $y'$ at $(3,4)$.

*Answer:* $y+xy'=0$: $\mathbf{-\frac43}$.

**Step 2 (medium).** $\sin(x+y)=xy$. Find $y'$ at $(0,0)$.

*Answer:* $\cos(x+y)(1+y')=y+xy'$: $1+y'=0$: $\mathbf{-1}$.

**Step 3 (hard).** $x\sqrt{1+y}+y\sqrt{1+x}=0$ with $x\ne y$. Find $y'$ in $x$ alone.

*Answer:* Square: $x^2(1+y)=y^2(1+x)$: $(x-y)(x+y+xy)=0$. So $y=-\frac x{1+x}$.

$y'=\mathbf{-\frac1{(1+x)^2}}$.

</details>

🎯 **More of this kind:** [B9](./02-solved-numericals.md#b9--mixed-equation) · [P10](./03-practice.md#p10--circle) · [P22](./03-practice.md#p22--cube-curve) · [P36](./03-practice.md#p36--root-of-a-root) · [M5](./02-solved-numericals.md#m5--sine-and-cosine-mixed) · [M6](./02-solved-numericals.md#m6--endless-root)

---

<a id="l9"></a>
## 9. Variable below and above: the logarithm

![9. Variable below and above: the logarithm](./assets/learn/l9.webp)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

$x^3$: variable below. $3^x$: variable above. $x^x$: **both** move. No rule fits. The logarithm brings the exponent down to the ground, and then it is a simple product.


**🤔 Think**

1. $y=u^v$: $\ln y=v\ln u$.
2. Differentiate: $\frac{y'}y=v'\ln u+v\cdot\frac{u'}u$.
3. Multiply by $y$.
4. Long products: $\ln$ makes a sum. $\frac{y'}y$ is then a sum of simple fractions.
5. A **sum** $x^y+y^x=2$: no logarithm of the whole. Each term for itself: call them $u$ and $v$.

**⭐ Result**

$$\boxed{(u^v)'=u^v\left(v'\ln u+v\thinspace \frac{u'}u\right)\qquad(x^x)'=x^x(1+\ln x)}$$

**🔍 Test it**

$x^x$ at $x=1$: slope $1$. Numbers: $1.01^{1.01}=1.0101$, quotient $1.01$. Correct.

**⚠️ A common wrong idea**

"$(x^x)'=x\cdot x^{x-1}$." The power rule needs a fixed exponent. It gives only one half of the truth, $a^x\ln a$ the other: the correct result is the **sum** of both.

</details>

### ✏️ Now you

![Now you: lesson 9](./assets/learn/l9-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 9](./assets/learn/l9-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Check this: which two parts has $(u^v)'$?

*Answer:* $u^vv'\ln u$ (as if $u$ were fixed) and $vu^{v-1}u'$ (as if $v$ were fixed).

**Step 1 (easy).** Differentiate $x^{\ln x}$.

*Answer:* $\ln y=(\ln x)^2$: $\mathbf{x^{\ln x}\cdot\frac{2\ln x}x}$.

**Step 2 (medium).** Differentiate $y=\frac{(x+1)^3\sqrt{x+2}}{(x+3)^2}$ at $x=0$ (first $\frac{y'}y$).

*Answer:* $\frac3{x+1}+\frac1{2(x+2)}-\frac2{x+3}$: $3+\frac14-\frac23=\frac{31}{12}$. $y(0)=\frac{\sqrt2}9$.

$y'(0)=\mathbf{\frac{31\sqrt2}{108}}$.

**Step 3 (hard).** Differentiate $x^{x^x}$ at $x=1$.

*Answer:* $\ln y=x^x\ln x$: $\frac{y'}y=x^x(1+\ln x)\ln x+\frac{x^x}x$. At $1$: $0+1$: $\mathbf1$.

</details>

🎯 **More of this kind:** [B10](./02-solved-numericals.md#b10--variable-in-the-exponent) · [P11](./03-practice.md#p11--tower) · [P23](./03-practice.md#p23--long-product) · [P37](./03-practice.md#p37--endless-tower) · [M7](./02-solved-numericals.md#m7--powers-on-both-sides) · [A9](./02-solved-numericals.md#a9--sum-of-powers)

---

<a id="l10"></a>
## 10. Two hands of a clock: parameter

![10. Two hands of a clock: parameter](./assets/learn/l10.webp)

🎬 **Moving picture.** A wheel rolls. The red point draws a cycloid, the green line is its tangent.

![Moving picture: cycloid](./assets/anim/cycloid.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

A fly walks on a table. You know at each time $t$ how far right ($x$) and how far up ($y$) it is. Speed up divided by speed right: that is the slope of its path.


**🤔 Think**

1. $\frac{dy}{dx}=\frac{\dot y}{\dot x}$, where the dot means: differentiated by $t$.
2. The result is again a function of $t$. So for the second derivative: differentiate by $t$ **and divide by** $\dot x$ again.
3. The same idea: derivative of $u(x)$ with respect to $v(x)$: $\frac{u'}{v'}$.
4. Often half-angle formulas make it short: $\frac{\sin t}{1-\cos t}=\cot\frac t2$.

**⭐ Result**

$$\boxed{\frac{dy}{dx}=\frac{\dot y}{\dot x}\qquad\frac{d^2y}{dx^2}=\frac1{\dot x}\cdot\frac d{dt}\left(\frac{\dot y}{\dot x}\right)}$$

**🔍 Test it**

$x=t^2$, $y=t^4$: $\frac{4t^3}{2t}=2t^2$, second: $\frac{4t}{2t}=2$. Direct: $y=x^2$, $y'=2x$, $y''=2$. Correct.

**⚠️ A common wrong idea**

"$\frac{d^2y}{dx^2}=\frac{\ddot y}{\ddot x}$." Here: $\frac{12t^2}2=6t^2$, not $2$.

</details>

### ✏️ Now you

![Now you: lesson 10](./assets/learn/l10-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 10](./assets/learn/l10-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** When is the tangent of the path vertical?

*Answer:* When $\dot x=0$ and $\dot y\ne0$.

**Step 1 (easy).** $x=2t+1$, $y=t^3$. Find $\frac{dy}{dx}$ and $\frac{d^2y}{dx^2}$.

*Answer:* $\mathbf{\frac{3t^2}2}$; $\frac{3t}2=\mathbf{\frac{3t}2}$ (derivative by $t$ is $3t$, divided by $2$).

**Step 2 (medium).** Find the derivative of $\ln x$ with respect to $\sqrt x$ at $x=4$.

*Answer:* $\frac{1/x}{1/(2\sqrt x)}=\frac2{\sqrt x}=\mathbf1$.

**Step 3 (hard).** $x=a(\cos t+t\sin t)$, $y=a(\sin t-t\cos t)$. Find $\frac{d^2y}{dx^2}$ at $t=\frac\pi4$.

*Answer:* $\dot x=at\cos t$, $\dot y=at\sin t$: $y'=\tan t$. $y''=\frac{\sec^2t}{at\cos t}=\frac{\sec^3t}{at}$.

$\frac{2\sqrt2\cdot4}{a\pi}=\mathbf{\frac{8\sqrt2}{\pi a}}$.

</details>

🎯 **More of this kind:** [B11](./02-solved-numericals.md#b11--parabola-with-a-parameter) · [B12](./02-solved-numericals.md#b12--one-against-the-other) · [P12](./03-practice.md#p12--ellipse) · [P13](./03-practice.md#p13--against-a-square) · [P24](./03-practice.md#p24--roots-with-a-parameter) · [P38](./03-practice.md#p38--cube-of-the-arc) · [M8](./02-solved-numericals.md#m8--cycloid) · [A10](./02-solved-numericals.md#a10--circle-with-a-parameter)

---

<a id="l11"></a>
## 11. Again and again: higher derivatives

![11. Again and again: higher derivatives](./assets/learn/l11.webp)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

Place, speed, acceleration: each is the derivative of the one before. For $\sin x$ it goes in a circle: $\sin,\cos,-\sin,-\cos,\sin$. After four steps you are back.


**🤔 Think**

1. $y_2$: differentiate $y_1$. In implicit equations put the known $y_1$ in at the end.
2. "Show that …": differentiate once, **remove the root** (multiply, square), differentiate again, divide by the common factor.
3. Many derivatives: look for a pattern. $e^{ax}$: factor $a$ each time. $\sin$: phase $+\frac\pi2$ each time.
4. Fractions: first partial fractions, then $\frac1{x+a}$: signs alternate, $1\cdot2\cdot3\cdots$.
5. Product: like the binomial theorem, $(uv)''=u''v+2u'v'+uv''$. Useful if $u$ is a short polynomial.

**⭐ Result**

$$\boxed{(\sin ax)^{(n)}=a^n\sin\left(ax+\tfrac{n\pi}2\right)\qquad\left(\tfrac1{x+a}\right)^{(n)}=\frac{(-1)^nn!}{(x+a)^{n+1}}}$$

**🔍 Test it**

$y=\sin^{-1}x$: $(1-x^2)y_1^2=1$. Differentiate: $-2xy_1^2+2(1-x^2)y_1y_2=0$: $(1-x^2)y_2=xy_1$. At $0$: $y_2=0$. Correct: the curve has its turning point there.

**⚠️ A common wrong idea**

"$\frac{d^2y}{dx^2}=\left(\frac{dy}{dx}\right)^2$." For $y=x$: $0$, not $1$.

</details>

### ✏️ Now you

![Now you: lesson 11](./assets/learn/l11-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 11](./assets/learn/l11-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Which derivative of $x^5$ is the first that is $0$ everywhere?

*Answer:* The sixth. The fifth is $5!=120$.

**Step 1 (easy).** $y=e^{2x}$. Find $k$ with $y''-3y'+ky=0$.

*Answer:* $4-6+k=0$: $\mathbf2$.

**Step 2 (medium).** $y=\tan^{-1}x$. Show that $(1+x^2)y_2+2xy_1=0$.

*Answer:* $(1+x^2)y_1=1$. Differentiate: $2xy_1+(1+x^2)y_2=0$. **Done.**

**Step 3 (hard).** $y=(\sin^{-1}x)^2$. Find $(1-x^2)y_2-xy_1$.

*Answer:* $\sqrt{1-x^2}\thinspace y_1=2\sin^{-1}x$: $(1-x^2)y_1^2=4y$. Differentiate: $-2xy_1^2+2(1-x^2)y_1y_2=4y_1$.

Divide by $2y_1$: $\mathbf2$.

</details>

🎯 **More of this kind:** [B13](./02-solved-numericals.md#b13--a-differential-equation) · [P14](./03-practice.md#p14--twice) · [P25](./03-practice.md#p25--relation-of-derivatives) · [P29](./03-practice.md#p29--tenth-derivative) · [P42](./03-practice.md#p42--triple-zero) · [M10](./02-solved-numericals.md#m10--second-derivative-relation) · [A8](./02-solved-numericals.md#a8--implicit-twice) · [A12](./02-solved-numericals.md#a12--derivative-number-100)

---

<a id="l12"></a>
## 12. Joining two pieces

![12. Joining two pieces](./assets/learn/l12.webp)

🎬 **Moving picture.** First the right piece is moved until it meets, then turned until the slopes agree.

![Moving picture: joint](./assets/anim/joint.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

Two rails of a toy train. First push them together so that the ends **meet**. Then turn the second until it goes on in the **same direction**. Otherwise the train jumps, or derails at the corner.


**🤔 Think**

1. **Meet:** left value = right value at the joint. First equation.
2. **Direction:** left slope = right slope. Second equation.
3. Differentiate each piece with its own formula, then put the joint in. (Allowed, if $f$ is continuous there.)
4. Two joints: four equations.
5. For even functions one joint is enough: the other follows by symmetry.

**⭐ Result**

$$\boxed{f_1(a)=f_2(a)\qquad f_1'(a)=f_2'(a)}$$

**🔍 Test it**

$x^2$ and $2x-1$ at $1$: values $1$ and $1$, slopes $2$ and $2$. Correct: the line is the tangent.

**⚠️ A common wrong idea**

"Slopes equal, so differentiable." $x^2$ for $x\le1$ and $2x+5$ for $x\gt1$ have equal slopes, but a jump.

</details>

### ✏️ Now you

![Now you: lesson 12](./assets/learn/l12-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 12](./assets/learn/l12-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** How many constants can you find at one joint, if $f$ shall be differentiable?

*Answer:* Two: one from the values, one from the slopes.

**Step 1 (easy).** $f(x)=x^3$ for $x\le1$, $ax+b$ for $x\gt1$, differentiable. Find $a$ and $b$.

*Answer:* $a=3$, $a+b=1$: $\mathbf{a=3,\ b=-2}$.

**Step 2 (medium).** $f(x)=\sqrt{x}$ for $x\ge4$ and $ax^2+b$ for $x\lt4$, differentiable at $4$. Find $a$ and $b$.

*Answer:* $8a=\frac14$: $\mathbf{a=\frac1{32}}$. $\frac12+b=2$: $\mathbf{b=\frac32}$.

**Step 3 (hard).** $f(x)=\sin x$ for $x\le c$ and $f(x)=ax$ for $x\gt c$. Which condition must $c$ satisfy, so that $f$ is differentiable for some $a$?

*Answer:* $a=\cos c$, $ac=\sin c$: $\mathbf{\tan c=c}$ (for example $c=0$ or $c=4.49$).

</details>

🎯 **More of this kind:** [B14](./02-solved-numericals.md#b14--two-constants) · [P26](./03-practice.md#p26--logarithm-and-line) · [P39](./03-practice.md#p39--smooth-parabola) · [M11](./02-solved-numericals.md#m11--smooth-joint)

---

<a id="l13"></a>
## 13. Bars, brackets, the larger one

![13. Bars, brackets, the larger one](./assets/learn/l13.webp)

🎬 **Moving picture.** The part below the axis is folded up. Where the curve crossed, a corner appears. Where it only touched, none.

![Moving picture: folding](./assets/anim/folding.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

Fold a sheet of paper along the $x$-axis so that the lower part comes up: that is $|f(x)|$. Where the curve went **through** the axis, you get a sharp corner. Where it only touched, nothing happens.


**🤔 Think**

1. $|f|$: corner at each zero of $f$ with slope $\ne0$.
2. $g(x)|x-a|$: the slopes at $a$ are $-g(a)$ and $+g(a)$. Smooth only if $g(a)=0$.
3. Factor first: $|x^2-3x+2|=|x-1||x-2|$. Then test each zero with its $g(a)$.
4. $\max(f,g)$: draw both, follow the upper one. Corners where they cross.
5. $[f(x)]$: a break where $f$ **passes** a whole number. If $f$ only touches it from above, there is none.
6. $\cos|x|=\cos x$, smooth. $\sin|x|$: corner at $0$.

**⭐ Result**

$$\boxed{g(x)\thinspace |x-a|\text{ differentiable at }a\iff g(a)=0}$$

**🔍 Test it**

$x|x|$: $g(x)=x$, $g(0)=0$: smooth. $|x|$: $g=1$: corner. Correct.

**⚠️ A common wrong idea**

"Where bars are, there is a corner." $|x|^3$, $x|x|$, $|x^2|$ have none.

</details>

### ✏️ Now you

![Now you: lesson 13](./assets/learn/l13-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 13](./assets/learn/l13-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Where has $|x^2+1|$ a corner?

*Answer:* Nowhere. $x^2+1$ has no zeros.

**Step 1 (easy).** Where is $|x^2-9|$ not differentiable?

*Answer:* $\mathbf{\pm3}$.

**Step 2 (medium).** Where is $(x-2)|x^2-5x+6|$ not differentiable?

*Answer:* $|x-2||x-3|$. At $2$: factor $0$: smooth. At $3$: factor $1$: $\mathbf3$.

**Step 3 (hard).** At how many points is $\left||x|-1\right|+[\thinspace \sin x\thinspace ]$ not differentiable for $-2\lt x\lt2$?

*Answer:* First part: corners at $-1,0,1$. $[\sin x]$: $-1$ for $x\lt0$, $0$ for $0\le x\lt\frac\pi2$, value $1$ only at $\frac\pi2$, then $0$ again: breaks at $0$ and $\frac\pi2$.

$-1,0,1,\frac\pi2$: $\mathbf4$.

</details>

🎯 **More of this kind:** [P27](./03-practice.md#p27--the-smaller-one) · [P34](./03-practice.md#p34--greatest-and-bars) · [P40](./03-practice.md#p40--third-power-of-a-bar) · [M12](./02-solved-numericals.md#m12--the-larger-one) · [A3](./02-solved-numericals.md#a3--where-is-it-smooth) · [A6](./02-solved-numericals.md#a6--floor-of-a-square)

---

<a id="l14"></a>
## 14. Rolle and Lagrange

![14. Rolle and Lagrange](./assets/learn/l14.webp)

🎬 **Moving picture.** The tangent runs along the curve. At one place it is parallel to the chord.

![Moving picture: mean](./assets/anim/mean.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

$120$ km in $2$ hours. At some moment your speedometer showed exactly $60$. You cannot always be slower, and not always faster. This is the whole theorem.


**🤔 Think**

1. Conditions: no break on $[a,b]$, no corner in $(a,b)$.
2. **Lagrange:** somewhere the tangent is parallel to the chord.
3. **Rolle:** the special case of a horizontal chord: up again means turned down, so somewhere $f'=0$.
4. Between two zeros of $f$ lies a zero of $f'$. So $f$ has at most one zero more than $f'$.
5. Bounds: $f'\le5$ on $[0,2]$ and $f(0)=-3$: $f(2)\le-3+10$.
6. "Show that somewhere $f'(c)=\ldots$": build a helper $g$ with $g(a)=g(b)$.

**⭐ Result**

$$\boxed{f'(c)=\frac{f(b)-f(a)}{b-a}\quad\text{for at least one }c\in(a,b)}$$

**🔍 Test it**

$x^2$ on $[1,3]$: chord $\frac{9-1}2=4$, $2c=4$, $c=2$. Inside. Correct (for parabolas always the middle).

**⚠️ A common wrong idea**

"$f(a)=f(b)$, so $f'(c)=0$." $|x|$ on $[-1,1]$: no. The corner breaks the condition.

</details>

### ✏️ Now you

![Now you: lesson 14](./assets/learn/l14-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 14](./assets/learn/l14-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** A polynomial $f$ has $f'(x)\gt0$ everywhere. How many zeros can it have?

*Answer:* At most one. Two zeros would force $f'=0$ in between.

**Step 1 (easy).** Find $c$ of Rolle's theorem for $\sin x$ on $[0,\pi]$.

*Answer:* $\cos c=0$: $\mathbf{\frac\pi2}$.

**Step 2 (medium).** Find $c$ of Lagrange's theorem for $\ln x$ on $[1,e]$.

*Answer:* $\frac1c=\frac1{e-1}$: $\mathbf{c=e-1}$.

**Step 3 (hard).** How many real solutions has $3x^4-8x^3+6x^2-5=0$?

*Answer:* $f'=12x^3-24x^2+12x=12x(x-1)^2$: changes its sign only at $0$. $f(0)=-5$, falls before, rises after.

$\mathbf2$ solutions.

</details>

🎯 **More of this kind:** [P30](./03-practice.md#p30--rolles-place) · [P43](./03-practice.md#p43--at-most) · [M15](./02-solved-numericals.md#m15--parallel-to-the-chord) · [A13](./02-solved-numericals.md#a13--at-least-one) · [A14](./02-solved-numericals.md#a14--how-far-can-it-get)

---

<a id="l15"></a>
## 15. Rules that contain f and its slope

![15. Rules that contain f and its slope](./assets/learn/l15.webp)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

You know how a function behaves when you add inputs, and its slope at one single point. That is enough to know it everywhere: the rule carries the slope along.


**🤔 Think**

1. Write $f'(x)=\lim\frac{f(x+h)-f(x)}h$ and use the rule for $f(x+h)$.
2. Find $f(0)$ (put $x=y=0$). Then $\frac{f(h)}h$ or $\frac{f(h)-1}h$ is $f'(0)$ in the limit.
3. Now you have $f'(x)$. Go back: which function has this derivative? Fix the constant with $f(0)$.
4. $|f(x)-f(y)|\le(x-y)^2$: divide by $|x-y|$, let $y\to x$: slope $0$ everywhere, so $f$ is **constant**.
5. The rule may be differentiated directly, too: by $x$, with $y$ fixed.

**⭐ Result**

$$\boxed{f(x+y)=f(x)f(y):\ f'(x)=f'(0)f(x)\qquad f(x+y)=f(x)+f(y)+2xy:\ f'(x)=f'(0)+2x}$$

**🔍 Test it**

$f(x)=x^2+3x$: $f(x+y)=x^2+2xy+y^2+3x+3y=f(x)+f(y)+2xy$, $f'(0)=3$. Correct.

**⚠️ A common wrong idea**

Forgetting $f(0)$. From $f'(x)=2x+3$ alone follows only $x^2+3x+C$.

</details>

### ✏️ Now you

![Now you: lesson 15](./assets/learn/l15-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 15](./assets/learn/l15-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** $f(x+y)=f(x)f(y)$ and $f\ne0$. What is $f(0)$?

*Answer:* $f(0)=f(0)^2$, so $1$.

**Step 1 (easy).** $f(x+y)=f(x)+f(y)$, $f'(0)=7$. Find $f(3)$.

*Answer:* $f'(x)=7$, $f(0)=0$: $\mathbf{21}$.

**Step 2 (medium).** $f(x+y)=f(x)f(y)$, $f(5)=2$, $f'(0)=3$. Find $f'(5)$.

*Answer:* $f(5)\cdot f'(0)=\mathbf6$.

**Step 3 (hard).** $f\left(\frac{x+y}2\right)=\frac{f(x)+f(y)}2$ for all $x,y$, $f(0)=1$, $f'(0)=-1$. Find $f(2)$.

*Answer:* Differentiate by $x$ ($y$ fixed): $\frac12f'\left(\frac{x+y}2\right)=\frac12f'(x)$. $x=0$: $f'\left(\frac y2\right)=f'(0)=-1$ for all $y$.

$f(x)=1-x$: $f(2)=\mathbf{-1}$.

</details>

🎯 **More of this kind:** [A2](./02-solved-numericals.md#a2--a-rule-for-sums) · [A15](./02-solved-numericals.md#a15--a-comet-near-the-sun) · [P44](./03-practice.md#p44--exponential-rule) · [P45](./03-practice.md#p45--very-flat)

---

**Next:** [Concepts for revision →](./01-concepts.md) · [Solved Numericals →](./02-solved-numericals.md)
