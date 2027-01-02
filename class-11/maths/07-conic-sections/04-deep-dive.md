# Conic Sections — Deep Dive

> **Start at the surface and go down, one step at a time.** Every depth answers a question that the depth above left open. Nothing falls from the sky.
> At each depth: look at the picture, follow the steps, then do **✋ Your turn** on paper. Did it work? Go deeper. Did it not? Go up one depth.
> $a$, $b$ are the half axes, $e$ the eccentricity, $F$ a focus. For $y^2=4ax$ the letter $a$ is the focal length.

> 🎮 **Play the chapter:** [The star workshop](https://namansinghpatel.github.io/JEE-Forge/play/conics.html) joins the ideas in one story, with points and a boss. It opens in the browser, on the laptop and on the phone.

> 🖨️ **Print it in colour:** [deep-dive.pdf](./assets/deep-dive.pdf)

## 📑 The way down

<img src="./assets/deep/map.webp" width="600" alt="Map of the dive">

1. [One number, three curves](#1-how-to-read-any-equation-of)
2. [The circle and its triangle](#circle)
3. [Equally far from point and line](#3-points-with-a-parameter)
4. [The gardener with a string](#7-focus-questions-without-coor)
5. [The circle behind the ellipse](#4-the-circle-behind-the-ellips)
6. [Just touching](#2-tangent-conditions-side-by-s)
7. [Two tangents at a right angle](#5-perpendicular-tangents)
8. [The shortest way is a normal](#6-greatest-and-least-distances)
9. [The Sun in a focus](#8-how-astronomers-use-conics)
10. [The bottom: everything together](#bottom)
11. [Check your answer in ten seconds](#8-checks)
12. [Exam traps checklist](#9-exam-traps)

New here? Begin with [Learn](./00-learn.md). Related: [Concepts](./01-concepts.md) · [Solved Numericals](./02-solved-numericals.md) · [Formula Sheet](./05-formula-recap.md)

---

<a id="1-how-to-read-any-equation-of"></a>
## 🤿 1. One number, three curves

🟦⬜⬜⬜⬜⬜⬜⬜⬜

**You know:** completing the square.<br>
**The next question:** what do circle, ellipse, parabola and hyperbola have in common?

🎬 The black point keeps the same ratio: way to F divided by way to the line.

<img src="./assets/deep/depth1.svg" width="600" alt="Moving picture: One focus, one line, one number e">

<img src="./assets/deep/depth1.webp" width="600" alt="1. Eccentricity and reading equations">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** All are cuts of a cone. And all follow one rule: distance to a point $F$ divided by distance to a line is always $e$.

**Step 2.** $e\lt1$: ellipse. $e=1$: parabola. $e\gt1$: hyperbola.

**Step 3.** To read an equation: collect $x$ and $y$, **complete the squares**.

**Step 4.** Bring it to right side $1$, or to $y^2=4ax$.

**Step 5.** Move the centre back: $(x-h)$ means $h$ to the right.

**⭐ Result.** $e=\dfrac{\text{distance to the focus}}{\text{distance to the directrix}}$

**📎 Also useful.**

**Test for $ax^2+2hxy+by^2+\dots=0$** (if it is not a pair of lines, a point or empty):

| $h^2-ab$ | Curve |
|---|---|
| $\lt0$ | ellipse (circle if $a=b$, $h=0$) |
| $=0$ | parabola |
| $\gt0$ | hyperbola (rectangular if $a+b=0$) |

| | focus | directrix | latus rectum |
|---|---|---|---|
| $y^2=4ax$ | $(a,0)$ | $x=-a$ | $4a$ |
| $\dfrac{x^2}{a^2}+\dfrac{y^2}{b^2}=1$ | $(\pm ae,0)$ | $x=\pm\dfrac ae$ | $\dfrac{2b^2}a$ |
| $\dfrac{x^2}{a^2}-\dfrac{y^2}{b^2}=1$ | $(\pm ae,0)$ | $x=\pm\dfrac ae$ | $\dfrac{2b^2}a$ |

- Ellipse: $(ae)^2=a^2-b^2$. Hyperbola: $(ae)^2=a^2+b^2$.

</details>

> 🟡 **Key idea:** Complete the squares. Then every conic is an old friend, only moved.

> 🟢 **Tip:** Write a small table: centre, $a$, $b$, $e$, foci. Then answer.

> 🔴 **Careful:** Ellipse: the **larger** denominator is $a^2$. Hyperbola: the **positive** term is $a^2$.



### ✋ Your turn

Vertex and focus of $y^2-4y-8x+12=0$?

<details><summary>💡 Hint</summary>

$(y-2)^2=\dots$

</details>

<details><summary>✅ Answer</summary>

$(y-2)^2=8(x-1)$: vertex $(1,2)$, $a=2$, focus $\mathbf{(3,2)}$.

</details>

### 🎓 Exam level

Centre, $e$ and foci of $9x^2+4y^2-18x+16y-11=0$?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Squares.

</details>

<details><summary>✅ <b>Solution</b></summary>

$9(x-1)^2+4(y+2)^2=36$: $\dfrac{(x-1)^2}4+\dfrac{(y+2)^2}9=1$.

Upright ellipse, centre $(1,-2)$, $a=3$, $b=2$, $ae=\sqrt5$, $\mathbf{e=\dfrac{\sqrt5}3}$.

**Foci** $\mathbf{(1,-2\pm\sqrt5)}$.

**🔍 Test.** Top of the ellipse $(1,1)$: $9+4-18+16-11=0$. Right.

</details>

🎯 **More of this kind:** [B5](./02-solved-numericals.md#b5) · [B6](./02-solved-numericals.md#b6) · [B7](./02-solved-numericals.md#b7) · [B9](./02-solved-numericals.md#b9) · [B10](./02-solved-numericals.md#b10) · [B14](./02-solved-numericals.md#b14) · [M5](./02-solved-numericals.md#m5) · [M8](./02-solved-numericals.md#m8) · [M10](./02-solved-numericals.md#m10) · [M15](./02-solved-numericals.md#m15) · [A9](./02-solved-numericals.md#a9) · [P5](./03-practice.md#p5) · [P6](./03-practice.md#p6) · [P7](./03-practice.md#p7) · [P8](./03-practice.md#p8) · [P9](./03-practice.md#p9) · [P10](./03-practice.md#p10) · [P11](./03-practice.md#p11) · [P12](./03-practice.md#p12) · [P13](./03-practice.md#p13) · [P20](./03-practice.md#p20) · [P22](./03-practice.md#p22) · [P23](./03-practice.md#p23) · [P26](./03-practice.md#p26) · [P35](./03-practice.md#p35) · [JM10](./06-iit-jee.md#jm10) · [JA8](./06-iit-jee.md#ja8)

⬇️ **Why go deeper?** Begin with the simplest one: the circle.

---

<a id="circle"></a>
## 🤿 2. The circle and its triangle

🟦🟦⬜⬜⬜⬜⬜⬜⬜

**You know:** Pythagoras.<br>
**The next question:** how do I answer chord and tangent questions without solving for the points?

🎬 The red chord moves up and down. Distance, half chord and radius are always a right triangle.

<img src="./assets/deep/depth2.svg" width="600" alt="Moving picture: Half chord, distance, radius">

<img src="./assets/deep/depth2.webp" width="600" alt="2. Circle, chords, tangents">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** $x^2+y^2+2gx+2fy+c=0$: centre $(-g,-f)$, $r=\sqrt{g^2+f^2-c}$.

**Step 2.** Distance $d$ of the centre from a line decides: $d\lt r$ cuts, $d=r$ touches, $d\gt r$ misses.

**Step 3.** Chord length: $2\sqrt{r^2-d^2}$.

**Step 4.** **Tangent length** from a point: $\sqrt{S_1}$: put the point into the equation, take the root.

**Step 5.** **Two circles:** compare the distance of the centres with $r_1+r_2$ and $\lvert r_1-r_2\rvert$.

**⭐ Result.** half chord $=\sqrt{r^2-d^2},\qquad$ tangent length $=\sqrt{S_1}$

**📎 Also useful.**

| Distance of the centres | Common tangents |
|---|---|
| $\gt r_1+r_2$ | $4$ |
| $=r_1+r_2$ | $3$ |
| between | $2$ |
| $=\lvert r_1-r_2\rvert$ | $1$ |
| less | $0$ |

- **Radical axis** (common chord): $S_1-S_2=0$. Circles through both points: $S_1+\lambda S_2=0$.
- **At right angles:** $2g_1g_2+2f_1f_2=c_1+c_2$.
- Touches the $x$-axis: $r=\lvert f\rvert$, touches both: centre $(\pm r,\pm r)$.
- Diameter with ends $A$, $B$: $(x-x_1)(x-x_2)+(y-y_1)(y-y_2)=0$.

</details>

> 🟡 **Key idea:** Draw centre, line and radius. Nearly every circle question is one right triangle.

> 🟢 **Tip:** $S_1\gt0$: outside. $S_1\lt0$: inside.

> 🔴 **Careful:** First make the coefficients of $x^2$ and $y^2$ equal to $1$.



### ✋ Your turn

Centre and radius of $x^2+y^2-6x+8y=0$?

<details><summary>💡 Hint</summary>

$g=-3$, $f=4$.

</details>

<details><summary>✅ Answer</summary>

$\mathbf{(3,-4)}$, $r=\mathbf5$.

</details>

### 🎓 Exam level

The same circle. How long is the chord on $3x+4y=8$, and how long are the tangents from $(3,9)$?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Distance of the centre, then $S_1$.

</details>

<details><summary>✅ <b>Solution</b></summary>

$d=\dfrac{\lvert9-16-8\rvert}5=3$: chord $2\sqrt{25-9}=\mathbf8$.

$S_1=9+81-18+72=144$: $\mathbf{12}$.

**🔍 Test.** $(3,9)$ is $13$ away from the centre: $\sqrt{169-25}=12$. Right.

</details>

🎯 **More of this kind:** [B1](./02-solved-numericals.md#b1) · [B2](./02-solved-numericals.md#b2) · [B3](./02-solved-numericals.md#b3) · [B4](./02-solved-numericals.md#b4) · [B15](./02-solved-numericals.md#b15) · [M1](./02-solved-numericals.md#m1) · [M2](./02-solved-numericals.md#m2) · [M4](./02-solved-numericals.md#m4) · [M13](./02-solved-numericals.md#m13) · [A1](./02-solved-numericals.md#a1) · [A2](./02-solved-numericals.md#a2) · [A10](./02-solved-numericals.md#a10) · [A11](./02-solved-numericals.md#a11) · [P1](./03-practice.md#p1) · [P2](./03-practice.md#p2) · [P3](./03-practice.md#p3) · [P4](./03-practice.md#p4) · [P16](./03-practice.md#p16) · [P17](./03-practice.md#p17) · [P18](./03-practice.md#p18) · [P19](./03-practice.md#p19) · [P27](./03-practice.md#p27) · [P30](./03-practice.md#p30) · [P31](./03-practice.md#p31) · [P32](./03-practice.md#p32) · [JM1](./06-iit-jee.md#jm1) · [JM2](./06-iit-jee.md#jm2) · [JM7](./06-iit-jee.md#jm7) · [JA1](./06-iit-jee.md#ja1) · [JA5](./06-iit-jee.md#ja5) · [JA7](./06-iit-jee.md#ja7) · [JA9](./06-iit-jee.md#ja9)

⬇️ **Why go deeper?** The parabola has a point and a line that keep it in balance.

---

<a id="3-points-with-a-parameter"></a>
## 🤿 3. Equally far from point and line

🟦🟦🟦⬜⬜⬜⬜⬜⬜

**You know:** $e=1$.<br>
**The next question:** how can one single number $t$ describe a point of a parabola?

🎬 Red and green are always equally long, wherever the point stands.

<img src="./assets/deep/depth3.svg" width="600" alt="Moving picture: Equally far from point and line">

<img src="./assets/deep/depth3.webp" width="600" alt="3. Parabola and parameters">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** Distance to the focus $=$ distance to the directrix. So $PF=a+x$: no root needed.

**Step 2.** Every point of $y^2=4ax$ is $(at^2,\thinspace2at)$. One number instead of two.

**Step 3.** Chord of $t_1$ and $t_2$: slope $\dfrac2{t_1+t_2}$. Tangents there meet in $(at_1t_2,\thinspace a(t_1+t_2))$.

**Step 4.** **Focal chord:** $t_1t_2=-1$. Its length: $a\left(t+\dfrac1t\right)^2$.

**Step 5.** Right angle at the vertex: $t_1t_2=-4$. This chord always passes $(4a,0)$.

**⭐ Result.** $(at^2,2at),\qquad$ focal chord $t_1t_2=-1$

**📎 Also useful.**

| Curve | Point | Chord facts |
|---|---|---|
| $y^2=4ax$ | $(at^2,2at)$ | slope $\dfrac2{t_1+t_2}$ |
| ellipse | $(a\cos\theta,b\sin\theta)$ | $\theta$ is **not** the angle of $OP$ |
| hyperbola | $(a\sec\theta,b\tan\theta)$ | |
| $xy=c^2$ | $\left(ct,\frac ct\right)$ | slope $-\dfrac1{t_1t_2}$ |

- Tangent at $t$: $ty=x+at^2$, slope $\dfrac1t$.
- Normal at $t$: $y=-tx+2at+at^3$. It meets the curve again at $t_2=-t-\dfrac2t$.
- The parts of a focal chord: $\dfrac1{FP}+\dfrac1{FQ}=\dfrac1a$.

</details>

> 🟡 **Key idea:** Point on a parabola: never $(x_1,y_1)$, always $t$.

> 🟢 **Tip:** Questions with the focus: use $PF=a+x$.

> 🔴 **Careful:** $4a$ is the latus rectum, $a$ the focal length.



### ✋ Your turn

$P$ on $y^2=12x$ has $x=5$. Its distance from the focus?

<details><summary>💡 Hint</summary>

$a=3$.

</details>

<details><summary>✅ Answer</summary>

$5+3=\mathbf8$.

</details>

### 🎓 Exam level

A focal chord of $y^2=8x$ has one end at $(8,8)$. Find the other end and the length.

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

$a=2$: which $t$?

</details>

<details><summary>✅ <b>Solution</b></summary>

$4t=8$: $t=2$. The other end: $t=-\dfrac12$: $\mathbf{\left(\dfrac12,-2\right)}$.

Length $2\left(2+\dfrac12\right)^2=\mathbf{12.5}$.

**🔍 Test.** $PF+QF=(8+2)+(0.5+2)=12.5$. Right.

</details>

🎯 **More of this kind:** [B13](./02-solved-numericals.md#b13) · [M7](./02-solved-numericals.md#m7) · [A4](./02-solved-numericals.md#a4) · [A12](./02-solved-numericals.md#a12) · [A15](./02-solved-numericals.md#a15) · [P21](./03-practice.md#p21) · [P29](./03-practice.md#p29) · [P33](./03-practice.md#p33) · [P39](./03-practice.md#p39) · [P41](./03-practice.md#p41) · [P44](./03-practice.md#p44) · [JM3](./06-iit-jee.md#jm3) · [JM4](./06-iit-jee.md#jm4) · [JA2](./06-iit-jee.md#ja2) · [JA3](./06-iit-jee.md#ja3) · [JA10](./06-iit-jee.md#ja10)

⬇️ **Why go deeper?** With **two** points instead of point and line you need only a string.

---

<a id="7-focus-questions-without-coor"></a>
## 🤿 4. The gardener with a string

🟦🟦🟦🟦⬜⬜⬜⬜⬜

**You know:** two pins and a string.<br>
**The next question:** what can I find without any coordinates?

🎬 The pen moves, the string stays equally long.

<img src="./assets/deep/depth4.svg" width="600" alt="Moving picture: A string and two pins">

<img src="./assets/deep/depth4.webp" width="600" alt="4. Ellipse and hyperbola by their foci">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** **Ellipse:** $PF_1+PF_2=2a$, the whole string. $F_1F_2=2ae$.

**Step 2.** At the top both parts are $a$: a right triangle with $a$, $b$, $ae$. So $b^2=a^2-(ae)^2$.

**Step 3.** Single distances: $a-ex$ and $a+ex$.

**Step 4.** **Hyperbola:** the **difference** is always $2a$: $\lvert PF_1-PF_2\rvert=2a$.

**Step 5.** Triangle $PF_1F_2$: use sum or difference, and the cosine rule.

**⭐ Result.** sum $2a$: ellipse $\qquad$ difference $2a$: hyperbola

**📎 Also useful.**

- Ellipse: triangle $PF_1F_2$ has the fixed perimeter $2a+2ae$ and the area $b^2\tan\dfrac\phi2$, $\phi=\angle F_1PF_2$.
- Hyperbola: area $b^2\cot\dfrac\phi2$.
- **Parabola:** least $PA+PS$ for a point $A$ inside: go parallel to the axis to the directrix.
- **Same foci:** ellipse and hyperbola with the same foci cut at right angles.
- **Product of the distances** of both foci from a tangent: $b^2$.
- Rectangular hyperbola: $a=b$, $e=\sqrt2$.

</details>

> 🟡 **Key idea:** The word "focus" in a question: first think of sum or difference, then of formulas.

> 🟢 **Tip:** $e$ of the ellipse from the triangle at the top: $e=\cos$ of the angle at the focus.

> 🔴 **Careful:** The sum must be longer than $F_1F_2$, otherwise it is only a segment or nothing.



### ✋ Your turn

$\dfrac{x^2}{25}+\dfrac{y^2}9=1$. $PF_1+PF_2$ and $F_1F_2$?

<details><summary>💡 Hint</summary>

$a=5$, $b=3$.

</details>

<details><summary>✅ Answer</summary>

$\mathbf{10}$ and $\mathbf8$.

</details>

### 🎓 Exam level

The same ellipse, $\angle F_1PF_2=60^\circ$. Find $PF_1\cdot PF_2$ and the area of the triangle.

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Cosine rule.

</details>

<details><summary>✅ <b>Solution</b></summary>

$64=(PF_1+PF_2)^2-2PF_1PF_2-2PF_1PF_2\cos60^\circ=100-3\thinspace PF_1PF_2$.

$PF_1PF_2=\mathbf{12}$. Area $\dfrac12\cdot12\cdot\dfrac{\sqrt3}2=\mathbf{3\sqrt3}$.

**🔍 Test.** $b^2\tan30^\circ=\dfrac9{\sqrt3}=3\sqrt3$. Right.

</details>

🎯 **More of this kind:** [B8](./02-solved-numericals.md#b8) · [A7](./02-solved-numericals.md#a7) · [A14](./02-solved-numericals.md#a14) · [P14](./03-practice.md#p14) · [P28](./03-practice.md#p28) · [P40](./03-practice.md#p40) · [P42](./03-practice.md#p42) · [JM6](./06-iit-jee.md#jm6) · [JM8](./06-iit-jee.md#jm8) · [JA4](./06-iit-jee.md#ja4)

⬇️ **Why go deeper?** There is a trick that turns every ellipse into a circle.

---

<a id="4-the-circle-behind-the-ellips"></a>
## 🤿 5. The circle behind the ellipse

🟦🟦🟦🟦🟦⬜⬜⬜⬜

**You know:** circle questions.<br>
**The next question:** can I solve ellipse questions in a circle?

🎬 The grey point runs on the circle. Press its height down by b/a: that is the red point.

<img src="./assets/deep/depth5.svg" width="600" alt="Moving picture: A squeezed circle">

<img src="./assets/deep/depth5.webp" width="600" alt="5. Auxiliary circle">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** Take the circle $x^2+y^2=a^2$ and multiply all heights by $\dfrac ba$: you get the ellipse.

**Step 2.** So the point is $(a\cos\theta,\thinspace b\sin\theta)$. The angle $\theta$ lives in the **circle**.

**Step 3.** Areas are multiplied by $\dfrac ba$: the ellipse has $\pi ab$.

**Step 4.** Lines stay lines, middles stay middles, tangents stay tangents.

**Step 5.** So: solve it in the circle, then squeeze.

**⭐ Result.** $(a\cos\theta,b\sin\theta),\qquad$ area $\pi ab$

**📎 Also useful.**

- The largest triangle in a circle has $\dfrac{3\sqrt3}4a^2$. In the ellipse: $\dfrac{3\sqrt3}4ab$.
- The largest rectangle: $2ab$ (in the circle a square: $2a^2$).
- Least area that a tangent cuts off with the axes: $ab$.
- Middles of parallel chords lie on a diameter: slopes $m\thinspace m'=-\dfrac{b^2}{a^2}$.

</details>

> 🟡 **Key idea:** Area questions about ellipses: solve them in the circle, multiply by $\dfrac ba$.

> 🟢 **Tip:** Two perpendicular radii of the circle become conjugate half diameters: the sum of their squares is $a^2+b^2$.

> 🔴 **Careful:** Lengths and angles do **not** stay. Only ratios of areas and on one line do.



### ✋ Your turn

Area of $\dfrac{x^2}{25}+\dfrac{y^2}9=1$?

<details><summary>💡 Hint</summary>

$\pi ab$.

</details>

<details><summary>✅ Answer</summary>

$\mathbf{15\pi}$.

</details>

### 🎓 Exam level

Find the area of the largest rectangle (sides parallel to the axes) in $\dfrac{x^2}{25}+\dfrac{y^2}9=1$, and its sides.

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Corner $(5\cos\theta,3\sin\theta)$.

</details>

<details><summary>✅ <b>Solution</b></summary>

$4\cdot5\cos\theta\cdot3\sin\theta=30\sin2\theta$: greatest $\mathbf{30}$ at $\theta=45^\circ$.

Sides $\mathbf{5\sqrt2}$ and $\mathbf{3\sqrt2}$.

**🔍 Test.** $5\sqrt2\cdot3\sqrt2=30$. Less than $15\pi=47$. Right.

</details>

🎯 **More of this kind:** [A6](./02-solved-numericals.md#a6) · [P36](./03-practice.md#p36) · [JM5](./06-iit-jee.md#jm5)

⬇️ **Why go deeper?** Now lines come and touch the curves.

---

<a id="2-tangent-conditions-side-by-s"></a>
## 🤿 6. Just touching

🟦🟦🟦🟦🟦🟦⬜⬜⬜

**You know:** $D=0$ means: one meeting point.<br>
**The next question:** when does a line touch a conic, and what is the equation of the tangent?

🎬 The red line slides up and down. Two points, one, none.

<img src="./assets/deep/depth6.svg" width="600" alt="Moving picture: Cuts, touches, misses">

<img src="./assets/deep/depth6.webp" width="600" alt="6. Tangents">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** Put $y=mx+c$ into the curve: a quadratic in $x$. **Touching:** $D=0$.

**Step 2.** This gives one condition between $m$ and $c$ for each curve (table).

**Step 3.** **Tangent at a point** $(x_1,y_1)$ of the curve: replace $x^2\to xx_1$, $y^2\to yy_1$, $x\to\dfrac{x+x_1}2$. Short: $T=0$.

**Step 4.** For a point **outside**, $T=0$ is the line through both touching points.

**Step 5.** **Chord with given middle:** $T=S_1$.

**⭐ Result.** $T=0$ at a point $\qquad T=S_1$ for the middle of a chord

**📎 Also useful.**

$y=mx+c$ touches

| Curve | if |
|---|---|
| $x^2+y^2=r^2$ | $c^2=r^2(1+m^2)$ |
| $y^2=4ax$ | $c=\dfrac am$ |
| $\dfrac{x^2}{a^2}+\dfrac{y^2}{b^2}=1$ | $c^2=a^2m^2+b^2$ |
| $\dfrac{x^2}{a^2}-\dfrac{y^2}{b^2}=1$ | $c^2=a^2m^2-b^2$ |
| $xy=k$ | $c^2=-4km$ |

**Common tangent of two curves:** write the tangent of the first with $m$, put it into the condition of the second.

- **Asymptotes** of the hyperbola: $y=\pm\dfrac bax$. A tangent cuts a triangle of the fixed area $ab$ from them, and the touching point is the middle.

</details>

> 🟡 **Key idea:** All conditions come from one idea: $D=0$. If you forget one, put the line in.

> 🟢 **Tip:** Circle: use distance $=r$. It is faster than $D$.

> 🔴 **Careful:** Is the point on the curve before you use $T=0$ as a tangent?



### ✋ Your turn

For which $c$ does $y=2x+c$ touch $y^2=8x$?

<details><summary>💡 Hint</summary>

$c=\dfrac am$.

</details>

<details><summary>✅ Answer</summary>

$\dfrac22=\mathbf1$.

</details>

### 🎓 Exam level

Find the common tangents of $y^2=8x$ and $x^2+y^2=2$.

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Tangent of the parabola, distance from $O$.

</details>

<details><summary>✅ <b>Solution</b></summary>

$y=mx+\dfrac2m$ has the distance $\sqrt2$ from $O$: $\dfrac4{m^2}=2(1+m^2)$.

$m^4+m^2-2=0$: $m^2=1$: $\mathbf{y=x+2}$ and $\mathbf{y=-x-2}$.

**🔍 Test.** $y=x+2$ into the parabola: $x^2-4x+4=0$: a square. Right.

</details>

🎯 **More of this kind:** [B11](./02-solved-numericals.md#b11) · [B12](./02-solved-numericals.md#b12) · [M3](./02-solved-numericals.md#m3) · [M6](./02-solved-numericals.md#m6) · [M9](./02-solved-numericals.md#m9) · [M11](./02-solved-numericals.md#m11) · [M14](./02-solved-numericals.md#m14) · [A8](./02-solved-numericals.md#a8) · [A13](./02-solved-numericals.md#a13) · [P15](./03-practice.md#p15) · [P24](./03-practice.md#p24) · [P25](./03-practice.md#p25) · [P34](./03-practice.md#p34) · [JM9](./06-iit-jee.md#jm9) · [JA6](./06-iit-jee.md#ja6)

⬇️ **Why go deeper?** From one point you can draw two tangents. When are they at a right angle?

---

<a id="5-perpendicular-tangents"></a>
## 🤿 7. Two tangents at a right angle

🟦🟦🟦🟦🟦🟦🟦⬜⬜

**You know:** tangent condition with $m$.<br>
**The next question:** from where do I see a curve under exactly $90^\circ$?

🎬 The red point runs round the green circle. Its two tangents always form a right angle.

<img src="./assets/deep/depth7.svg" width="600" alt="Moving picture: Always a right angle">

<img src="./assets/deep/depth7.webp" width="600" alt="7. Director circle">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** Write the tangent with $m$ and let it pass through $(h,k)$.

**Step 2.** Square: a **quadratic in $m$**. Its two roots are the slopes of the two tangents.

**Step 3.** Right angle: product of the roots $=-1$.

**Step 4.** Ellipse: $\dfrac{k^2-b^2}{h^2-a^2}=-1$, so $h^2+k^2=a^2+b^2$.

**Step 5.** For the parabola you find the directrix $x=-a$.

**⭐ Result.** ellipse: $x^2+y^2=a^2+b^2\qquad$ parabola: directrix

**📎 Also useful.**

| Curve | They meet on |
|---|---|
| $x^2+y^2=r^2$ | $x^2+y^2=2r^2$ |
| $y^2=4ax$ | the directrix $x=-a$ |
| ellipse | $x^2+y^2=a^2+b^2$ |
| hyperbola | $x^2+y^2=a^2-b^2$, only if $a\gt b$ |

- For $b\gt a$ a hyperbola has no perpendicular tangents at all. For $a=b$ only the pair of asymptotes would do it, and these are not tangents.
- From a point of the directrix the line through both touching points passes the **focus**.
- Other angles: $\tan\phi$ with sum and product of the roots.

</details>

> 🟡 **Key idea:** Two tangents from a point: one quadratic in $m$. Sum and product tell everything.

> 🟢 **Tip:** Is the point on the director circle or on the directrix? Then the angle is $90^\circ$ without any work.

> 🔴 **Careful:** Number of tangents from a point: outside $2$, on the curve $1$, inside $0$.



### ✋ Your turn

From which points does one see $\dfrac{x^2}{25}+\dfrac{y^2}9=1$ under $90^\circ$?

<details><summary>💡 Hint</summary>

$25+9$.

</details>

<details><summary>✅ Answer</summary>

From the circle $\mathbf{x^2+y^2=34}$.

</details>

### 🎓 Exam level

Under which angle does one see the parabola $y^2=8x$ from $(-2,5)$? Find the slopes.

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Directrix?

</details>

<details><summary>✅ <b>Solution</b></summary>

$a=2$, directrix $x=-2$: $\mathbf{90^\circ}$.

$5=-2m+\dfrac2m$: $2m^2+5m-2=0$: $m=\dfrac{-5\pm\sqrt{41}}4$.

**🔍 Test.** Product of the roots $\dfrac{-2}2=-1$. Right.

</details>

🎯 **More of this kind:** [M12](./02-solved-numericals.md#m12) · [P37](./03-practice.md#p37) · [P38](./03-practice.md#p38)

⬇️ **Why go deeper?** At a right angle to the tangent stands the normal. It knows the shortest way.

---

<a id="6-greatest-and-least-distances"></a>
## 🤿 8. The shortest way is a normal

🟦🟦🟦🟦🟦🟦🟦🟦⬜

**You know:** tangent and right angle.<br>
**The next question:** which point of a curve is nearest, and why do mirrors have this shape?

🎬 All rays arrive in the focus at the same time.

<img src="./assets/deep/depth8.svg" width="600" alt="Moving picture: Parallel rays meet in the focus">

<img src="./assets/deep/depth8.webp" width="600" alt="8. Normals and mirrors">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** The shortest way from a point to a curve meets it at a **right angle**: along the normal.

**Step 2.** Nearest point to a **line**: where the tangent is parallel to the line.

**Step 3.** Two curves: a common normal. For a circle: go to the centre, subtract $r$.

**Step 4.** **Mirror law:** in a parabola the normal halves the angle between the ray parallel to the axis and the ray to the focus.

**Step 5.** In an ellipse a ray from one focus always goes to the other one.

**⭐ Result.** nearest: along a normal $\qquad$ to a line: parallel tangent

**📎 Also useful.**

- **Point and circle:** $\lvert d-r\rvert$ and $d+r$, through the centre.
- **Point $(h,0)$ and $y^2=4ax$:** if $h\le2a$ the vertex is nearest (distance $h$ for $h\ge0$). If $h\gt2a$ the nearest points have $x=h-2a$.
- **Normals** of a parabola from a point: $y=mx-2am-am^3$: a cubic in $m$, up to three. The sum of their slopes is $0$.
- Normal of an ellipse: $\dfrac{a^2x}{x_1}-\dfrac{b^2y}{y_1}=a^2-b^2$.
- **Whispering gallery:** in a room shaped like an ellipse a whisper in one focus is heard in the other.

</details>

> 🟡 **Key idea:** Shortest way: right angle.

> 🟢 **Tip:** Line and parabola: find the tangent with the same slope, then the distance of two parallels.

> 🔴 **Careful:** A normal can also be the **longest** way. Look at the picture.



### ✋ Your turn

Least distance of $(10,0)$ from $y^2=8x$?

<details><summary>💡 Hint</summary>

$a=2$, $10\gt4$: $x=6$.

</details>

<details><summary>✅ Answer</summary>

$\sqrt{4^2+48}=\mathbf8$.

</details>

### 🎓 Exam level

Find the least distance between $y^2=4x$ and the line $y=x+3$, and the nearest point.

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Tangent with slope $1$.

</details>

<details><summary>✅ <b>Solution</b></summary>

$c=\dfrac11=1$: tangent $y=x+1$, touching point $\mathbf{(1,2)}$.

Distance $\dfrac{3-1}{\sqrt2}=\mathbf{\sqrt2}$.

**🔍 Test.** Distance of $(1,2)$ from $x-y+3=0$: $\dfrac2{\sqrt2}=\sqrt2$. Right.

</details>

🎯 **More of this kind:** [A3](./02-solved-numericals.md#a3) · [A5](./02-solved-numericals.md#a5) · [P43](./03-practice.md#p43)

⬇️ **Why go deeper?** One force draws all these curves at once: gravity.

---

<a id="8-how-astronomers-use-conics"></a>
## 🤿 9. The Sun in a focus

🟦🟦🟦🟦🟦🟦🟦🟦🟦

**You know:** $a$, $e$, focus.<br>
**The next question:** on which curves do planets, comets and visitors move?

🎬 Near the Sun the comet rushes, far away it creeps.

<img src="./assets/deep/depth9.svg" width="600" alt="Moving picture: A comet and the Sun">

<img src="./assets/deep/depth9.webp" width="600" alt="9. Conics in astronomy">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** Under the gravity of one body every free orbit is a conic with this body in a **focus** (Kepler $1609$, Newton $1687$).

**Step 2.** Total energy negative: ellipse. Zero: parabola. Positive: hyperbola, it comes once and never returns.

**Step 3.** Nearest and farthest point: $a(1-e)$ and $a(1+e)$.

**Step 4.** Their sum is $2a$. Their ratio gives $e$.

**Step 5.** Period: $T^2=a^3$ in years and Earth distances (AU).

**⭐ Result.** near $a(1-e)$, far $a(1+e)$

**📎 Also useful.**

- Earth's orbit has $e=0.017$, nearly a circle. Halley's comet has $e=0.967$. The visitor 1I/ʻOumuamua ($2017$) had $e\approx1.2$: it came from outside the solar system.
- **Telescope mirrors:** a concave mirror shaped like a parabola collects parallel starlight in its focus. In a Cassegrain telescope a small **hyperbolic** mirror sends the light on to its second focus, behind a hole in the main mirror.
- On old posters a car headlight, a dish antenna and the Hohmann orbit are called hyperbolas. Headlight and dish are parabolas (or free forms today), and the Hohmann transfer orbit is half of an **ellipse**.

</details>

> 🟡 **Key idea:** $e$ tells the fate: below $1$ it returns, from $1$ on it is gone.

> 🟢 **Tip:** $b^2=\text{near}\cdot\text{far}$, because $a^2(1-e^2)=b^2$.



### ✋ Your turn

Halley: $a=17.8$ AU, $e=0.967$. How near does it come to the Sun?

<details><summary>💡 Hint</summary>

$a(1-e)$.

</details>

<details><summary>✅ Answer</summary>

About $\mathbf{0.59}$ **AU**, inside the orbit of Venus.

</details>

### 🎓 Exam level

A comet has the nearest distance $1$ AU and the farthest $9$ AU. Find $a$, $e$, $b$ and the period.

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Sum and product.

</details>

<details><summary>✅ <b>Solution</b></summary>

$a=\mathbf5$ AU, $e=\dfrac{9-1}{9+1}=\mathbf{0.8}$, $b=\sqrt{1\cdot9}=\mathbf3$ AU.

$T=5^{1.5}=\mathbf{11.2}$ **years**.

**🔍 Test.** $b=a\sqrt{1-e^2}=5\cdot0.6=3$. Right.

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
| Distances | 1, 3, 4, 9 | Focus and line, or two foci: one ratio, one sum, one difference. |
| Back to the circle | 2, 5 | One right triangle solves the circle, and the ellipse is a squeezed circle. |
| Lines that touch | 6, 7, 8 | Put the line in, D = 0; two tangents are two roots; the normal is the shortest way. |

### 🏁 The last dive

The ellipse $\dfrac{x^2}{25}+\dfrac{y^2}{16}=1$. (a) $e$ and foci? (b) $PF_1+PF_2$? (c) Tangents with slope $1$? (d) Tangent at $\left(3,\dfrac{16}5\right)$? (e) From where does one see it under $90^\circ$? (f) Its area? (g) The parabola with vertex $O$ and the right focus of the ellipse as focus? (h) The Sun stands in the right focus: nearest and farthest distance?

<details><summary>🧭 <b>Strategy: which depths do I need?</b></summary>

1. $b^2=a^2-(ae)^2$ (depth 1).
2. String (depth 4).
3. $c^2=a^2m^2+b^2$ (depth 6).
4. $T=0$ (depth 6).
5. Director circle (depth 7).
6. Squeezed circle (depth 5).
7. $y^2=4ax$ (depth 3).
8. $a(1\mp e)$ (depth 9).

</details>

<details><summary>✅ <b>Solution</b></summary>

**(a)** $ae=\sqrt{25-16}=3$: $e=\mathbf{0.6}$, foci $\mathbf{(\pm3,0)}$.

**(b)** $\mathbf{10}$.

**(c)** $c^2=25+16=41$: $\mathbf{y=x\pm\sqrt{41}}$.

**(d)** $\dfrac{3x}{25}+\dfrac y5=1$: $\mathbf{3x+5y=25}$.

**(e)** $\mathbf{x^2+y^2=41}$.

**(f)** $\mathbf{20\pi}$.

**(g)** $\mathbf{y^2=12x}$.

**(h)** $\mathbf2$ and $\mathbf8$.

**🔍 Does it make sense?** (d): $9+16=25$ ✓, and it cuts the $x$-axis at $\dfrac{25}3=\dfrac ae$: on the directrix, as it must. ✓

</details>

🎮 **Solved it alone? Now play the boss:** [The star workshop](https://namansinghpatel.github.io/JEE-Forge/play/conics.html)

---

<a id="8-checks"></a>
## 🔍 11. Check your answer in ten seconds

<img src="./assets/deep/checks.webp" width="600" alt="Check your answer in ten seconds">

<details><summary>📝 Text version (copy / search)</summary>

- **Point test.** Put a vertex into your equation.
- **Which axis?** Larger denominator or positive term?
- **$e$.** Ellipse below $1$, hyperbola above?
- **Side.** Is the point inside, on or outside the curve?
- **Sum.** Do the distances to the foci add up to $2a$?

</details>

> 🟢 **Tip:** A small sketch with centre, vertices and foci takes half a minute and prevents most mistakes of this chapter.

---

<a id="9-exam-traps"></a>
## ⚠️ 12. Exam traps checklist

<img src="./assets/deep/traps.webp" width="600" alt="Exam traps checklist">

<details><summary>📝 Text version (copy / search)</summary>

> 🔴 **Careful:**
>
> - [ ] **Coefficients** of $x^2$ and $y^2$ equal to $1$ before reading the centre.
> - [ ] $4a$ is the **latus rectum**, $a$ the focal length.
> - [ ] **Ellipse:** larger denominator is $a^2$. **Hyperbola:** positive term is $a^2$.
> - [ ] Ellipse $(ae)^2=a^2-b^2$, hyperbola $(ae)^2=a^2+b^2$.
> - [ ] Is the point **on** the curve before you use $T=0$ as a tangent?
> - [ ] **Normal of a circle:** through the centre.
> - [ ] **Midpoint:** $T=S_1$, not $T=0$.
> - [ ] Move **focus and directrix** together with the vertex.
> - [ ] $t_1t_2=-1$ for a **focal chord**.
> - [ ] $\theta$ in $(a\cos\theta,b\sin\theta)$ is **not** the angle of $OP$.

</details>

---

**Back to:** [Concepts](./01-concepts.md) · [Practice](./03-practice.md) · [IIT-JEE Zone](./06-iit-jee.md)
