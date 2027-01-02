# Complex Numbers — Deep Dive

> **Start at the surface and go down, one step at a time.** Every depth answers a question that the depth above left open. Nothing falls from the sky.
> At each depth: look at the picture, follow the steps, then do **✋ Your turn** on paper. Did it work? Go deeper. Did it not? Go up one depth.
> $i^2=-1$, $\omega=e^{2\pi i/3}$, and $\arg z$ means the principal value in $(-\pi,\pi]$.

> 🎮 **Play the chapter:** [The lighthouse island](https://namansinghpatel.github.io/JEE-Forge/play/complex-numbers.html) joins the ideas in one story, with points and a boss. It opens in the browser, on the laptop and on the phone.

> 🖨️ **Print it in colour:** [deep-dive.pdf](./assets/deep-dive.pdf)

## 📑 The way down

<img src="./assets/deep/map.webp" width="600" alt="Map of the dive">

1. [A quarter turn](#1-why-complex-numbers-are-not)
2. [Arrow, length, mirror image](#2-which-form-when)
3. [Turn and stretch](#3-half-angle-trick)
4. [The three friends of one](#5-picking-every-third-term)
5. [A chain of arrows](#4-summing-cosines-and-sines)
6. [Equations draw curves](#8-tangents-from-the-origin)
7. [Always the same angle](#7-the-angle-condition-step-by)
8. [Turning builds figures](#6-two-unit-arrows-and-three-un)
9. [Waves are turning arrows](#9-how-astronomers-use-complex)
10. [The bottom: everything together](#bottom)
11. [Check your answer in ten seconds](#8-checks)
12. [Exam traps checklist](#9-exam-traps)

New here? Begin with [Learn](./00-learn.md). Related: [Concepts](./01-concepts.md) · [Solved Numericals](./02-solved-numericals.md) · [Formula Sheet](./05-formula-recap.md)

---

<a id="1-why-complex-numbers-are-not"></a>
## 🤿 1. A quarter turn

🟦⬜⬜⬜⬜⬜⬜⬜⬜

**You know:** the number line. Times $-1$ is a half turn.<br>
**The next question:** is there an operation that gives this half turn when done twice?

🎬 Each multiplication by i turns the arrow by a quarter.

<img src="./assets/deep/depth1.svg" width="600" alt="Moving picture: Quarter turns">

<img src="./assets/deep/depth1.webp" width="600" alt="1. What i means">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** Multiplying by $-1$ turns the number line by $180^\circ$.

**Step 2.** Which operation, done **twice**, gives this? A quarter turn. That quarter turn is $i$.

**Step 3.** So $i^2=-1$ means only: two quarter turns make a half turn. Nothing mysterious.

**Step 4.** Four quarter turns bring you back: $i^4=1$. So only the remainder of the power after dividing by $4$ counts.

**Step 5.** Every number of the plane is $x+iy$: $x$ steps to the right, $y$ steps up.

**⭐ Result.** $i,\ -1,\ -i,\ 1$ and again from the beginning

**📎 Also useful.**

- $i^{4k}=1$, $i^{4k+1}=i$, $i^{4k+2}=-1$, $i^{4k+3}=-i$. Four powers in a row add up to $0$.
- $\dfrac1i=-i$.
- **Equal** means: same real part and same imaginary part. One complex equation is two real ones.
- With complex numbers every polynomial of degree $n$ has exactly $n$ roots (counted with repetition). This is the Fundamental Theorem of Algebra.

</details>

> 🟡 **Key idea:** $i$ is an instruction: turn by a quarter.

> 🟢 **Tip:** Square root of $x+iy$: put $(a+ib)^2=x+iy$ and use $a^2+b^2=\lvert z\rvert$ as third equation.

> 🔴 **Careful:** $\sqrt{-2}\cdot\sqrt{-3}=i\sqrt2\cdot i\sqrt3=-\sqrt6$, not $\sqrt6$.



### ✋ Your turn

Find $i^{35}$.

<details><summary>💡 Hint</summary>

Remainder of $35$ after dividing by $4$.

</details>

<details><summary>✅ Answer</summary>

$3$, so $\mathbf{-i}$.

</details>

### 🎓 Exam level

Find $i+i^2+i^3+\dots+i^{2027}$.

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Four in a row give $0$.

</details>

<details><summary>✅ <b>Solution</b></summary>

$2027=4\cdot506+3$. All full groups give $0$.

Left: $i+i^2+i^3=i-1-i=\mathbf{-1}$.

**🔍 Test.** Small case: $3$ terms: $-1$. $7$ terms: $0+(-1)$. Right.

</details>

🎯 **More of this kind:** [B1](./02-solved-numericals.md#b1) · [B2](./02-solved-numericals.md#b2) · [B3](./02-solved-numericals.md#b3) · [B4](./02-solved-numericals.md#b4) · [B6](./02-solved-numericals.md#b6) · [B11](./02-solved-numericals.md#b11) · [M3](./02-solved-numericals.md#m3) · [A14](./02-solved-numericals.md#a14) · [P1](./03-practice.md#p1) · [P2](./03-practice.md#p2) · [P4](./03-practice.md#p4) · [P10](./03-practice.md#p10) · [P11](./03-practice.md#p11) · [P17](./03-practice.md#p17) · [P18](./03-practice.md#p18) · [JM10](./06-iit-jee.md#jm10)

⬇️ **Why go deeper?** A number is now an arrow. Which ways are there to describe an arrow?

---

<a id="2-which-form-when"></a>
## 🤿 2. Arrow, length, mirror image

🟦🟦⬜⬜⬜⬜⬜⬜⬜

**You know:** $z=x+iy$ is a point or an arrow from $0$.<br>
**The next question:** which description makes a question short?

🎬 Blue wanders, red is always its mirror image. Their product is the length squared.

<img src="./assets/deep/depth2.svg" width="600" alt="Moving picture: A number, its length and its mirror image">

<img src="./assets/deep/depth2.webp" width="600" alt="2. Modulus and conjugate">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** **Length:** $\lvert z\rvert=\sqrt{x^2+y^2}$.

**Step 2.** **Angle:** $\arg z$, measured from the positive real axis. First the quadrant, then $\tan^{-1}$.

**Step 3.** **Mirror image:** $\bar z=x-iy$. And $z\bar z=\lvert z\rvert^2$.

**Step 4.** Dividing: make the bottom real with its mirror image.

**Step 5.** **Real** means $\bar z=z$. **Purely imaginary** means $\bar z=-z$.

**⭐ Result.** $z\bar z=\lvert z\rvert^2,\quad z+\bar z=2x,\quad z-\bar z=2iy$

**📎 Also useful.**

**Which form, when?**

| The question contains | Do this |
|---|---|
| a high power | polar form |
| "is real", "is purely imaginary" | $\bar z=z$, $\bar z=-z$ |
| $\lvert z\rvert=1$ | replace $\bar z$ by $\dfrac1z$, or $z=e^{i\theta}$ |
| $\lvert z-a\rvert$ | draw distances |
| both $z$ and $\bar z$, no picture | $z=x+iy$, two equations |
| $x^2+x+1$ | $\omega$ |
| a regular polygon, a turn | $e^{i\alpha}$ |

- Length of a product: product of the lengths. The same for quotients and powers.
- **Triangle:** $\big\lvert\lvert z\rvert-\lvert w\rvert\big\rvert\le\lvert z+w\rvert\le\lvert z\rvert+\lvert w\rvert$.
- **Parallelogram:** $\lvert z+w\rvert^2+\lvert z-w\rvert^2=2\lvert z\rvert^2+2\lvert w\rvert^2$.
- Real coefficients: if $z$ is a root, so is $\bar z$.

</details>

> 🟡 **Key idea:** Only the length is asked? Then take lengths at once, do not multiply out.

> 🟢 **Tip:** Put $z=x+iy$ only when nothing better is visible. It always works, but it is the longest way.

> 🔴 **Careful:** $\mathrm{Im}(3-4i)=-4$, not $-4i$. And there is no $\lt$ or $\gt$ between complex numbers.



### ✋ Your turn

Find $\left\lvert\dfrac{3+4i}{1-2i}\right\rvert$.

<details><summary>💡 Hint</summary>

Length over length.

</details>

<details><summary>✅ Answer</summary>

$\dfrac5{\sqrt5}=\mathbf{\sqrt5}$.

</details>

### 🎓 Exam level

Solve $\lvert z\rvert+z=2+8i$.

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Imaginary parts first.

</details>

<details><summary>✅ <b>Solution</b></summary>

$\lvert z\rvert$ is real, so $y=8$.

$\sqrt{x^2+64}=2-x$. Squared: $64=4-4x$, $x=-15$.

$\mathbf{z=-15+8i}$.

**🔍 Test.** $\lvert z\rvert=\sqrt{225+64}=17$, and $17-15=2$. Right.

</details>

🎯 **More of this kind:** [B5](./02-solved-numericals.md#b5) · [B7](./02-solved-numericals.md#b7) · [M4](./02-solved-numericals.md#m4) · [M5](./02-solved-numericals.md#m5) · [M6](./02-solved-numericals.md#m6) · [M12](./02-solved-numericals.md#m12) · [A4](./02-solved-numericals.md#a4) · [A9](./02-solved-numericals.md#a9) · [A13](./02-solved-numericals.md#a13) · [P3](./03-practice.md#p3) · [P5](./03-practice.md#p5) · [P6](./03-practice.md#p6) · [P7](./03-practice.md#p7) · [P8](./03-practice.md#p8) · [P9](./03-practice.md#p9) · [P19](./03-practice.md#p19) · [P20](./03-practice.md#p20) · [P26](./03-practice.md#p26) · [P34](./03-practice.md#p34) · [P38](./03-practice.md#p38) · [P40](./03-practice.md#p40) · [P44](./03-practice.md#p44) · [JM2](./06-iit-jee.md#jm2) · [JM4](./06-iit-jee.md#jm4) · [JA7](./06-iit-jee.md#ja7) · [JA8](./06-iit-jee.md#ja8) · [JA9](./06-iit-jee.md#ja9)

⬇️ **Why go deeper?** Length and angle: they make multiplying wonderfully simple.

---

<a id="3-half-angle-trick"></a>
## 🤿 3. Turn and stretch

🟦🟦🟦⬜⬜⬜⬜⬜⬜

**You know:** length $r$ and angle $\theta$.<br>
**The next question:** what happens to an arrow when I multiply it?

🎬 The blue arrow z is turned by the angle of w and stretched by its length.

<img src="./assets/deep/depth3.svg" width="600" alt="Moving picture: Multiplying turns and stretches">

<img src="./assets/deep/depth3.webp" width="600" alt="3. Polar form and powers">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** Polar form: $z=r(\cos\theta+i\sin\theta)=re^{i\theta}$.

**Step 2.** **Multiplying:** lengths multiply, angles add.

**Step 3.** **Dividing:** lengths divide, angles subtract.

**Step 4.** **Power** (De Moivre): $z^n=r^n(\cos n\theta+i\sin n\theta)$.

**Step 5.** **$n$-th root:** there are $n$ of them, with angles $\dfrac{\theta+2\pi k}n$: a regular polygon.

**⭐ Result.** $z^n=r^ne^{in\theta}$

**📎 Also useful.**

**The half-angle trick.** For $1+e^{i\theta}$ take out half the angle:

$$1+e^{i\theta}=2\cos\frac\theta2\thinspace e^{i\theta/2},\qquad1-e^{i\theta}=-2i\sin\frac\theta2\thinspace e^{i\theta/2}$$

The arrow $1+e^{i\theta}$ is the diagonal of a rhombus, so it halves the angle. **Example:** $\left\lvert1-e^{i\theta}\right\rvert=2\left\lvert\sin\dfrac\theta2\right\rvert$: the length of a chord of the unit circle.

$2\cos\frac\theta2$ can be negative (for $\pi\lt\theta\lt2\pi$ here). Then the argument is $\frac\theta2$ plus or minus $\pi$.

- $z=e^{i\theta}$: $z^n+\dfrac1{z^n}=2\cos n\theta$, $\quad z^n-\dfrac1{z^n}=2i\sin n\theta$.
- $\cos3\theta+i\sin3\theta=(\cos\theta+i\sin\theta)^3$: compare the parts and you have the triple angle formulas.

</details>

> 🟡 **Key idea:** High power: polar form. Always.

> 🟢 **Tip:** Three friends to know by heart: $1+i$ ($\sqrt2$, $45^\circ$), $\sqrt3+i$ ($2$, $30^\circ$), $1+i\sqrt3$ ($2$, $60^\circ$).

> 🔴 **Careful:** After adding angles bring the result back into $(-\pi,\pi]$.



### ✋ Your turn

Find $(1+i)^8$.

<details><summary>💡 Hint</summary>

$\sqrt2$ and $45^\circ$.

</details>

<details><summary>✅ Answer</summary>

$16$, angle $360^\circ$: $\mathbf{16}$.

</details>

### 🎓 Exam level

Find $(1+i\sqrt3)^9$ and the smallest $n\gt0$ for which $(1+i\sqrt3)^n$ is a positive real number.

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

$2$ and $60^\circ$.

</details>

<details><summary>✅ <b>Solution</b></summary>

$2^9$, angle $540^\circ=360^\circ+180^\circ$: $\mathbf{-512}$.

Positive real: $60^\circ\cdot n$ must be a multiple of $360^\circ$: $\mathbf{n=6}$.

**🔍 Test.** $(1+i\sqrt3)^3=-8$, and $(-8)^3=-512$. Right.

</details>

🎯 **More of this kind:** [B8](./02-solved-numericals.md#b8) · [B9](./02-solved-numericals.md#b9) · [B10](./02-solved-numericals.md#b10) · [B15](./02-solved-numericals.md#b15) · [M1](./02-solved-numericals.md#m1) · [M2](./02-solved-numericals.md#m2) · [M7](./02-solved-numericals.md#m7) · [M13](./02-solved-numericals.md#m13) · [M14](./02-solved-numericals.md#m14) · [P14](./03-practice.md#p14) · [P15](./03-practice.md#p15) · [P16](./03-practice.md#p16) · [P21](./03-practice.md#p21) · [P24](./03-practice.md#p24) · [P27](./03-practice.md#p27) · [P28](./03-practice.md#p28) · [P30](./03-practice.md#p30) · [JM8](./06-iit-jee.md#jm8)

⬇️ **Why go deeper?** The roots of $1$ form polygons. The triangle is the most famous one.

---

<a id="5-picking-every-third-term"></a>
## 🤿 4. The three friends of one

🟦🟦🟦🟦⬜⬜⬜⬜⬜

**You know:** roots lie on a regular polygon.<br>
**The next question:** what can $\omega$ do?

🎬 The red ball goes from 1 to ω to ω² and back to 1. The three arrows cancel each other.

<img src="./assets/deep/depth4.svg" width="600" alt="Moving picture: Three arrows that cancel">

<img src="./assets/deep/depth4.webp" width="600" alt="4. Cube roots of unity">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** $x^3=1$ has three roots: $1$, $\omega$, $\omega^2$, each $120^\circ$ apart.

**Step 2.** $\omega=-\dfrac12+\dfrac{\sqrt3}2i$.

**Step 3.** $\omega^3=1$: only the remainder of the power after dividing by $3$ counts.

**Step 4.** The three arrows cancel: $1+\omega+\omega^2=0$. So $1+\omega=-\omega^2$.

**Step 5.** **Filter:** $1+\omega^k+\omega^{2k}$ is $3$ for multiples of $3$, otherwise $0$.

**⭐ Result.** $\omega^3=1,\quad1+\omega+\omega^2=0$

**📎 Also useful.**

**Picking every third term.** Add every third binomial coefficient: $\binom n0+\binom n3+\binom n6+\cdots$

Put $x=1,\omega,\omega^2$ into $(1+x)^n$ and add:

$$\frac{2^n+(1+\omega)^n+(1+\omega^2)^n}3=\frac{2^n+2\cos\frac{n\pi}3}3$$

Test $n=3$: $\dfrac{8-2}3=2$, and $\binom30+\binom33=2$. Correct.

- $x^2+x+1=(x-\omega)(x-\omega^2)$, $\quad x^2-x+1=(x+\omega)(x+\omega^2)$.
- $a^3-b^3=(a-b)(a-\omega b)(a-\omega^2b)$.
- $n$-th roots of $1$: sum $0$ (for $n\ge2$), product $(-1)^{n-1}$, and $(1-\alpha_1)\cdots(1-\alpha_{n-1})=n$.

</details>

> 🟡 **Key idea:** You see $x^2+x+1$: think $\omega$, and $x^3=1$.

> 🟢 **Tip:** Powers of $\omega$: divide by $3$, keep the remainder.

> 🔴 **Careful:** $\omega^2$ and $\bar\omega$ are the same number, $\omega^2$ and $-\omega$ are not.



### ✋ Your turn

Find $1+\omega^{50}+\omega^{100}$.

<details><summary>💡 Hint</summary>

Remainders $2$ and $1$.

</details>

<details><summary>✅ Answer</summary>

$1+\omega^2+\omega=\mathbf0$.

</details>

### 🎓 Exam level

Find $\binom90+\binom93+\binom96+\binom99$ with the filter.

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

$(1+\omega)^9=(-\omega^2)^9$.

</details>

<details><summary>✅ <b>Solution</b></summary>

$(-\omega^2)^9=-\omega^{18}=-1$, the same for the other one.

$\dfrac{512-1-1}3=\mathbf{170}$.

**🔍 Test.** $1+84+84+1=170$. Right.

</details>

🎯 **More of this kind:** [B12](./02-solved-numericals.md#b12) · [M8](./02-solved-numericals.md#m8) · [A6](./02-solved-numericals.md#a6) · [A7](./02-solved-numericals.md#a7) · [P12](./03-practice.md#p12) · [P22](./03-practice.md#p22) · [P31](./03-practice.md#p31) · [P35](./03-practice.md#p35) · [P42](./03-practice.md#p42) · [JM1](./06-iit-jee.md#jm1) · [JM9](./06-iit-jee.md#jm9) · [JA5](./06-iit-jee.md#ja5) · [JA10](./06-iit-jee.md#ja10)

⬇️ **Why go deeper?** More than three arrows in a row: then we get sums of cosines for free.

---

<a id="4-summing-cosines-and-sines"></a>
## 🤿 5. A chain of arrows

🟦🟦🟦🟦🟦⬜⬜⬜⬜

**You know:** geometric series: $1+z+\dots+z^{n-1}=\dfrac{z^n-1}{z-1}$.<br>
**The next question:** how do I add $\cos\theta+\cos2\theta+\dots$?

🎬 Five arrows of length 1, each turned a bit more. At 72° the chain closes to a pentagon.

<img src="./assets/deep/depth5.svg" width="600" alt="Moving picture: A chain of unit arrows">

<img src="./assets/deep/depth5.webp" width="600" alt="5. Trigonometric sums">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** $\cos k\theta$ is the real part of $z^k$ with $z=e^{i\theta}$.

**Step 2.** So the sum of cosines is the **real part** of $z+z^2+\dots+z^n$.

**Step 3.** That is a geometric series. Add it.

**Step 4.** Use the half-angle trick at the top and at the bottom.

**Step 5.** Real part: cosines. Imaginary part: sines. Two results for one work.

**⭐ Result.** $C=\dfrac{\sin\frac{n\theta}2}{\sin\frac\theta2}\cos\dfrac{(n+1)\theta}2$

**📎 Also useful.**

$$S=\sin\theta+\dots+\sin n\theta=\frac{\sin\frac{n\theta}2}{\sin\frac\theta2}\sin\frac{(n+1)\theta}2$$

Here $\theta$ is not a multiple of $2\pi$.

- If $n\theta=2\pi$, the chain closes: $C=S=0$.
- The sum of $kz^{k-1}$: take $S-zS$, as with every sum of this kind.

</details>

> 🟡 **Key idea:** "Sum of cosines": think "real part of a sum of powers".

> 🟢 **Tip:** Angles like $\dfrac{2\pi}7$, $\dfrac{4\pi}7$: they belong to the roots of $x^7=1$.

> 🔴 **Careful:** Check whether the sum begins with $z^0=1$ or with $z$.



### ✋ Your turn

Find $\cos72^\circ+\cos144^\circ+\cos216^\circ+\cos288^\circ$.

<details><summary>💡 Hint</summary>

With $\cos0^\circ$ the chain closes.

</details>

<details><summary>✅ Answer</summary>

$0-1=\mathbf{-1}$.

</details>

### 🎓 Exam level

Show that $\cos\dfrac\pi7+\cos\dfrac{3\pi}7+\cos\dfrac{5\pi}7=\dfrac12$.

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Roots of $x^7=-1$.

</details>

<details><summary>✅ <b>Solution</b></summary>

The seven roots of $x^7=-1$ have the angles $\pm\dfrac\pi7,\pm\dfrac{3\pi}7,\pm\dfrac{5\pi}7$ and $\pi$.

Their sum is $0$. In pairs the sines cancel: $2C+\cos\pi=0$, so $C=\mathbf{\dfrac12}$.

**🔍 Test.** $0.901+0.223-0.623=0.501$. Right (rounded).

</details>

🎯 **More of this kind:** [A2](./02-solved-numericals.md#a2) · [A11](./02-solved-numericals.md#a11) · [P39](./03-practice.md#p39)

⬇️ **Why go deeper?** Numbers as points. Now equations become curves.

---

<a id="8-tangents-from-the-origin"></a>
## 🤿 6. Equations draw curves

🟦🟦🟦🟦🟦🟦⬜⬜⬜

**You know:** $\lvert z\rvert$ is the distance from $0$.<br>
**The next question:** what does $\lvert z-a\rvert$ mean, and which point is nearest?

🎬 The violet arrow wanders round the circle. Watch its length and its angle.

<img src="./assets/deep/depth6.svg" width="600" alt="Moving picture: Nearest, farthest, steepest">

<img src="./assets/deep/depth6.webp" width="600" alt="6. Distances and circles">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** $\lvert z-a\rvert$ is the **distance** between $z$ and $a$. And $\lvert z+3\rvert$: distance from $-3$.

**Step 2.** $\lvert z-c\rvert=r$: a circle. $\lvert z-a\rvert=\lvert z-b\rvert$: the perpendicular bisector.

**Step 3.** Nearest and farthest point from $0$: on the line through $0$ and the centre: $\lvert c\rvert\mp r$.

**Step 4.** Greatest and least **angle**: the ray **touches** the circle, $\sin\phi=\dfrac r{\lvert c\rvert}$.

**Step 5.** Tangent length: $\sqrt{\lvert c\rvert^2-r^2}$.

**⭐ Result.** distance from $0$: from $\lvert c\rvert-r$ to $\lvert c\rvert+r$

**📎 Also useful.**

| Equation | Curve |
|---|---|
| $\lvert z-a\rvert=k\lvert z-b\rvert$, $k\ne1$ | circle (Apollonius) |
| $\lvert z-a\rvert+\lvert z-b\rvert=2m$, $2m\gt\lvert a-b\rvert$ | ellipse with foci $a$, $b$ |
| the same with $2m=\lvert a-b\rvert$ | only the segment |
| $\big\lvert\lvert z-a\rvert-\lvert z-b\rvert\big\rvert=2m$, $2m\lt\lvert a-b\rvert$ | hyperbola |
| $\mathrm{Re}(z)=k$ | upright line |

For the disc this holds with $\lvert c\rvert\gt r$. The point with the smallest argument is **not** the rightmost point of the circle. See [A15](./02-solved-numericals.md#a15).

</details>

> 🟡 **Key idea:** Draw first. Most of these questions are geometry with a ruler.

> 🟢 **Tip:** A sum of distances is at least the direct way: $\lvert z-a\rvert+\lvert z-b\rvert\ge\lvert a-b\rvert$.

> 🔴 **Careful:** A bound must be **reached**. Say at which point.



### ✋ Your turn

$\lvert z-3-4i\rvert=2$. Least and greatest $\lvert z\rvert$?

<details><summary>💡 Hint</summary>

$\lvert c\rvert=5$.

</details>

<details><summary>✅ Answer</summary>

$\mathbf3$ and $\mathbf7$.

</details>

### 🎓 Exam level

$\lvert z-4-3i\rvert\le2$. Find the length of the tangents from $0$ and the angle between them.

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Right angle at the touching point.

</details>

<details><summary>✅ <b>Solution</b></summary>

$\lvert c\rvert=5$, $r=2$: length $\sqrt{25-4}=\mathbf{\sqrt{21}}$.

$\sin\phi=\dfrac25$: $\phi\approx23.6^\circ$, together $\approx\mathbf{47^\circ}$.

**🔍 Test.** $\tan\phi=\dfrac2{\sqrt{21}}=0.436$: $23.6^\circ$. Right.

</details>

🎯 **More of this kind:** [B13](./02-solved-numericals.md#b13) · [B14](./02-solved-numericals.md#b14) · [M9](./02-solved-numericals.md#m9) · [M10](./02-solved-numericals.md#m10) · [M11](./02-solved-numericals.md#m11) · [A3](./02-solved-numericals.md#a3) · [A8](./02-solved-numericals.md#a8) · [A10](./02-solved-numericals.md#a10) · [A15](./02-solved-numericals.md#a15) · [P13](./03-practice.md#p13) · [P23](./03-practice.md#p23) · [P25](./03-practice.md#p25) · [P32](./03-practice.md#p32) · [P33](./03-practice.md#p33) · [P43](./03-practice.md#p43) · [JM3](./06-iit-jee.md#jm3) · [JM5](./06-iit-jee.md#jm5) · [JM7](./06-iit-jee.md#jm7) · [JA1](./06-iit-jee.md#ja1) · [JA2](./06-iit-jee.md#ja2) · [JA6](./06-iit-jee.md#ja6)

⬇️ **Why go deeper?** Distances are clear. What does a condition on an **angle** look like?

---

<a id="7-the-angle-condition-step-by"></a>
## 🤿 7. Always the same angle

🟦🟦🟦🟦🟦🟦🟦⬜⬜

**You know:** $\arg\dfrac zw=\arg z-\arg w$.<br>
**The next question:** what is the curve $\arg\dfrac{z-a}{z-b}=\theta$?

🎬 The point walks along the arc. The angle under which it sees ab does not change.

<img src="./assets/deep/depth7.svg" width="600" alt="Moving picture: Always the same angle">

<img src="./assets/deep/depth7.webp" width="600" alt="7. Angle condition">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** $z-a$ is the arrow from $a$ to $z$, $z-b$ the one from $b$ to $z$.

**Step 2.** The argument of the quotient is the angle **between** them: under this angle $z$ sees the segment $ab$.

**Step 3.** Equal angles over a chord: all such points lie on an **arc** through $a$ and $b$.

**Step 4.** $\theta=90^\circ$: half circle. $\theta\lt90^\circ$: the larger arc. $\theta\gt90^\circ$: the smaller arc.

**Step 5.** **Which side?** Test one point. The end points never belong to it.

**⭐ Result.** $\arg\dfrac{z-a}{z-b}=\theta$: one arc, radius $\dfrac{\lvert a-b\rvert}{2\sin\theta}$

**📎 Also useful.**

- For $a=2$, $b=-2$, $\theta\gt0$ it is the upper side.
- $\theta=0$: the line through $a$, $b$ **outside** the segment. $\theta=\pi$: the open segment between them.
- $\dfrac{z-a}{z-b}$ **purely imaginary**: the whole circle with diameter $ab$, without $a$ and $b$ (at $z=a$ the quotient is $0$). **Real:** the line $ab$.
- $\arg(z-a)=\theta$: a **ray** from $a$, without $a$.
- Four points lie on one circle (or line) if $\dfrac{(z_1-z_3)(z_2-z_4)}{(z_2-z_3)(z_1-z_4)}$ is real.

</details>

> 🟡 **Key idea:** Argument of a quotient: draw two arrows, look at the angle between them.

> 🟢 **Tip:** Test point for the side: take $z$ on the perpendicular bisector of $ab$.

> 🔴 **Careful:** Only **one** arc, not the whole circle.



### ✋ Your turn

Which curve is $\arg\dfrac{z-2}{z+2}=\dfrac\pi2$?

<details><summary>💡 Hint</summary>

Test $z=2i$: the quotient is $i$.

</details>

<details><summary>✅ Answer</summary>

The **upper half circle** $\lvert z\rvert=2$, without $\pm2$.

</details>

### 🎓 Exam level

$\arg\dfrac{z-2}{z+2}=\dfrac\pi4$. Find the centre and the radius of the circle, and the greatest $\lvert z\rvert$.

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Chord $4$, angle $45^\circ$.

</details>

<details><summary>✅ <b>Solution</b></summary>

$R=\dfrac4{2\sin45^\circ}=\mathbf{2\sqrt2}$. The centre lies $R\cos45^\circ=2$ above the chord: $\mathbf{2i}$.

Farthest point: $z=(2+2\sqrt2)i$: $\lvert z\rvert\approx\mathbf{4.83}$.

**🔍 Test.** From there half the chord is seen under $\tan^{-1}\dfrac2{4.83}=22.5^\circ$. Twice: $45^\circ$. Right.

</details>

🎯 **More of this kind:** [A5](./02-solved-numericals.md#a5) · [P36](./03-practice.md#p36) · [JM6](./06-iit-jee.md#jm6) · [JA3](./06-iit-jee.md#ja3) · [JA4](./06-iit-jee.md#ja4)

⬇️ **Why go deeper?** If angles are so easy, we can build whole figures.

---

<a id="6-two-unit-arrows-and-three-un"></a>
## 🤿 8. Turning builds figures

🟦🟦🟦🟦🟦🟦🟦🟦⬜

**You know:** multiplying by $e^{i\alpha}$ turns by $\alpha$.<br>
**The next question:** how do I find the third corner of a triangle or a square?

🎬 The side z₁z₂ is turned by 60° round z₁. Its end is the third corner.

<img src="./assets/deep/depth8.svg" width="600" alt="Moving picture: Turn a side, get a corner">

<img src="./assets/deep/depth8.webp" width="600" alt="8. Rotation and triangles">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** Arrow from $z_1$ to $z_2$: **end minus start**, $z_2-z_1$.

**Step 2.** Turn it by $\alpha$: multiply by $e^{i\alpha}$.

**Step 3.** Put it back: $z_3=z_1+(z_2-z_1)e^{i\alpha}$.

**Step 4.** $60^\circ$: equilateral triangle. $90^\circ$, that is factor $i$: square.

**Step 5.** Turning the other way ($-\alpha$) gives the second solution.

**⭐ Result.** $z_3-z_1=(z_2-z_1)\thinspace e^{i\alpha}$

**📎 Also useful.**

**Three unit arrows.** If $\lvert z_1\rvert=\lvert z_2\rvert=\lvert z_3\rvert=1$ and $z_1+z_2+z_3=0$, the three points form an **equilateral triangle**.

**Why?** $z_1+z_2=-z_3$ has length $1$. Two unit arrows with a sum of length $1$ make an angle of $120^\circ$. The same holds for every pair.

- $\lvert z_1+z_2+z_3\rvert=\left\lvert\dfrac1{z_1}+\dfrac1{z_2}+\dfrac1{z_3}\right\rvert$, because $\dfrac1z=\bar z$ on the unit circle.
- Equilateral (any size): $z_1^2+z_2^2+z_3^2=z_1z_2+z_2z_3+z_3z_1$.
- Area of the triangle $0,z,iz$: $\dfrac12\lvert z\rvert^2$.
- Middle of two points $\dfrac{z_1+z_2}2$, centre of gravity $\dfrac{z_1+z_2+z_3}3$.

</details>

> 🟡 **Key idea:** First shift the turning point to $0$ (subtract), then turn, then shift back.

> 🟢 **Tip:** A figure round $0$: the corners are $z,\ z e^{i\alpha},\ z e^{2i\alpha},\dots$

> 🔴 **Careful:** Anticlockwise is **plus**.



### ✋ Your turn

A square has the corners $0$ and $3+i$ next to each other. Find the corner next to $0$ on the other side (anticlockwise).

<details><summary>💡 Hint</summary>

Times $i$.

</details>

<details><summary>✅ Answer</summary>

$3i+i^2=\mathbf{-1+3i}$.

</details>

### 🎓 Exam level

An equilateral triangle has the corners $0$ and $2+2i$. Find the third corner.

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Turn by $\pm60^\circ$.

</details>

<details><summary>✅ <b>Solution</b></summary>

$(2+2i)\left(\dfrac12\pm\dfrac{\sqrt3}2i\right)=\mathbf{(1\mp\sqrt3)+(1\pm\sqrt3)\thinspace i}$.

**🔍 Test.** Length squared: $(1-\sqrt3)^2+(1+\sqrt3)^2=8=\lvert2+2i\rvert^2$. Right.

</details>

🎯 **More of this kind:** [M15](./02-solved-numericals.md#m15) · [A1](./02-solved-numericals.md#a1) · [A12](./02-solved-numericals.md#a12) · [P29](./03-practice.md#p29) · [P37](./03-practice.md#p37) · [P41](./03-practice.md#p41)

⬇️ **Why go deeper?** Turning arrows also live in radio waves.

---

<a id="9-how-astronomers-use-complex"></a>
## 🤿 9. Waves are turning arrows

🟦🟦🟦🟦🟦🟦🟦🟦🟦

**You know:** $Ae^{i\phi}$: length $A$, angle $\phi$.<br>
**The next question:** why does every radio telescope calculate with complex numbers?

🎬 The same wave reaches the left dish later. The red piece is the longer way.

<img src="./assets/deep/depth9.svg" width="600" alt="Moving picture: Two dishes, one star">

<img src="./assets/deep/depth9.webp" width="600" alt="9. Complex numbers in astronomy">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** A radio wave has a strength and a phase: exactly one complex number $Ae^{i\phi}$.

**Step 2.** Two dishes look at the same source and record two such numbers.

**Step 3.** A computer multiplies one with the **conjugate** of the other. The lengths multiply, and the phases are **subtracted**.

**Step 4.** The phase difference tells how much longer one way was, and so from which **direction** the wave came.

**Step 5.** Many dishes together draw a picture.

**⭐ Result.** $A_1e^{i\phi_1}\cdot\overline{A_2e^{i\phi_2}}=A_1A_2\thinspace e^{i(\phi_1-\phi_2)}$

**📎 Also useful.**

- The **Event Horizon Telescope** combined dishes on several continents in this way. The result was the first picture of the shadow of a black hole (galaxy M87, published in $2019$).
- **Turning a picture** by an angle $\alpha$: every point $x+iy$ is multiplied by $e^{i\alpha}$.
- A way longer by $\Delta$ means a phase of $2\pi\dfrac\Delta\lambda$.

</details>

> 🟡 **Key idea:** Adding waves is adding arrows.

> 🔵 **Note:** Two waves with the same strength and opposite phase cancel: $1+e^{i\pi}=0$. Headphones against noise work like this.



### ✋ Your turn

Two equal waves of strength $1$ arrive with the phase difference $60^\circ$. How strong is the sum?

<details><summary>💡 Hint</summary>

$2\cos\dfrac\theta2$.

</details>

<details><summary>✅ Answer</summary>

$2\cos30^\circ=\mathbf{\sqrt3}$.

</details>

### 🎓 Exam level

Two dishes receive waves with $\lambda=20$ cm. The way to one of them is $5$ cm longer. Each wave alone has strength $1$. Phase difference and strength of the sum?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

$2\pi\dfrac\Delta\lambda$.

</details>

<details><summary>✅ <b>Solution</b></summary>

$2\pi\cdot\dfrac5{20}=\dfrac\pi2$: $\mathbf{90^\circ}$.

$\lvert1+i\rvert=\mathbf{\sqrt2}$.

**🔍 Test.** Between $2$ (same phase) and $0$ (opposite). Right.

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
| A number is an arrow | 1, 2, 6 | It has a length, an angle and a mirror image; differences are distances. |
| Multiplying turns | 3, 7, 8 | Lengths multiply, angles add: powers, figures and angle conditions follow. |
| Arrows add | 4, 5, 9 | Regular arrows cancel, chains give sums of cosines, waves give pictures of the sky. |

### 🏁 The last dive

$z=1+i\sqrt3$. (a) Length and angle? (b) $z^6$? (c) Write $z$ with $\omega$. (d) What kind of triangle are $0$, $2$, $z$? (e) $w$ moves in $\lvert w-z\rvert\le1$. Greatest $\lvert w\rvert$ and greatest $\arg w$? (f) A quadratic equation with real coefficients that has the root $z$?

<details><summary>🧭 <b>Strategy: which depths do I need?</b></summary>

1. Three friends (depth 3).
2. Power (depth 3).
3. $\omega^2=-\frac12-\frac{\sqrt3}2i$ (depth 4).
4. Distances (depth 6) or turning (depth 8).
5. Disc and tangent (depth 6).
6. Mirror image (depth 2).

</details>

<details><summary>✅ <b>Solution</b></summary>

**(a)** $\mathbf2$ and $\mathbf{60^\circ}$.

**(b)** $2^6$, angle $360^\circ$: $\mathbf{64}$.

**(c)** $z=\mathbf{-2\omega^2}$.

**(d)** $\lvert z\rvert=2$, $\lvert z-2\rvert=\lvert-1+i\sqrt3\rvert=2$: **equilateral**.

**(e)** $2+1=\mathbf3$. $\sin\phi=\dfrac12$: $60^\circ+30^\circ=\mathbf{90^\circ}$.

**(f)** $z+\bar z=2$, $z\bar z=4$: $\mathbf{x^2-2x+4=0}$.

**🔍 Does it make sense?** (e): the point $i\sqrt3$ has the distance $1$ from $z$ and lies straight above $0$. ✓

</details>

🎮 **Solved it alone? Now play the boss:** [The lighthouse island](https://namansinghpatel.github.io/JEE-Forge/play/complex-numbers.html)

---

<a id="8-checks"></a>
## 🔍 11. Check your answer in ten seconds

<img src="./assets/deep/checks.webp" width="600" alt="Check your answer in ten seconds">

<details><summary>📝 Text version (copy / search)</summary>

- **Quadrant.** Draw the point. Does the angle fit?
- **Length.** Square the real and the imaginary part of your answer: is the length right?
- **Number of answers.** An $n$-th root has $n$ values, a turn two directions.
- **Test point.** Put one point of your curve into the equation.
- **Real part.** A length or a distance is never complex.

</details>

> 🟢 **Tip:** Keep a small drawing beside every line. In this chapter the picture is faster than the formula.

---

<a id="9-exam-traps"></a>
## ⚠️ 12. Exam traps checklist

<img src="./assets/deep/traps.webp" width="600" alt="Exam traps checklist">

<details><summary>📝 Text version (copy / search)</summary>

> 🔴 **Careful:**
>
> - [ ] $\sqrt{-a}\sqrt{-b}=-\sqrt{ab}$ for positive $a$, $b$.
> - [ ] $\mathrm{Im}(3-4i)=-4$, not $-4i$.
> - [ ] **Principal argument** in $(-\pi,\pi]$. Quadrant first, then $\tan^{-1}$.
> - [ ] $\lvert z+3\rvert$: distance from $-3$.
> - [ ] **Conjugate roots** only with real coefficients.
> - [ ] **$n$-th roots:** there are $n$ of them.
> - [ ] $\arg\dfrac{z-a}{z-b}=\theta$: only one arc.
> - [ ] **Sum of distances:** compare with the distance of the foci.
> - [ ] A bound must be **reached**.
> - [ ] No $\lt$ or $\gt$ between complex numbers.

</details>

---

**Back to:** [Concepts](./01-concepts.md) · [Practice](./03-practice.md) · [IIT-JEE Zone](./06-iit-jee.md)
