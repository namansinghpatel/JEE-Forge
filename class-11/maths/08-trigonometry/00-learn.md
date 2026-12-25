# Trigonometry — Learn It Step by Step

> **Start here if the chapter is new for you.** From "a point runs round a circle" to equations, triangles and towers.
> You need only: Pythagoras, similar triangles, and coordinates $(x,y)$.
> Already know it? Use [Concepts](./01-concepts.md) for revision.

> 🖨️ **Print it in colour:** [learn.pdf](./assets/learn.pdf)

## 📑 Lessons

1. [An angle is a walk](#l1) 🎬
2. [Sine and cosine are coordinates](#l2) 🎬
3. [Unroll the circle: waves](#l3) 🎬
4. [Pythagoras in the circle](#l4)
5. [Mirrors and quarter turns](#l5) 🎬
6. [Adding angles](#l6) 🎬
7. [Twice the angle, half the angle](#l7)
8. [Sum into product, product into sum](#l8) 🎬
9. [Equations: at which moments?](#l9) 🎬
10. [Two waves make one](#l10) 🎬
11. [Triangles without a right angle](#l11) 🎬
12. [Towers, rivers, ships](#l12)
13. [When three angles make 180°](#l13)
14. [Long rows that collapse](#l14) 🎬

**How to use it:** one or two lessons a day. Guess before you read on. Solve the three steps on paper, then open the answers.

![The road of this chapter](./assets/learn/l0.webp)

---

<a id="l1"></a>
## 1. An angle is a walk

![1. An angle is a walk](./assets/learn/l1.webp)

🎬 **Moving picture.** The radius is bent onto the circle. One radius along the edge is one radian. Half a circle needs a little more than three.

![Moving picture: radian](./assets/anim/radian.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

Why $360$ degrees? Somebody chose it, long ago. A creature on another planet would choose another number. But there is an angle that everybody must find, because the circle brings it along.


**🤔 Think**

1. Walk along the edge of a circle, exactly as far as the radius is long. The angle you have made is $1$ **radian**.
2. It does not depend on the size: a circle twice as large has a radius and a way twice as long.
3. So: angle = way in radii: $\theta=\frac lr$.
4. The whole edge is $2\pi r$: that is $2\pi$ radii. So $360^\circ=2\pi$.
5. The sector is the same part of the disc: $\frac\theta{2\pi}\cdot\pi r^2=\frac12r^2\theta$.

**⭐ Result**

$$\boxed{180^\circ=\pi\qquad l=r\theta\qquad A=\tfrac12r^2\theta}$$

$1$ radian is about $57.3^\circ$.

**🔍 Test it**

$\theta=2\pi$: $l=2\pi r$, $A=\pi r^2$: the full circle. Correct.

**⚠️ A common wrong idea**

Putting degrees into $l=r\theta$. The formula **is** the definition of the radian. It holds only there.

</details>

### ✏️ Now you

![Now you: lesson 1](./assets/learn/l1-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 1](./assets/learn/l1-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Is $\sin2$ larger or smaller than $\sin2^\circ$?

*Answer:* Much larger. $2$ radians are about $115^\circ$: $\sin2=0.91$. But $\sin2^\circ=0.035$.

**Step 1 (easy).** Write $150^\circ$ in radians and $\frac{5\pi}4$ in degrees.

*Answer:* $\frac{150}{180}\pi=\mathbf{\frac{5\pi}6}$. $\frac54\cdot180^\circ=\mathbf{225^\circ}$.

**Step 2 (medium).** A sector has the radius $6$ cm and the perimeter $20$ cm. Find its angle and its area.

*Answer:* The arc: $20-12=8$ cm. $\theta=\frac86=\mathbf{\frac43}$ **rad**. $A=\frac12\cdot36\cdot\frac43=\mathbf{24}$ **cm²**.

**Step 3 (hard).** Find the angle between the hands of a clock at 4:20, in degrees and radians.

*Answer:* Minute hand: $20\cdot6^\circ=120^\circ$. Hour hand: $4\cdot30^\circ+20\cdot0.5^\circ=130^\circ$.

Difference $\mathbf{10^\circ}=\mathbf{\frac\pi{18}}$. The trap: the hour hand does not wait at the $4$.

</details>

🎯 **More of this kind:** [B1](./02-solved-numericals.md#b1--degrees-and-radians) · [B2](./02-solved-numericals.md#b2--arc-and-sector) · [P1](./03-practice.md#p1--radians) · [P2](./03-practice.md#p2--wheel) · [P44](./03-practice.md#p44--clock) · [P45](./03-practice.md#p45--distance-to-a-star)

---

<a id="l2"></a>
## 2. Sine and cosine are coordinates

![2. Sine and cosine are coordinates](./assets/learn/l2.webp)

🎬 **Moving picture.** The point runs round. Its height is the sine, its sideways position is the cosine.

![Moving picture: unit](./assets/anim/unit.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

In a right triangle there is no angle of $150^\circ$. But the calculator gives $\sin150^\circ=0.5$. Where does this number come from?


**🤔 Think**

1. Put a triangle with hypotenuse $1$ into a circle with radius $1$. The corner on the circle is the point $(\cos\theta,\sin\theta)$.
2. Now **forget** the triangle. Keep the point. It may run round as far as it likes.
3. So for every angle: $\cos\theta$ is the $x$, $\sin\theta$ is the $y$ of the point.
4. $\tan\theta=\frac{\sin\theta}{\cos\theta}=\frac yx$: the slope of the arm.
5. Signs need no rule: left means $x$ negative, below means $y$ negative.

**⭐ Result**

$$\boxed{\text{point at the angle }\theta=(\cos\theta,\ \sin\theta)}$$

Any angle: take the acute angle to the $x$-axis for the size, the quadrant for the sign.

**🔍 Test it**

$180^\circ$: the point $(-1,0)$: $\cos=-1$, $\sin=0$. No triangle, but a clear answer. Correct.

**⚠️ A common wrong idea**

"$\tan90^\circ$ is infinity." The arm is vertical and has **no** slope. From one side the values grow to $+\infty$, from the other to $-\infty$.

</details>

### ✏️ Now you

![Now you: lesson 2](./assets/learn/l2-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 2](./assets/learn/l2-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Why can $\sin\theta$ never be $1.2$?

*Answer:* The point stays on the circle with radius $1$. Its height cannot be more than $1$.

**Step 1 (easy).** Find $\cos210^\circ$ and $\tan315^\circ$.

*Answer:* $210^\circ$: left, $30^\circ$ from the axis: $\mathbf{-\frac{\sqrt3}2}$. $315^\circ$: right below, $45^\circ$: $\mathbf{-1}$.

**Step 2 (medium).** $\sin\theta=\frac35$ and the point lies on the left. Find $\cos\theta$ and $\tan\theta$.

*Answer:* $x=-\sqrt{1-\frac9{25}}=\mathbf{-\frac45}$. $\tan\theta=\frac{3/5}{-4/5}=\mathbf{-\frac34}$.

**Step 3 (hard).** Order without a calculator: $\sin1$, $\sin2$, $\sin3$, $\sin4$ (radians).

*Answer:* $1$: $57^\circ$. $2$: $115^\circ$, as high as $65^\circ$. $3$: $172^\circ$, as high as $8^\circ$. $4$: $229^\circ$: below.

$\mathbf{\sin4\lt\sin3\lt\sin1\lt\sin2}$.

</details>

🎯 **More of this kind:** [B3](./02-solved-numericals.md#b3--other-ratios) · [B4](./02-solved-numericals.md#b4--large-angles) · [P3](./03-practice.md#p3--third-quadrant) · [P4](./03-practice.md#p4--exact-value) · [P34](./03-practice.md#p34--which-are-true)

---

<a id="l3"></a>
## 3. Unroll the circle: waves

![3. Unroll the circle: waves](./assets/learn/l3.webp)

🎬 **Moving picture.** The height of the running point is drawn over the angle. The circle becomes a wave.

![Moving picture: wave](./assets/anim/wave.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

Tides, sound, alternating current, day length: always the same soft curve. It is only the height of a point that runs round a circle.


**🤔 Think**

1. Draw the height of the point over the angle: the sine curve.
2. After one round everything repeats: the **period** is $2\pi$.
3. Cosine is the same curve, a quarter round earlier.
4. The slope of the arm is the same after **half** a round: $\tan$ has the period $\pi$.
5. $\sin(kx)$: the point runs $k$ times as fast. So one round needs only $\frac{2\pi}k$.

**⭐ Result**

$$\boxed{\text{period of }\sin(kx):\ \frac{2\pi}{|k|}\qquad\tan(kx):\ \frac\pi{|k|}}$$

$y=A\sin(kx)+d$: between $d-|A|$ and $d+|A|$.

**🔍 Test it**

$\sin2x$ at $x=\pi$: $\sin2\pi=0$ and going up again, as at $0$. Period $\pi=\frac{2\pi}2$. Correct.

**⚠️ A common wrong idea**

"$\sin2x$ is twice as **high** as $\sin x$." The $2$ inside makes it twice as **fast**. It still ends at $\pm1$.

</details>

### ✏️ Now you

![Now you: lesson 3](./assets/learn/l3-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 3](./assets/learn/l3-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Why is the period of $\sin^2x$ only $\pi$?

*Answer:* Squaring turns the lower half up. Then the second half of the wave looks like the first.

**Step 1 (easy).** Find the period and the range of $3\sin4x+2$.

*Answer:* $\frac{2\pi}4=\mathbf{\frac\pi2}$. From $2-3$ to $2+3$: $\mathbf{[-1,5]}$.

**Step 2 (medium).** Find the period of $\sin2x+\cos3x$.

*Answer:* $\pi$ and $\frac{2\pi}3$. The first common multiple: $2\cdot\pi=3\cdot\frac{2\pi}3$: $\mathbf{2\pi}$.

**Step 3 (hard).** Find the range of $\sin^2x-4\sin x+1$.

*Answer:* Let $s=\sin x$: $(s-2)^2-3$ with $-1\le s\le1$. The vertex $s=2$ is **outside**: so only the ends count.

$s=1$: $-2$. $s=-1$: $6$. Range $\mathbf{[-2,6]}$.

</details>

🎯 **More of this kind:** [B14](./02-solved-numericals.md#b14--period) · [P24](./03-practice.md#p24--range-of-a-square)

---

<a id="l4"></a>
## 4. Pythagoras in the circle

![4. Pythagoras in the circle](./assets/learn/l4.webp)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

There are six functions and pages full of identities. Must you learn them all? No. There is only **one** idea: the point lies on the circle.


**🤔 Think**

1. The point $(\cos\theta,\sin\theta)$ has the distance $1$ from the centre: $\cos^2\theta+\sin^2\theta=1$.
2. Divide by $\cos^2\theta$: $1+\tan^2\theta=\sec^2\theta$.
3. Divide by $\sin^2\theta$: $\cot^2\theta+1=\mathrm{cosec}^2\theta$.
4. A difference of squares can be split: $(\sec\theta-\tan\theta)(\sec\theta+\tan\theta)=1$. So the brackets are reciprocals.
5. Higher powers: write them with $s^2+c^2=1$ and the product $sc$.

**⭐ Result**

$$\boxed{\sin^2\theta+\cos^2\theta=1}$$

$\sin^4\theta+\cos^4\theta=1-2s^2c^2\qquad\sin^6\theta+\cos^6\theta=1-3s^2c^2$

**🔍 Test it**

$45^\circ$: $\sin^4+\cos^4=\frac14+\frac14=\frac12$, and $1-2\cdot\frac12\cdot\frac12=\frac12$. Correct.

**⚠️ A common wrong idea**

"$\sin\theta+\cos\theta=1$." Only the **squares** give $1$. At $45^\circ$ the sum is $1.41$.

</details>

### ✏️ Now you

![Now you: lesson 4](./assets/learn/l4-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 4](./assets/learn/l4-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Where does $1-3s^2c^2$ come from?

*Answer:* $a^3+b^3=(a+b)^3-3ab(a+b)$ with $a=s^2$, $b=c^2$ and $a+b=1$.

**Step 1 (easy).** Simplify $\frac{\sin^2\theta}{1-\cos\theta}$.

*Answer:* $\frac{1-\cos^2\theta}{1-\cos\theta}=\mathbf{1+\cos\theta}$.

**Step 2 (medium).** $\sec\theta+\tan\theta=3$. Find $\sin\theta$.

*Answer:* The other bracket is $\frac13$. Add: $2\sec\theta=\frac{10}3$. Subtract: $2\tan\theta=\frac83$.

$\sin\theta=\frac{\tan\theta}{\sec\theta}=\frac{8}{10}=\mathbf{\frac45}$.

**Step 3 (hard).** $\sin\theta+\cos\theta=\frac12$. Find $\sin^3\theta+\cos^3\theta$.

*Answer:* Square: $1+2sc=\frac14$: $sc=-\frac38$.

$s^3+c^3=(s+c)^3-3sc(s+c)=\frac18+\frac9{16}=\mathbf{\frac{11}{16}}$.

</details>

🎯 **More of this kind:** [B6](./02-solved-numericals.md#b6--simplify) · [B7](./02-solved-numericals.md#b7--an-identity) · [M3](./02-solved-numericals.md#m3--secant-and-tangent) · [M15](./02-solved-numericals.md#m15--fourth-powers) · [P6](./03-practice.md#p6--simplify) · [P20](./03-practice.md#p20--sixth-powers)

---

<a id="l5"></a>
## 5. Mirrors and quarter turns

![5. Mirrors and quarter turns](./assets/learn/l5.webp)

🎬 **Moving picture.** The arm makes a quarter turn. The old width becomes the new height. So sine and cosine change places.

![Moving picture: turn](./assets/anim/turn.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

Twenty formulas like $\cos(270^\circ-\theta)=-\sin\theta$ fill a whole page. You can throw it away. Two movements are enough.


**🤔 Think**

1. **Half turn** or mirror: the triangle keeps its lying side. So $\sin$ stays $\sin$, only signs change.
2. **Quarter turn:** the lying side now stands. $(c,s)$ becomes $(-s,c)$. So $\sin$ and $\cos$ **change places**.
3. Write the angle as $n\cdot90^\circ\pm\theta$. Even $n$: keep. Odd $n$: change.
4. For the sign think of a small $\theta$: in which quadrant is the angle, and which sign has the **old** function there?

**⭐ Result**

$$\boxed{n\text{ even: same function}\qquad n\text{ odd: change}\qquad\text{sign: old function}}$$

$\sin(-\theta)=-\sin\theta$, $\cos(-\theta)=\cos\theta$.

**🔍 Test it**

$\cos(90^\circ+\theta)=-\sin\theta$. With $\theta=30^\circ$: $\cos120^\circ=-\frac12$. Correct.

**⚠️ A common wrong idea**

Taking the sign of the **new** function. $\cos(90^\circ+\theta)$: $\cos$ is negative in the second quadrant, so minus. ($\sin$ would be positive there.)

</details>

### ✏️ Now you

![Now you: lesson 5](./assets/learn/l5-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 5](./assets/learn/l5-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Why is $\sin(180^\circ-\theta)=\sin\theta$, seen in the circle?

*Answer:* The two points are mirror images in the $y$-axis. They have the same height.

**Step 1 (easy).** Write with $\theta$: $\sin(90^\circ+\theta)$, $\cos(180^\circ+\theta)$, $\tan(270^\circ-\theta)$.

*Answer:* $\mathbf{\cos\theta}$, $\mathbf{-\cos\theta}$, $\mathbf{\cot\theta}$ (third quadrant, $\tan$ positive, changed).

**Step 2 (medium).** Find $\sin(-1110^\circ)$.

*Answer:* $-\sin1110^\circ$. Take off $3\cdot360^\circ=1080^\circ$: $-\sin30^\circ=\mathbf{-\frac12}$.

**Step 3 (hard).** Find $\tan1^\circ\tan2^\circ\tan3^\circ\cdots\tan89^\circ$ and $\sin^25^\circ+\sin^210^\circ+\dots+\sin^290^\circ$.

*Answer:* Pairs: $\tan1^\circ\tan89^\circ=\tan1^\circ\cot1^\circ=1$. The middle $\tan45^\circ=1$. Product $\mathbf1$.

$\sin^25^\circ+\sin^285^\circ=1$: $8$ pairs ($5$ to $40$), plus $\sin^245^\circ=\frac12$, plus $\sin^290^\circ=1$: $\mathbf{9.5}$.

</details>

🎯 **More of this kind:** [B5](./02-solved-numericals.md#b5--allied-angles) · [P5](./03-practice.md#p5--negative-angle)

---

<a id="l6"></a>
## 6. Adding angles

![6. Adding angles](./assets/learn/l6.webp)

🎬 **Moving picture.** The triangle with angle B is turned by A. Its corner has the height sin A cos B + cos A sin B.

![Moving picture: addang](./assets/anim/addang.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

$\sin75^\circ$: is it $\sin45^\circ+\sin30^\circ=0.71+0.5=1.21$? Impossible, more than $1$! So how do two turns combine?


**🤔 Think**

1. First turn the arm by $A$. The point is $(\cos A,\sin A)$. Turned a quarter more it is $(-\sin A,\cos A)$.
2. Now go to $A+B$: walk $\cos B$ along the first direction, then $\sin B$ along the second, which is perpendicular to it.
3. Height: $\sin A\cos B+\cos A\sin B$. This is $\sin(A+B)$.
4. Width: $\cos A\cos B-\sin A\sin B$. This is $\cos(A+B)$.
5. For $A-B$ put $-B$: only the signs of $\sin B$ change. Divide both and you have $\tan$.

**⭐ Result**

$$\boxed{\begin{aligned}\sin(A+B)&=\sin A\cos B+\cos A\sin B\\\cos(A+B)&=\cos A\cos B-\sin A\sin B\end{aligned}}$$

$$\tan(A+B)=\frac{\tan A+\tan B}{1-\tan A\tan B}$$

**🔍 Test it**

$A=60^\circ$, $B=30^\circ$: $\frac{\sqrt3}2\cdot\frac{\sqrt3}2+\frac12\cdot\frac12=1=\sin90^\circ$. Correct.

**⚠️ A common wrong idea**

"$\sin(A+B)=\sin A+\sin B$." Sine is not a number that you multiply out. It is an instruction: "take the height".

</details>

### ✏️ Now you

![Now you: lesson 6](./assets/learn/l6-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 6](./assets/learn/l6-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Why does the cosine formula have a minus?

*Answer:* Turning further **up** moves the point to the **left**. The second piece takes width away.

**Step 1 (easy).** Find $\sin75^\circ$ exactly.

*Answer:* $\frac1{\sqrt2}\cdot\frac{\sqrt3}2+\frac1{\sqrt2}\cdot\frac12=\mathbf{\frac{\sqrt6+\sqrt2}4}$.

**Step 2 (medium).** $A$, $B$ acute, $\tan A=\frac12$, $\tan B=\frac13$. Find $A+B$.

*Answer:* $\frac{\frac12+\frac13}{1-\frac16}=1$: $\mathbf{45^\circ}$.

**Step 3 (hard).** Show that $A+B=45^\circ$ gives $(1+\tan A)(1+\tan B)=2$, and find $(1+\tan1^\circ)(1+\tan2^\circ)\cdots(1+\tan45^\circ)$.

*Answer:* $\tan A+\tan B=1-\tan A\tan B$. So $1+\tan A+\tan B+\tan A\tan B=2$.

Pairs $1+44$, $2+43$, …: $22$ pairs, and $1+\tan45^\circ=2$: $2^{22}\cdot2=\mathbf{2^{23}}$.

</details>

🎯 **More of this kind:** [B8](./02-solved-numericals.md#b8--fifteen-degrees) · [B10](./02-solved-numericals.md#b10--tangent-of-a-sum) · [M1](./02-solved-numericals.md#m1--compound-angle) · [P7](./03-practice.md#p7--difference) · [P8](./03-practice.md#p8--one-expression) · [P16](./03-practice.md#p16--tangent-of-a-difference) · [P17](./03-practice.md#p17--product-with-one)

---

<a id="l7"></a>
## 7. Twice the angle, half the angle

![7. Twice the angle, half the angle](./assets/learn/l7.webp)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

Nothing new to learn here. Put $B=A$ into the last lesson. But these little formulas remove squares and roots, and so they appear in half of all JEE problems.


**🤔 Think**

1. $B=A$: $\sin2A=2\sin A\cos A$ and $\cos2A=\cos^2A-\sin^2A$.
2. Use $s^2+c^2=1$: $\cos2A=2\cos^2A-1=1-2\sin^2A$. Three faces of one thing.
3. Read it backwards: $\cos^2A=\frac{1+\cos2A}2$: a **square** becomes a plain cosine.
4. $1+\cos\theta=2\cos^2\frac\theta2$ and $1-\cos\theta=2\sin^2\frac\theta2$: the $1$ disappears, a root can be taken.
5. $3A=2A+A$ gives the triple formulas.

**⭐ Result**

$$\boxed{\sin2\theta=2\sin\theta\cos\theta\qquad\cos2\theta=1-2\sin^2\theta=2\cos^2\theta-1}$$

$\sin3\theta=3s-4s^3$, $\cos3\theta=4c^3-3c$, $\tan2\theta=\frac{2t}{1-t^2}$

**🔍 Test it**

$\theta=30^\circ$: $\cos60^\circ=1-2\cdot\frac14=\frac12$. $\sin90^\circ=3\cdot\frac12-4\cdot\frac18=1$. Correct.

**⚠️ A common wrong idea**

"$\sqrt{1+\cos2x}=\sqrt2\cos x$." A root is never negative: $\sqrt2\thinspace|\cos x|$.

</details>

### ✏️ Now you

![Now you: lesson 7](./assets/learn/l7-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 7](./assets/learn/l7-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Which of the three forms of $\cos2x$ do you take in $\cos2x+3\sin x=2$?

*Answer:* The one with only $\sin$: $1-2\sin^2x$. Then the equation has one function: a quadratic.

**Step 1 (easy).** $\sin\theta=\frac35$, $\theta$ acute. Find $\sin2\theta$ and $\cos2\theta$.

*Answer:* $2\cdot\frac35\cdot\frac45=\mathbf{\frac{24}{25}}$. $1-2\cdot\frac9{25}=\mathbf{\frac7{25}}$.

**Step 2 (medium).** Find $\tan22.5^\circ$ exactly.

*Answer:* $\tan\frac\theta2=\frac{1-\cos\theta}{\sin\theta}$ with $45^\circ$: $\frac{1-\frac1{\sqrt2}}{\frac1{\sqrt2}}=\mathbf{\sqrt2-1}$.

**Step 3 (hard).** Find $\sin18^\circ$ exactly.

*Answer:* $\theta=18^\circ$: $2\theta=90^\circ-3\theta$, so $\sin2\theta=\cos3\theta$: $2sc=4c^3-3c$.

Divide by $c\ne0$: $2s=4(1-s^2)-3$: $4s^2+2s-1=0$. Positive root: $s=\mathbf{\frac{\sqrt5-1}4}$.

</details>

🎯 **More of this kind:** [B9](./02-solved-numericals.md#b9--double-angle) · [M6](./02-solved-numericals.md#m6--half-angle) · [P9](./03-practice.md#p9--double-sine) · [P10](./03-practice.md#p10--double-tangent) · [P18](./03-practice.md#p18--triple-angle) · [P30](./03-practice.md#p30--cotangent) · [A2](./02-solved-numericals.md#a2--eighteen-degrees)

---

<a id="l8"></a>
## 8. Sum into product, product into sum

![8. Sum into product, product into sum](./assets/learn/l8.webp)

🎬 **Moving picture.** Two waves with nearly equal speed are added. The sum is one fast wave whose height goes slowly up and down: a product.

![Moving picture: beat](./assets/anim/beat.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

Two guitar strings, slightly out of tune, sound together: you hear **one** tone that gets louder and softer. A sum of two sines has become a product. The ear knows the formula.


**🤔 Think**

1. Take $\sin(M+d)$ and $\sin(M-d)$: the same middle $M$, one $d$ above, one $d$ below.
2. Write both with lesson 6 and add: the parts with $\sin d$ cancel. Left: $2\sin M\cos d$.
3. Every two angles have a middle $M=\frac{C+D}2$ and a half distance $d=\frac{C-D}2$.
4. Why do it? A **product** is $0$ when a factor is $0$: good for equations. A **sum** is good for adding up long rows.

**⭐ Result**

$$\boxed{\sin C+\sin D=2\sin\frac{C+D}2\cos\frac{C-D}2}$$

$\sin C-\sin D=2\cos M\sin d$, $\quad\cos C+\cos D=2\cos M\cos d$, $\quad\cos C-\cos D=-2\sin M\sin d$

**🔍 Test it**

$C=D$: $2\sin C\cos0=2\sin C$. Correct.

**⚠️ A common wrong idea**

Forgetting the minus in $\cos C-\cos D$. Test: $C=90^\circ$, $D=0$ gives $0-1=-1$: it must be negative.

</details>

### ✏️ Now you

![Now you: lesson 8](./assets/learn/l8-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 8](./assets/learn/l8-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** In $\sin x+\sin3x+\sin5x$: which two do you join, and why?

*Answer:* The **outer** two. Their middle is $3x$, exactly the third term. Then $\sin3x$ can be taken out.

**Step 1 (easy).** Write as a product: $\sin5x+\sin3x$. Write as a sum: $2\cos4x\cos x$.

*Answer:* $\mathbf{2\sin4x\cos x}$. $\mathbf{\cos5x+\cos3x}$.

**Step 2 (medium).** Simplify $\frac{\sin x+\sin3x+\sin5x}{\cos x+\cos3x+\cos5x}$.

*Answer:* Outer ones: $\frac{2\sin3x\cos2x+\sin3x}{2\cos3x\cos2x+\cos3x}=\frac{\sin3x(2\cos2x+1)}{\cos3x(2\cos2x+1)}=\mathbf{\tan3x}$.

**Step 3 (hard).** Find $\frac1{\sin10^\circ}-\frac{\sqrt3}{\cos10^\circ}$.

*Answer:* $\frac{\cos10^\circ-\sqrt3\sin10^\circ}{\sin10^\circ\cos10^\circ}$. Above: $2(\frac12\cos10^\circ-\frac{\sqrt3}2\sin10^\circ)=2\sin(30^\circ-10^\circ)=2\sin20^\circ$.

Below: $\frac12\sin20^\circ$. Result $\mathbf4$.

</details>

🎯 **More of this kind:** [B11](./02-solved-numericals.md#b11--sum-into-product) · [M2](./02-solved-numericals.md#m2--known-sum) · [M5](./02-solved-numericals.md#m5--sum-of-three) · [P11](./03-practice.md#p11--product-to-sum) · [P19](./03-practice.md#p19--difference-of-cosines) · [P33](./03-practice.md#p33--cosec-and-sec)

---

<a id="l9"></a>
## 9. Equations: at which moments?

![9. Equations: at which moments?](./assets/learn/l9.webp)

🎬 **Moving picture.** The point runs round. Each time its height is one half, a solution lights up: twice in every round.

![Moving picture: solve](./assets/anim/solve.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

$\sin x=\frac12$: the calculator says $30^\circ$. But the point on the circle has the height $\frac12$ again and again, for ever. The calculator tells you only one moment.


**🤔 Think**

1. $\sin x=k$: a **horizontal** line cuts the circle twice: at $\alpha$ and $180^\circ-\alpha$.
2. $\cos x=k$: a **vertical** line cuts twice: at $\alpha$ and $-\alpha$.
3. $\tan x=k$: one straight arm through the centre: $\alpha$, and half a round later.
4. To each add full rounds $2n\pi$.
5. For harder equations: one function, one angle, everything to one side, **factorise**.

**⭐ Result**

$$\boxed{\begin{aligned}\sin x=\sin\alpha&:\ x=n\pi+(-1)^n\alpha\\\cos x=\cos\alpha&:\ x=2n\pi\pm\alpha\\\tan x=\tan\alpha&:\ x=n\pi+\alpha\end{aligned}}$$

**🔍 Test it**

$\sin x=\sin30^\circ$: $n=0$: $30^\circ$. $n=1$: $180^\circ-30^\circ=150^\circ$. Correct.

**⚠️ A common wrong idea**

Dividing by $\cos x$ in $\sin2x=\cos x$. You lose all solutions with $\cos x=0$. Take it **out** instead: $\cos x(2\sin x-1)=0$.

</details>

### ✏️ Now you

![Now you: lesson 9](./assets/learn/l9-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 9](./assets/learn/l9-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** You squared the equation to solve it. What must you do at the end?

*Answer:* Put every solution into the **first** equation. Squaring also lets in solutions of "left = minus right".

**Step 1 (easy).** Solve $\cos x=-\frac12$ for $0\le x\lt2\pi$.

*Answer:* Left side of the circle, $60^\circ$ from the axis: $\mathbf{\frac{2\pi}3}$, $\mathbf{\frac{4\pi}3}$.

**Step 2 (medium).** Solve $\sin2x=\cos x$ for $0\le x\lt2\pi$.

*Answer:* $\cos x(2\sin x-1)=0$. $\cos x=0$: $\mathbf{\frac\pi2,\frac{3\pi}2}$. $\sin x=\frac12$: $\mathbf{\frac\pi6,\frac{5\pi}6}$.

**Step 3 (hard).** How many solutions has $\cos2x+3\sin x=2$ in $[0,2\pi]$? How many has $\sin x=\frac x{10}$ for all real $x$?

*Answer:* $1-2s^2+3s=2$: $2s^2-3s+1=0$: $s=\frac12$ or $1$: $\frac\pi6,\frac{5\pi}6,\frac\pi2$: $\mathbf3$.

Draw the line $y=\frac x{10}$: it leaves the band at $x=10$. For $x\gt0$ it cuts the wave in $(0,\pi)$ once and in $(2\pi,3\pi)$ twice. With the mirror side and $0$: $3+3+1=\mathbf7$.

</details>

🎯 **More of this kind:** [B13](./02-solved-numericals.md#b13--simple-equation) · [M7](./02-solved-numericals.md#m7--quadratic-equation) · [M8](./02-solved-numericals.md#m8--do-not-divide) · [P13](./03-practice.md#p13--all-solutions) · [P14](./03-practice.md#p14--two-solutions) · [P21](./03-practice.md#p21--quadratic) · [P22](./03-practice.md#p22--sum-equation) · [P23](./03-practice.md#p23--equal-sines) · [P36](./03-practice.md#p36--number-of-solutions) · [A3](./02-solved-numericals.md#a3--number-of-solutions) · [A7](./02-solved-numericals.md#a7--matching-general-solutions) · [A8](./02-solved-numericals.md#a8--system-on-a-circle)

---

<a id="l10"></a>
## 10. Two waves make one

![10. Two waves make one](./assets/learn/l10.webp)

🎬 **Moving picture.** The arms 3 and 4 turn together, always at a right angle. Their sum is one arm of length 5. Its shadow is 3 cos x + 4 sin x.

![Moving picture: phasor](./assets/anim/phasor.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

How large can $3\cos x+4\sin x$ become? "$3+4=7$." But when the cosine is $1$ the sine is $0$. They are never large together.


**🤔 Think**

1. Draw an arm of length $3$ at the angle $x$, and an arm of length $4$ a quarter turn behind it. Their shadows on the $x$-axis are $3\cos x$ and $4\sin x$.
2. Both turn together, stiff, at $90^\circ$. So their sum is **one** arm of length $\sqrt{3^2+4^2}=5$.
3. The shadow of this arm is $5\cos(x-\phi)$: a single wave.
4. So the values go from $-5$ to $5$.

**⭐ Result**

$$\boxed{a\cos x+b\sin x=R\cos(x-\phi)\qquad R=\sqrt{a^2+b^2},\ \tan\phi=\frac ba}$$

($\phi$ in the quadrant of the point $(a,b)$.) $a\cos x+b\sin x=c$ has solutions only for $|c|\le R$.

**🔍 Test it**

$\cos x+\sin x$ at $45^\circ$: $\frac2{\sqrt2}=\sqrt2=\sqrt{1+1}$. Correct.

**⚠️ A common wrong idea**

Using it for $3\cos x+4\sin2x$. The angles must be **equal**. Otherwise the arms do not turn together.

</details>

### ✏️ Now you

![Now you: lesson 10](./assets/learn/l10-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 10](./assets/learn/l10-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** For which $x$ is $3\cos x+4\sin x$ largest?

*Answer:* When the arm of length $5$ points to the right: $x=\phi$, with $\tan\phi=\frac43$: about $53^\circ$.

**Step 1 (easy).** Find the greatest and least value of $5\sin x+12\cos x-3$.

*Answer:* $\pm13-3$: $\mathbf{10}$ and $\mathbf{-16}$.

**Step 2 (medium).** Solve $\sqrt3\cos x+\sin x=1$ for $0\le x\lt2\pi$.

*Answer:* $R=2$, $\phi=\frac\pi6$: $\cos\left(x-\frac\pi6\right)=\frac12$: $x-\frac\pi6=\pm\frac\pi3$.

$x=\mathbf{\frac\pi2}$ and $-\frac\pi6$, that is $\mathbf{\frac{11\pi}6}$.

**Step 3 (hard).** Find the range of $\cos^2x+6\sin x\cos x+3\sin^2x+2$.

*Answer:* Go to $2x$: $\frac{1+\cos2x}2+3\sin2x+\frac{3(1-\cos2x)}2+2=4-\cos2x+3\sin2x$.

$R=\sqrt{10}$: $\mathbf{[4-\sqrt{10},\ 4+\sqrt{10}]}$.

</details>

🎯 **More of this kind:** [B12](./02-solved-numericals.md#b12--greatest-value) · [M9](./02-solved-numericals.md#m9--linear-equation) · [M10](./02-solved-numericals.md#m10--range) · [P12](./03-practice.md#p12--largest-value) · [P41](./03-practice.md#p41--least-of-a-sum) · [P43](./03-practice.md#p43--parameter) · [A5](./02-solved-numericals.md#a5--extreme-of-a-fraction) · [A9](./02-solved-numericals.md#a9--when-has-it-a-solution) · [A15](./02-solved-numericals.md#a15--least-value-with-tangents)

---

<a id="l11"></a>
## 11. Triangles without a right angle

![11. Triangles without a right angle](./assets/learn/l11.webp)

🎬 **Moving picture.** The side a swings from the corner C like a door. Too short: no triangle. Longer: it meets the base twice. Longer than b: once.

![Moving picture: swing](./assets/anim/swing.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

A surveyor measures one side and two angles, and knows how far the island is, without a boat. No right angle in sight. How?


**🤔 Think**

1. Drop the height $h$ from $C$. Now there are two right triangles.
2. $h=b\sin A$ and also $h=a\sin B$. So $\frac a{\sin A}=\frac b{\sin B}$. The same with $c$.
3. Pythagoras on the right: $a^2=h^2+(c-b\cos A)^2$. Multiply out: $a^2=b^2+c^2-2bc\cos A$.
4. This is Pythagoras with a **correction**: at $90^\circ$ it is zero.
5. Area: $\frac12\cdot c\cdot h=\frac12bc\sin A$.

**⭐ Result**

$$\boxed{\frac a{\sin A}=\frac b{\sin B}=\frac c{\sin C}=2R\qquad a^2=b^2+c^2-2bc\cos A}$$

Area $=\frac12bc\sin A=\frac{abc}{4R}=rs$, with $s=\frac{a+b+c}2$.

**🔍 Test it**

$A=90^\circ$: $a^2=b^2+c^2$ and $\frac a1=2R$: the hypotenuse is the diameter. Correct.

**⚠️ A common wrong idea**

Two sides and an angle that is **not** between them, and only one answer. $\sin B=\frac12$ means $30^\circ$ **or** $150^\circ$. Check both.

</details>

### ✏️ Now you

![Now you: lesson 11](./assets/learn/l11-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 11](./assets/learn/l11-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Three sides are given. How do you see at once whether the largest angle is obtuse?

*Answer:* Compare the square of the longest side with the sum of the other squares. Larger: obtuse.

**Step 1 (easy).** $b=5$, $c=8$, $A=60^\circ$. Find $a$ and the area.

*Answer:* $a^2=25+64-40=49$: $a=\mathbf7$. Area $\frac12\cdot40\cdot\frac{\sqrt3}2=\mathbf{10\sqrt3}$.

**Step 2 (medium).** Sides $13$, $14$, $15$. Find the area, $r$ and $R$.

*Answer:* $s=21$: $\sqrt{21\cdot8\cdot7\cdot6}=\mathbf{84}$. $r=\frac{84}{21}=\mathbf4$. $R=\frac{13\cdot14\cdot15}{4\cdot84}=\mathbf{\frac{65}8}$.

**Step 3 (hard).** $A=30^\circ$, $b=8$. For which $a$ are there two triangles? Solve for $a=5$.

*Answer:* Height $b\sin A=4$. Two triangles for $\mathbf{4\lt a\lt8}$.

$25=64+c^2-8\sqrt3c$: $c^2-13.86c+39=0$: $c=6.93\pm3$: $\mathbf{9.93}$ or $\mathbf{3.93}$.

</details>

🎯 **More of this kind:** [M11](./02-solved-numericals.md#m11--sides-and-angles) · [M12](./02-solved-numericals.md#m12--two-triangles) · [P25](./03-practice.md#p25--cosine-rule) · [P26](./03-practice.md#p26--sine-rule) · [P27](./03-practice.md#p27--ratio-of-angles) · [P39](./03-practice.md#p39--expression-in-a-triangle) · [P40](./03-practice.md#p40--inradius) · [A10](./02-solved-numericals.md#a10--area-and-circumradius) · [A11](./02-solved-numericals.md#a11--which-triangle)

---

<a id="l12"></a>
## 12. Towers, rivers, ships

![12. Towers, rivers, ships](./assets/learn/l12.webp)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

You want to know how high a tower is, but a river is in between. You cannot reach its foot. Measure the angle, walk some metres, measure again. That is enough.


**🤔 Think**

1. Draw the picture. All angles start at the **horizontal**.
2. In each right triangle the height is $h$ and the ground is $h\cot\alpha$ (steep: short way).
3. From the two places: the ground differs by the way $d$ you walked: $h\cot\beta-h\cot\alpha=d$.
4. Solve for $h$.
5. Looking down (depression) from the top is the same angle as looking up from below: parallel horizontals.

**⭐ Result**

$$\boxed{\text{ground}=h\cot\theta\qquad h=\frac d{\cot\beta-\cot\alpha}}$$

**🔍 Test it**

$\alpha=45^\circ$, $\beta=30^\circ$, $d=10$: $h=\frac{10}{\sqrt3-1}=13.7$. Ground $13.7$ and $23.7$: the difference is $10$. Correct.

**⚠️ A common wrong idea**

Measuring the angle from the **vertical**, or forgetting the height of the eye. Add the eye height at the end.

</details>

### ✏️ Now you

![Now you: lesson 12](./assets/learn/l12-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 12](./assets/learn/l12-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** You walk towards a tower. Does the angle grow evenly?

*Answer:* No. Far away it hardly changes, near the tower it grows fast. That is why two far places give an inexact height.

**Step 1 (easy).** From $30$ m away the top of a tree is seen at $30^\circ$. The eye is at $1.6$ m. How high is the tree?

*Answer:* $30\tan30^\circ=17.3$. Plus $1.6$: $\mathbf{18.9}$ **m**.

**Step 2 (medium).** From a lighthouse of $60$ m two ships in line with it are seen at depressions of $60^\circ$ and $30^\circ$. How far apart are they?

*Answer:* $60\cot30^\circ-60\cot60^\circ=60\left(\sqrt3-\frac1{\sqrt3}\right)=\frac{120}{\sqrt3}=\mathbf{69.3}$ **m**.

**Step 3 (hard).** A tower stands north of $A$ (elevation $45^\circ$). $B$ is $40$ m east of $A$ and sees the top at $30^\circ$. Find the height.

*Answer:* Not in one plane! Grounds: $AF=h$, $BF=\sqrt3h$. On the ground there is a right angle at $A$: $3h^2=h^2+40^2$.

$h=\frac{40}{\sqrt2}=\mathbf{28.3}$ **m**.

</details>

🎯 **More of this kind:** [B15](./02-solved-numericals.md#b15--height-of-a-tower) · [M13](./02-solved-numericals.md#m13--two-angles-of-elevation) · [P15](./03-practice.md#p15--shadow) · [P28](./03-practice.md#p28--river) · [P29](./03-practice.md#p29--bearing) · [P42](./03-practice.md#p42--two-buildings) · [A12](./02-solved-numericals.md#a12--tower-on-a-hill)

---

<a id="l13"></a>
## 13. When three angles make 180°

![13. When three angles make 180°](./assets/learn/l13.webp)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

Choose any triangle. Add the three tangents. Multiply the three tangents. The same number! A strange miracle, or a simple reason?


**🤔 Think**

1. $A+B+C=180^\circ$ means: $A+B$ and $C$ are mirror angles.
2. So $\sin(A+B)=\sin C$, but $\cos(A+B)=-\cos C$ and $\tan(A+B)=-\tan C$.
3. Put lesson 6 in: $\frac{\tan A+\tan B}{1-\tan A\tan B}=-\tan C$.
4. Multiply out: $\tan A+\tan B+\tan C=\tan A\tan B\tan C$. No miracle.
5. Halves: $\frac{A+B}2=90^\circ-\frac C2$: so $\sin$ and $\cos$ change places.

**⭐ Result**

$$\boxed{\tan A+\tan B+\tan C=\tan A\tan B\tan C}$$

$\sin2A+\sin2B+\sin2C=4\sin A\sin B\sin C$

**🔍 Test it**

$60^\circ$ each: $3\sqrt3$ and $(\sqrt3)^3=3\sqrt3$. Correct. This test finds most wrong formulas in ten seconds.

**⚠️ A common wrong idea**

Using these for any three angles. For $10^\circ,20^\circ,30^\circ$ they are false. First check the sum.

</details>

### ✏️ Now you

![Now you: lesson 13](./assets/learn/l13-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 13](./assets/learn/l13-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** How many of the three cosines in a triangle can be negative?

*Answer:* At most one. Two obtuse angles would already be more than $180^\circ$.

**Step 1 (easy).** In a triangle $\tan A=1$, $\tan B=2$. Find $\tan C$.

*Answer:* $3+t=2t$: $t=\mathbf3$.

**Step 2 (medium).** Show the formula for $\sin2A+\sin2B+\sin2C$.

*Answer:* $2\sin(A+B)\cos(A-B)+2\sin C\cos C=2\sin C\bigl[\cos(A-B)+\cos C\bigr]$.

$\cos C=-\cos(A+B)$: the bracket is $\cos(A-B)-\cos(A+B)=2\sin A\sin B$. Together $\mathbf{4\sin A\sin B\sin C}$.

**Step 3 (hard).** In a triangle $\cos A+\cos B+\cos C=\frac32$. Which triangle is it?

*Answer:* $2\cos\frac{A+B}2\cos\frac{A-B}2+\cos C\le2\sin\frac C2+1-2\sin^2\frac C2$.

With $u=\sin\frac C2$: $\frac32-2\left(u-\frac12\right)^2$. The greatest value $\frac32$ needs $u=\frac12$ ($C=60^\circ$) and $A=B$: **equilateral**.

</details>

🎯 **More of this kind:** [M14](./02-solved-numericals.md#m14--tangent-sum-in-a-triangle) · [P37](./03-practice.md#p37--three-angles) · [A4](./02-solved-numericals.md#a4--statements-about-a-triangle)

---

<a id="l14"></a>
## 14. Long rows that collapse

![14. Long rows that collapse](./assets/learn/l14.webp)

🎬 **Moving picture.** cos 20° · cos 40° · cos 80°. Multiply by sin 20°: each step eats one factor.

![Moving picture: collapse](./assets/anim/collapse.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

$\cos20^\circ\cdot\cos40^\circ\cdot\cos80^\circ$. None of these is a nice number. But the product is exactly $\frac18$. In JEE such rows are always built to collapse. Find the one key.


**🤔 Think**

Look at how the angles go on:

1. **Doubling** ($\theta,2\theta,4\theta$, cosines multiplied): multiply by $\sin\theta$. $\sin\theta\cos\theta=\frac12\sin2\theta$ eats the factors one by one.
2. **Equal steps** (added): multiply by $2\sin\frac{\text{step}}2$. Each term becomes a difference, and the middle ones cancel.
3. **$\theta$, $60^\circ-\theta$, $60^\circ+\theta$** multiplied: gives the triple angle.
4. **Pairs** to $90^\circ$ or $180^\circ$: join them first.

**⭐ Result**

$$\boxed{\cos\theta\cos2\theta\cdots\cos2^{n-1}\theta=\frac{\sin2^n\theta}{2^n\sin\theta}}$$

$\sin\theta\sin(60^\circ-\theta)\sin(60^\circ+\theta)=\frac14\sin3\theta$ (with $\cos$: $\frac14\cos3\theta$)

**🔍 Test it**

$n=1$: $\frac{\sin2\theta}{2\sin\theta}=\cos\theta$. Correct.

**⚠️ A common wrong idea**

Calculating each value with decimals. In the exam there is no calculator, and the pattern takes three lines.

</details>

### ✏️ Now you

![Now you: lesson 14](./assets/learn/l14-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 14](./assets/learn/l14-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Why is the answer for $20^\circ,40^\circ,80^\circ$ so clean?

*Answer:* At the end stands $\frac{\sin160^\circ}{8\sin20^\circ}$, and $\sin160^\circ=\sin20^\circ$. The ugly number cancels itself.

**Step 1 (easy).** Find $\cos36^\circ\cos72^\circ$.

*Answer:* $\frac{\sin144^\circ}{4\sin36^\circ}=\mathbf{\frac14}$, because $144^\circ=180^\circ-36^\circ$.

**Step 2 (medium).** Find $\sin10^\circ\sin50^\circ\sin70^\circ$.

*Answer:* $\theta=10^\circ$: $60\mp10$: $\frac14\sin30^\circ=\mathbf{\frac18}$.

**Step 3 (hard).** Find $\cos\frac{2\pi}7+\cos\frac{4\pi}7+\cos\frac{6\pi}7$.

*Answer:* Equal steps $\frac{2\pi}7$: multiply by $2\sin\frac\pi7$:

$\left(\sin\frac{3\pi}7-\sin\frac\pi7\right)+\left(\sin\frac{5\pi}7-\sin\frac{3\pi}7\right)+\left(\sin\pi-\sin\frac{5\pi}7\right)=-\sin\frac\pi7$.

So the sum is $\mathbf{-\frac12}$.

</details>

🎯 **More of this kind:** [M4](./02-solved-numericals.md#m4--product-of-cosines) · [P31](./03-practice.md#p31--four-cosines) · [P32](./03-practice.md#p32--product-of-sines) · [P38](./03-practice.md#p38--sum-of-sines) · [A1](./02-solved-numericals.md#a1--sine-product) · [A6](./02-solved-numericals.md#a6--telescoping-tangent) · [A13](./02-solved-numericals.md#a13--cosines-in-a-row) · [A14](./02-solved-numericals.md#a14--power-sum)

---

**Next:** [Concepts for revision →](./01-concepts.md) · [Solved Numericals →](./02-solved-numericals.md)
