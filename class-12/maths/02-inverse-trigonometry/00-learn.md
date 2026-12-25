# Inverse Trigonometric Functions — Learn It Step by Step

> **Start here if the chapter is new for you.** From "which angle has this sine?" to sums of a hundred angles that give exactly 45°.
> You need only: $\sin$, $\cos$, $\tan$ of the usual angles, the right triangle, and $\tan(A+B)$. Angles are in radians: $\pi=180^\circ$.
> Already know it? Use [Concepts](./01-concepts.md) for revision.

> 🖨️ **Print it in colour:** [learn.pdf](./assets/learn.pdf)

## 📑 Lessons

1. [Which angle has this sine?](#l1) 🎬
2. [Six functions, two families](#l2)
3. [Negative inputs](#l3)
4. [There and back: the zigzag](#l4) 🎬
5. [Partners that make 90°](#l5)
6. [One triangle, all functions](#l6) 🎬
7. [Adding two arctangents](#l7) 🎬
8. [Double angles, and what happens beyond x = 1](#l8) 🎬
9. [Simplify with the right substitution](#l9)
10. [Equations: solve, then test](#l10)
11. [Two sines, three angles, extreme values](#l11)
12. [Long sums that collapse](#l12) 🎬

**How to use it:** one or two lessons a day. Guess before you read on. Solve the three steps on paper, then open the answers.

![The road of this chapter](./assets/learn/l0.webp)

---

<a id="l1"></a>
## 1. Which angle has this sine?

![1. Which angle has this sine?](./assets/learn/l1.webp)

🎬 **Moving picture.** A point runs round the circle. Each height comes twice. The inverse sine answers only from the right half.

![Moving picture: wheel](./assets/anim/wheel.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

A ladder of $2$ m reaches $1$ m high. Which angle does it make? $\sin\theta=\frac12$, so $\theta=30^\circ$. This question "**which angle?**" is written $\sin^{-1}\frac12$.


**🤔 Think**

1. $\sin^{-1}x$ is an **angle**. The $x$ inside is a sine, a number from $-1$ to $1$.
2. But $150^\circ$ also has the sine $\frac12$, and $390^\circ$, and so on. A function may give only **one** answer.
3. So we agree: answers only from $-90^\circ$ to $90^\circ$. There each height occurs exactly once.
4. This agreed answer is the **principal value**.
5. In radians: $\sin^{-1}\frac12=\frac\pi6$.

**⭐ Result**

$$\boxed{\theta=\sin^{-1}x\iff\sin\theta=x\text{ and }-\tfrac\pi2\le\theta\le\tfrac\pi2}$$

**🔍 Test it**

$\sin^{-1}1$: which angle in the strip has the sine $1$? $\frac\pi2$. Correct, and $\sin^{-1}2$ does not exist.

**⚠️ A common wrong idea**

"$\sin^{-1}x=\frac1{\sin x}$." No. The $-1$ means the way back, as in $f^{-1}$. $\sin^{-1}\frac12=0.52$, but $\frac1{\sin\frac12}=2.09$.

</details>

### ✏️ Now you

![Now you: lesson 1](./assets/learn/l1-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 1](./assets/learn/l1-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Why not agree on "from $0^\circ$ to $180^\circ$" for the sine?

*Answer:* There every height comes twice, and negative heights never.

**Step 1 (easy).** Find $\sin^{-1}\frac{\sqrt3}2$ and $\tan^{-1}1$.

*Answer:* $\mathbf{\frac\pi3}$, $\mathbf{\frac\pi4}$.

**Step 2 (medium).** Find $\sin\left(2\sin^{-1}\frac12\right)$.

*Answer:* $\sin\frac\pi3=\mathbf{\frac{\sqrt3}2}$. (Not $2\cdot\frac12$.)

**Step 3 (hard).** Solve $\sin^{-1}x=2\sin^{-1}\frac35$.

*Answer:* $\sin^{-1}\frac35=36.9^\circ$, doubled $73.7^\circ$: inside the strip. $x=2\cdot\frac35\cdot\frac45=\mathbf{\frac{24}{25}}$.

</details>

🎯 **More of this kind:** [B1](./02-solved-numericals.md#b1--first-values) · [P1](./03-practice.md#p1--arccosine) · [P2](./03-practice.md#p2--three-at-once)

---

<a id="l2"></a>
## 2. Six functions, two families

![2. Six functions, two families](./assets/learn/l2.webp)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

Sine has its strip around $0$. Cosine cannot take the same strip: from $-90^\circ$ to $90^\circ$ it is never negative. So cosine takes $0^\circ$ to $180^\circ$. The others follow one of these two.


**🤔 Think**

1. **Around 0:** $\sin^{-1}$, $\tan^{-1}$, $\mathrm{cosec}^{-1}$: from $-\frac\pi2$ to $\frac\pi2$.
2. **From 0 to π:** $\cos^{-1}$, $\cot^{-1}$, $\sec^{-1}$.
3. Left out: $\tan$ has no value at $\pm\frac\pi2$, $\cot$ none at $0$ and $\pi$, $\sec$ none at $\frac\pi2$, $\mathrm{cosec}$ none at $0$.
4. Allowed inputs: $\sin^{-1},\cos^{-1}$: $[-1,1]$. $\tan^{-1},\cot^{-1}$: everything. $\sec^{-1},\mathrm{cosec}^{-1}$: $|x|\ge1$.
5. **Domain questions:** put the inside between $-1$ and $1$ and solve.

**⭐ Result**

$$\boxed{\sin^{-1}:\left[-\tfrac\pi2,\tfrac\pi2\right]\quad\cos^{-1}:[0,\pi]\quad\tan^{-1}:\left(-\tfrac\pi2,\tfrac\pi2\right)\quad\cot^{-1}:(0,\pi)}$$

**🔍 Test it**

$\cos^{-1}(-1)=\pi$. $\cos\pi=-1$ and $\pi$ lies in $[0,\pi]$. Correct.

**⚠️ A common wrong idea**

"$\sec^{-1}$ falls on the left side." No, it rises on both pieces: $\sec^{-1}(-2)=120^\circ$, $\sec^{-1}(-1)=180^\circ$. (The coaching notes show it wrong.)

</details>

### ✏️ Now you

![Now you: lesson 2](./assets/learn/l2-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 2](./assets/learn/l2-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** What is the range of $\sin^{-1}x+5$?

*Answer:* $\left[5-\frac\pi2,5+\frac\pi2\right]$: the whole strip shifted.

**Step 1 (easy).** Find the domain of $\cos^{-1}(2x+1)$.

*Answer:* $-1\le2x+1\le1$: $\mathbf{[-1,0]}$.

**Step 2 (medium).** Find the domain of $\sin^{-1}\frac{2}{x}$.

*Answer:* $\left|\frac2x\right|\le1$: $|x|\ge2$: $\mathbf{(-\infty,-2]\cup[2,\infty)}$.

**Step 3 (hard).** Find the domain of $\sin^{-1}\left(\log_2\frac{x^2}2\right)$.

*Answer:* $-1\le\log_2\frac{x^2}2\le1$: $\frac12\le\frac{x^2}2\le2$: $1\le x^2\le4$.

$\mathbf{[-2,-1]\cup[1,2]}$.

</details>

🎯 **More of this kind:** [B3](./02-solved-numericals.md#b3--less-common-ones) · [B4](./02-solved-numericals.md#b4--domain) · [P4](./03-practice.md#p4--allowed-inputs) · [P17](./03-practice.md#p17--quadratic-inside) · [P18](./03-practice.md#p18--range-of-a-multiple) · [P32](./03-practice.md#p32--range-of-a-quadratic) · [M1](./02-solved-numericals.md#m1--domain-of-a-quotient) · [A9](./02-solved-numericals.md#a9--range-of-a-sum)

---

<a id="l3"></a>
## 3. Negative inputs

![3. Negative inputs](./assets/learn/l3.webp)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

Turn the sine curve by half a turn about the origin: nothing changes. So $\sin^{-1}(-x)$ is simply the opposite angle. For cosine the angle **mirrors at $90^\circ$**: $60^\circ$ becomes $120^\circ$.


**🤔 Think**

1. $\sin(-\theta)=-\sin\theta$, and $-\theta$ stays in the strip around $0$: $\sin^{-1}(-x)=-\sin^{-1}x$.
2. $\cos(\pi-\theta)=-\cos\theta$, and $\pi-\theta$ stays in $[0,\pi]$: $\cos^{-1}(-x)=\pi-\cos^{-1}x$.
3. Family around $0$: minus in front. Family $0$ to $\pi$: take away from $\pi$.
4. So always: first the positive input, then correct.

**⭐ Result**

$$\boxed{\sin^{-1}(-x)=-\sin^{-1}x\qquad\cos^{-1}(-x)=\pi-\cos^{-1}x}$$

**🔍 Test it**

$\cos^{-1}\left(-\frac12\right)=\pi-\frac\pi3=120^\circ$, and $\cos120^\circ=-\frac12$. Correct.

**⚠️ A common wrong idea**

"$\cot^{-1}(-1)=-\frac\pi4$." Cotangent belongs to the second family: $\pi-\frac\pi4=\frac{3\pi}4$.

</details>

### ✏️ Now you

![Now you: lesson 3](./assets/learn/l3-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 3](./assets/learn/l3-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Which of the six functions can give a negative angle?

*Answer:* $\sin^{-1}$, $\tan^{-1}$, $\mathrm{cosec}^{-1}$.

**Step 1 (easy).** Find $\tan^{-1}(-\sqrt3)$ and $\cos^{-1}\left(-\frac{\sqrt3}2\right)$.

*Answer:* $\mathbf{-\frac\pi3}$, $\mathbf{\frac{5\pi}6}$.

**Step 2 (medium).** Find $\sin^{-1}\left(-\frac12\right)+2\cos^{-1}\left(-\frac12\right)$.

*Answer:* $-\frac\pi6+\frac{4\pi}3=\mathbf{\frac{7\pi}6}$.

**Step 3 (hard).** $\cos^{-1}x=\frac{2\pi}5$. Find $\cos^{-1}(-x)+\sin^{-1}(-x)$.

*Answer:* $\cos^{-1}(-x)=\frac{3\pi}5$. $\sin^{-1}x=\frac\pi2-\frac{2\pi}5=\frac\pi{10}$.

$\frac{3\pi}5-\frac\pi{10}=\mathbf{\frac\pi2}$ (of course: partners, lesson 5).

</details>

🎯 **More of this kind:** [B2](./02-solved-numericals.md#b2--negative-inputs) · [P3](./03-practice.md#p3--difference) · [P8](./03-practice.md#p8--opposite-numbers) · [P16](./03-practice.md#p16--inside-an-arcsine) · [A2](./02-solved-numericals.md#a2--which-are-true)

---

<a id="l4"></a>
## 4. There and back: the zigzag

![4. There and back: the zigzag](./assets/learn/l4.webp)

🎬 **Moving picture.** The angle grows and grows. The answer climbs up and down between −90° and 90°.

![Moving picture: saw](./assets/anim/saw.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

Take $150^\circ$, press $\sin$, press $\sin^{-1}$. The calculator shows $30^\circ$. It is not broken: it only knows the height $\frac12$, not where it came from.


**🤔 Think**

1. $\sin(\sin^{-1}x)=x$: **always** right. (From the number to the angle and back.)
2. $\sin^{-1}(\sin\theta)$: right only if $\theta$ lies in the strip. Otherwise find the angle in the strip with the same sine.
3. Between $90^\circ$ and $270^\circ$: $180^\circ-\theta$. Between $270^\circ$ and $450^\circ$: $\theta-360^\circ$.
4. Cosine: between $180^\circ$ and $360^\circ$: $360^\circ-\theta$. Tangent: subtract the nearest multiple of $180^\circ$.
5. Numbers without $\pi$ are **radians**: $5$ means $286^\circ$. Use $\pi=3.14$, $\frac{3\pi}2=4.71$, $2\pi=6.28$.

**⭐ Result**

$$\boxed{\sin^{-1}(\sin\theta)=\theta\text{ only in }\left[-\tfrac\pi2,\tfrac\pi2\right]\qquad\text{else }\pi-\theta,\ \theta-2\pi,\ \ldots}$$

**🔍 Test it**

$\sin^{-1}(\sin5)=5-2\pi=-1.28$. In the strip? Yes. Same sine as $5$? Yes, one full turn less. Correct.

**⚠️ A common wrong idea**

"Inverse and function cancel, so $\cos^{-1}(\cos5)=5$." But $5$ is larger than $\pi$. It cannot be an answer of $\cos^{-1}$.

</details>

### ✏️ Now you

![Now you: lesson 4](./assets/learn/l4-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 4](./assets/learn/l4-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** For which $\theta$ is $\cos^{-1}(\cos\theta)=-\theta$?

*Answer:* $-\pi\le\theta\le0$: then $-\theta$ lies in $[0,\pi]$ and has the same cosine.

**Step 1 (easy).** Find $\sin^{-1}(\sin120^\circ)$ and $\cos^{-1}(\cos300^\circ)$.

*Answer:* $\mathbf{60^\circ}$, $\mathbf{60^\circ}$.

**Step 2 (medium).** Find $\sin^{-1}(\sin7)$ and $\tan^{-1}(\tan2)$.

*Answer:* $7-2\pi=0.72$: $\mathbf{7-2\pi}$. $2-\pi=-1.14$: $\mathbf{2-\pi}$.

**Step 3 (hard).** Find $\sin^{-1}(\sin12)+\cos^{-1}(\cos12)$.

*Answer:* $4\pi=12.57$. $12-4\pi=-0.57$ in the strip: $12-4\pi$. Cosine: $4\pi-12=0.57$ in $[0,\pi]$.

Sum $\mathbf0$.

</details>

🎯 **More of this kind:** [B5](./02-solved-numericals.md#b5--back-into-the-range) · [B6](./02-solved-numericals.md#b6--three-times-outside) · [P5](./03-practice.md#p5--back-to-the-range) · [P6](./03-practice.md#p6--cosine-of-13π6) · [P19](./03-practice.md#p19--radians) · [P20](./03-practice.md#p20--tangent-of-4) · [M2](./02-solved-numericals.md#m2--radians-without-pi) · [M3](./02-solved-numericals.md#m3--mixed-inside) · [A1](./02-solved-numericals.md#a1--a-zigzag-equation) · [A6](./02-solved-numericals.md#a6--matching-values) · [P33](./03-practice.md#p33--number-of-solutions)

---

<a id="l5"></a>
## 5. Partners that make 90°

![5. Partners that make 90°](./assets/learn/l5.webp)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

In a right triangle the two acute angles add to $90^\circ$. The side that is opposite for one is adjacent for the other. So $\sin$ of one is $\cos$ of the other.


**🤔 Think**

1. Let $\sin\theta=x$. Then $\cos\left(\frac\pi2-\theta\right)=x$, and $\frac\pi2-\theta$ lies in $[0,\pi]$. So $\cos^{-1}x=\frac\pi2-\theta$.
2. That holds for **negative** $x$ too, no triangle needed.
3. The same for $\tan^{-1},\cot^{-1}$ and $\sec^{-1},\mathrm{cosec}^{-1}$.
4. $\tan^{-1}x+\tan^{-1}\frac1x$: $\frac\pi2$ for positive $x$. For negative $x$ both angles are negative: $-\frac\pi2$.
5. **Use:** an equation with $\sin^{-1}x$ and $\cos^{-1}x$ has only one unknown: $u=\sin^{-1}x$.

**⭐ Result**

$$\boxed{\sin^{-1}x+\cos^{-1}x=\frac\pi2\qquad\tan^{-1}x+\cot^{-1}x=\frac\pi2}$$

**🔍 Test it**

$x=-\frac12$: $-30^\circ+120^\circ=90^\circ$. Correct.

**⚠️ A common wrong idea**

"$\sec^{-1}x+\cos^{-1}x=\frac\pi2$." (It stands in the coaching notes.) The partner of $\sec$ is $\mathrm{cosec}$. And $\sec^{-1}x=\cos^{-1}\frac1x$.

</details>

### ✏️ Now you

![Now you: lesson 5](./assets/learn/l5-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 5](./assets/learn/l5-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Find $\sin^{-1}2+\cos^{-1}2$.

*Answer:* Not defined. The sum is $\frac\pi2$ only where both exist.

**Step 1 (easy).** $\sin^{-1}x=20^\circ$. Find $\cos^{-1}x$ and $\cos^{-1}(-x)$.

*Answer:* $\mathbf{70^\circ}$, $\mathbf{110^\circ}$.

**Step 2 (medium).** Solve $3\sin^{-1}x+\cos^{-1}x=\pi$.

*Answer:* $2u+\frac\pi2=\pi$: $u=\frac\pi4$: $x=\mathbf{\frac1{\sqrt2}}$.

**Step 3 (hard).** Find the largest and the smallest value of $\sin^{-1}x\cdot\cos^{-1}x$.

*Answer:* $u\left(\frac\pi2-u\right)$ for $-\frac\pi2\le u\le\frac\pi2$: a parabola open downwards, top at $u=\frac\pi4$: $\mathbf{\frac{\pi^2}{16}}$.

Ends: $u=\frac\pi2$: $0$; $u=-\frac\pi2$: $\mathbf{-\frac{\pi^2}2}$.

</details>

🎯 **More of this kind:** [B7](./02-solved-numericals.md#b7--partners) · [B15](./02-solved-numericals.md#b15--short-equation) · [P7](./03-practice.md#p7--the-other-partner) · [P13](./03-practice.md#p13--reciprocal) · [P21](./03-practice.md#p21--mixed-sum) · [P34](./03-practice.md#p34--inequality) · [M4](./02-solved-numericals.md#m4--ratio-of-sums) · [A4](./02-solved-numericals.md#a4--squares-of-angles) · [A5](./02-solved-numericals.md#a5--squares-and-a-sum) · [A10](./02-solved-numericals.md#a10--discriminant)

---

<a id="l6"></a>
## 6. One triangle, all functions

![6. One triangle, all functions](./assets/learn/l6.webp)

🎬 **Moving picture.** x grows. One triangle shows sine, cosine and tangent of the same angle.

![Moving picture: triangle](./assets/anim/triangle.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

$\cos^{-1}\frac45$ is an angle. Which? You need not know it. Draw a triangle with adjacent $4$ and hypotenuse $5$. Opposite is $3$. Now read off everything.


**🤔 Think**

1. Write the inner function as $\theta$. Draw the triangle, find the missing side with Pythagoras.
2. Read off the outer function.
3. With $x$: $\theta=\tan^{-1}x$: opposite $x$, adjacent $1$, hypotenuse $\sqrt{1+x^2}$.
4. Several in one another: from the **inside** outwards, one triangle for each.
5. Signs: the triangle shows positive lengths. For negative inputs think of the family (lesson 3).

**⭐ Result**

$$\boxed{\cos(\sin^{-1}x)=\sqrt{1-x^2}\qquad\sin(\tan^{-1}x)=\frac x{\sqrt{1+x^2}}\qquad\cos(\tan^{-1}x)=\frac1{\sqrt{1+x^2}}}$$

**🔍 Test it**

$x=1$: $\tan^{-1}1=45^\circ$, sine $\frac1{\sqrt2}$. Formula: $\frac1{\sqrt{1+1}}$. Correct.

**⚠️ A common wrong idea**

"$\sin^{-1}x=\cos^{-1}\sqrt{1-x^2}$ always." For $x=-\frac12$: left $-30^\circ$, right $+30^\circ$. Only for $x\ge0$.

</details>

### ✏️ Now you

![Now you: lesson 6](./assets/learn/l6-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 6](./assets/learn/l6-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Why has $\cos(\sin^{-1}x)$ no minus, even for negative $x$?

*Answer:* The angle lies between $-90^\circ$ and $90^\circ$. There the cosine is never negative.

**Step 1 (easy).** Find $\sin\left(\tan^{-1}\frac8{15}\right)$.

*Answer:* Hypotenuse $17$: $\mathbf{\frac8{17}}$.

**Step 2 (medium).** Find $\tan\left(\sin^{-1}\frac35-\cos^{-1}\frac{12}{13}\right)$.

*Answer:* $\frac34$ and $\frac5{12}$: $\frac{\frac34-\frac5{12}}{1+\frac{15}{48}}=\frac{1/3}{21/16}=\mathbf{\frac{16}{63}}$.

**Step 3 (hard).** Solve $\cos(\tan^{-1}x)=\sin\left(\cot^{-1}\frac34\right)$.

*Answer:* Right: opposite $4$, adjacent $3$: $\frac45$. Left: $\frac1{\sqrt{1+x^2}}=\frac45$: $1+x^2=\frac{25}{16}$: $x=\mathbf{\pm\frac34}$.

</details>

🎯 **More of this kind:** [B8](./02-solved-numericals.md#b8--with-a-triangle) · [B9](./02-solved-numericals.md#b9--sine-of-an-arctangent) · [P9](./03-practice.md#p9--small-triangle) · [P10](./03-practice.md#p10--cotangent) · [P11](./03-practice.md#p11--without-trigonometry) · [P22](./03-practice.md#p22--two-triangles) · [P28](./03-practice.md#p28--tangent-and-cosine) · [M5](./02-solved-numericals.md#m5--two-triangles) · [M6](./02-solved-numericals.md#m6--nested)

---

<a id="l7"></a>
## 7. Adding two arctangents

![7. Adding two arctangents](./assets/learn/l7.webp)

🎬 **Moving picture.** The second angle grows. As soon as the sum passes 90°, the formula shows 180° too little.

![Moving picture: sum](./assets/anim/sum.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

Two ramps with the slopes $\frac12$ and $\frac13$ are put one on the other. Which slope has the whole? $\tan(A+B)$ tells it. But the tangent repeats every $180^\circ$, so it can lose half a turn.


**🤔 Think**

1. $\tan(A+B)=\frac{x+y}{1-xy}$. So $A+B$ is **an** angle with this tangent, perhaps not the principal one.
2. If $A+B\lt90^\circ$: all well. That is the case for $xy\lt1$.
3. Slopes $2$ and $3$: both above $45^\circ$, so the sum is above $90^\circ$. The formula shows a negative angle: add $\pi$.
4. $xy=1$: exactly $90^\circ$, denominator $0$.
5. Both negative with $xy\gt1$: subtract $\pi$.
6. Difference: $\frac{x-y}{1+xy}$, no correction for $xy\gt-1$.

**⭐ Result**

$$\boxed{\tan^{-1}x+\tan^{-1}y=\tan^{-1}\frac{x+y}{1-xy}\quad(xy\lt1),\qquad+\pi\text{ if }xy\gt1,\ x,y\gt0}$$

**🔍 Test it**

$\tan^{-1}2=63.4^\circ$, $\tan^{-1}3=71.6^\circ$: sum $135^\circ$. Formula: $\tan^{-1}(-1)+180^\circ=135^\circ$. Correct.

**⚠️ A common wrong idea**

"$\tan^{-1}1+\tan^{-1}1=-\frac\pi2$" (coaching notes, wrong sign of the correction). $45^\circ+45^\circ=90^\circ$. Always estimate first.

</details>

### ✏️ Now you

![Now you: lesson 7](./assets/learn/l7-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 7](./assets/learn/l7-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Can $\tan^{-1}x+\tan^{-1}y$ be $\pi$?

*Answer:* No. Each is smaller than $\frac\pi2$.

**Step 1 (easy).** Find $\tan^{-1}\frac23+\tan^{-1}\frac15$.

*Answer:* $\frac{13/15}{13/15}=1$: $\mathbf{\frac\pi4}$.

**Step 2 (medium).** Find $\tan^{-1}5+\tan^{-1}\frac32$.

*Answer:* $xy=7.5\gt1$: $\pi+\tan^{-1}\frac{6.5}{-6.5}=\mathbf{\frac{3\pi}4}$.

**Step 3 (hard).** Find $\tan^{-1}\frac12+\tan^{-1}\frac15+\tan^{-1}\frac18$.

*Answer:* $\frac{7/10}{9/10}=\frac79$. $\frac{\frac79+\frac18}{1-\frac7{72}}=\frac{65/72}{65/72}=1$: $\mathbf{\frac\pi4}$.

</details>

🎯 **More of this kind:** [B11](./02-solved-numericals.md#b11--two-arctangents) · [B12](./02-solved-numericals.md#b12--with-correction) · [P12](./03-practice.md#p12--sum) · [P24](./03-practice.md#p24--four-fractions) · [P36](./03-practice.md#p36--machin) · [P37](./03-practice.md#p37--right-triangle) · [M7](./02-solved-numericals.md#m7--three-angles-make-180) · [M8](./02-solved-numericals.md#m8--fractions) · [P41](./03-practice.md#p41--integers)

---

<a id="l8"></a>
## 8. Double angles, and what happens beyond x = 1

![8. Double angles, and what happens beyond x = 1](./assets/learn/l8.webp)

🎬 **Moving picture.** 2x/(1+x²) grows only up to x = 1 and then falls. So the inverse sine turns round there.

![Moving picture: fold](./assets/anim/fold.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

$2\tan^{-1}x$ can grow up to $180^\circ$. But $\sin^{-1}(\ldots)$ ends at $90^\circ$. So the two can agree only as long as $2\tan^{-1}x\le90^\circ$: up to $x=1$.


**🤔 Think**

1. Put $x=\tan\theta$. Then $\frac{2x}{1+x^2}=\sin2\theta$, $\frac{1-x^2}{1+x^2}=\cos2\theta$, $\frac{2x}{1-x^2}=\tan2\theta$.
2. So each is "there and back" with the angle $2\theta$ (lesson 4).
3. $|x|\lt1$: $2\theta$ lies in the strip: all three give $2\tan^{-1}x$ (cosine only for $x\ge0$).
4. $x\gt1$: $2\theta$ between $90^\circ$ and $180^\circ$. Sine: $\pi-2\tan^{-1}x$. Tangent: $2\tan^{-1}x-\pi$. Cosine: still $2\tan^{-1}x$.
5. For cosine and any $x$: $2|\tan^{-1}x|$.

**⭐ Result**

$$\boxed{\sin^{-1}\frac{2x}{1+x^2}=\begin{cases}2\tan^{-1}x&|x|\le1\\\pi-2\tan^{-1}x&x\gt1\end{cases}}$$

**🔍 Test it**

$x=\sqrt3$: $\frac{2\sqrt3}4=\frac{\sqrt3}2$: $60^\circ$. Formula: $180^\circ-2\cdot60^\circ=60^\circ$. Correct.

**⚠️ A common wrong idea**

"The formula stands in the book, so it holds for all $x$." The small print "$|x|\le1$" is the question.

</details>

### ✏️ Now you

![Now you: lesson 8](./assets/learn/l8-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 8](./assets/learn/l8-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Why is $2\tan^{-1}x+\sin^{-1}\frac{2x}{1+x^2}$ constant for $x\ge1$?

*Answer:* The second is $\pi-2\tan^{-1}x$. Together $\pi$.

**Step 1 (easy).** Find $\tan\left(2\tan^{-1}\frac12\right)$.

*Answer:* $\frac{1}{1-\frac14}=\mathbf{\frac43}$.

**Step 2 (medium).** Find $\sin^{-1}\frac{2x}{1+x^2}$ for $x=2$ in terms of $\tan^{-1}2$.

*Answer:* $\mathbf{\pi-2\tan^{-1}2}$ ($=53.1^\circ=\sin^{-1}\frac45$).

**Step 3 (hard).** Solve $\sin^{-1}\frac{2x}{1+x^2}+\tan^{-1}\frac{2x}{1-x^2}=\frac{2\pi}3$ for $0\lt x\lt1$, and show that for $x\gt1$ there is no solution.

*Answer:* $4\tan^{-1}x=\frac{2\pi}3$: $x=\tan30^\circ=\mathbf{\frac1{\sqrt3}}$.

$x\gt1$: $(\pi-2\tan^{-1}x)+(2\tan^{-1}x-\pi)=0$. Never $\frac{2\pi}3$.

</details>

🎯 **More of this kind:** [B10](./02-solved-numericals.md#b10--double-angle) · [P23](./03-practice.md#p23--half-of-an-angle) · [P35](./03-practice.md#p35--chain) · [P38](./03-practice.md#p38--true-for-which-x) · [P39](./03-practice.md#p39--with-a-minus) · [A3](./02-solved-numericals.md#a3--the-same-angle) · [A11](./02-solved-numericals.md#a11--half-and-half) · [P26](./03-practice.md#p26--triple-angle)

---

<a id="l9"></a>
## 9. Simplify with the right substitution

![9. Simplify with the right substitution](./assets/learn/l9.webp)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

$\sqrt{1+x^2}$ cries for Pythagoras: a triangle with the sides $1$ and $x$. Call the angle $\theta$ and the root is gone. Then the outer inverse function eats the trigonometric one.


**🤔 Think**

1. $\sqrt{1-x^2}$: $x=\sin\theta$. $\sqrt{1+x^2}$: $x=\tan\theta$. $\sqrt{x^2-1}$: $x=\sec\theta$. $\sqrt{\frac{1-x}{1+x}}$: $x=\cos2\theta$.
2. Work until the inside is a single $\tan(\ldots)$ or $\sin(\ldots)$.
3. $1-\cos\theta=2\sin^2\frac\theta2$, $\ 1+\cos\theta=2\cos^2\frac\theta2$, $\ \sin\theta=2\sin\frac\theta2\cos\frac\theta2$.
4. $1\pm\sin\theta=\left(\cos\frac\theta2\pm\sin\frac\theta2\right)^2$. After the root: **bars**!
5. $\frac{\cos x-\sin x}{\cos x+\sin x}=\tan\left(\frac\pi4-x\right)$.
6. Last step: does the angle lie in the strip?

**⭐ Result**

$$\boxed{\tan^{-1}\frac{\sqrt{1+x^2}-1}x=\frac12\tan^{-1}x\qquad\tan^{-1}\frac{\cos x-\sin x}{\cos x+\sin x}=\frac\pi4-x}$$

**🔍 Test it**

First one, $x=1$: $\tan^{-1}(\sqrt2-1)=22.5^\circ$, half of $45^\circ$. Correct.

**⚠️ A common wrong idea**

"$\sqrt{1-\sin x}=\cos\frac x2-\sin\frac x2$." Only where this is positive. For $x$ above $90^\circ$ it is $\sin\frac x2-\cos\frac x2$.

</details>

### ✏️ Now you

![Now you: lesson 9](./assets/learn/l9-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 9](./assets/learn/l9-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Why may one put $x=\sin\theta$ in $\sqrt{1-x^2}$, does one lose values of $x$?

*Answer:* No. $|x|\le1$ is needed anyway, and $\sin\theta$ reaches all of these.

**Step 1 (easy).** Simplify $\sin^{-1}\left(2x\sqrt{1-x^2}\right)$ for small $x$.

*Answer:* $x=\sin\theta$: $\sin2\theta$: $\mathbf{2\sin^{-1}x}$ (for $|x|\le\frac1{\sqrt2}$).

**Step 2 (medium).** Simplify $\tan^{-1}\frac{\sin x}{1+\cos x}$ for $-\pi\lt x\lt\pi$.

*Answer:* $\frac{2\sin\frac x2\cos\frac x2}{2\cos^2\frac x2}=\tan\frac x2$: $\mathbf{\frac x2}$.

**Step 3 (hard).** Simplify $\tan^{-1}\frac{\sqrt{1+x}-\sqrt{1-x}}{\sqrt{1+x}+\sqrt{1-x}}$ for $0\lt x\le1$.

*Answer:* $x=\cos2\theta$ with $0\le\theta\lt\frac\pi4$: $\frac{\cos\theta-\sin\theta}{\cos\theta+\sin\theta}=\tan\left(\frac\pi4-\theta\right)$.

$\mathbf{\frac\pi4-\frac12\cos^{-1}x}$.

</details>

🎯 **More of this kind:** [B13](./02-solved-numericals.md#b13--simplify) · [B14](./02-solved-numericals.md#b14--half-angle) · [P14](./03-practice.md#p14--sine-and-cosine) · [P25](./03-practice.md#p25--root-with-a) · [M9](./02-solved-numericals.md#m9--square-roots) · [M10](./02-solved-numericals.md#m10--roots-of-sine)

---

<a id="l10"></a>
## 10. Equations: solve, then test

![10. Equations: solve, then test](./assets/learn/l10.webp)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

You take the tangent of both sides and solve. But $\tan45^\circ=\tan225^\circ=\tan(-135^\circ)$. So a solution may belong to the wrong angle. It must show its passport: **put it in**.


**🤔 Think**

1. Domain first.
2. One kind of function: partners (lesson 5), triangle (lesson 6), sums (lesson 7).
3. Take $\tan$, $\sin$ or $\cos$ of both sides, solve the ordinary equation.
4. Test each solution by **size**: is the left side positive? Above $90^\circ$?
5. With $\sin^{-1}x+\sin^{-1}2x=\ldots$: bring one to the other side before taking the sine.

**⭐ Result**

$$\boxed{\text{solutions of }\tan(\ldots)=\tan(\ldots)\ \text{ are only candidates}}$$

**🔍 Test it**

$\tan^{-1}2x+\tan^{-1}3x=\frac\pi4$ gives $x=\frac16$ and $x=-1$. For $x=-1$: $-63^\circ-72^\circ=-135^\circ$. Its tangent is $1$, too. But it is not $45^\circ$. Correct: only $\frac16$.

**⚠️ A common wrong idea**

"I calculated correctly, so both are solutions." The calculation was right, but the step to the tangent is a one-way street.

</details>

### ✏️ Now you

![Now you: lesson 10](./assets/learn/l10-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 10](./assets/learn/l10-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** When is no test needed?

*Answer:* If each step can be reversed, for example $\sin^{-1}x=\frac\pi6\iff x=\frac12$.

**Step 1 (easy).** Solve $\tan^{-1}\frac{1-x}{1+x}=\frac12\tan^{-1}x$ for $x\gt0$.

*Answer:* Left: $\frac\pi4-\tan^{-1}x$. So $\frac32\tan^{-1}x=\frac\pi4$: $\tan^{-1}x=\frac\pi6$: $x=\mathbf{\frac1{\sqrt3}}$.

**Step 2 (medium).** Solve $\tan^{-1}x+\tan^{-1}2x=\frac{3\pi}4$.

*Answer:* $\frac{3x}{1-2x^2}=-1$: $2x^2-3x-1=0$: $x=\frac{3\pm\sqrt{17}}4$. The sum is positive: $x=\mathbf{\frac{3+\sqrt{17}}4}$ ($60.7^\circ+74.3^\circ=135^\circ$).

**Step 3 (hard).** Solve $\sin^{-1}x+\sin^{-1}(1-x)=\cos^{-1}x$.

*Answer:* $\sin^{-1}(1-x)=\frac\pi2-2\sin^{-1}x$. Sine: $1-x=\cos(2\sin^{-1}x)=1-2x^2$: $x=0$ or $\frac12$.

Test: $x=0$: $0+\frac\pi2=\frac\pi2$ yes. $x=\frac12$: $\frac\pi6+\frac\pi6=\frac\pi3$ yes. **Both.**

</details>

🎯 **More of this kind:** [P15](./03-practice.md#p15--easy-equation) · [P27](./03-practice.md#p27--sum-45) · [P40](./03-practice.md#p40--product-equation) · [M11](./02-solved-numericals.md#m11--equation-with-a-false-solution) · [M12](./02-solved-numericals.md#m12--neighbours) · [A13](./02-solved-numericals.md#a13--three-false-friends)

---

<a id="l11"></a>
## 11. Two sines, three angles, extreme values

![11. Two sines, three angles, extreme values](./assets/learn/l11.webp)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

Three angles, each at most $90^\circ$, shall add to $270^\circ$. How? Only if each is $90^\circ$. Some questions look terrible and need only this thought.


**🤔 Think**

1. $\sin^{-1}x+\sin^{-1}y$: change to angles $A$, $B$ and use $\sin(A+B)$. Is $A+B$ above $90^\circ$? That is so if $x^2+y^2\gt1$ (both positive).
2. $\cos^{-1}x+\cos^{-1}y$: use $\cos(A+B)$. It lies in $[0,\pi]$ if $x+y\ge0$.
3. $A+B+C=\pi$: $\tan A+\tan B+\tan C=\tan A\tan B\tan C$, so $x+y+z=xyz$.
4. $A+B+C=\frac\pi2$: $xy+yz+zx=1$.
5. **Maximum idea:** $\sin^{-1}x+\sin^{-1}y+\sin^{-1}z=\frac{3\pi}2$ forces $x=y=z=1$. $\cos^{-1}$ three times $=3\pi$ forces $-1$.

**⭐ Result**

$$\boxed{\sum\tan^{-1}=\pi:\ x+y+z=xyz\qquad\sum\tan^{-1}=\tfrac\pi2:\ xy+yz+zx=1}$$

**🔍 Test it**

$1,2,3$: sum $6$, product $6$. And $45^\circ+63.4^\circ+71.6^\circ=180^\circ$. Correct.

**⚠️ A common wrong idea**

"$\sin^{-1}\frac45+\sin^{-1}\frac{12}{13}=\sin^{-1}\frac{56}{65}$." That is $59.5^\circ$, but $53.1^\circ+67.4^\circ=120.5^\circ$. It is $180^\circ-59.5^\circ$.

</details>

### ✏️ Now you

![Now you: lesson 11](./assets/learn/l11-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 11](./assets/learn/l11-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** $\sin^{-1}x+\sin^{-1}y=\pi$. What are $x$ and $y$?

*Answer:* Both $1$: each angle is at its maximum.

**Step 1 (easy).** $\cos^{-1}x+\cos^{-1}y=2\pi$. Find $x+y$.

*Answer:* Both $\pi$: $x=y=-1$: $\mathbf{-2}$.

**Step 2 (medium).** Find $\cos^{-1}\frac45+\cos^{-1}\frac{12}{13}$ as one arccosine.

*Answer:* $\frac45\cdot\frac{12}{13}-\frac35\cdot\frac5{13}=\frac{33}{65}$: $\mathbf{\cos^{-1}\frac{33}{65}}$.

**Step 3 (hard).** $x,y,z\gt0$ and $xy+yz+zx=1$. Find $\tan^{-1}x+\tan^{-1}y+\tan^{-1}z$.

*Answer:* $xy\lt1$, so $\tan^{-1}x+\tan^{-1}y=\tan^{-1}\frac{x+y}{1-xy}$. And $1-xy=z(x+y)$: it is $\tan^{-1}\frac1z$.

$\tan^{-1}\frac1z+\tan^{-1}z=\mathbf{\frac\pi2}$.

</details>

🎯 **More of this kind:** [P29](./03-practice.md#p29--above-90) · [P31](./03-practice.md#p31--two-roots) · [P42](./03-practice.md#p42--three-arccosines) · [M13](./02-solved-numericals.md#m13--two-arcsines) · [M14](./02-solved-numericals.md#m14--everything-at-its-maximum) · [A7](./02-solved-numericals.md#a7--sum-with-a-letter) · [A8](./02-solved-numericals.md#a8--difference-of-arccosines) · [A12](./02-solved-numericals.md#a12--side-of-a-triangle)

---

<a id="l12"></a>
## 12. Long sums that collapse

![12. Long sums that collapse](./assets/learn/l12.webp)

🎬 **Moving picture.** Thin angles are put one on another. Together they fill exactly 45°.

![Moving picture: stairs](./assets/anim/stairs.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

A staircase with endless many steps. If each step is written as (height of the next floor − height of this floor), only the **last and the first** floor count.


**🤔 Think**

1. $\tan^{-1}b-\tan^{-1}a=\tan^{-1}\frac{b-a}{1+ab}$. Read it from right to left.
2. Make the denominator $1+\ldots$ (multiply or divide above and below).
3. Split the rest into two factors $a\cdot b$ so that $b-a$ is the numerator.
4. Write the first two and the last term. Cancel.
5. To infinity: $\tan^{-1}N\to\frac\pi2$.

**⭐ Result**

$$\boxed{\sum_{n=1}^{\infty}\tan^{-1}\frac1{1+n+n^2}=\frac\pi2-\tan^{-1}1=\frac\pi4}$$

**🔍 Test it**

Two terms: $18.4^\circ+8.1^\circ=26.6^\circ$. Formula: $\tan^{-1}3-\tan^{-1}1=71.6^\circ-45^\circ=26.6^\circ$. Correct.

**⚠️ A common wrong idea**

"Endless many positive angles give an endless sum." The angles become small like $\frac1{n^2}$, fast enough.

</details>

### ✏️ Now you

![Now you: lesson 12](./assets/learn/l12-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 12](./assets/learn/l12-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** $\cot^{-1}7$ occurs in a sum. How do you write it?

*Answer:* $\tan^{-1}\frac17=\tan^{-1}\frac{3-2}{1+2\cdot3}=\tan^{-1}3-\tan^{-1}2$.

**Step 1 (easy).** Write $\tan^{-1}\frac1{13}$ as a difference.

*Answer:* $1+3\cdot4$: $\mathbf{\tan^{-1}4-\tan^{-1}3}$.

**Step 2 (medium).** Find $\sum_{n=1}^{\infty}\tan^{-1}\frac2{n^2}$. (Hint: $\frac{(n+1)-(n-1)}{1+(n+1)(n-1)}$.)

*Answer:* Term: $\tan^{-1}(n+1)-\tan^{-1}(n-1)$. Two at each end remain: $2\cdot\frac\pi2-\tan^{-1}1-\tan^{-1}0=\mathbf{\frac{3\pi}4}$.

**Step 3 (hard).** Find $\sum_{n=1}^{\infty}\tan^{-1}\frac{4}{4n^2+3}$.

*Answer:* Divide by $4$: $\frac1{n^2+\frac34}=\frac1{1+\left(n-\frac12\right)\left(n+\frac12\right)}$.

$\frac\pi2-\tan^{-1}\frac12=\mathbf{\tan^{-1}2}$.

</details>

🎯 **More of this kind:** [P30](./03-practice.md#p30--finite-telescope) · [P43](./03-practice.md#p43--powers-of-two) · [P44](./03-practice.md#p44--cotangent-series) · [P45](./03-practice.md#p45--half-as-wide) · [M15](./02-solved-numericals.md#m15--first-telescope) · [A14](./02-solved-numericals.md#a14--sum-with-squares) · [A15](./02-solved-numericals.md#a15--how-large-is-the-moon)

---

**Next:** [Concepts for revision →](./01-concepts.md) · [Solved Numericals →](./02-solved-numericals.md)
