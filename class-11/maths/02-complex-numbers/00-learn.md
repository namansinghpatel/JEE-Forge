# Complex Numbers — Learn It Step by Step

> **Start here if the chapter is new for you.** From "what is the root of −1?" to turning, polygons and greatest distances.
> You need only: brackets, Pythagoras, coordinates, and $\sin$, $\cos$ of $30°$, $45°$, $60°$.
> Already know it? Use [Concepts](./01-concepts.md) for revision.

> 🖨️ **Print it in colour:** [learn.pdf](./assets/learn.pdf)

## 📑 Lessons

1. [The number i](#l1) 🎬
2. [Calculate as with brackets](#l2)
3. [The mirror image and the length](#l3)
4. [Numbers are points and arrows](#l4)
5. [Direction and length: the polar form](#l5)
6. [Multiplying is turning and stretching](#l6) 🎬
7. [Powers: turn again and again](#l7)
8. [Square roots without angles](#l8)
9. [Every quadratic has roots now](#l9)
10. [Omega: a third of a turn](#l10)
11. [The polygon of roots](#l11) 🎬
12. [Which curve is it?](#l12) 🎬
13. [Nearest and farthest](#l13) 🎬

**How to use it:** one or two lessons a day. Guess before you read on. Solve the three steps on paper, then open the answers.

![The road of this chapter](./assets/learn/l0.webp)

---

<a id="l1"></a>
## 1. The number i

![1. The number i](./assets/learn/l1.webp)

🎬 **Moving picture.** Multiplying by i turns the arrow by a quarter. After four turns it is back. So the powers of i repeat after four.

![Moving picture: turn](./assets/anim/turn.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

Multiply by $-1$: on the number line you turn round by $180°$. What turns only **half** as far, by $90°$? Do it twice, and you have $-1$. This thing is $i$. It leaves the line and points upwards.


**🤔 Think**

1. Twice a quarter turn is a half turn: $i\cdot i=-1$.
2. So $i^1=i$, $i^2=-1$, $i^3=-i$, $i^4=1$. Then all again.
3. For a large power: divide by $4$, only the **rest** counts.
4. $\frac1i=-i$: a quarter turn backwards.
5. Four powers in a row add to $0$: $i-1-i+1$.
6. $\sqrt{-9}=3i$. First pull out $i$, then calculate.

**⭐ Result**

$$\boxed{i^2=-1\qquad i^{4k+r}=i^r\qquad\frac1i=-i}$$

**🔍 Test it**

$(2i)^2=4i^2=-4$. So $x^2=-4$ now has the solutions $\pm2i$. Correct.

**⚠️ A common wrong idea**

"$\sqrt{-4}\cdot\sqrt{-9}=\sqrt{36}=6$." Really $2i\cdot3i=-6$. The rule $\sqrt a\sqrt b=\sqrt{ab}$ fails if both are negative.

</details>

### ✏️ Now you

![Now you: lesson 1](./assets/learn/l1-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 1](./assets/learn/l1-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Is $i$ greater or less than $0$?

*Answer:* Neither. It does not lie on the line. "Greater" has no meaning for complex numbers.

**Step 1 (easy).** Find $i^{35}$ and $i^{-7}$.

*Answer:* $35=32+3$: $\mathbf{-i}$. $-7=-8+1$: $\mathbf i$.

**Step 2 (medium).** Find $\left(\frac{1+i}{1-i}\right)^{50}$.

*Answer:* $\frac{(1+i)^2}2=i$. $i^{50}=i^2=\mathbf{-1}$.

**Step 3 (hard).** Find $i+2i^2+3i^3+\dots+100i^{100}$.

*Answer:* Groups of four: $(4k+1)i-(4k+2)-(4k+3)i+(4k+4)=2-2i$.

$25$ groups: $\mathbf{50-50i}$.

</details>

🎯 **More of this kind:** [B1](./02-solved-numericals.md#b1--powers-of-i) · [B6](./02-solved-numericals.md#b6--negative-under-the-root) · [M1](./02-solved-numericals.md#m1--a-large-power) · [M2](./02-solved-numericals.md#m2--smallest-exponent) · [P1](./03-practice.md#p1--two-powers) · [P10](./03-practice.md#p10--two-solutions) · [A2](./02-solved-numericals.md#a2--sum-of-a-power-chain) · [A14](./02-solved-numericals.md#a14--sum-of-a-series-with-i)

---

<a id="l2"></a>
## 2. Calculate as with brackets

![2. Calculate as with brackets](./assets/learn/l2.webp)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

$3+2i$: three steps right, two up. Calculate with $i$ as with a letter $x$. Only at the end replace $i^2$ by $-1$. Nothing else is new.


**🤔 Think**

1. **Add:** real to real, imaginary to imaginary.
2. **Multiply:** four products, then $i^2=-1$.
3. **Divide:** the $i$ must leave the denominator. Multiply above and below by the partner with the other sign: $(c+di)(c-di)=c^2+d^2$: real!
4. **Equal** means: real parts equal **and** imaginary parts equal. One complex equation = two real ones.
5. Real: imaginary part $0$. Purely imaginary: real part $0$.

**⭐ Result**

$$\boxed{\frac{a+bi}{c+di}=\frac{(a+bi)(c-di)}{c^2+d^2}}$$

**🔍 Test it**

$\frac{1}{1+i}=\frac{1-i}2$. Back: $\frac{(1-i)(1+i)}2=\frac22=1$. Correct.

**⚠️ A common wrong idea**

The imaginary part of $3-4i$ is $-4$, not $-4i$. It is a real number.

</details>

### ✏️ Now you

![Now you: lesson 2](./assets/learn/l2-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 2](./assets/learn/l2-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Why does $(c+di)(c-di)$ have a plus: $c^2+d^2$?

*Answer:* $c^2-(di)^2=c^2-d^2i^2=c^2+d^2$.

**Step 1 (easy).** Find $(3+2i)(1-4i)$ and $\frac{5}{2-i}$.

*Answer:* $3-12i+2i+8=\mathbf{11-10i}$. $\frac{5(2+i)}5=\mathbf{2+i}$.

**Step 2 (medium).** Find real $x$, $y$ with $(x+iy)(2-i)=7+i$.

*Answer:* $x+iy=\frac{(7+i)(2+i)}5=\frac{13+9i}5$: $x=\mathbf{2.6}$, $y=\mathbf{1.8}$.

**Step 3 (hard).** For which real $\theta$ is $\frac{3+2i\sin\theta}{1-2i\sin\theta}$ purely imaginary?

*Answer:* Times $1+2i\sin\theta$: real part $\frac{3-4\sin^2\theta}{1+4\sin^2\theta}=0$: $\sin\theta=\pm\frac{\sqrt3}2$: $\theta=\mathbf{n\pi\pm\frac\pi3}$.

</details>

🎯 **More of this kind:** [B2](./02-solved-numericals.md#b2--add-and-multiply) · [B3](./02-solved-numericals.md#b3--divide) · [B4](./02-solved-numericals.md#b4--equal-complex-numbers) · [M4](./02-solved-numericals.md#m4--purely-imaginary) · [P2](./03-practice.md#p2--square-of-a-difference) · [P3](./03-practice.md#p3--reciprocal) · [P4](./03-practice.md#p4--compare-parts) · [P6](./03-practice.md#p6--real-part) · [P19](./03-practice.md#p19--purely-real)

---

<a id="l3"></a>
## 3. The mirror image and the length

![3. The mirror image and the length](./assets/learn/l3.webp)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

Put a mirror on the real axis. $3+2i$ sees $3-2i$. This image is the **conjugate** $\bar z$. Multiply a number by its image, and the turn is cancelled: only the length squared remains.


**🤔 Think**

1. $\bar z=a-bi$. $z+\bar z=2a$, $z-\bar z=2bi$.
2. $z\bar z=a^2+b^2=|z|^2$. So $|z|=\sqrt{a^2+b^2}$: the distance from $0$.
3. The bar goes through everything: $\overline{zw}=\bar z\bar w$. Lengths multiply: $|zw|=|z||w|$.
4. $z$ is real if $z=\bar z$. Purely imaginary if $z=-\bar z$ ($z\ne0$).
5. $|z|=1$: then $\bar z=\frac1z$. A key for many problems.
6. In a long fraction never multiply out: take the lengths one by one.

**⭐ Result**

$$\boxed{z\bar z=|z|^2\qquad|zw|=|z||w|\qquad\frac1z=\frac{\bar z}{|z|^2}\qquad|z|=1:\ \bar z=\frac1z}$$

**🔍 Test it**

$z=3+4i$: $z\bar z=25=5^2$. Correct.

**⚠️ A common wrong idea**

"$|z|^2=z^2$" as with real numbers. $z^2=(3+4i)^2=-7+24i$, but $|z|^2=25$.

</details>

### ✏️ Now you

![Now you: lesson 3](./assets/learn/l3-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 3](./assets/learn/l3-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Why is $z+\frac1z$ real for each $z$ with $|z|=1$?

*Answer:* $\frac1z=\bar z$. And $z+\bar z=2a$ is real.

**Step 1 (easy).** Find $\left|\frac{(3+4i)(1-i)}{(5-12i)}\right|$.

*Answer:* $\frac{5\cdot\sqrt2}{13}=\mathbf{\frac{5\sqrt2}{13}}$.

**Step 2 (medium).** Solve $z+2\bar z=9-4i$.

*Answer:* $3x-iy=9-4i$: $z=\mathbf{3+4i}$.

**Step 3 (hard).** $|z|=1$, $z\ne-1$. Show that $\frac{z-1}{z+1}$ is purely imaginary.

*Answer:* Conjugate: $\frac{\frac1z-1}{\frac1z+1}=\frac{1-z}{1+z}=-\frac{z-1}{z+1}$: equal to its negative image: **purely imaginary** (or $0$ for $z=1$).

</details>

🎯 **More of this kind:** [B5](./02-solved-numericals.md#b5--modulus-and-conjugate) · [M5](./02-solved-numericals.md#m5--equation-with-conjugate) · [M6](./02-solved-numericals.md#m6--modulus-of-a-long-fraction) · [P5](./03-practice.md#p5--modulus) · [P9](./03-practice.md#p9--conjugate-of-a-product) · [P15](./03-practice.md#p15--real-sum) · [P20](./03-practice.md#p20--conjugate-equation) · [A4](./02-solved-numericals.md#a4--statements-about-modulus-one) · [A13](./02-solved-numericals.md#a13--real-or-not) · [P34](./03-practice.md#p34--which-are-true)

---

<a id="l4"></a>
## 4. Numbers are points and arrows

![4. Numbers are points and arrows](./assets/learn/l4.webp)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

$z=a+bi$ is the point $(a,b)$. It is also the arrow from $0$ to this point. Now you can **see** calculations: adding is walking one arrow after the other.


**🤔 Think**

1. $z+w$: put the arrows one behind the other: parallelogram.
2. $z-w$: the arrow **from** $w$ **to** $z$. So $|z-w|$ is the **distance** of the two points.
3. Midpoint $\frac{z+w}2$. Centre of a triangle $\frac{z_1+z_2+z_3}3$.
4. Parallelogram: both diagonals squared = twice the sum of the squares of the sides.

**⭐ Result**

$$\boxed{|z-w|=\text{distance}\qquad|z+w|^2+|z-w|^2=2|z|^2+2|w|^2}$$

**🔍 Test it**

$z=3$, $w=4i$: $|z-w|=5$: the triangle $3$, $4$, $5$. $25+25=2(9+16)$. Correct.

**⚠️ A common wrong idea**

"$|z+2i|$ is the distance from $2i$." It is $|z-(-2i)|$: the distance from $-2i$. Always write a **minus**.

</details>

### ✏️ Now you

![Now you: lesson 4](./assets/learn/l4-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 4](./assets/learn/l4-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** What does $|z_1+z_2|=|z_1|+|z_2|$ say about the two arrows?

*Answer:* They point in the same direction. Every detour is longer than the straight way.

**Step 1 (easy).** Find the distance between $2+3i$ and $-1-i$.

*Answer:* $|3+4i|=\mathbf5$.

**Step 2 (medium).** Three corners of a parallelogram ABCD: $A=1+i$, $B=4+2i$, $C=5+5i$. Find $D$.

*Answer:* $D=A+C-B=\mathbf{2+4i}$.

**Step 3 (hard).** $|z|=3$, $|w|=4$, $|z+w|=6$. Find $|z-w|$.

*Answer:* $2(9+16)-36=14$: $\mathbf{\sqrt{14}}$.

</details>

🎯 **More of this kind:** [B13](./02-solved-numericals.md#b13--distance) · [P44](./03-practice.md#p44--sum-of-squares)

---

<a id="l5"></a>
## 5. Direction and length: the polar form

![5. Direction and length: the polar form](./assets/learn/l5.webp)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

You can tell a friend: "$3$ steps east and $4$ north". Or: "$5$ steps in this direction". Both lead to the same place. The second way is the **polar form**: length $r$ and angle $\theta$.


**🤔 Think**

1. $r=|z|$, $a=r\cos\theta$, $b=r\sin\theta$.
2. Angle: $\theta$ from the positive axis, between $-\pi$ and $\pi$ ($\pi$ belongs to it).
3. First the small angle $\alpha=\tan^{-1}\left|\frac ba\right|$. Then **draw** and look at the quadrant: I $\alpha$, II $\pi-\alpha$, III $-(\pi-\alpha)$, IV $-\alpha$.
4. Euler's short way: $\cos\theta+i\sin\theta=e^{i\theta}$. It obeys the laws of powers: that is its use.

**⭐ Result**

$$\boxed{z=r(\cos\theta+i\sin\theta)=re^{i\theta}\qquad r=|z|,\ -\pi\lt\theta\le\pi}$$

**🔍 Test it**

$-1=e^{i\pi}$: length $1$, half a turn. $i=e^{i\pi/2}$. Correct.

**⚠️ A common wrong idea**

"$\arg z=\tan^{-1}\frac ba$" always. For $-1-i$ this gives $45°$. The point lies in quadrant III: $-135°$.

</details>

### ✏️ Now you

![Now you: lesson 5](./assets/learn/l5-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 5](./assets/learn/l5-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** What is the argument of $0$?

*Answer:* It has none. An arrow without length has no direction.

**Step 1 (easy).** Polar form of $1+i\sqrt3$ and of $-2i$.

*Answer:* $r=2$, $\theta=\frac\pi3$: $\mathbf{2e^{i\pi/3}}$. $\mathbf{2e^{-i\pi/2}}$.

**Step 2 (medium).** Polar form of $-\sqrt3+i$. And: write $4e^{-2\pi i/3}$ as $a+bi$.

*Answer:* $r=2$, $\alpha=30°$, quadrant II: $\mathbf{2e^{5\pi i/6}}$. $4\left(-\frac12-\frac{\sqrt3}2i\right)=\mathbf{-2-2\sqrt3i}$.

**Step 3 (hard).** Find modulus and argument of $1+\cos\theta+i\sin\theta$ for $0\lt\theta\lt\pi$.

*Answer:* $2\cos^2\frac\theta2+2i\sin\frac\theta2\cos\frac\theta2=2\cos\frac\theta2\left(\cos\frac\theta2+i\sin\frac\theta2\right)$.

Modulus $\mathbf{2\cos\frac\theta2}$, argument $\mathbf{\frac\theta2}$.

</details>

🎯 **More of this kind:** [B7](./02-solved-numericals.md#b7--four-arguments) · [B8](./02-solved-numericals.md#b8--polar-form) · [B9](./02-solved-numericals.md#b9--back-from-polar-form) · [P7](./03-practice.md#p7--argument-on-the-axis) · [P8](./03-practice.md#p8--second-quadrant)

---

<a id="l6"></a>
## 6. Multiplying is turning and stretching

![6. Multiplying is turning and stretching](./assets/learn/l6.webp)

🎬 **Moving picture.** The triangle is multiplied by a number of length 1.4 and angle 60°. It turns by 60° and grows 1.4 times.

![Moving picture: spin](./assets/anim/spin.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

$i$ turned by $90°$. The surprise: **every** complex number does this. Multiplying by $w$ turns by its angle and stretches by its length. The whole plane turns with it.


**🤔 Think**

1. $r_1e^{i\alpha}\cdot r_2e^{i\beta}=r_1r_2e^{i(\alpha+\beta)}$: lengths multiply, angles **add**.
2. Dividing: lengths divide, angles subtract.
3. Out of the limits $(-\pi,\pi]$? Add or subtract $2\pi$.
4. Turning about $0$ by $\alpha$: times $e^{i\alpha}$. About $z_0$: move $z_0$ to $0$, turn, move back.
5. Equilateral triangle: one side turned by $60°$. Square: by $90°$, that is times $i$.

**⭐ Result**

$$\boxed{z'-z_0=(z-z_0)e^{i\alpha}\qquad\arg(zw)=\arg z+\arg w\ (\pm2\pi)}$$

**🔍 Test it**

$(1+i)^2=2i$: length $\sqrt2^2=2$, angle $45°+45°=90°$. Correct.

**⚠️ A common wrong idea**

Turning about a point by simply multiplying. $3e^{i\pi/2}$ turns $3$ about **zero**. About $1$: $1+2i$.

</details>

### ✏️ Now you

![Now you: lesson 6](./assets/learn/l6-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 6](./assets/learn/l6-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** What does multiplying by $\bar w$ do, if $|w|=1$?

*Answer:* It turns back by the same angle. Therefore $w\bar w=1$.

**Step 1 (easy).** Turn $3+i$ by $90°$ anticlockwise about $0$.

*Answer:* $i(3+i)=\mathbf{-1+3i}$.

**Step 2 (medium).** Turn $5+3i$ by $90°$ anticlockwise about $2+i$.

*Answer:* $(3+2i)\cdot i=-2+3i$. Plus $2+i$: $\mathbf{4i}$.

**Step 3 (hard).** $z_1$, $z_2$, $z_3$ are the corners of an equilateral triangle, $z_1=0$. Show $z_2^2+z_3^2=z_2z_3$.

*Answer:* $z_3=z_2e^{\pm i\pi/3}$. Let $t=\frac{z_3}{z_2}$: $t=\frac12\pm\frac{\sqrt3}2i$ solves $t^2-t+1=0$.

Times $z_2^2$: $z_3^2-z_2z_3+z_2^2=0$. That is it.

</details>

🎯 **More of this kind:** [B10](./02-solved-numericals.md#b10--product-in-polar-form) · [M7](./02-solved-numericals.md#m7--argument-of-a-quotient) · [M15](./02-solved-numericals.md#m15--a-rotation) · [P29](./03-practice.md#p29--turn-by-sixty) · [P37](./03-practice.md#p37--third-corner) · [P41](./03-practice.md#p41--area) · [P45](./03-practice.md#p45--radio-waves) · [A1](./02-solved-numericals.md#a1--equilateral-triangle) · [A12](./02-solved-numericals.md#a12--square-on-a-side)

---

<a id="l7"></a>
## 7. Powers: turn again and again

![7. Powers: turn again and again](./assets/learn/l7.webp)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

$(1+i)^{20}$: twenty brackets? No. $1+i$ has the angle $45°$ and the length $\sqrt2$. Twenty times: angle $900°$, length $2^{10}$. Finished.


**🤔 Think**

1. $(re^{i\theta})^n=r^ne^{in\theta}$: de Moivre.
2. So for powers always go to the polar form first.
3. $900°=2\cdot360°+180°$: the same direction as $180°$.
4. Backwards it gives formulas for angles: expand $(\cos\theta+i\sin\theta)^3$ with brackets, compare real and imaginary parts.
5. Short cuts: $(1+i)^2=2i$, $(1-i)^2=-2i$.

**⭐ Result**

$$\boxed{(\cos\theta+i\sin\theta)^n=\cos n\theta+i\sin n\theta}$$

**🔍 Test it**

$n=2$: $\cos^2\theta-\sin^2\theta+2i\sin\theta\cos\theta$: the double angles. Correct.

**⚠️ A common wrong idea**

Using it for $\sin\theta+i\cos\theta$. This is **not** the polar form. First write it as $\cos(90°-\theta)+i\sin(90°-\theta)$.

</details>

### ✏️ Now you

![Now you: lesson 7](./assets/learn/l7-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 7](./assets/learn/l7-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** $|z|\lt1$. Where do $z,z^2,z^3,\ldots$ go?

*Answer:* They turn and get shorter: a spiral into $0$.

**Step 1 (easy).** Find $(1+i)^{20}$.

*Answer:* $(2i)^{10}=2^{10}i^{10}=\mathbf{-1024}$.

**Step 2 (medium).** Find $(\sqrt3-i)^9$.

*Answer:* $2^9e^{-9\pi i/6}=512e^{-3\pi i/2}=\mathbf{512i}$.

**Step 3 (hard).** Express $\cos4\theta$ with $\cos\theta$ only.

*Answer:* Real part of $(c+is)^4$: $c^4-6c^2s^2+s^4$. With $s^2=1-c^2$: $\mathbf{8c^4-8c^2+1}$.

</details>

🎯 **More of this kind:** [B15](./02-solved-numericals.md#b15--de-moivre) · [M13](./02-solved-numericals.md#m13--triple-angle) · [P14](./03-practice.md#p14--power-by-angle) · [P16](./03-practice.md#p16--eighth-power) · [P21](./03-practice.md#p21--argument-of-a-power) · [P27](./03-practice.md#p27--sine-of-three-angles) · [P28](./03-practice.md#p28--sixth-power) · [P35](./03-practice.md#p35--matching-values)

---

<a id="l8"></a>
## 8. Square roots without angles

![8. Square roots without angles](./assets/learn/l8.webp)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

$\sqrt{3+4i}$: the angle is not a nice one. But there is a way with three small equations. In half a minute you have it.


**🤔 Think**

Let $(x+iy)^2=a+bi$.

1. Real part: $x^2-y^2=a$.
2. Length: $x^2+y^2=\sqrt{a^2+b^2}$.
3. Add and subtract: $x^2$ and $y^2$.
4. Imaginary part $2xy=b$ tells the **signs**: $b\gt0$: same signs. $b\lt0$: different.
5. There are always two roots: $\pm$.

**⭐ Result**

$$\boxed{x^2=\frac{|z|+a}2\qquad y^2=\frac{|z|-a}2\qquad\text{sign from }2xy=b}$$

**🔍 Test it**

$3+4i$: $x^2=4$, $y^2=1$, same sign: $\pm(2+i)$. $(2+i)^2=3+4i$. Correct.

**⚠️ A common wrong idea**

Giving all four sign combinations. $(2-i)^2=3-4i$ is something else.

</details>

### ✏️ Now you

![Now you: lesson 8](./assets/learn/l8-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 8](./assets/learn/l8-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** With angles: where do the two square roots lie?

*Answer:* At **half** the angle, and exactly opposite to it. Length $\sqrt r$.

**Step 1 (easy).** Find $\sqrt{-5+12i}$.

*Answer:* $|z|=13$: $x^2=4$, $y^2=9$: $\mathbf{\pm(2+3i)}$.

**Step 2 (medium).** Find $\sqrt{8-6i}$ and $\sqrt i$.

*Answer:* $x^2=9$, $y^2=1$, different signs: $\mathbf{\pm(3-i)}$. $\mathbf{\pm\frac{1+i}{\sqrt2}}$.

**Step 3 (hard).** Solve $z^2-(3+i)z+(2+2i)=0$. Test first whether $2$ is a root.

*Answer:* $4-6-2i+2+2i=0$: yes, $z=\mathbf2$. The product of the roots is $2+2i$: the other is $\mathbf{1+i}$. Sum $3+i$. Correct.

</details>

🎯 **More of this kind:** [M3](./02-solved-numericals.md#m3--square-root) · [P17](./03-practice.md#p17--square-root-again) · [P18](./03-practice.md#p18--square-roots-of-i)

---

<a id="l9"></a>
## 9. Every quadratic has roots now

![9. Every quadratic has roots now](./assets/learn/l9.webp)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

$x^2+2x+5$: the parabola floats above the axis. It never touches it. The two roots have not disappeared. They stand beside the line, one above and one below, like image and mirror image.


**🤔 Think**

1. Formula as before. $D\lt0$: $\sqrt D=i\sqrt{|D|}$.
2. **Real** coefficients: the roots are conjugate: $p\pm qi$. So one root gives you the other for free.
3. Sum $2p$, product $p^2+q^2$: this builds the equation.
4. A cubic with real coefficients: one real root at least, the others may be a pair.
5. With **complex** coefficients the pair rule does not hold.

**⭐ Result**

$$\boxed{\text{real coefficients: }p+qi\text{ is a root}\Rightarrow p-qi\text{, too}\qquad x^2-2px+p^2+q^2=0}$$

**🔍 Test it**

$x^2+2x+5=0$: $x=-1\pm2i$. Sum $-2$, product $1+4=5$. Correct.

**⚠️ A common wrong idea**

Using the pair rule for $z^2=i$. The roots are $\pm\frac{1+i}{\sqrt2}$: opposite, not mirror images. The coefficient $i$ is not real.

</details>

### ✏️ Now you

![Now you: lesson 9](./assets/learn/l9-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 9](./assets/learn/l9-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Can a cubic with real coefficients have only non-real roots?

*Answer:* No. They come in pairs, and three is an odd number.

**Step 1 (easy).** Solve $x^2-4x+13=0$.

*Answer:* $(x-2)^2=-9$: $\mathbf{2\pm3i}$.

**Step 2 (medium).** $3-2i$ is a root of $x^2+bx+c=0$ with real $b$, $c$. Find them.

*Answer:* Sum $6$: $b=\mathbf{-6}$. Product $9+4$: $c=\mathbf{13}$.

**Step 3 (hard).** $1+i$ is a root of $x^3-5x^2+px+q=0$ ($p$, $q$ real). Find the other roots, $p$ and $q$.

*Answer:* $1-i$; sum $5$: third root $\mathbf3$. $(x^2-2x+2)(x-3)=x^3-5x^2+8x-6$: $p=\mathbf8$, $q=\mathbf{-6}$.

</details>

🎯 **More of this kind:** [B11](./02-solved-numericals.md#b11--a-quadratic-without-real-roots) · [M12](./02-solved-numericals.md#m12--one-complex-root-is-given) · [P11](./03-practice.md#p11--complete-the-square) · [P26](./03-practice.md#p26--given-root) · [P38](./03-practice.md#p38--real-coefficients)

---

<a id="l10"></a>
## 10. Omega: a third of a turn

![10. Omega: a third of a turn](./assets/learn/l10.webp)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

Which number, multiplied three times by itself, gives $1$? You say: $1$. But turn by $120°$, three times: also back at the start! And $240°$. So $1$ has **three** cube roots.


**🤔 Think**

1. $\omega=e^{2\pi i/3}=\frac{-1+i\sqrt3}2$, $\omega^2=\bar\omega$, $\omega^3=1$.
2. The three arrows point evenly in all directions: their sum is $0$: $1+\omega+\omega^2=0$.
3. Two of them can always be replaced: $1+\omega=-\omega^2$, $1+\omega^2=-\omega$.
4. Powers: divide by $3$, the rest counts.
5. $\omega$ solves $x^2+x+1=0$. And $x^3-1=(x-1)(x-\omega)(x-\omega^2)$.

**⭐ Result**

$$\boxed{1+\omega+\omega^2=0\qquad\omega^3=1\qquad\omega^2=\bar\omega}$$

**🔍 Test it**

$\omega^2+\omega+1$ with $\omega=\frac{-1+i\sqrt3}2$: real part $-\frac12-\frac12+1=0$, imaginary part cancels. Correct.

**⚠️ A common wrong idea**

"$1+\omega^n+\omega^{2n}=0$ always." If $n$ is divisible by $3$, it is $1+1+1=3$.

</details>

### ✏️ Now you

![Now you: lesson 10](./assets/learn/l10-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 10](./assets/learn/l10-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Where is $\omega$ hidden in $x^2-x+1=0$?

*Answer:* The roots are $-\omega$ and $-\omega^2$.

**Step 1 (easy).** Find $(1+\omega)^3$ and $\omega^{50}+\omega^{100}$.

*Answer:* $(-\omega^2)^3=\mathbf{-1}$. $\omega^2+\omega=\mathbf{-1}$.

**Step 2 (medium).** Find $(1-\omega+\omega^2)^5+(1+\omega-\omega^2)^5$.

*Answer:* $(-2\omega)^5+(-2\omega^2)^5=-32(\omega^2+\omega)=\mathbf{32}$.

**Step 3 (hard).** Factorise $a^3+b^3+c^3-3abc$ completely, and say when it is $0$ for real $a$, $b$, $c$.

*Answer:* $\mathbf{(a+b+c)(a+b\omega+c\omega^2)(a+b\omega^2+c\omega)}$.

The last two together are $a^2+b^2+c^2-ab-bc-ca$. So $0$ if $a+b+c=0$ **or** $a=b=c$.

</details>

🎯 **More of this kind:** [B12](./02-solved-numericals.md#b12--powers-of-omega) · [M8](./02-solved-numericals.md#m8--omega-in-brackets) · [P12](./03-practice.md#p12--omega-once) · [P22](./03-practice.md#p22--omega-fraction) · [A6](./02-solved-numericals.md#a6--cubic-with-omega)

---

<a id="l11"></a>
## 11. The polygon of roots

![11. The polygon of roots](./assets/learn/l11.webp)

🎬 **Moving picture.** The roots of z^n = 1 stand on the circle like the corners of a regular polygon. The number n grows.

![Moving picture: polygon](./assets/anim/polygon.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

What we did with three works with every number. $z^n=1$: cut the full turn into $n$ equal slices. The roots sit on the circle like the hours of a clock.


**🤔 Think**

1. $z^n=1$: angles $\frac{2\pi k}n$, length $1$: $n$ roots. First $\alpha=e^{2\pi i/n}$, the others are its powers.
2. Their sum is $0$ (balanced). So $\sum\cos\frac{2\pi k}n=0$.
3. $z^n=re^{i\theta}$: length $\sqrt[n]r$, first angle $\frac\theta n$, then steps of $\frac{2\pi}n$.
4. $z^n-1=(z-1)(z-\alpha)\cdots(z-\alpha^{n-1})$. Divide by $z-1$, put $z=1$: $(1-\alpha)(1-\alpha^2)\cdots(1-\alpha^{n-1})=n$.

**⭐ Result**

$$\boxed{z_k=\sqrt[n]r\thinspace e^{i(\theta+2\pi k)/n},\ k=0,\ldots,n-1\qquad\sum\alpha^k=0\qquad\prod_{k=1}^{n-1}(1-\alpha^k)=n}$$

**🔍 Test it**

$n=4$: $1,i,-1,-i$. Product $(1-i)(1+1)(1+i)=2\cdot2=4$. Correct.

**⚠️ A common wrong idea**

Forgetting roots: "$z^3=8i$ gives $z=-2i$". True, but there are two more, turned by $120°$ and $240°$.

</details>

### ✏️ Now you

![Now you: lesson 11](./assets/learn/l11-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 11](./assets/learn/l11-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** The product of the distances from the corner $1$ of a regular decagon (radius $1$) to all other corners?

*Answer:* $|1-\alpha|\cdots|1-\alpha^9|=10$.

**Step 1 (easy).** Solve $z^4=16$.

*Answer:* $\mathbf{2,\ 2i,\ -2,\ -2i}$.

**Step 2 (medium).** Solve $z^3=-8i$.

*Answer:* One root: $(2i)^3=-8i$: $\mathbf{2i}$. Turn by $\pm120°$: $\mathbf{\pm\sqrt3-i}$.

**Step 3 (hard).** Find $\cos\frac{2\pi}7+\cos\frac{4\pi}7+\cos\frac{6\pi}7$.

*Answer:* Seventh roots: $1+2\left(\cos\frac{2\pi}7+\cos\frac{4\pi}7+\cos\frac{6\pi}7\right)=0$: $\mathbf{-\frac12}$.

</details>

🎯 **More of this kind:** [M14](./02-solved-numericals.md#m14--fourth-roots) · [P24](./03-practice.md#p24--cube-roots) · [P31](./03-practice.md#p31--sum-of-roots-of-unity) · [P39](./03-practice.md#p39--cosines-in-a-row) · [P40](./03-practice.md#p40--how-many-solutions) · [P42](./03-practice.md#p42--product-over-roots) · [A11](./02-solved-numericals.md#a11--trigonometric-sum)

---

<a id="l12"></a>
## 12. Which curve is it?

![12. Which curve is it?](./assets/learn/l12.webp)

🎬 **Moving picture.** The point moves so that it is always twice as far from B as from A. It draws a circle.

![Moving picture: apollo](./assets/anim/apollo.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

$|z-3|=2$ is a sentence: "my distance from $3$ is $2$". You know this: a circle. Read every condition as a sentence about **distances** and **angles**. Then you often do not calculate at all.


**🤔 Think**

1. $|z-a|=r$: circle. $\lt r$: inside.
2. $|z-a|=|z-b|$: equally far: the perpendicular bisector.
3. $|z-a|=k|z-b|$, $k\ne1$: again a circle (Apollonius).
4. $|z-a|+|z-b|=2c$ larger than $|a-b|$: ellipse.
5. $\arg(z-a)=\theta$: a ray from $a$ (without $a$).
6. $\arg\frac{z-a}{z-b}=\theta$: you see the segment from $b$ to $a$ under the angle $\theta$: arc of a circle. $\pm90°$: half circle.
7. If you see nothing: $z=x+iy$ and calculate.

**⭐ Result**

$$\boxed{|z-a|=r:\text{ circle}\qquad|z-a|=|z-b|:\text{ line}\qquad\arg\frac{z-a}{z-b}=\theta:\text{ arc}}$$

**🔍 Test it**

$|z|=|z-4|$: $x^2=(x-4)^2$: $x=2$: the middle line between $0$ and $4$. Correct.

**⚠️ A common wrong idea**

Taking the **whole** circle for $\arg\frac{z-a}{z-b}=\frac\pi2$. On the other half the angle is $-\frac\pi2$.

</details>

### ✏️ Now you

![Now you: lesson 12](./assets/learn/l12-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 12](./assets/learn/l12-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** What is $|z-1|+|z+1|=2$?

*Answer:* The sum equals the distance of the points: only the **segment** from $-1$ to $1$.

**Step 1 (easy).** Describe $|z+2-i|=3$ and $|z-2|=|z-2i|$.

*Answer:* **Circle**, centre $-2+i$, radius $3$. **Line** $y=x$.

**Step 2 (medium).** Find the circle $|z+1|=2|z-2|$.

*Answer:* $(x+1)^2+y^2=4(x-2)^2+4y^2$: $3x^2+3y^2-18x+15=0$: $x^2+y^2-6x+5=0$: centre $\mathbf3$, radius $\mathbf2$.

**Step 3 (hard).** $|z-2i|=|z|$ and $|z-3|=|z-1|$. Find $z$. And: does this point also satisfy $\arg z=\frac\pi6$?

*Answer:* $y=1$, $x=2$: $z=\mathbf{2+i}$. $\tan\arg z=\frac12\ne\frac1{\sqrt3}$: **no**.

</details>

🎯 **More of this kind:** [B14](./02-solved-numericals.md#b14--which-curve) · [M9](./02-solved-numericals.md#m9--equal-distances) · [M10](./02-solved-numericals.md#m10--apollonius) · [P13](./03-practice.md#p13--a-circle) · [P23](./03-practice.md#p23--bisector) · [P30](./03-practice.md#p30--modulus-and-value) · [P36](./03-practice.md#p36--half-circle) · [P43](./03-practice.md#p43--ratio-of-distances) · [A5](./02-solved-numericals.md#a5--angle-condition) · [A7](./02-solved-numericals.md#a7--matching-curves) · [A8](./02-solved-numericals.md#a8--two-conditions)

---

<a id="l13"></a>
## 13. Nearest and farthest

![13. Nearest and farthest](./assets/learn/l13.webp)

🎬 **Moving picture.** The point walks round the circle. Its distance from zero is greatest and smallest on the line through the centre.

![Moving picture: reach](./assets/anim/reach.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

You walk round a lake. When are you nearest to your house, when farthest? Both times on the straight line from the house through the **middle** of the lake.


**🤔 Think**

1. Triangle: $\bigl||z|-|w|\bigr|\le|z+w|\le|z|+|w|$.
2. Circle $|z-c|=r$, seen from $p$: distance $d=|c-p|$: greatest $d+r$, smallest $|d-r|$.
3. Least argument on a circle: the **tangent** from $0$: $\sin\beta=\frac rd$.
4. $|z-a|+|z-b|$ is smallest on the segment: the distance of $a$ and $b$.
5. $\left|z+\frac4z\right|=3$ type: with $r=|z|$: $\left|r-\frac4r\right|\le3$: a quadratic inequality for $r$.

**⭐ Result**

$$\boxed{|z-c|=r:\quad|z-p|_{max}=|c-p|+r\qquad|z-p|_{min}=\bigl||c-p|-r\bigr|}$$

**🔍 Test it**

$|z-5|=2$, from $0$: $7$ and $3$: the points $7$ and $3$ on the axis. Correct.

**⚠️ A common wrong idea**

If $p$ lies **inside** the circle, the smallest distance is not $0$ but $r-d$. $0$ is possible only for the disc $|z-c|\le r$.

</details>

### ✏️ Now you

![Now you: lesson 13](./assets/learn/l13-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 13](./assets/learn/l13-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** When is $|z_1-z_2|=|z_1|+|z_2|$?

*Answer:* When the arrows point in opposite directions.

**Step 1 (easy).** $|z-3-4i|=2$. Find greatest and smallest $|z|$.

*Answer:* $d=5$: $\mathbf7$ and $\mathbf3$.

**Step 2 (medium).** $|z-3-4i|\le2$: greatest value of $|z+3+4i|$?

*Answer:* From $-3-4i$ to the centre: $10$. $\mathbf{12}$.

**Step 3 (hard).** $\left|z-\frac4z\right|=3$. Find the greatest $|z|$. And for $|z-5i|=3$: the least positive argument.

*Answer:* $r-\frac4r\le3$: $r^2-3r-4\le0$: $r\le\mathbf4$.

$\sin\beta=\frac35$: the tangent leans by $\beta$ from the axis $90°$: $\mathbf{90°-36.87°=53.13°}$, that is $\cos^{-1}\frac35$.

</details>

🎯 **More of this kind:** [M11](./02-solved-numericals.md#m11--largest-and-smallest-distance) · [P25](./03-practice.md#p25--nearest-and-farthest) · [P32](./03-practice.md#p32--least-value) · [P33](./03-practice.md#p33--greatest-modulus) · [A3](./02-solved-numericals.md#a3--greatest-modulus) · [A9](./02-solved-numericals.md#a9--an-equation-with-modulus) · [A10](./02-solved-numericals.md#a10--the-nearest-point) · [A15](./02-solved-numericals.md#a15--smallest-argument)

---

**Next:** [Concepts for revision →](./01-concepts.md) · [Solved Numericals →](./02-solved-numericals.md)
