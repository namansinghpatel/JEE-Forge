# Application of Integrals — Deep Dive

> **Start at the surface and go down, one step at a time.** Every depth answers a question that the depth above left open. Nothing falls from the sky.
> At each depth: look at the picture, follow the steps, then do **✋ Your turn** on paper. Did it work? Go deeper. Did it not? Go up one depth.
> $A$ is always a positive area. Angles in radians.

> 🎮 **Play the chapter:** [The surveyor of the floating islands](https://namansinghpatel.github.io/JEE-Forge/play/application-of-integrals.html) joins the ideas in one story, with points and a boss. It opens in the browser, on the laptop and on the phone.

> 🖨️ **Print it in colour:** [deep-dive.pdf](./assets/deep-dive.pdf)

## 📑 The way down

<img src="./assets/deep/map.webp" width="600" alt="Map of the dive">

1. [Strips, and what lies below](#1-a-plan-for-every-question)
2. [Upper minus lower](#between-two-curves)
3. [Vertical or flat?](#3-vertical-or-horizontal)
4. [The sixth part](#2-why-the-sixth-part)
5. [Slices and caps](#4-two-circles)
6. [Many borders](#regions)
7. [An area that depends on a letter](#parameter)
8. [Not only areas](#5-volumes-turning-a-region)
9. [Areas in space](#7-areas-in-space)
10. [The bottom: everything together](#bottom)
11. [Check your answer in ten seconds](#8-checks)
12. [Exam traps checklist](#9-exam-traps)

New here? Begin with [Learn](./00-learn.md). Related: [Concepts](./01-concepts.md) · [Solved Numericals](./02-solved-numericals.md) · [Formula Sheet](./05-formula-recap.md)

---

<a id="1-a-plan-for-every-question"></a>
## 🤿 1. Strips, and what lies below

🟦⬜⬜⬜⬜⬜⬜⬜⬜

**You know:** $\int_a^bf\thinspace dx=F(b)-F(a)$.<br>
**The next question:** is the integral always the area?

🎬 The orange strip runs along. Below the axis its contribution is negative.

<img src="./assets/deep/depth1.svg" width="600" alt="Moving picture: Integral zero, area four">

<img src="./assets/deep/depth1.webp" width="600" alt="1. Area and integral of cosine">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** Cut into thin strips: height $f(x)$, width $dx$.

**Step 2.** $f\ge0$: $A=\int_a^bf(x)\thinspace dx$.

**Step 3.** Below the axis the integral is **negative**. The area is $\int_a^b|f(x)|\thinspace dx$.

**Step 4.** Find the zeros, integrate each piece alone, add the **absolute values**.

**Step 5.** Symmetry first: two or four equal parts.

**⭐ Result.** $\cos x$ from $0$ to $2\pi$: integral $0$, area $4$

**📎 Also useful.**

**A plan for every question of this chapter**

| You see | Do |
|---|---|
| parabola and line | $\frac{\lvert a\rvert}6(x_2-x_1)^3$ |
| $y^2=\ldots$ | horizontal strips |
| circle and line | sector $\pm$ triangle |
| $\lvert x\rvert+\lvert y\rvert$ | square, geometry |
| $\ln$, $\sin^{-1}$ | turn: $dy$ |
| "region $\lbrace (x,y):\ldots\rbrace$" | borders, test points, cut |
| "for which $m$" | $A(m)$, then solve |

- Only even powers of $y$: mirror at the $x$-axis. Only even powers of $x$: at the $y$-axis. Both: $4$ times the first quadrant.
- One arch of $\sin x$: $2$. One arch of $a\sin bx$: $\dfrac{2a}b$.

</details>

> 🟡 **Key idea:** Sketch first. One minute for the picture saves the sign.

> 🟢 **Tip:** Test the size: compare with the rectangle or triangle around the region.

> 🔴 **Careful:** "Find the integral" and "find the area" are different questions.



### ✋ Your turn

Area between $y=x^3$ and the $x$-axis from $-1$ to $2$?

<details><summary>💡 Hint</summary>

Zero at $0$.

</details>

<details><summary>✅ Answer</summary>

$\dfrac14+4=\mathbf{\dfrac{17}4}$.

</details>

### 🎓 Exam level

$y=x^2-4x+3$, the axes and $x=3$: integral and area from $0$ to $3$?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Zeros $1$ and $3$.

</details>

<details><summary>✅ <b>Solution</b></summary>

$\int_0^1=\dfrac43$, $\int_1^3=-\dfrac43$. Integral $\mathbf0$, area $\mathbf{\dfrac83}$.

**🔍 Test.** The part below: $\dfrac{(3-1)^3}6=\dfrac43$. Right.

</details>

🎯 **More of this kind:** [B1](./02-solved-numericals.md#b1) · [B3](./02-solved-numericals.md#b3) · [B5](./02-solved-numericals.md#b5) · [B8](./02-solved-numericals.md#b8) · [B11](./02-solved-numericals.md#b11) · [P1](./03-practice.md#p1) · [P2](./03-practice.md#p2) · [P4](./03-practice.md#p4) · [P8](./03-practice.md#p8) · [P9](./03-practice.md#p9) · [P11](./03-practice.md#p11) · [P12](./03-practice.md#p12) · [P13](./03-practice.md#p13) · [P17](./03-practice.md#p17) · [P20](./03-practice.md#p20)

⬇️ **Why go deeper?** Mostly the region lies between two curves.

---

<a id="between-two-curves"></a>
## 🤿 2. Upper minus lower

🟦🟦⬜⬜⬜⬜⬜⬜⬜

**You know:** strips.<br>
**The next question:** how long is a strip between two curves?

🎬 The strip hangs on the red line and stands on the blue parabola.

<img src="./assets/deep/depth2.svg" width="600" alt="Moving picture: Upper minus lower">

<img src="./assets/deep/depth2.webp" width="600" alt="2. Area between line and parabola">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** Common points: $f(x)=g(x)$.

**Step 2.** Who is above? Test **one** number in between.

**Step 3.** $A=\int_a^b(\text{upper}-\text{lower})\thinspace dx$.

**Step 4.** Above or below the axis does not matter here.

**Step 5.** Do they cross in between? Then cut there.

**⭐ Result.** $A=\int_a^b\left\lvert f(x)-g(x)\right\rvert dx$

**📎 Also useful.**

- $\sin x$ and $\cos x$ cross at $\frac\pi4,\frac{5\pi}4,\ldots$: between two neighbours the area is $2\sqrt2$.
- Side borders like $x=0$, $x=3$: perhaps the curves do not meet at all there.
- Adding the same function to both curves does not change the area.
- Two parabolas $y=a_1x^2+\ldots$, $y=a_2x^2+\ldots$: the difference is again a parabola (depth 4).

</details>

> 🟡 **Key idea:** The $x$-axis is only a special lower curve: $y=0$.

> 🟢 **Tip:** Simplify the difference first, then integrate once.

> 🔴 **Careful:** Find **all** common points, also those you do not see at once.



### ✋ Your turn

Area between $y=x$ and $y=x^2$?

<details><summary>💡 Hint</summary>

$0$ to $1$.

</details>

<details><summary>✅ Answer</summary>

$\dfrac12-\dfrac13=\mathbf{\dfrac16}$.

</details>

### 🎓 Exam level

(a) $y=x^2+2$, $y=x$, $x=0$, $x=3$? (b) $y=e^x$, $y=e^{-x}$, $x=1$?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

(a) They never meet.

</details>

<details><summary>✅ <b>Solution</b></summary>

**(a)** $\int_0^3(x^2+2-x)\thinspace dx=9+6-\dfrac92=\mathbf{\dfrac{21}2}$.

**(b)** From $0$ to $1$: $\left[e^x+e^{-x}\right]_0^1=\mathbf{e+\dfrac1e-2}$.

**🔍 Test.** (b) $1.09$; triangle with the sides $1$ and $2.35$: $1.18$. Possible. Right.

</details>

🎯 **More of this kind:** [B13](./02-solved-numericals.md#b13) · [B14](./02-solved-numericals.md#b14) · [M1](./02-solved-numericals.md#m1) · [M8](./02-solved-numericals.md#m8) · [P3](./03-practice.md#p3) · [P6](./03-practice.md#p6) · [P15](./03-practice.md#p15) · [P23](./03-practice.md#p23) · [P25](./03-practice.md#p25) · [P26](./03-practice.md#p26) · [P28](./03-practice.md#p28) · [P30](./03-practice.md#p30) · [A11](./02-solved-numericals.md#a11)

⬇️ **Why go deeper?** Sometimes the upper curve changes. Then turn your head.

---

<a id="3-vertical-or-horizontal"></a>
## 🤿 3. Vertical or flat?

🟦🟦🟦⬜⬜⬜⬜⬜⬜

**You know:** upper minus lower.<br>
**The next question:** what do you do with a parabola lying on its side?

🎬 Each flat strip begins at the blue parabola and ends at the red line.

<img src="./assets/deep/depth3.svg" width="600" alt="Moving picture: Lay the strips flat">

<img src="./assets/deep/depth3.webp" width="600" alt="3. Horizontal strips">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** Write the curves as $x=\ldots$.

**Step 2.** $A=\int_c^d(\text{right}-\text{left})\thinspace dy$.

**Step 3.** The limits are $y$-**values**.

**Step 4.** Good for $y^2=\ldots$, $\ln x$, $\sin^{-1}x$, and when the upper curve would change.

**Step 5.** Take the way with fewer pieces.

**⭐ Result.** same region, same area, less work

**📎 Also useful.**

**Example:** $y^2=2x+1$ and $y=x-1$.

- vertical: two pieces, since below $x=0$ both borders belong to the parabola
- horizontal: one piece: $\int_{-1}^3\left(y+1-\frac{y^2-1}2\right)dy=\frac{16}3$

- $y^2=4ax$ and $x=a$: $\dfrac{8a^2}3$ (**both** branches).
- Area beside $y=f(x)$ on the $y$-axis = area under the inverse function.
- $y=\ln x$, from $y=0$ to $y=1$, up to the $y$-axis: $\int_0^1e^y\thinspace dy=e-1$.

</details>

> 🟡 **Key idea:** Turn the paper by $90^\circ$: right becomes upper.

> 🟢 **Tip:** Count the corners where the border changes: that tells you the better direction.

> 🔴 **Careful:** $y^2=4ax$ has two branches: $y=\pm2\sqrt{ax}$.



### ✋ Your turn

Area between $y^2=4x$ and $x=3$?

<details><summary>💡 Hint</summary>

$2\int_0^32\sqrt x\thinspace dx$.

</details>

<details><summary>✅ Answer</summary>

$\mathbf{8\sqrt3}$.

</details>

### 🎓 Exam level

Area between $y^2=4x$ and $y=2x-4$?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Flat strips.

</details>

<details><summary>✅ <b>Solution</b></summary>

$y^2=2(y+4)$: $y=-2,\ 4$. $\int_{-2}^4\left(\dfrac{y+4}2-\dfrac{y^2}4\right)dy=\mathbf9$.

**🔍 Test.** Depth 4: $\dfrac14\cdot\dfrac{6^3}6=9$. Right.

</details>

🎯 **More of this kind:** [B7](./02-solved-numericals.md#b7) · [B9](./02-solved-numericals.md#b9) · [B15](./02-solved-numericals.md#b15) · [M11](./02-solved-numericals.md#m11) · [M14](./02-solved-numericals.md#m14) · [P7](./03-practice.md#p7) · [P14](./03-practice.md#p14) · [P22](./03-practice.md#p22) · [P24](./03-practice.md#p24) · [P29](./03-practice.md#p29) · [P39](./03-practice.md#p39) · [P42](./03-practice.md#p42) · [A3](./02-solved-numericals.md#a3) · [JM2](./06-iit-jee.md#jm2)

⬇️ **Why go deeper?** Parabola and line occur so often that they have their own formula.

---

<a id="2-why-the-sixth-part"></a>
## 🤿 4. The sixth part

🟦🟦🟦🟦⬜⬜⬜⬜⬜

**You know:** difference of parabola and line.<br>
**The next question:** how do you get the area without integrating?

🎬 One large triangle, two small ones, four smaller ones: together the whole arch.

<img src="./assets/deep/depth4.svg" width="600" alt="Moving picture: Two thirds of the box">

<img src="./assets/deep/depth4.webp" width="600" alt="4. Archimedes triangles">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** Parabola and line meet at $x_1,x_2$. Difference: $a(x-x_1)(x-x_2)$.

**Step 2.** $\int_{x_1}^{x_2}(x-x_1)(x_2-x)\thinspace dx=\dfrac{(x_2-x_1)^3}6$.

**Step 3.** So $A=\dfrac{|a|}6(x_2-x_1)^3$.

**Step 4.** With $D$ of the difference: $A=\dfrac{D^{3/2}}{6a^2}$: no roots needed.

**Step 5.** **Archimedes:** the arch fills $\frac23$ of the box around it.

**⭐ Result.** $A=\dfrac{|a|}6\thinspace(x_2-x_1)^3$

**📎 Also useful.**

| Region | Area |
|---|---|
| $y^2=4ax$ and $y=mx$ | $\frac{8a^2}{3m^3}$ |
| $y^2=4ax$ and $x^2=4by$ | $\frac{16ab}3$ |

- Also for two parabolas: $a$ is the difference of the two leading numbers.
- For lying parabolas with $y$ in place of $x$.

</details>

> 🟡 **Key idea:** Only the distance of the two points and $|a|$ count.

> 🟢 **Tip:** Given area, unknown line: $D^{3/2}=6a^2A$.

> 🔴 **Careful:** Only if line and parabola are the **whole** border.



### ✋ Your turn

Area between $y=x^2$ and $y=2x+3$?

<details><summary>💡 Hint</summary>

$-1$ and $3$.

</details>

<details><summary>✅ Answer</summary>

$\dfrac{4^3}6=\mathbf{\dfrac{32}3}$.

</details>

### 🎓 Exam level

(a) $y=4-x^2$ above the $x$-axis? (b) $y=mx$ ($m\gt0$) cuts the area $36$ off $y=x^2$: $m$? (c) $y^2=4x$ and $x^2=4y$?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Formulas.

</details>

<details><summary>✅ <b>Solution</b></summary>

**(a)** $\dfrac{4^3}6=\mathbf{\dfrac{32}3}$. **(b)** $\dfrac{m^3}6=36$: $m=\mathbf6$. **(c)** $\mathbf{\dfrac{16}3}$.

**🔍 Test.** (c) $\int_0^4\left(2\sqrt x-\dfrac{x^2}4\right)dx=\dfrac{32}3-\dfrac{16}3$. Right.

</details>

🎯 **More of this kind:** [B6](./02-solved-numericals.md#b6) · [B12](./02-solved-numericals.md#b12) · [M2](./02-solved-numericals.md#m2) · [M10](./02-solved-numericals.md#m10) · [P16](./03-practice.md#p16) · [JM1](./06-iit-jee.md#jm1)

⬇️ **Why go deeper?** The circle has its own shortcut, too.

---

<a id="4-two-circles"></a>
## 🤿 5. Slices and caps

🟦🟦🟦🟦🟦⬜⬜⬜⬜

**You know:** circle, radians.<br>
**The next question:** how do you cut a piece off a circle?

🎬 Slice minus triangle leaves the orange cap.

<img src="./assets/deep/depth5.svg" width="600" alt="Moving picture: Slice minus triangle">

<img src="./assets/deep/depth5.webp" width="600" alt="5. Sector minus triangle">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** **Slice** (sector): $\frac12r^2\theta$. **Triangle:** $\frac12r^2\sin\theta$.

**Step 2.** **Cap** (segment): $\frac12r^2(\theta-\sin\theta)$.

**Step 3.** **Ellipse:** $\pi ab$: a pressed circle. Parts of it: press the circle part.

**Step 4.** Or: $\int\sqrt{a^2-x^2}\thinspace dx=\frac x2\sqrt{a^2-x^2}+\frac{a^2}2\sin^{-1}\frac xa$.

**Step 5.** Circle with a parabola: part under the parabola $+$ cap.

**⭐ Result.** cap $=\dfrac{r^2}2(\theta-\sin\theta)$

**📎 Also useful.**

**Two circles.** Same radius $r$, centres at distance $r$: the common part is

$$2\left(\frac{r^2}2\cdot\frac{2\pi}3-\frac{r^2}2\sin\frac{2\pi}3\right)=r^2\left(\frac{2\pi}3-\frac{\sqrt3}2\right)$$

Two equal segments. No integral needed.

- Ellipse and the chord through two vertices: $\dfrac{ab}4(\pi-2)$.
- The angle: from the point of intersection with $\tan$ or $\cos$.

</details>

> 🟡 **Key idea:** Geometry first, integral only if there is no other way.

> 🟢 **Tip:** "Smaller part": $\theta\lt\pi$. The larger one is the rest of the circle.

> 🔴 **Careful:** $\theta$ in radians, and $\sin^{-1}$ too.



### ✋ Your turn

Area of $\dfrac{x^2}9+\dfrac{y^2}4=1$?

<details><summary>💡 Hint</summary>

$\pi ab$.

</details>

<details><summary>✅ Answer</summary>

$\mathbf{6\pi}$.

</details>

### 🎓 Exam level

(a) Smaller part of $x^2+y^2=4$ cut off by $x+y=2$? (b) Part of $x^2+y^2=16$ inside $y^2=6x$?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

(a) $\theta=\frac\pi2$. (b) Meet at $x=2$.

</details>

<details><summary>✅ <b>Solution</b></summary>

**(a)** $\dfrac42\left(\dfrac\pi2-1\right)=\mathbf{\pi-2}$.

**(b)** Parabola part: $2\int_0^2\sqrt{6x}\thinspace dx=\dfrac{16\sqrt3}3$. Cap with $\theta=\dfrac{2\pi}3$: $8\left(\dfrac{2\pi}3-\dfrac{\sqrt3}2\right)$. Together $\mathbf{\dfrac43\left(4\pi+\sqrt3\right)}$.

**🔍 Test.** (b) $19.1$; the right half of the circle has $25.1$. Possible. Right.

</details>

🎯 **More of this kind:** [B2](./02-solved-numericals.md#b2) · [B4](./02-solved-numericals.md#b4) · [M3](./02-solved-numericals.md#m3) · [M4](./02-solved-numericals.md#m4) · [M5](./02-solved-numericals.md#m5) · [M6](./02-solved-numericals.md#m6) · [M12](./02-solved-numericals.md#m12) · [P5](./03-practice.md#p5) · [P18](./03-practice.md#p18) · [P21](./03-practice.md#p21) · [P27](./03-practice.md#p27) · [P37](./03-practice.md#p37) · [JM9](./06-iit-jee.md#jm9) · [JM10](./06-iit-jee.md#jm10) · [JA10](./06-iit-jee.md#ja10)

⬇️ **Why go deeper?** Now regions with many conditions.

---

<a id="regions"></a>
## 🤿 6. Many borders

🟦🟦🟦🟦🟦🟦⬜⬜⬜

**You know:** upper and lower curve.<br>
**The next question:** how do you read $\lbrace(x,y):y\le\ldots,\ y\ge\ldots\rbrace$?

🎬 Until $x=1$ the parabola is the lower roof, then the line.

<img src="./assets/deep/depth6.svg" width="600" alt="Moving picture: Below both roofs">

<img src="./assets/deep/depth6.webp" width="600" alt="6. Region under two roofs">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** Draw each border as an equation.

**Step 2.** Which side? Test a point, for example $(0,0)$ or $(1,0)$.

**Step 3.** "And": all conditions together. $y\le f$ **and** $y\le g$: below the **lower** one.

**Step 4.** Where the border changes, cut the integral.

**Step 5.** Straight borders: triangles and squares need no integral.

**⭐ Result.** $|x|+|y|=a$: a square with the area $2a^2$

**📎 Also useful.**

- $y=|x-a|$: a V with the corner at $a$. $y=|f(x)|$: fold the lower part up.
- $[x]$: rectangles between whole numbers. $x|x|$: $x^2$ on the right, $-x^2$ on the left.
- $\min(f,g)$, $\max(f,g)$: cut where $f=g$.
- Region symmetric in $x$ and $y$: mirror at $y=x$, twice one half.
- $\frac{|x|}a+\frac{|y|}b=1$: area $2ab$.

</details>

> 🟡 **Key idea:** The picture is the solution. The integral only writes it down.

> 🟢 **Tip:** Write the corners into the sketch: they are the limits.

> 🔴 **Careful:** $\le$ and $\ge$ in one line: mark each side with a small arrow.



### ✋ Your turn

Area of $|x|+|y|\le3$?

<details><summary>💡 Hint</summary>

$2a^2$.

</details>

<details><summary>✅ Answer</summary>

$\mathbf{18}$.

</details>

### 🎓 Exam level

(a) $0\le x\le2$, $0\le y\le x^2+1$, $y\le x+1$? (b) Between $\sin x$ and $\cos x$ from $0$ to $\frac\pi2$?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Cut at $1$; cut at $\frac\pi4$.

</details>

<details><summary>✅ <b>Solution</b></summary>

**(a)** $\int_0^1(x^2+1)\thinspace dx+\int_1^2(x+1)\thinspace dx=\dfrac43+\dfrac52=\mathbf{\dfrac{23}6}$.

**(b)** $2(\sqrt2-1)=\mathbf{0.83}$.

**🔍 Test.** (b) Two equal halves, mirror at $\frac\pi4$. Right.

</details>

🎯 **More of this kind:** [B10](./02-solved-numericals.md#b10) · [M7](./02-solved-numericals.md#m7) · [M9](./02-solved-numericals.md#m9) · [M13](./02-solved-numericals.md#m13) · [P10](./03-practice.md#p10) · [P19](./03-practice.md#p19) · [P31](./03-practice.md#p31) · [P36](./03-practice.md#p36) · [P44](./03-practice.md#p44) · [P45](./03-practice.md#p45) · [A2](./02-solved-numericals.md#a2) · [A9](./02-solved-numericals.md#a9) · [A12](./02-solved-numericals.md#a12) · [JM3](./06-iit-jee.md#jm3) · [JM4](./06-iit-jee.md#jm4) · [JM6](./06-iit-jee.md#jm6) · [JM7](./06-iit-jee.md#jm7) · [JM8](./06-iit-jee.md#jm8) · [JA2](./06-iit-jee.md#ja2) · [JA3](./06-iit-jee.md#ja3) · [JA5](./06-iit-jee.md#ja5) · [JA7](./06-iit-jee.md#ja7)

⬇️ **Why go deeper?** What if a border is not fixed yet?

---

<a id="parameter"></a>
## 🤿 7. An area that depends on a letter

🟦🟦🟦🟦🟦🟦🟦⬜⬜

**You know:** $A=\dfrac{D^{3/2}}{6a^2}$, $A'=0$.<br>
**The next question:** which line cuts off the smallest piece?

🎬 The line turns about the black point. The yellow area is smallest when the point is the middle of the chord.

<img src="./assets/deep/depth7.svg" width="600" alt="Moving picture: The line through a fixed point">

<img src="./assets/deep/depth7.webp" width="600" alt="7. Smallest chord area">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** Set up $A$ with the letter: $A(m)$.

**Step 2.** Given area: solve. Smallest area: $A'(m)=0$.

**Step 3.** "Into equal parts": area up to $k$ $=\frac12$ of the whole.

**Step 4.** **Tangent:** write it first, find contact and zero, then subtract triangles.

**Step 5.** **Function from an area:** $\int_a^xf(t)\thinspace dt=G(x)$ gives $f=G'$.

**⭐ Result.** through a fixed point inside: smallest area if it is the **middle** of the chord

**📎 Also useful.**

**Curves with a parameter** $t$: $A=\left\lvert\displaystyle\int y\thinspace\frac{dx}{dt}\thinspace dt\right\rvert$.

| Curve | Area |
|---|---|
| cycloid $x=a(t-\sin t),\ y=a(1-\cos t)$, one arch | $3\pi a^2$ |
| astroid $x^{2/3}+y^{2/3}=a^{2/3}$ | $\frac38\pi a^2$ |

- Inverse $g$ of $f$: its area is found beside $f$ on the $y$-axis. No formula for $g$ is needed.
- $A(m)$ with $D^{3/2}$: it is enough to make $D$ smallest.

</details>

> 🟡 **Key idea:** First the area as a formula, then the question.

> 🟢 **Tip:** Halving: compare $\int_0^k$ with half the total, not the two halves with each other.

> 🔴 **Careful:** Is the critical value allowed? Sketch the extreme cases.



### ✋ Your turn

The area under $y=x^2$ from $0$ to $k$ is $9$: $k$?

<details><summary>💡 Hint</summary>

$\frac{k^3}3$.

</details>

<details><summary>✅ Answer</summary>

$\mathbf3$.

</details>

### 🎓 Exam level

(a) Lines through $(1,3)$ and the parabola $y=x^2$: smallest area cut off? (b) $y=x^2$, its tangent at $(2,4)$ and the $x$-axis?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

(a) $D(m)$. (b) Zero at $1$.

</details>

<details><summary>✅ <b>Solution</b></summary>

**(a)** $x^2-mx+m-3=0$: $D=m^2-4m+12$, smallest $8$ at $m=2$: $\dfrac{8^{3/2}}6=\mathbf{\dfrac{8\sqrt2}3}$.

**(b)** $\int_0^2x^2dx-\dfrac12\cdot1\cdot4=\dfrac83-2=\mathbf{\dfrac23}$.

**🔍 Test.** (a) $x_1+x_2=m=2$: the middle is $x=1$. Right.

</details>

🎯 **More of this kind:** [M15](./02-solved-numericals.md#m15) · [A1](./02-solved-numericals.md#a1) · [A4](./02-solved-numericals.md#a4) · [A5](./02-solved-numericals.md#a5) · [A6](./02-solved-numericals.md#a6) · [A7](./02-solved-numericals.md#a7) · [A8](./02-solved-numericals.md#a8) · [A10](./02-solved-numericals.md#a10) · [A13](./02-solved-numericals.md#a13) · [A14](./02-solved-numericals.md#a14) · [A15](./02-solved-numericals.md#a15) · [P32](./03-practice.md#p32) · [P33](./03-practice.md#p33) · [P34](./03-practice.md#p34) · [P35](./03-practice.md#p35) · [P38](./03-practice.md#p38) · [P40](./03-practice.md#p40) · [P43](./03-practice.md#p43) · [JM5](./06-iit-jee.md#jm5) · [JA1](./06-iit-jee.md#ja1) · [JA4](./06-iit-jee.md#ja4) · [JA6](./06-iit-jee.md#ja6) · [JA8](./06-iit-jee.md#ja8)

⬇️ **Why go deeper?** Strips can also become discs, work or mean values.

---

<a id="5-volumes-turning-a-region"></a>
## 🤿 8. Not only areas

🟦🟦🟦🟦🟦🟦🟦🟦⬜

**You know:** adding up thin pieces.<br>
**The next question:** what else can one add up with an integral?

🎬 Each strip, turned round the axis, becomes a thin disc.

<img src="./assets/deep/depth8.svg" width="600" alt="Moving picture: Spin it">

<img src="./assets/deep/depth8.webp" width="600" alt="8. Solid of revolution">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** **Volume:** disc $\pi f(x)^2dx$: $V=\pi\int_a^bf(x)^2\thinspace dx$.

**Step 2.** **Mean value:** $\dfrac1{b-a}\int_a^bf\thinspace dx$.

**Step 3.** **Work** = area under $F(x)$, **distance** = area under $|v(t)|$, **charge** = area under $I(t)$.

**Step 4.** $pV$ diagram: work of the gas = area; a full circle: the enclosed area.

**Step 5.** Endless regions can have a finite area: $\int_1^\infty\dfrac{dx}{x^2}=1$.

**⭐ Result.** thin piece $\times$ how many $\to$ integral

**📎 Also useful.**

- $y=\sqrt{R^2-x^2}$: ball $\frac43\pi R^3$.
- $y=\frac rhx$: cone $\frac13\pi r^2h$.
- Volumes are not in the JEE Maths syllabus, but now you know where the $\frac13$ comes from.

<a id="6-mean-value-and-work"></a>

- Mean of $\sin^2$ over a period: $\frac12$; of $\sin$ over half a period: $\frac2\pi$ (needed for alternating current).

</details>

> 🟡 **Key idea:** Ask: what is one thin piece? Then add.

> 🟢 **Tip:** The unit of the area is (unit up) $\times$ (unit to the right): N$\cdot$m is work.

> 🔴 **Careful:** Distance needs $|v|$, displacement needs $v$.



### ✋ Your turn

$y=\sqrt x$ from $0$ to $4$, turned about the $x$-axis: volume?

<details><summary>💡 Hint</summary>

$\pi\int x\thinspace dx$.

</details>

<details><summary>✅ Answer</summary>

$\mathbf{8\pi}$.

</details>

### 🎓 Exam level

(a) Mean of $\sin x$ on $[0,\pi]$? (b) Cone with $r=3$, $h=4$ from the integral? (c) $v=6t-t^2$ from $0$ to $9$: displacement and distance?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

(c) Zero at $6$.

</details>

<details><summary>✅ <b>Solution</b></summary>

**(a)** $\mathbf{\dfrac2\pi}$. **(b)** $\pi\int_0^4\dfrac9{16}x^2dx=\mathbf{12\pi}$.

**(c)** $\int_0^6=36$, $\int_6^9=-36$: displacement $\mathbf0$, distance $\mathbf{72}$.

**🔍 Test.** (b) $\frac13\pi\cdot9\cdot4=12\pi$. Right.

</details>

🎯 **More of this kind:** [P41](./03-practice.md#p41) · [JA9](./06-iit-jee.md#ja9)

⬇️ **Why go deeper?** The most beautiful area law was found by Kepler.

---

<a id="7-areas-in-space"></a>
## 🤿 9. Areas in space

🟦🟦🟦🟦🟦🟦🟦🟦🟦

**You know:** ellipse: $\pi ab$.<br>
**The next question:** what has the speed of a comet to do with areas?

🎬 Four slices for four equal times. All have the same area.

<img src="./assets/deep/depth9.svg" width="600" alt="Moving picture: Equal areas in equal times">

<img src="./assets/deep/depth9.webp" width="600" alt="9. Kepler equal areas">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** **Kepler's second law:** the line from the Sun to a planet covers equal areas in equal times.

**Step 2.** Total area $\pi ab$, so per second $\dfrac{\pi ab}T$.

**Step 3.** At the nearest and the farthest point: area per second $=\frac12rv$. So $r_1v_1=r_2v_2$.

**Step 4.** **Solar panels:** the energy of a satellite in one orbit is the area under the power curve. In the shadow of the Earth the curve is $0$.

**Step 5.** **How bright is a star?** The area under its spectrum. It grows with $T^4$.

**⭐ Result.** $\dfrac12rv=\dfrac{\pi ab}T$

**📎 Also useful.**

- With $b=a\sqrt{1-e^2}$, nearest distance $a(1-e)$, farthest $a(1+e)$.
- Distances in astronomical units (AU), time in years: $1$ AU per year $=4.74$ km/s.
- **Transit of a planet:** the dip in the light curve is the ratio of two disc areas: $\left(\frac{r}{R}\right)^2$. So one finds the size of a planet nobody has ever seen.

</details>

> 🟡 **Key idea:** Equal areas: near the Sun fast, far away slow.

> 🟢 **Tip:** $\frac12rv$ is true only where $r$ and $v$ are at a right angle.

> 🔴 **Careful:** The Sun is in the focus, not in the centre.



### ✋ Your turn

A star loses $1\%$ of its light when a planet passes in front of it. $\dfrac rR$?

<details><summary>💡 Hint</summary>

$\left(\frac rR\right)^2=0.01$.

</details>

<details><summary>✅ Answer</summary>

$\mathbf{0.1}$: like Jupiter and the Sun.

</details>

### 🎓 Exam level

Halley's comet: $a=17.8$ AU, $e=0.967$, $T=76$ years. (a) Area per year? (b) Speed at the nearest point? (c) At the farthest?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

$b=a\sqrt{1-e^2}$, then $\frac12rv$.

</details>

<details><summary>✅ <b>Solution</b></summary>

**(a)** $b=4.54$: $\dfrac{\pi\cdot17.8\cdot4.54}{76}=\mathbf{3.34}$ AU$^2$.

**(b)** $r=0.587$ AU: $v=\dfrac{2\cdot3.34}{0.587}=11.4$ AU/year $=\mathbf{54}$ **km/s**.

**(c)** $r=35.0$ AU: $\mathbf{0.90}$ **km/s**.

**🔍 Test.** Ratio $\dfrac{1+e}{1-e}=60$, and $\dfrac{54}{0.9}=60$. Right.

</details>

🎯 **More of this kind:** [B4](./02-solved-numericals.md#b4) · [JA10](./06-iit-jee.md#ja10)

⬇️ **Why go deeper?** You are at the bottom. Now put everything together.

---

<a id="bottom"></a>
## 💎 10. The bottom: everything together

🟦🟦🟦🟦🟦🟦🟦🟦🟦 💎

Nine depths, but only **three ideas**:

| Idea | Depths | In one sentence |
|---|---|---|
| Strips | 1, 2, 3, 6 | Upper minus lower, or right minus left; cut where the border changes. |
| Shortcuts | 4, 5 | The sixth part for parabolas, slice minus triangle for circles. |
| Use the area | 7, 8, 9 | With a letter, as a volume or work, and as a law of the sky. |

### 🏁 The last dive

$p$: $y=x^2$ and $g$: $y=x+2$. (a) Area between $p$ and $g$? (b) Area between $p$, $g$ and the $x$-axis ($y\le x^2$, $y\le x+2$, $y\ge0$, $-2\le x\le2$)? (c) For which $c\gt0$ does $y=c$ cut $p$ into a piece with the area $36$? (d) Part of $x^2+y^2=2$ with $y\ge x^2$? (e) Mean value of $x^2$ on $[0,3]$? (f) Which $k$ halves the area under $y=x^2$ from $0$ to $2$?

<details><summary>🧭 <b>Strategy: which depths do I need?</b></summary>

1. Sixth part (depth 4).
2. Lower roof, cut at the crossing (depth 6).
3. Sixth part with a letter (depths 4, 7).
4. Cap plus parabola piece (depth 5).
5. Depth 8.
6. Half the total (depth 7).

</details>

<details><summary>✅ <b>Solution</b></summary>

**(a)** $-1$ and $2$: $\dfrac{27}6=\mathbf{\dfrac92}$.

**(b)** From $-2$ to $-1$ the line, then the parabola: $\dfrac12+\int_{-1}^2x^2dx=\dfrac12+3=\mathbf{\dfrac72}$.

**(c)** $\dfrac{(2\sqrt c)^3}6=36$: $c^{3/2}=27$: $c=\mathbf9$.

**(d)** Meet at $(\pm1,1)$: cap with $\theta=\dfrac\pi2$: $\dfrac\pi2-1$; parabola up to $y=1$: $\dfrac43$: $\mathbf{\dfrac\pi2+\dfrac13}$.

**(e)** $\dfrac93=\mathbf3$.

**(f)** $\dfrac{k^3}3=\dfrac43$: $k=\mathbf{\sqrt[3]4}$.

**🔍 Does it make sense?** (d) $1.90$; half the circle has $3.14$ ✓ (f) $1.59$, right of the middle ✓

</details>

🎮 **Solved it alone? Now play the boss:** [The surveyor of the floating islands](https://namansinghpatel.github.io/JEE-Forge/play/application-of-integrals.html)

---

<a id="8-checks"></a>
## 🔍 11. Check your answer in ten seconds

<img src="./assets/deep/checks.webp" width="600" alt="Check your answer in ten seconds">

<details><summary>📝 Text version (copy / search)</summary>

- **Sketch** made?
- **All** common points?
- Upper minus lower in **every** piece?
- $dy$: limits are $y$-values?
- Size possible?

</details>

> 🟢 **Tip:** Draw the rectangle around the region. Your area must be smaller, and mostly more than a third of it.

---

<a id="9-exam-traps"></a>
## ⚠️ 12. Exam traps checklist

<img src="./assets/deep/traps.webp" width="600" alt="Exam traps checklist">

<details><summary>📝 Text version (copy / search)</summary>

> 🔴 **Careful:**
>
> - [ ] Sketch made?
> - [ ] All common points found?
> - [ ] Upper minus lower, in **every** piece.
> - [ ] Below the axis: absolute value.
> - [ ] $dy$: limits are $y$-values.
> - [ ] $y^2=4ax$ has two branches.
> - [ ] Symmetry factor $2$ or $4$ not forgotten.
> - [ ] "Smaller part" or "larger part"?
> - [ ] $\sin^{-1}$ in radians.

</details>

---

**Back to:** [Concepts](./01-concepts.md) · [Practice](./03-practice.md) · [IIT-JEE Zone](./06-iit-jee.md)
