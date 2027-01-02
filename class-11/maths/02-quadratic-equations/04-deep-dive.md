# Quadratic Equations — Deep Dive

> **Start at the surface and go down, one step at a time.** Every depth answers a question that the depth above left open. Nothing falls from the sky.
> At each depth: look at the picture, follow the steps, then do **✋ Your turn** on paper. Did it work? Go deeper. Did it not? Go up one depth.
> $D=b^2-4ac$ is the discriminant, $\alpha$ and $\beta$ are the roots. In physics we take $g=10\ \mathrm{m/s^2}$.

> 🎮 **Play the chapter:** [The fountain garden](https://namansinghpatel.github.io/JEE-Forge/play/quadratics.html) joins the ideas in one story, with points and a boss. It opens in the browser, on the laptop and on the phone.

> 🖨️ **Print it in colour:** [deep-dive.pdf](./assets/deep-dive.pdf)

## 📑 The way down

<img src="./assets/deep/map.webp" width="600" alt="Map of the dive">

1. [The missing corner](#1-where-the-formula-comes-from)
2. [Sum and product](#sum-product)
3. [High powers on a ladder](#3-newton-s-trick-for-high-powe)
4. [Six signs in one picture](#2-six-signs-from-one-graph)
5. [Where are the roots?](#4-position-of-roots-draw-then)
6. [One line that moves](#5-separate-the-parameter)
7. [Only whole numbers](#6-integer-roots)
8. [A ball knows quadratics](#8-quadratics-in-physics)
9. [Mirrors and transits](#9-how-astronomers-use-quadrati)
10. [The bottom: everything together](#bottom)
11. [Check your answer in ten seconds](#8-checks)
12. [Exam traps checklist](#9-exam-traps)

New here? Begin with [Learn](./00-learn.md). Related: [Concepts](./01-concepts.md) · [Solved Numericals](./02-solved-numericals.md) · [Formula Sheet](./05-formula-recap.md)

---

<a id="1-where-the-formula-comes-from"></a>
## 🤿 1. The missing corner

🟦⬜⬜⬜⬜⬜⬜⬜⬜

**You know:** $(x+p)^2=x^2+2px+p^2$.<br>
**The next question:** where does the formula come from?

🎬 The red corner flies in and makes the square complete.

<img src="./assets/deep/depth1.svg" width="600" alt="Moving picture: The missing corner">

<img src="./assets/deep/depth1.webp" width="600" alt="1. Completing the square">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** $x^2+6x$ is a square of side $x$ with two strips of width $3$. One corner is missing: $3\cdot3=9$.

**Step 2.** Add the corner on both sides. The left side is now **one** square.

**Step 3.** Take the root: two answers, plus and minus.

**Step 4.** Do the same with letters, after multiplying by $4a$: $(2ax+b)^2=b^2-4ac$.

**Step 5.** A square is never negative. So $D=b^2-4ac$ decides **how many** real roots there are.

**⭐ Result.** $(2ax+b)^2=D\quad\Rightarrow\quad x=\dfrac{-b\pm\sqrt D}{2a}$

**📎 Also useful.**

- $D\gt 0$: two roots. $D=0$: one double root. $D\lt 0$: no real root (a pair $p\pm iq$ if $a$, $b$, $c$ are real).
- $a$, $b$, $c$ rational: $D$ a perfect square gives rational roots, otherwise a pair $p\pm\sqrt q$.
- If $a+b+c=0$, one root is $1$, the other $\dfrac ca$.

**Hidden quadratics.** Look for something and its square:

| Equation | Put |
|---|---|
| $x^4-5x^2+4=0$ | $y=x^2$ |
| $9^x-12\cdot3^x+27=0$ | $y=3^x\gt0$ |
| $x+\sqrt x=6$ | $y=\sqrt x\ge0$ |
| $x^2+\dfrac1{x^2}$ with $x+\dfrac1x$ | $y=x+\dfrac1x$ |

The trick with $4a$ was described by the Indian mathematician Sridhara more than a thousand years ago. In India the formula carries his name.

</details>

> 🟡 **Key idea:** Before the formula: does it factorise? Is $a+b+c=0$?

> 🟢 **Tip:** $b$ even: $x=\dfrac{-b/2\pm\sqrt{(b/2)^2-ac}}a$ keeps the numbers small.

> 🔴 **Careful:** Never divide by $x$: you lose the root $0$. And $a$ itself may be $0$.



### ✋ Your turn

Solve $x^2+6x-16=0$ with the missing corner.

<details><summary>💡 Hint</summary>

$+9$ on both sides.

</details>

<details><summary>✅ Answer</summary>

$(x+3)^2=25$: $x=\mathbf2$ or $\mathbf{-8}$.

</details>

### 🎓 Exam level

Solve $9^x-4\cdot3^{x+1}+27=0$.

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

$9^x=(3^x)^2$ and $3^{x+1}=3\cdot3^x$.

</details>

<details><summary>✅ <b>Solution</b></summary>

$y=3^x$: $y^2-12y+27=0$, so $y=3$ or $9$.

$x=\mathbf1$ or $\mathbf2$.

**🔍 Test.** $x=1$: $9-36+27=0$. $x=2$: $81-108+27=0$. Right.

</details>

🎯 **More of this kind:** [B1](./02-solved-numericals.md#b1) · [B2](./02-solved-numericals.md#b2) · [B3](./02-solved-numericals.md#b3) · [B4](./02-solved-numericals.md#b4) · [B5](./02-solved-numericals.md#b5) · [B9](./02-solved-numericals.md#b9) · [B15](./02-solved-numericals.md#b15) · [M10](./02-solved-numericals.md#m10) · [M11](./02-solved-numericals.md#m11) · [M12](./02-solved-numericals.md#m12) · [A6](./02-solved-numericals.md#a6) · [A13](./02-solved-numericals.md#a13) · [P1](./03-practice.md#p1) · [P2](./03-practice.md#p2) · [P3](./03-practice.md#p3) · [P4](./03-practice.md#p4) · [P7](./03-practice.md#p7) · [P25](./03-practice.md#p25) · [P26](./03-practice.md#p26) · [P38](./03-practice.md#p38) · [P40](./03-practice.md#p40) · [JM1](./06-iit-jee.md#jm1) · [JM4](./06-iit-jee.md#jm4) · [JM10](./06-iit-jee.md#jm10) · [JA5](./06-iit-jee.md#ja5) · [JA8](./06-iit-jee.md#ja8)

⬇️ **Why go deeper?** Often nobody wants the roots themselves. Sum and product are enough.

---

<a id="sum-product"></a>
## 🤿 2. Sum and product

🟦🟦⬜⬜⬜⬜⬜⬜⬜

**You know:** $\alpha$ and $\beta$ are the roots.<br>
**The next question:** what do the coefficients know about the roots?

🎬 The parabola goes up and down. The two roots move like twins, always the same distance from the middle.

<img src="./assets/deep/depth2.svg" width="600" alt="Moving picture: Two roots on a seesaw">

<img src="./assets/deep/depth2.webp" width="600" alt="2. Sum and product of roots">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** $a(x-\alpha)(x-\beta)$ multiplied out gives: $\alpha+\beta=-\dfrac ba$ and $\alpha\beta=\dfrac ca$.

**Step 2.** Each expression that stays the same when you swap $\alpha$ and $\beta$ can be written with sum $s$ and product $p$.

**Step 3.** $\alpha^2+\beta^2=s^2-2p$, $\quad(\alpha-\beta)^2=s^2-4p$.

**Step 4.** $\alpha^3+\beta^3=s^3-3ps$, $\quad\dfrac1\alpha+\dfrac1\beta=\dfrac sp$.

**Step 5.** Equation from two numbers: $x^2-(\text{sum})\thinspace x+(\text{product})=0$.

**⭐ Result.** $\alpha+\beta=-\dfrac ba,\quad\alpha\beta=\dfrac ca,\quad\lvert\alpha-\beta\rvert=\dfrac{\sqrt D}{\lvert a\rvert}$

**📎 Also useful.**

**New roots without solving.** Put the **inverse** change into the old equation:

| New roots | Replace $x$ by |
|---|---|
| $\alpha+k$ | $x-k$ |
| $k\alpha$ | $\dfrac xk$ |
| $\dfrac1\alpha$ | $\dfrac1x$ (coefficients turned round) |
| $\alpha^2$ | $\sqrt x$, then square |

- **Common root** of two equations: subtract them, so that $x^2$ disappears. Put the result back.
- **Both** roots common: $a:b:c$ equal.
- Roots in ratio $m:n$: call them $mk$ and $nk$.

</details>

> 🟡 **Key idea:** $s$ and $p$ first. Write them down before anything else.

> 🟢 **Tip:** One root known? The other is $-\dfrac ba$ minus it.

> 🔴 **Careful:** Irrational pairs need **rational** coefficients, complex pairs **real** ones.



### ✋ Your turn

$x^2-5x+3=0$. Find $\alpha^2+\beta^2$.

<details><summary>💡 Hint</summary>

$s^2-2p$.

</details>

<details><summary>✅ Answer</summary>

$25-6=\mathbf{19}$.

</details>

### 🎓 Exam level

$\alpha$, $\beta$ are the roots of $x^2-5x+3=0$. Find the equation with the roots $\alpha+\dfrac1\beta$ and $\beta+\dfrac1\alpha$.

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

New sum, new product.

</details>

<details><summary>✅ <b>Solution</b></summary>

**Sum:** $s+\dfrac sp=5+\dfrac53=\dfrac{20}3$.

**Product:** $p+2+\dfrac1p=3+2+\dfrac13=\dfrac{16}3$.

$\mathbf{3x^2-20x+16=0}$.

**🔍 Test.** Old roots about $4.30$ and $0.70$. New: $4.30+1.43=5.74$ and $0.70+0.23=0.93$. Sum $6.67$. Right.

</details>

🎯 **More of this kind:** [B6](./02-solved-numericals.md#b6) · [B7](./02-solved-numericals.md#b7) · [B8](./02-solved-numericals.md#b8) · [M1](./02-solved-numericals.md#m1) · [M2](./02-solved-numericals.md#m2) · [M3](./02-solved-numericals.md#m3) · [M4](./02-solved-numericals.md#m4) · [M5](./02-solved-numericals.md#m5) · [M14](./02-solved-numericals.md#m14) · [M15](./02-solved-numericals.md#m15) · [A12](./02-solved-numericals.md#a12) · [A15](./02-solved-numericals.md#a15) · [P5](./03-practice.md#p5) · [P6](./03-practice.md#p6) · [P13](./03-practice.md#p13) · [P14](./03-practice.md#p14) · [P15](./03-practice.md#p15) · [P16](./03-practice.md#p16) · [P17](./03-practice.md#p17) · [P18](./03-practice.md#p18) · [P27](./03-practice.md#p27) · [P39](./03-practice.md#p39) · [JM8](./06-iit-jee.md#jm8) · [JM9](./06-iit-jee.md#jm9) · [JA10](./06-iit-jee.md#ja10)

⬇️ **Why go deeper?** Squares and cubes are fine. But $\alpha^{10}$?

---

<a id="3-newton-s-trick-for-high-powe"></a>
## 🤿 3. High powers on a ladder

🟦🟦🟦⬜⬜⬜⬜⬜⬜

**You know:** $\alpha$ fulfils its own equation.<br>
**The next question:** how do I find $\alpha^{10}+\beta^{10}$ without tears?

🎬 Two balls jump: the last two numbers together give the next one.

<img src="./assets/deep/depth3.svg" width="600" alt="Moving picture: Powers that follow a rule">

<img src="./assets/deep/depth3.webp" width="600" alt="3. Newton's trick">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** $\alpha$ is a root: $a\alpha^2+b\alpha+c=0$.

**Step 2.** Multiply by $\alpha^{n-2}$: $a\alpha^n+b\alpha^{n-1}+c\alpha^{n-2}=0$.

**Step 3.** The same for $\beta$. Add both.

**Step 4.** So with $S_n=\alpha^n+\beta^n$ each step needs only the **two steps before**.

**Step 5.** Start: $S_0=2$ and $S_1=-\dfrac ba$.

**⭐ Result.** $a\thinspace S_n+b\thinspace S_{n-1}+c\thinspace S_{n-2}=0$

**📎 Also useful.**

- It also holds for $S_n=\alpha^n-\beta^n$ and for every $S_n=p\alpha^n+q\beta^n$.
- **Example:** $x^2-x-1=0$: $S_n=S_{n-1}+S_{n-2}$ with $S_0=2$, $S_1=1$: $2,1,3,4,7,11,18$.
- **Lowering a power:** from $x^2=5x-3$ follows $x^3=5x^2-3x=22x-15$.
- Cubic $x^3+px^2+qx+r=0$: $\sum\alpha=-p$, $\sum\alpha\beta=q$, $\alpha\beta\gamma=-r$.

</details>

> 🟡 **Key idea:** If a question shows powers like $\alpha^{10}$, nobody expects you to calculate them. Look for this relation.

> 🟢 **Tip:** Write it as "next $=\dots$": for $x^2-6x-2=0$: $S_{10}=6S_9+2S_8$.

> 🔴 **Careful:** $S_0=\alpha^0+\beta^0=2$, not $1$. For $\alpha^n-\beta^n$ it is $0$.



### ✋ Your turn

$x^2-x-1=0$: $\alpha^5+\beta^5$?

<details><summary>💡 Hint</summary>

Climb the ladder.

</details>

<details><summary>✅ Answer</summary>

$2,1,3,4,7,\mathbf{11}$.

</details>

### 🎓 Exam level

$\alpha\gt\beta$ are the roots of $x^2-6x-2=0$ and $a_n=\alpha^n-\beta^n$. Find $\dfrac{a_{10}-2a_8}{2a_9}$.

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Ladder for $n=10$.

</details>

<details><summary>✅ <b>Solution</b></summary>

$a_{10}=6a_9+2a_8$, so $a_{10}-2a_8=6a_9$.

$\dfrac{6a_9}{2a_9}=\mathbf3$.

**🔍 Test.** Small case: $a_0=0$, $a_1=d$, $a_2=6d$: $\dfrac{a_2-2a_0}{2a_1}=3$. Right.

</details>

🎯 **More of this kind:** [A5](./02-solved-numericals.md#a5) · [P19](./03-practice.md#p19) · [P34](./03-practice.md#p34) · [JM6](./06-iit-jee.md#jm6) · [JM7](./06-iit-jee.md#jm7) · [JA9](./06-iit-jee.md#ja9)

⬇️ **Why go deeper?** So far numbers. A picture tells six things at one glance.

---

<a id="2-six-signs-from-one-graph"></a>
## 🤿 4. Six signs in one picture

🟦🟦🟦🟦⬜⬜⬜⬜⬜

**You know:** $y=ax^2+bx+c$ is a parabola.<br>
**The next question:** what can I read from it without calculating?

🎬 The ball rolls through the parabola. Each marked height is a formula.

<img src="./assets/deep/depth4.svg" width="600" alt="Moving picture: Six signs in one picture">

<img src="./assets/deep/depth4.webp" width="600" alt="4. Graph and inequalities">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** Opening gives the sign of $a$.

**Step 2.** Height at $x=0$ is $c$. Height at $x=1$ is $a+b+c$, at $x=-1$ it is $a-b+c$.

**Step 3.** The vertex lies at $x=-\dfrac b{2a}$: this gives the sign of $b$.

**Step 4.** Number of meeting points with the axis: sign of $D$.

**Step 5.** **Inequality:** $f(x)\gt0$ means "where is the parabola above the axis?". For $a\gt0$: **outside** the roots. $f\lt0$: **between** them.

**⭐ Result.** lowest point: $x=-\dfrac b{2a},\quad y=-\dfrac D{4a}$

**📎 Also useful.**

| Look at | Tells |
|---|---|
| opening | sign of $a$ |
| height at $x=0$ | sign of $c$ |
| side of the vertex | sign of $b$ (with $a$) |
| number of meeting points | sign of $D$ |
| height at $x=1$ | sign of $a+b+c$ |
| height at $x=-1$ | sign of $a-b+c$ |

- $4a+2b+c$ is the height at $x=2$. Expressions like this are always heights.
- **Always positive:** $a\gt0$ **and** $D\lt0$. Always negative: $a\lt0$ and $D\lt0$.
- Smallest value in an interval: the vertex, if it lies inside, otherwise an end.
- Fractions: wavy curve ([Sets, depth 5](../01-sets-relations-functions/04-deep-dive.md#5-wavy)).

</details>

> 🟡 **Key idea:** Draw first. A rough parabola with the right opening is enough.

> 🟢 **Tip:** Sign of $b$: vertex on the right means $a$ and $b$ have **different** signs.

> 🔴 **Careful:** $x^2\gt9$ means $x\lt-3$ **or** $x\gt3$.



### ✋ Your turn

The parabola opens up, its vertex is on the right of the $y$-axis, it cuts this axis above $0$. Signs of $a$, $b$, $c$?

<details><summary>💡 Hint</summary>

$-\dfrac b{2a}\gt0$.

</details>

<details><summary>✅ Answer</summary>

$a\gt0$, $b\lt0$, $c\gt0$.

</details>

### 🎓 Exam level

For which $k$ is $kx^2-4x+k+3\gt0$ for all real $x$?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Two conditions.

</details>

<details><summary>✅ <b>Solution</b></summary>

**Opening:** $k\gt0$.

**No meeting:** $16-4k(k+3)\lt0$, so $k^2+3k-4\gt0$: $(k+4)(k-1)\gt0$.

Together: $\mathbf{k\gt1}$.

**🔍 Test.** $k=1$: $x^2-4x+4=(x-2)^2$: touches $0$. So $1$ is really the border. Right.

</details>

🎯 **More of this kind:** [B10](./02-solved-numericals.md#b10) · [B11](./02-solved-numericals.md#b11) · [B12](./02-solved-numericals.md#b12) · [B13](./02-solved-numericals.md#b13) · [B14](./02-solved-numericals.md#b14) · [M6](./02-solved-numericals.md#m6) · [M9](./02-solved-numericals.md#m9) · [M13](./02-solved-numericals.md#m13) · [A3](./02-solved-numericals.md#a3) · [A8](./02-solved-numericals.md#a8) · [P8](./03-practice.md#p8) · [P9](./03-practice.md#p9) · [P10](./03-practice.md#p10) · [P11](./03-practice.md#p11) · [P12](./03-practice.md#p12) · [P21](./03-practice.md#p21) · [P22](./03-practice.md#p22) · [P23](./03-practice.md#p23) · [P24](./03-practice.md#p24) · [P35](./03-practice.md#p35) · [P36](./03-practice.md#p36) · [P44](./03-practice.md#p44) · [JA6](./06-iit-jee.md#ja6)

⬇️ **Why go deeper?** The roots exist. But **where** do they lie?

---

<a id="4-position-of-roots-draw-then"></a>
## 🤿 5. Where are the roots?

🟦🟦🟦🟦🟦⬜⬜⬜⬜

**You know:** reading a parabola.<br>
**The next question:** how do I say "both roots are less than 2" in formulas?

🎬 The parabola moves up and down. Watch the red point on the fence: is it above the axis?

<img src="./assets/deep/depth5.svg" width="600" alt="Moving picture: Both feet to the left of the fence">

<img src="./assets/deep/depth5.webp" width="600" alt="5. Position of roots">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** Do not learn a table. **Draw** the picture that is wanted.

**Step 2.** Ask: does the parabola reach the axis? $D\ge0$.

**Step 3.** Ask: on which side of the border is the vertex? $-\dfrac b{2a}$.

**Step 4.** Ask: is it above or below the axis **at the border**? $f(k)$.

**Step 5.** Border **between** the roots ($a\gt0$): only $f(k)\lt0$ is needed. It contains all the rest.

**⭐ Result.** both on one side: $D\ge0$, vertex, $a\thinspace f(k)\gt0\qquad$ between: $a\thinspace f(k)\lt0$

**📎 Also useful.**

**Example:** both roots of $x^2-2x+k=0$ real and less than $2$: $D\ge0$ gives $k\le1$, vertex $1\lt2$ is fine, $f(2)=k\gt0$. So $0\lt k\le1$.

**Why all three?** Without the vertex condition both roots could be on the wrong side. Without $f(k)\gt0$ the border could lie between the roots.

- **Both positive:** $D\ge0$, sum $\gt0$, product $\gt0$. **Opposite signs:** only product $\lt0$.
- **Exactly one root in $(p,q)$:** $f(p)\cdot f(q)\lt0$. Look at the ends separately.
- **Both in $(p,q)$:** $D\ge0$, vertex inside, $a f(p)\gt0$, $a f(q)\gt0$.

</details>

> 🟡 **Key idea:** Three questions: reach? side? height at the border?

> 🟢 **Tip:** Is $D$ a perfect square in the parameter? Then write down the roots directly. It is faster. See [A1](./02-solved-numericals.md#a1).

> 🔴 **Careful:** If $a$ contains the parameter, look at $a=0$ separately, and use $a\thinspace f(k)$.



### ✋ Your turn

For which $k$ does $2$ lie between the roots of $x^2-5x+k=0$?

<details><summary>💡 Hint</summary>

$f(2)\lt0$.

</details>

<details><summary>✅ Answer</summary>

$4-10+k\lt0$: $\mathbf{k\lt6}$.

</details>

### 🎓 Exam level

For which $m$ are both roots of $x^2+(m-3)x+m=0$ real and positive?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Reach, sum, product.

</details>

<details><summary>✅ <b>Solution</b></summary>

**Reach:** $(m-3)^2-4m=m^2-10m+9\ge0$: $m\le1$ or $m\ge9$.

**Sum:** $3-m\gt0$. **Product:** $m\gt0$.

Together: $\mathbf{0\lt m\le1}$.

**🔍 Test.** $m=1$: $(x-1)^2=0$. Fine. $m=9$: $(x+3)^2=0$: negative. Right.

</details>

🎯 **More of this kind:** [M7](./02-solved-numericals.md#m7) · [M8](./02-solved-numericals.md#m8) · [A1](./02-solved-numericals.md#a1) · [A2](./02-solved-numericals.md#a2) · [A7](./02-solved-numericals.md#a7) · [A10](./02-solved-numericals.md#a10) · [A11](./02-solved-numericals.md#a11) · [P31](./03-practice.md#p31) · [P32](./03-practice.md#p32) · [P43](./03-practice.md#p43) · [JM2](./06-iit-jee.md#jm2) · [JM3](./06-iit-jee.md#jm3) · [JA1](./06-iit-jee.md#ja1) · [JA2](./06-iit-jee.md#ja2)

⬇️ **Why go deeper?** Sometimes one drawing answers the question for all $k$ at once.

---

<a id="5-separate-the-parameter"></a>
## 🤿 6. One line that moves

🟦🟦🟦🟦🟦🟦⬜⬜⬜

**You know:** solutions are meeting points of two graphs.<br>
**The next question:** for which $k$ are there $0$, $2$, $3$ or $4$ solutions?

🎬 The red line rises. Count the red points while it moves.

<img src="./assets/deep/depth6.svg" width="600" alt="Moving picture: One line that moves">

<img src="./assets/deep/depth6.webp" width="600" alt="6. Number of solutions">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** Bring the parameter alone to one side: $f(x)=k$.

**Step 2.** Draw $y=f(x)$ **once**. Bars fold up what lies below the axis.

**Step 3.** Move the horizontal line $y=k$ and count the meeting points.

**Step 4.** The number changes only at special heights: vertex, peak, corner.

**Step 5.** Also range questions are of this kind: which $k$ meet the graph at all?

**⭐ Result.** number of solutions $=$ number of meeting points

**📎 Also useful.**

Number of real solutions of $\lvert x^2-4x+3\rvert=k$:

| $k$ | Solutions |
|---|---|
| $k\lt0$ | $0$ |
| $k=0$ | $2$ |
| $0\lt k\lt1$ | $4$ |
| $k=1$ | $3$ |
| $k\gt1$ | $2$ |

- **Line and parabola:** put them equal. $D\gt0$: cuts twice, $D=0$: **touches**, $D\lt0$: misses.
- With $\lvert x\rvert$: solve for $x\ge0$, then mirror. Each positive solution counts twice, $0$ once.

</details>

> 🟡 **Key idea:** "How many solutions for which $k$?": graph and horizontal line.

> 🟢 **Tip:** Two bars with different zeros: cut the number line at the zeros and work in each part.

> 🔴 **Careful:** After squaring check every solution in the original.



### ✋ Your turn

How many solutions has $\lvert x^2-4x+3\rvert=\dfrac12$?

<details><summary>💡 Hint</summary>

Between $0$ and $1$.

</details>

<details><summary>✅ Answer</summary>

$\mathbf4$.

</details>

### 🎓 Exam level

For which $k$ has $x^2-4\lvert x\rvert+3=k$ exactly four, for which exactly three solutions?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Draw for $x\ge0$ and mirror.

</details>

<details><summary>✅ <b>Solution</b></summary>

For $x\ge0$: $(x-2)^2-1$. Mirrored: a **W** with lowest points $-1$ at $\pm2$ and a peak $3$ at $x=0$.

**Four:** $\mathbf{-1\lt k\lt3}$. **Three:** $\mathbf{k=3}$.

**🔍 Test.** $k=0$: $\pm1$, $\pm3$. $k=3$: $0$, $\pm4$. Right.

</details>

🎯 **More of this kind:** [A4](./02-solved-numericals.md#a4) · [A14](./02-solved-numericals.md#a14) · [P20](./03-practice.md#p20) · [P28](./03-practice.md#p28) · [P29](./03-practice.md#p29) · [P33](./03-practice.md#p33) · [P37](./03-practice.md#p37) · [JM5](./06-iit-jee.md#jm5) · [JA3](./06-iit-jee.md#ja3) · [JA4](./06-iit-jee.md#ja4) · [JA7](./06-iit-jee.md#ja7)

⬇️ **Why go deeper?** Another kind of question: only whole numbers are allowed.

---

<a id="6-integer-roots"></a>
## 🤿 7. Only whole numbers

🟦🟦🟦🟦🟦🟦🟦⬜⬜

**You know:** sum and product.<br>
**The next question:** for which parameters are the roots whole numbers?

<img src="./assets/deep/depth7.webp" width="600" alt="7. Integer roots">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** Write sum and product with the parameter: $\alpha+\beta=k$, $\alpha\beta=k+3$.

**Step 2.** Subtract, so that the parameter **disappears**: $\alpha\beta-\alpha-\beta=3$.

**Step 3.** Add $1$ on both sides: $(\alpha-1)(\beta-1)=4$.

**Step 4.** A product of whole numbers is $4$: only a few ways.

**Step 5.** List all divisors, **also the negative ones**.

**⭐ Result.** no parameter, then (whole) $\cdot$ (whole) $=$ number

**📎 Also useful.**

**Second way:** for integer roots of $x^2+bx+c=0$ with integers $b$, $c$ the discriminant must be a perfect square: $D=m^2$, again a product.

**When is a second-degree expression a product of lines?** The same thought: $ax^2+2hxy+by^2+2gx+2fy+c$ splits into two linear factors (over the complex numbers) if

$$abc+2fgh-af^2-bg^2-ch^2=0$$

**Why?** Read it as a quadratic in $x$. It splits if its discriminant is a perfect square in $y$, so the discriminant **of the discriminant** is $0$. You will meet this again in the chapter on straight lines.

</details>

> 🟡 **Key idea:** $\alpha\beta\pm\alpha\pm\beta$: add $1$ and factorise.

> 🟢 **Tip:** $D=m^2$: write $n^2-m^2=(n-m)(n+m)$. Both factors are even or both odd.

> 🔴 **Careful:** Order does not matter for the equation: $(1,4)$ and $(4,1)$ give the same $k$.



### ✋ Your turn

Find all whole numbers with $\alpha\beta=\alpha+\beta$.

<details><summary>💡 Hint</summary>

$(\alpha-1)(\beta-1)=1$.

</details>

<details><summary>✅ Answer</summary>

$(2,2)$ and $(0,0)$.

</details>

### 🎓 Exam level

For which integers $k$ has $x^2-kx+k+3=0$ only integer roots?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

$(\alpha-1)(\beta-1)=4$.

</details>

<details><summary>✅ <b>Solution</b></summary>

$1\cdot4$: roots $2,5$: $k=7$. $\quad2\cdot2$: $3,3$: $k=6$.

$(-1)(-4)$: $0,-3$: $k=-3$. $\quad(-2)(-2)$: $-1,-1$: $k=-2$.

$\mathbf{k=-3,-2,6,7}$.

**🔍 Test.** $k=7$: $x^2-7x+10=(x-2)(x-5)$. $k=-3$: $x^2+3x$. Right.

</details>

🎯 **More of this kind:** [A9](./02-solved-numericals.md#a9) · [P41](./03-practice.md#p41) · [P42](./03-practice.md#p42)

⬇️ **Why go deeper?** Now out into the open: a ball flies along a parabola.

---

<a id="8-quadratics-in-physics"></a>
## 🤿 8. A ball knows quadratics

🟦🟦🟦🟦🟦🟦🟦🟦⬜

**You know:** $h=ut-\dfrac12gt^2$.<br>
**The next question:** what do roots, vertex and $D$ mean for a real ball?

🎬 The ball passes the green height twice: on the way up and on the way down.

<img src="./assets/deep/depth8.svg" width="600" alt="Moving picture: Twice at the same height">

<img src="./assets/deep/depth8.webp" width="600" alt="8. Quadratics in physics">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** Height $h$ is reached when $\dfrac12gt^2-ut+h=0$: a quadratic in $t$.

**Step 2.** Its **two roots** are the way up and the way down.

**Step 3.** Their **sum** is $\dfrac{2u}g$: the whole time of flight. Their product is $\dfrac{2h}g$.

**Step 4.** **Vertex:** the highest point, $\dfrac{u^2}{2g}$ after $\dfrac ug$.

**Step 5.** **$D=0$:** just reaches. $D\lt0$: never comes there.

**⭐ Result.** two roots: up and down $\qquad D=0$: just reaches

**📎 Also useful.**

| Problem | Quadratic |
|---|---|
| height of a ball | vertex $=$ highest point, roots $=$ start and landing |
| two times for one height | sum of the times $=\dfrac{2u}g$ |
| largest range on level ground | $\sin2\theta$ greatest: $45^\circ$ |
| can the ball reach a point? | quadratic in $\tan\theta$: $D\ge0$ |

In projectile questions $D=0$ means "just reaches": the border of the region that can be hit.

- **Largest area, largest profit:** write the quantity as a quadratic, take the vertex.
- A negative root of $t$ is not wrong: it tells when the ball would have left the ground if it had come from below.

</details>

> 🟡 **Key idea:** Each word has a partner: "twice" $D\gt0$, "just" $D=0$, "never" $D\lt0$.

> 🟢 **Tip:** Two times $t_1$, $t_2$ for the same height: $u=\dfrac g2(t_1+t_2)$ and $h=\dfrac g2t_1t_2$.

> 🔴 **Careful:** Throw both roots into the story before you drop one.



### ✋ Your turn

A ball is thrown up with $20$ m/s. When is it $15$ m high?

<details><summary>💡 Hint</summary>

$t^2-4t+3=0$.

</details>

<details><summary>✅ Answer</summary>

After $\mathbf1$ **s** and $\mathbf3$ **s**.

</details>

### 🎓 Exam level

A ball leaves with $20$ m/s. A wall is $20$ m away. How high can it hit the wall at most, and under which angle?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

$y=x\tan\theta-\dfrac{gx^2}{2u^2}(1+\tan^2\theta)$.

</details>

<details><summary>✅ <b>Solution</b></summary>

With $T=\tan\theta$: $y=20T-5(1+T^2)$.

A quadratic in $T$: vertex $T=2$, $y=40-25=\mathbf{15}$ **m**, $\theta\approx\mathbf{63^\circ}$.

**🔍 Test.** Straight up it reaches $20$ m. At a wall $20$ m away less: $15$ m. Right.

</details>

🎯 **More of this kind:** [P30](./03-practice.md#p30) · [P45](./03-practice.md#p45)

⬇️ **Why go deeper?** Even the stars solve quadratic equations.

---

<a id="9-how-astronomers-use-quadrati"></a>
## 🤿 9. Mirrors and transits

🟦🟦🟦🟦🟦🟦🟦🟦🟦

**You know:** parabola and two roots.<br>
**The next question:** where do astronomers need all this?

🎬 The planet enters and leaves the disc. On the right the light of the star: a small dip.

<img src="./assets/deep/depth9.svg" width="600" alt="Moving picture: A planet in front of its star">

<img src="./assets/deep/depth9.webp" width="600" alt="9. Quadratics in astronomy">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** **Transit:** a planet passes in front of its star. Its distance from the centre of the disc: $\sqrt{b^2+v^2t^2}$.

**Step 2.** Set it equal to $R$: $v^2t^2=R^2-b^2$. The two roots are **entry** and **exit**.

**Step 3.** $D\lt0$, that is $b\gt R$: seen from the Earth it misses the disc.

**Step 4.** **Mirrors:** most large telescopes have a mirror shaped like a parabola turned about its axis, or very close to it. All rays parallel to the axis meet in one point, the focus.

**Step 5.** **A liquid mirror:** turn a bowl of mercury slowly. Its surface becomes such a parabola by itself: $y=\dfrac{\omega^2x^2}{2g}$.

**⭐ Result.** time in front of the star $=\dfrac{2\sqrt{R^2-b^2}}v$

**📎 Also useful.**

- In $2022$ the International Liquid Mirror Telescope at Devasthal in Uttarakhand started observing with such a mirror, $4$ m wide.
- From the depth of the dip one gets the **size** of the planet, from the time between two dips its **year**. Thousands of planets have been found like this.

</details>

> 🟡 **Key idea:** Two roots always tell a story: in and out, up and down, before and after.

> 🟢 **Tip:** The sum of the roots here is $0$: entry and exit lie symmetrically round the middle.



### ✋ Your turn

A star has $R=700\thinspace000$ km, a planet moves with $30$ km/s across its middle. How long does it take?

<details><summary>💡 Hint</summary>

$\dfrac{2R}v$.

</details>

<details><summary>✅ Answer</summary>

$46\thinspace700$ s: about $\mathbf{13}$ **hours**.

</details>

### 🎓 Exam level

The same planet crosses at $b=0.6R$. How long does the transit take? For which $b$ is there none?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Half chord.

</details>

<details><summary>✅ <b>Solution</b></summary>

$\sqrt{R^2-0.36R^2}=0.8R$.

Time $0.8\cdot13=\mathbf{10.4}$ **hours**. None for $\mathbf{b\gt R}$.

**🔍 Test.** A chord away from the middle is shorter. Right.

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
| Complete the square | 1, 8, 9 | One corner makes a square; then $D$ says twice, just once, or never. |
| Sum and product | 2, 3, 7 | The coefficients know everything that is symmetric in the roots. |
| Draw the parabola | 4, 5, 6 | Signs, places and numbers of roots are read from the picture. |

### 🏁 The last dive

$f(x)=x^2-6x+k$. (a) $k=5$: roots? (b) $k=5$: $\alpha^2+\beta^2$ and $\alpha^3+\beta^3$? (c) For which $k$ is $f(x)\gt0$ for all $x$? (d) For which $k$ are both roots real and greater than $2$? (e) For how many positive $k$ are both roots whole numbers? (f) How many solutions has $\lvert x^2-6x+5\rvert=4$?

<details><summary>🧭 <b>Strategy: which depths do I need?</b></summary>

1. Factorise (depth 1).
2. $s$ and $p$ (depth 2).
3. $D\lt0$ (depth 4).
4. Three questions (depth 5).
5. Whole numbers with sum $6$ (depth 7).
6. Moving line (depth 6).

</details>

<details><summary>✅ <b>Solution</b></summary>

**(a)** $\mathbf1$ and $\mathbf5$.

**(b)** $36-10=\mathbf{26}$ and $216-90=\mathbf{126}$.

**(c)** $36-4k\lt0$: $\mathbf{k\gt9}$.

**(d)** $k\le9$; vertex $3\gt2$; $f(2)=k-8\gt0$: $\mathbf{8\lt k\le9}$.

**(e)** $1+5$, $2+4$, $3+3$: $k=5,8,9$: $\mathbf3$.

**(f)** The lowest point $-4$ is folded up to $4$: the line just touches the peak: $\mathbf3$.

**🔍 Does it make sense?** (b): $1+25=26$ and $1+125=126$. ✓

</details>

🎮 **Solved it alone? Now play the boss:** [The fountain garden](https://namansinghpatel.github.io/JEE-Forge/play/quadratics.html)

---

<a id="8-checks"></a>
## 🔍 11. Check your answer in ten seconds

<img src="./assets/deep/checks.webp" width="600" alt="Check your answer in ten seconds">

<details><summary>📝 Text version (copy / search)</summary>

- **Put in.** Put your root into the original equation.
- **Sum.** Do your two roots add up to $-\dfrac ba$?
- **Border.** Put the border value of the parameter in: is it allowed or not?
- **Picture.** Does the parabola look like your answer?
- **Zero.** Did you treat $a=0$ separately?

</details>

> 🟢 **Tip:** On each quadratic question write in the corner: $s$, $p$, $D$, vertex. Ten seconds, and often the question is half solved.

---

<a id="9-exam-traps"></a>
## ⚠️ 12. Exam traps checklist

<img src="./assets/deep/traps.webp" width="600" alt="Exam traps checklist">

<details><summary>📝 Text version (copy / search)</summary>

> 🔴 **Careful:**
>
> - [ ] Coefficient of $x^2$ may be $0$.
> - [ ] **Never divide** by $x$.
> - [ ] $x^2\gt9$ means $x\lt-3$ or $x\gt3$.
> - [ ] **Always positive:** $a\gt0$ **and** $D\lt0$.
> - [ ] **Check** after squaring.
> - [ ] **New roots:** use the inverse replacement.
> - [ ] Do not multiply an **inequality** by something with unknown sign.
> - [ ] $\lvert x\rvert$ can give four roots.
> - [ ] **Both roots positive:** $D\ge0$ too.
> - [ ] **Irrational pairs** need rational coefficients, complex pairs real ones.

</details>

---

**Back to:** [Concepts](./01-concepts.md) · [Practice](./03-practice.md) · [IIT-JEE Zone](./06-iit-jee.md)
