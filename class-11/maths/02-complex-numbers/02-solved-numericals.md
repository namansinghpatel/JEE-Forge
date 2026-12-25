# Complex Numbers — Solved Numericals

> **45 worked problems**: 🟢 Basic (15) · 🟡 Medium (15, JEE Main level) · 🔴 Advanced (15, two or three ideas in one problem).
> Cover the solution, try for 5 minutes (10 for Advanced), then read **Think first** before the steps.
> **Print it in colour:** [solved-numericals.pdf](./assets/solved-numericals.pdf)

> **Convention:** $\arg z$ always means the principal argument, $-\pi<\arg z\le\pi$. $\omega=e^{2\pi i/3}$.

Related: [Concepts](./01-concepts.md) · [Practice Range](./03-practice.md) · [Deep Dive](./04-deep-dive.md) · [Formula Sheet](./05-formula-recap.md)

---

## 📑 Index

**🟢 Basic** — [B1](#b1) Powers of i · [B2](#b2) Add and multiply · [B3](#b3) Divide · [B4](#b4) Equal complex numbers · [B5](#b5) Modulus and conjugate · [B6](#b6) Negative under the root · [B7](#b7) Four arguments · [B8](#b8) Polar form · [B9](#b9) Back from polar form · [B10](#b10) Product in polar form · [B11](#b11) A quadratic without real roots · [B12](#b12) Powers of omega · [B13](#b13) Distance · [B14](#b14) Which curve? · [B15](#b15) De Moivre

**🟡 Medium** — [M1](#m1) A large power · [M2](#m2) Smallest exponent · [M3](#m3) Square root · [M4](#m4) Purely imaginary · [M5](#m5) Equation with conjugate · [M6](#m6) Modulus of a long fraction · [M7](#m7) Argument of a quotient · [M8](#m8) Omega in brackets · [M9](#m9) Equal distances · [M10](#m10) Apollonius · [M11](#m11) Largest and smallest distance · [M12](#m12) One complex root is given · [M13](#m13) Triple angle · [M14](#m14) Fourth roots · [M15](#m15) A rotation

**🔴 Advanced** — [A1](#a1) Equilateral triangle · [A2](#a2) Sum of a power chain · [A3](#a3) Greatest modulus · [A4](#a4) Statements about modulus one · [A5](#a5) Angle condition · [A6](#a6) Cubic with omega · [A7](#a7) Matching: curves · [A8](#a8) Two conditions · [A9](#a9) An equation with modulus · [A10](#a10) The nearest point · [A11](#a11) Trigonometric sum · [A12](#a12) Square on a side · [A13](#a13) Real or not · [A14](#a14) Sum of a series with i · [A15](#a15) Smallest argument

**⭐ My own** — [JEE Questions by Me](#jee-questions-by-me)

---

<a id="basic"></a>
## 🟢 Basic

<a id="b1"></a>
### B1 · Powers of i

![B1 Powers of i](./assets/cards/b1.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Find $i^{2026}$, $i^{-7}$ and $i^{10}+i^{11}+i^{12}+i^{13}$.

**Step 1.** Divide the exponent by $4$. Only the remainder counts: $2026=4\cdot506+2$.

**Step 2.** $-7=4(-2)+1$, so $i^{-7}=i$.

**Step 3.** Four powers in a row always give $0$.

**✅ Answer.** $-1$, $i$, $0$

</details>

---

<a id="b2"></a>
### B2 · Add and multiply

![B2 Add and multiply](./assets/cards/b2.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** $z=3+2i$, $w=1-4i$. Find $z+w$, $z-w$ and $zw$.

**Step 1.** Add real to real, imaginary to imaginary.

**Step 2.** $zw=3-12i+2i-8i^2=3-10i+8$.

**✅ Answer.** $4-2i$, $2+6i$, $11-10i$

</details>

---

<a id="b3"></a>
### B3 · Divide

![B3 Divide](./assets/cards/b3.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Write $\dfrac{2+3i}{1-2i}$ in the form $a+ib$.

**Step 1.** Multiply top and bottom by the conjugate $1+2i$.

**Step 2.** $\dfrac{(2+3i)(1+2i)}{1+4}=\dfrac{2+4i+3i-6}5$.

**✅ Answer.** $-\dfrac45+\dfrac75i$

</details>

---

<a id="b4"></a>
### B4 · Equal complex numbers

![B4 Equal complex numbers](./assets/cards/b4.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Find real $x,y$ with $(x+y)+(x-y)i=7+3i$.

**Step 1.** Real parts are equal, imaginary parts are equal.

**Step 2.** $x+y=7$, $x-y=3$.

**✅ Answer.** $x=5$, $y=2$

</details>

---

<a id="b5"></a>
### B5 · Modulus and conjugate

![B5 Modulus and conjugate](./assets/cards/b5.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** $z=5-12i$. Find $\bar z$, $|z|$ and $\dfrac1z$.

**Step 1.** $|z|=\sqrt{25+144}=13$.

**Step 2.** $\dfrac1z=\dfrac{\bar z}{|z|^2}$.

**✅ Answer.** $5+12i$, $13$, $\dfrac{5+12i}{169}$

</details>

---

<a id="b6"></a>
### B6 · Negative under the root

![B6 Negative under the root](./assets/cards/b6.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Find $\sqrt{-4}\times\sqrt{-9}$.

**Step 1.** First write with $i$: $\sqrt{-4}=2i$, $\sqrt{-9}=3i$.

**Step 2.** $2i\cdot3i=6i^2$.

**✅ Answer.** $-6$ (not $+6$)

</details>

---

<a id="b7"></a>
### B7 · Four arguments

![B7 Four arguments](./assets/cards/b7.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Find the principal argument of $1+i$, $-1+i$, $-1-i$ and $1-i$.

**Step 1.** All four make $45^\circ$ with the real axis. Now look at the quadrant.

**Step 2.** Principal argument: from $-\pi$ (not included) to $\pi$ (included).

**✅ Answer.** $\dfrac\pi4$, $\dfrac{3\pi}4$, $-\dfrac{3\pi}4$, $-\dfrac\pi4$

</details>

---

<a id="b8"></a>
### B8 · Polar form

![B8 Polar form](./assets/cards/b8.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Write $1+i\sqrt3$ in polar form.

**Step 1.** $r=\sqrt{1+3}=2$.

**Step 2.** First quadrant, $\tan\theta=\sqrt3$, so $\theta=\dfrac\pi3$.

**✅ Answer.** $2\left(\cos\dfrac\pi3+i\sin\dfrac\pi3\right)=2e^{i\pi/3}$

</details>

---

<a id="b9"></a>
### B9 · Back from polar form

![B9 Back from polar form](./assets/cards/b9.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Write $4e^{5\pi i/6}$ in the form $a+ib$.

**Step 1.** $\cos\dfrac{5\pi}6=-\dfrac{\sqrt3}2$, $\sin\dfrac{5\pi}6=\dfrac12$.

**✅ Answer.** $-2\sqrt3+2i$

</details>

---

<a id="b10"></a>
### B10 · Product in polar form

![B10 Product in polar form](./assets/cards/b10.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** $z_1=2e^{i\pi/3}$, $z_2=3e^{i\pi/6}$. Find $z_1z_2$ and $\dfrac{z_1}{z_2}$.

**Step 1.** Lengths multiply, angles add: $6e^{i\pi/2}$.

**Step 2.** Lengths divide, angles subtract: $\dfrac23e^{i\pi/6}$.

**✅ Answer.** $6i$; $\dfrac23e^{i\pi/6}=\dfrac{\sqrt3}3+\dfrac i3$

</details>

---

<a id="b11"></a>
### B11 · A quadratic without real roots

![B11 A quadratic without real roots](./assets/cards/b11.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Solve $x^2-4x+13=0$.

**Step 1.** $D=16-52=-36$.

**Step 2.** $x=\dfrac{4\pm6i}2$.

**✅ Answer.** $2\pm3i$

</details>

---

<a id="b12"></a>
### B12 · Powers of omega

![B12 Powers of omega](./assets/cards/b12.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** $\omega$ is a cube root of unity, not $1$. Find $\omega^{100}+\omega^{200}$.

**Step 1.** $\omega^3=1$: $100=3\cdot33+1$, $200=3\cdot66+2$.

**Step 2.** $\omega+\omega^2=-1$.

**✅ Answer.** $-1$

</details>

---

<a id="b13"></a>
### B13 · Distance

![B13 Distance](./assets/cards/b13.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** How far apart are $z_1=2+i$ and $z_2=-1+5i$ in the plane?

**Step 1.** Distance $=|z_1-z_2|=|3-4i|$.

**✅ Answer.** $5$

</details>

---

<a id="b14"></a>
### B14 · Which curve?

![B14 Which curve?](./assets/cards/b14.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** What is described by $|z-2i|=3$?

**Step 1.** $|z-2i|$ is the distance of $z$ from the point $2i=(0,2)$.

**✅ Answer.** The circle with centre $(0,2)$ and radius $3$

</details>

---

<a id="b15"></a>
### B15 · De Moivre

![B15 De Moivre](./assets/cards/b15.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Find $\left(\cos\dfrac\pi{12}+i\sin\dfrac\pi{12}\right)^6$.

**Step 1.** The power multiplies the angle: $6\cdot\dfrac\pi{12}=\dfrac\pi2$.

**✅ Answer.** $i$

</details>

---

<a id="medium"></a>
## 🟡 Medium (JEE Main level)

<a id="m1"></a>
### M1 · A large power

![M1 A large power](./assets/cards/m1.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Find $(1+i)^{20}$.

> [!TIP]
> 🧭 **Think first.** Do not multiply out. Go to polar form, or square once.

**Step 1.** $(1+i)^2=2i$.

**Step 2.** $(2i)^{10}=2^{10}i^{10}=-1024$.

**✅ Answer.** $-1024$

> [!WARNING]
> **Trap.** Writing $i^{10}=1$. The remainder of $10$ on division by $4$ is $2$.

</details>

---

<a id="m2"></a>
### M2 · Smallest exponent

![M2 Smallest exponent](./assets/cards/m2.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Find the smallest positive integer $n$ with $\left(\dfrac{1+i}{1-i}\right)^n=1$.

> [!TIP]
> 🧭 **Think first.** Simplify the bracket first.

**Step 1.** $\dfrac{1+i}{1-i}=\dfrac{(1+i)^2}2=i$.

**Step 2.** $i^n=1$ for $n=4,8,\dots$

**✅ Answer.** $4$

> [!WARNING]
> **Trap.** Taking $n=2$: that gives $-1$.

</details>

---

<a id="m3"></a>
### M3 · Square root

![M3 Square root](./assets/cards/m3.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Find the square roots of $-7-24i$.

> [!TIP]
> 🧭 **Think first.** Put $\sqrt{-7-24i}=x+iy$ and use the modulus as a third equation.

**Step 1.** $x^2-y^2=-7$, $2xy=-24$.

**Step 2.** $x^2+y^2=|-7-24i|=25$.

**Step 3.** $x^2=9$, $y^2=16$. Since $xy<0$ the signs are different.

**✅ Answer.** $\pm(3-4i)$

> [!WARNING]
> **Trap.** Choosing the signs freely. $2xy=-24$ fixes them.

</details>

---

<a id="m4"></a>
### M4 · Purely imaginary

![M4 Purely imaginary](./assets/cards/m4.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Find all real $\theta$ for which $\dfrac{3+2i\sin\theta}{1-2i\sin\theta}$ is purely imaginary.

> [!TIP]
> 🧭 **Think first.** Make the denominator real. Then the real part must be $0$.

**Step 1.** Numerator $\times(1+2i\sin\theta)$: real part $3-4\sin^2\theta$.

**Step 2.** $\sin^2\theta=\dfrac34$, so $\sin\theta=\pm\dfrac{\sqrt3}2$.

**✅ Answer.** $\theta=n\pi\pm\dfrac\pi3$, $n\in\mathbb Z$

> [!WARNING]
> **Trap.** Forgetting the negative value of $\sin\theta$.

</details>

---

<a id="m5"></a>
### M5 · Equation with conjugate

![M5 Equation with conjugate](./assets/cards/m5.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Solve $z+2\bar z=9-4i$.

> [!TIP]
> 🧭 **Think first.** Put $z=x+iy$, then $\bar z=x-iy$.

**Step 1.** $3x-iy=9-4i$.

**Step 2.** $3x=9$, $-y=-4$.

**✅ Answer.** $z=3+4i$

> [!WARNING]
> **Trap.** Treating $z$ and $\bar z$ as the same letter.

</details>

---

<a id="m6"></a>
### M6 · Modulus of a long fraction

![M6 Modulus of a long fraction](./assets/cards/m6.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Find the modulus of $\dfrac{(1+i)^4(3-4i)}{(2+i)^2}$.

> [!TIP]
> 🧭 **Think first.** The modulus goes through products, quotients and powers. No multiplying out.

**Step 1.** $|1+i|^4=(\sqrt2)^4=4$, $|3-4i|=5$, $|2+i|^2=5$.

**Step 2.** $\dfrac{4\cdot5}5$.

**✅ Answer.** $4$

> [!WARNING]
> **Trap.** Splitting the modulus of a **sum** in the same way. That is false.

</details>

---

<a id="m7"></a>
### M7 · Argument of a quotient

![M7 Argument of a quotient](./assets/cards/m7.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Find the principal argument of $\dfrac{1+i\sqrt3}{\sqrt3+i}\cdot(-1)$.

> [!TIP]
> 🧭 **Think first.** Arguments subtract, and $-1$ turns by $\pi$. Then come back into $(-\pi,\pi]$.

**Step 1.** $\dfrac\pi3-\dfrac\pi6=\dfrac\pi6$.

**Step 2.** $\dfrac\pi6+\pi=\dfrac{7\pi}6$, too large. Subtract $2\pi$.

**✅ Answer.** $-\dfrac{5\pi}6$

> [!WARNING]
> **Trap.** Leaving $\dfrac{7\pi}6$ as the principal argument.

</details>

---

<a id="m8"></a>
### M8 · Omega in brackets

![M8 Omega in brackets](./assets/cards/m8.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Find $(1-\omega+\omega^2)^5+(1+\omega-\omega^2)^5$.

> [!TIP]
> 🧭 **Think first.** Use $1+\omega+\omega^2=0$ inside each bracket.

**Step 1.** $1+\omega^2=-\omega$: first bracket $-2\omega$. $1+\omega=-\omega^2$: second bracket $-2\omega^2$.

**Step 2.** $-32(\omega^5+\omega^{10})=-32(\omega^2+\omega)$.

**✅ Answer.** $32$

> [!WARNING]
> **Trap.** Losing the sign in $(-2)^5$.

</details>

---

<a id="m9"></a>
### M9 · Equal distances

![M9 Equal distances](./assets/cards/m9.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Which curve is described by $|z-1|=|z+i|$?

> [!TIP]
> 🧭 **Think first.** $z$ is equally far from the points $1$ and $-i$. Think before you calculate.

**Step 1.** Perpendicular bisector of $(1,0)$ and $(0,-1)$.

**Step 2.** Check: $(x-1)^2+y^2=x^2+(y+1)^2\Rightarrow-2x=2y$.

**✅ Answer.** The line $y=-x$

> [!WARNING]
> **Trap.** Reading $|z+i|$ as distance from $+i$. It is the distance from $-i$.

</details>

---

<a id="m10"></a>
### M10 · Apollonius

![M10 Apollonius](./assets/cards/m10.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Show that $|z-3|=2|z|$ is a circle. Find centre and radius.

> [!TIP]
> 🧭 **Think first.** Square both sides with $z=x+iy$.

**Step 1.** $(x-3)^2+y^2=4(x^2+y^2)$.

**Step 2.** $3x^2+3y^2+6x-9=0\Rightarrow(x+1)^2+y^2=4$.

**✅ Answer.** Centre $-1$, radius $2$

> [!WARNING]
> **Trap.** Thinking that the centre lies between $0$ and $3$.

</details>

---

<a id="m11"></a>
### M11 · Largest and smallest distance

![M11 Largest and smallest distance](./assets/cards/m11.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** $|z-(3+4i)|=2$. Find the greatest and the least value of $|z|$.

> [!TIP]
> 🧭 **Think first.** Draw the circle. The line from the origin through the centre meets it at the nearest and the farthest point.

**Step 1.** The centre is $|3+4i|=5$ away from the origin.

**Step 2.** $5+2$ and $5-2$.

**✅ Answer.** $7$ and $3$

> [!WARNING]
> **Trap.** Putting in only a few easy points of the circle.

</details>

---

<a id="m12"></a>
### M12 · One complex root is given

![M12 One complex root is given](./assets/cards/m12.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** $2+i$ is a root of $x^2+px+q=0$ with $p,q$ real. Find $p$ and $q$.

> [!TIP]
> 🧭 **Think first.** With **real** coefficients the conjugate is a root too.

**Step 1.** Roots $2+i$ and $2-i$.

**Step 2.** Sum $4=-p$, product $4+1=q$.

**✅ Answer.** $p=-4$, $q=5$

> [!WARNING]
> **Trap.** Using the conjugate rule when the coefficients are not real.

</details>

---

<a id="m13"></a>
### M13 · Triple angle

![M13 Triple angle](./assets/cards/m13.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Use De Moivre's theorem to write $\cos3\theta$ in terms of $\cos\theta$.

> [!TIP]
> 🧭 **Think first.** Expand $(\cos\theta+i\sin\theta)^3$ in two ways and compare the real parts.

**Step 1.** Binomial: real part $\cos^3\theta-3\cos\theta\sin^2\theta$.

**Step 2.** Replace $\sin^2\theta=1-\cos^2\theta$.

**✅ Answer.** $\cos3\theta=4\cos^3\theta-3\cos\theta$

> [!WARNING]
> **Trap.** Forgetting $i^2=-1$ in the term with $\sin^2\theta$.

</details>

---

<a id="m14"></a>
### M14 · Fourth roots

![M14 Fourth roots](./assets/cards/m14.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Solve $z^4=-16$.

> [!TIP]
> 🧭 **Think first.** Write $-16=16e^{i\pi}$. There must be four roots.

**Step 1.** $z=2e^{i(\pi+2k\pi)/4}$, $k=0,1,2,3$.

**Step 2.** Angles $45^\circ,135^\circ,225^\circ,315^\circ$.

**✅ Answer.** $\pm\sqrt2\pm i\sqrt2$ (all four sign choices)

> [!WARNING]
> **Trap.** Giving only one root, $2e^{i\pi/4}$.

</details>

---

<a id="m15"></a>
### M15 · A rotation

![M15 A rotation](./assets/cards/m15.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** The point $3+4i$ is turned by $90^\circ$ anticlockwise about the origin. Where does it land? And if it is turned about $1+i$?

> [!TIP]
> 🧭 **Think first.** Turning by $90^\circ$ means multiplying by $i$. For another centre use the vector from that centre.

**Step 1.** $i(3+4i)=-4+3i$.

**Step 2.** Vector from $1+i$: $2+3i$. Turned: $-3+2i$. Add the centre.

**✅ Answer.** $-4+3i$; $-2+3i$

> [!WARNING]
> **Trap.** Multiplying the point itself by $i$ when the centre is not the origin.

</details>

---

<a id="advanced"></a>
## 🔴 Advanced (JEE Advanced pattern)

<a id="a1"></a>
### A1 · Equilateral triangle

![A1 Equilateral triangle](./assets/cards/a1.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** *(Numerical)* $z_1=0$ and $z_2=4$ are two corners of an equilateral triangle. Find the possible third corners.

> [!TIP]
> 🧭 **Think first.** The side $z_2-z_1$ turned by $\pm60^\circ$ is the other side.

**Step 1.** $z_3-z_1=(z_2-z_1)e^{\pm i\pi/3}$.

**Step 2.** $4\left(\dfrac12\pm\dfrac{\sqrt3}2i\right)$.

**✅ Answer.** $2\pm2\sqrt3\thinspace i$

> [!WARNING]
> **Trap.** Giving only one triangle. There is one on each side.

</details>

---

<a id="a2"></a>
### A2 · Sum of a power chain

![A2 Sum of a power chain](./assets/cards/a2.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** *(Numerical)* $\alpha=e^{2\pi i/7}$. Find $\displaystyle\sum_{k=1}^{6}\alpha^k$, $\displaystyle\prod_{k=1}^6(2-\alpha^k)$.

> [!TIP]
> 🧭 **Think first.** $1,\alpha,\dots,\alpha^6$ are the roots of $z^7-1=0$.

**Step 1.** All seven roots add up to $0$, so the sum without $1$ is $-1$.

**Step 2.** $\dfrac{z^7-1}{z-1}=(z-\alpha)\cdots(z-\alpha^6)$. Put $z=2$: $\dfrac{127}1$.

**✅ Answer.** $-1$; $127$

> [!WARNING]
> **Trap.** Including the root $1$ in the product: that factor must be divided out.

</details>

---

<a id="a3"></a>
### A3 · Greatest modulus

![A3 Greatest modulus](./assets/cards/a3.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** *(Numerical)* $\left|z-\dfrac4z\right|=2$. Find the greatest value of $|z|$.

> [!TIP]
> 🧭 **Think first.** Triangle inequality: $\bigl||z|-\tfrac4{|z|}\bigr|\le\left|z-\tfrac4z\right|$.

**Step 1.** With $r=|z|$: $r-\dfrac4r\le2\Rightarrow r^2-2r-4\le0$.

**Step 2.** $r\le1+\sqrt5$.

**Step 3.** Is it reached? $z=1+\sqrt5$ is real and $z-\frac4z=2$. Yes.

**✅ Answer.** $1+\sqrt5$

> [!WARNING]
> **Trap.** Not checking whether the bound is really reached.

</details>

---

<a id="a4"></a>
### A4 · Statements about modulus one

![A4 Statements about modulus one](./assets/cards/a4.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** *(One or more correct)* $|z|=1$, $z\ne\pm1$. Which are true?<br>(A) $\dfrac1z=\bar z$<br>(B) $\dfrac{z-1}{z+1}$ is purely imaginary<br>(C) $z+\dfrac1z$ is real<br>(D) $z-\dfrac1z$ is real

> [!TIP]
> 🧭 **Think first.** Everything follows from $z\bar z=1$.

**Step 1.** **(A) true.** $z\bar z=|z|^2=1$.

**Step 2.** **(B) true.** The conjugate is $\dfrac{1/z-1}{1/z+1}=\dfrac{1-z}{1+z}$: the negative.

**Step 3.** **(C) true.** $z+\bar z=2\mathrm{Re}\thinspace z$.

**Step 4.** **(D) false.** $z-\bar z=2i\mathrm{Im}\thinspace z\ne0$ is imaginary.

**✅ Answer.** (A), (B), (C)

> [!WARNING]
> **Trap.** In (B) forgetting the geometry: an angle in a semicircle is $90^\circ$.

</details>

---

<a id="a5"></a>
### A5 · Angle condition

![A5 Angle condition](./assets/cards/a5.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** *(Numerical)* Find the curve $\arg\left(\dfrac{z-2}{z+2}\right)=\dfrac\pi2$.

> [!TIP]
> 🧭 **Think first.** $\arg(z-2)-\arg(z+2)$ is the angle at $z$ under which the segment from $-2$ to $2$ is seen. But only on one side.

**Step 1.** Angle $90^\circ$: circle with diameter from $-2$ to $2$.

**Step 2.** Sign $+$: test $z=2i$: $\dfrac{2i-2}{2i+2}=i$, argument $+\dfrac\pi2$. Test $-2i$: $-\dfrac\pi2$.

**✅ Answer.** The upper half of $|z|=2$, without $\pm2$

> [!WARNING]
> **Trap.** Giving the whole circle.

</details>

---

<a id="a6"></a>
### A6 · Cubic with omega

![A6 Cubic with omega](./assets/cards/a6.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** *(Numerical)* Factorise $x^2+xy+y^2$ with $\omega$ and find the value of $a^2+b^2+c^2-ab-bc-ca$ for $a=7$, $b=5$, $c=2$ as $|a+b\omega+c\omega^2|^2$.

> [!TIP]
> 🧭 **Think first.** $(a+b\omega+c\omega^2)$ and $(a+b\omega^2+c\omega)$ are conjugates.

**Step 1.** $x^2+xy+y^2=(x-\omega y)(x-\omega^2y)$.

**Step 2.** $|a+b\omega+c\omega^2|^2=a^2+b^2+c^2-ab-bc-ca$.

**Step 3.** $49+25+4-35-10-14$.

**✅ Answer.** $19$

> [!WARNING]
> **Trap.** Writing $(x+\omega y)$: that gives $x^2-xy+y^2$.

</details>

---

<a id="a7"></a>
### A7 · Matching: curves

![A7 Matching: curves](./assets/cards/a7.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** *(Matching)* Match each condition with its curve.
>
> | Condition | Curve |
> |---|---|
> | (P) $\lvert z-1\rvert+\lvert z+1\rvert=4$ | (1) circle |
> | (Q) $\lvert z-1\rvert=\lvert z+1\rvert$ | (2) ellipse |
> | (R) $\lvert z-1\rvert=3\lvert z+1\rvert$ | (3) segment |
> | (S) $\lvert z-1\rvert+\lvert z+1\rvert=2$ | (4) line |

> [!TIP]
> 🧭 **Think first.** The points $1$ and $-1$ are $2$ apart. Compare with the sum of the distances.

**Step 1.** P: sum $4>2$ → ellipse. S: sum $=2$ → only the segment between them.

**Step 2.** Q: equal distances → line. R: ratio not $1$ → circle.

**✅ Answer.** P→2, Q→4, R→1, S→3

> [!WARNING]
> **Trap.** Calling S an ellipse. It is squeezed flat.

</details>

---

<a id="a8"></a>
### A8 · Two conditions

![A8 Two conditions](./assets/cards/a8.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** *(Numerical)* Find all $z$ with $|z|=|z-2|$ and $|z-1|=2$.

> [!TIP]
> 🧭 **Think first.** First condition: a line. Second: a circle.

**Step 1.** Equal distance from $0$ and $2$: $x=1$.

**Step 2.** $|iy|=2$: $y=\pm2$.

**✅ Answer.** $1\pm2i$

> [!WARNING]
> **Trap.** Forgetting that a line can meet a circle twice.

</details>

---

<a id="a9"></a>
### A9 · An equation with modulus

![A9 An equation with modulus](./assets/cards/a9.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** *(Numerical)* Solve $z^2+|z|=0$.

> [!TIP]
> 🧭 **Think first.** $z^2=-|z|$ is a real number $\le0$. What does that say about $z$?

**Step 1.** $z$ must be purely imaginary or $0$: $z=iy$.

**Step 2.** $-y^2+|y|=0$: $|y|=0$ or $1$.

**✅ Answer.** $0$, $i$, $-i$

> [!WARNING]
> **Trap.** Expecting two solutions as for a quadratic. The modulus changes the rules.

</details>

---

<a id="a10"></a>
### A10 · The nearest point

![A10 The nearest point](./assets/cards/a10.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** *(Numerical)* $|z-2-2i|\le1$. Find the greatest value of $|3iz+6|$.

> [!TIP]
> 🧭 **Think first.** Take out the factor of $z$ so that the bars show a distance.

**Step 1.** $|3iz+6|=3\left|z+\dfrac2i\right|=3|z-2i|$.

**Step 2.** The centre $2+2i$ is $2$ away from $2i$. Farthest point: $2+1=3$.

**✅ Answer.** $9$

> [!WARNING]
> **Trap.** Writing $\dfrac2i=2i$. It is $-2i$.

</details>

---

<a id="a11"></a>
### A11 · Trigonometric sum

![A11 Trigonometric sum](./assets/cards/a11.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** *(Numerical)* Find $\cos\dfrac{2\pi}7+\cos\dfrac{4\pi}7+\cos\dfrac{6\pi}7$.

> [!TIP]
> 🧭 **Think first.** Real parts of the seventh roots of unity. They come in conjugate pairs.

**Step 1.** $\sum_{k=1}^6\alpha^k=-1$.

**Step 2.** $\alpha^k+\alpha^{7-k}=2\cos\dfrac{2\pi k}7$, so twice the sum is $-1$.

**✅ Answer.** $-\dfrac12$

> [!WARNING]
> **Trap.** Looking for the single values. They are not nice, only the sum is.

</details>

---

<a id="a12"></a>
### A12 · Square on a side

![A12 Square on a side](./assets/cards/a12.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** *(Numerical)* $A=1+i$ and $B=4+2i$ are neighbouring corners of a square $ABCD$, corners taken anticlockwise. Find $C$ and $D$.

> [!TIP]
> 🧭 **Think first.** Turn the side $\overrightarrow{AB}$ by $+90^\circ$ to get $\overrightarrow{AD}$.

**Step 1.** $B-A=3+i$, times $i$: $-1+3i$.

**Step 2.** $D=A+(-1+3i)$, $C=B+(-1+3i)$.

**✅ Answer.** $C=3+5i$, $D=4i$

> [!WARNING]
> **Trap.** Turning in the wrong direction: anticlockwise corners need $+i$.

</details>

---

<a id="a13"></a>
### A13 · Real or not

![A13 Real or not](./assets/cards/a13.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** *(Numerical)* For which complex $z$ with $|z|=1$ is $z^2+z+1$ real?

> [!TIP]
> 🧭 **Think first.** A number is real if it equals its conjugate. Here $\bar z=\dfrac1z$.

**Step 1.** With $z=e^{i\theta}$ the imaginary part is $\sin2\theta+\sin\theta=\sin\theta(2\cos\theta+1)$.

**Step 2.** $\sin\theta=0$: $z=\pm1$. $\cos\theta=-\dfrac12$: $z=\omega,\omega^2$.

**✅ Answer.** $1,-1,\omega,\omega^2$

> [!WARNING]
> **Trap.** Dividing by $\sin\theta$ and losing $\pm1$.

</details>

---

<a id="a14"></a>
### A14 · Sum of a series with i

![A14 Sum of a series with i](./assets/cards/a14.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** *(Numerical)* Find $S=i+2i^2+3i^3+\dots+100i^{100}$.

> [!TIP]
> 🧭 **Think first.** Group four neighbours together.

**Step 1.** $(4k+1)i-(4k+2)-(4k+3)i+(4k+4)=2-2i$.

**Step 2.** There are $25$ groups.

**✅ Answer.** $50-50i$

> [!WARNING]
> **Trap.** Using 'four powers give $0$'. The factors in front are different.

</details>

---

<a id="a15"></a>
### A15 · Smallest argument

![A15 Smallest argument](./assets/cards/a15.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** *(Numerical)* $|z-5i|\le3$. Which $z$ has the smallest argument? The figure shows the disc. *(See the figure on the card.)*

> [!TIP]
> 🧭 **Think first.** The ray from the origin with the smallest angle just touches the circle.

**Step 1.** Tangent length $\sqrt{25-9}=4$.

**Step 2.** Angle between tangent and imaginary axis: $\sin\phi=\dfrac35$.

**Step 3.** Argument $\theta=90^\circ-\phi$: $\cos\theta=\dfrac35$, $\sin\theta=\dfrac45$. So $z=4\left(\dfrac35+\dfrac45i\right)$.

**✅ Answer.** $z=\dfrac{12}5+\dfrac{16}5i$

> [!WARNING]
> **Trap.** Taking the rightmost point $3+5i$. Its ray does not touch, it cuts the disc.

</details>

---

<a id="jee-questions-by-me"></a>
## ⭐ JEE Questions by Me

> **How to use this section.** Paste your own problems here (from coaching sheets, PYQs, test
> series). I'll add a full **🧭 Strategy + step-by-step solution** in the same style, and tag each
> with its difficulty and sub-topic (algebra / polar / De Moivre / roots of unity / geometry).

> [!NOTE]
> _No questions added yet._ Drop a problem in `notes/my-pages/` (photo) or paste the text, and it will
> be solved and logged here with the date.

<!--
TEMPLATE for each entry — copy below when adding one:

### Q1 · <short title> · <🟢/🟡/🔴> · <algebra/polar/demoivre/roots/geometry>
> ❓ **Question.** <your question text, added YYYY-MM-DD>

> [!TIP]
> 🧭 **Strategy.** <how to approach>

**Steps.**
1. ...

**✅ Answer.** <boxed result>
-->

---

**Next:** [Practice Range →](./03-practice.md) · [Formula Sheet →](./05-formula-recap.md)
