# Straight Lines — Deep Dive

> **Start at the surface and go down, one step at a time.** Every depth answers a question that the depth above left open. Nothing falls from the sky.
> At each depth: look at the picture, follow the steps, then do **✋ Your turn** on paper. Did it work? Go deeper. Did it not? Go up one depth.
> You need squared paper and a ruler. $G$, $O$, $H$, $I$ are centroid, circumcentre, orthocentre and incentre of a triangle.

> 🎮 **Play the chapter:** [The kite festival](https://namansinghpatel.github.io/JEE-Forge/play/straight-lines.html) joins the ideas in one story, with points and a boss. It opens in the browser, on the laptop and on the phone.

> 🖨️ **Print it in colour:** [deep-dive.pdf](./assets/deep-dive.pdf)

## 📑 The way down

<img src="./assets/deep/map.webp" width="600" alt="Map of the dive">

1. [So many right, so many up](#2-which-form-saves-time)
2. [One arrow explains it all](#1-one-vector-that-explains-the)
3. [Walking along the line](#3-the-intersection-with-a-slan)
4. [A bundle of lines](#family)
5. [A triangle from its pieces](#4-triangles-from-two-altitudes)
6. [Three centres in a row](#5-useful-facts-about-the-centr)
7. [Two lines in one equation](#6-making-a-curve-homogeneous)
8. [The track of a moving point](#8-path-or-part-of-a-path)
9. [Lines in the night](#9-how-astronomers-use-straight)
10. [The bottom: everything together](#bottom)
11. [Check your answer in ten seconds](#8-checks)
12. [Exam traps checklist](#9-exam-traps)

New here? Begin with [Learn](./00-learn.md). Related: [Concepts](./01-concepts.md) · [Solved Numericals](./02-solved-numericals.md) · [Formula Sheet](./05-formula-recap.md)

---

<a id="2-which-form-saves-time"></a>
## 🤿 1. So many right, so many up

🟦⬜⬜⬜⬜⬜⬜⬜⬜

**You know:** points with two coordinates.<br>
**The next question:** how do I write a line as an equation, and in which form?

🎬 The blue line turns round its point on the y-axis. Three steps right, and the red way up changes.

<img src="./assets/deep/depth1.svg" width="600" alt="Moving picture: Steps right, steps up">

<img src="./assets/deep/depth1.webp" width="600" alt="1. Slope and forms of a line">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** **Slope** $m=\dfrac{\text{up}}{\text{right}}=\dfrac{y_2-y_1}{x_2-x_1}=\tan\theta$. It is the same everywhere on the line.

**Step 2.** Point and slope: $y-y_1=m(x-x_1)$. This one form is enough for nearly everything.

**Step 3.** Parallel: same slope. Right angle: $m_1m_2=-1$.

**Step 4.** Angle between two lines: $\tan\phi=\left\lvert\dfrac{m_1-m_2}{1+m_1m_2}\right\rvert$.

**Step 5.** The **upright** line has no slope: $x=a$. Always think of it separately.

**⭐ Result.** $y-y_1=m(x-x_1),\quad\dfrac xa+\dfrac yb=1$

**📎 Also useful.**

**Which form saves time?**

| The question says | Start with |
|---|---|
| area with the axes, intercepts | $\dfrac xa+\dfrac yb=1$ |
| "at a distance … from the point, on the line" | walking form |
| distance from the origin given | $x\cos\alpha+y\sin\alpha=p$ |
| tangent-like condition, distance from a point | $y=mx+c$, and check the vertical line |
| through the intersection of two lines | $L_1+\lambda L_2=0$ |
| parallel or perpendicular to a given line | copy the coefficients |

- Dividing a segment $m:n$: $\left(\dfrac{mx_2+nx_1}{m+n},\dfrac{my_2+ny_1}{m+n}\right)$. The $m$ goes with the **far** point.
- Area: $\dfrac12\lvert x_1(y_2-y_3)+x_2(y_3-y_1)+x_3(y_1-y_2)\rvert$. Zero: the points lie on one line.
- Area with the axes: $\dfrac12\lvert ab\rvert$.

</details>

> 🟡 **Key idea:** A line is known by one point and one direction.

> 🟢 **Tip:** Parallel to $3x+4y=5$: $3x+4y=k$. At a right angle: $4x-3y=k$.

> 🔴 **Careful:** "Equal intercepts": also every line through the origin.



### ✋ Your turn

A line goes through $(2,3)$ with slope $-2$. Area of the triangle with the axes?

<details><summary>💡 Hint</summary>

$2x+y=7$.

</details>

<details><summary>✅ Answer</summary>

Intercepts $3.5$ and $7$: $\mathbf{12.25}$.

</details>

### 🎓 Exam level

Lines through $(3,4)$ cut a triangle from the first quadrant. Which one cuts off the least area?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

$\dfrac3a+\dfrac4b=1$, AM and GM.

</details>

<details><summary>✅ <b>Solution</b></summary>

$1=\dfrac3a+\dfrac4b\ge2\sqrt{\dfrac{12}{ab}}$, so $ab\ge48$: least area $\mathbf{24}$.

Equality: $\dfrac3a=\dfrac4b=\dfrac12$: $a=6$, $b=8$: $\mathbf{\dfrac x6+\dfrac y8=1}$.

**🔍 Test.** The point is the middle of the segment from $(6,0)$ to $(0,8)$. Neighbour $a=7$: $b=7$, area $24.5$. Larger. Right.

</details>

🎯 **More of this kind:** [B1](./02-solved-numericals.md#b1) · [B2](./02-solved-numericals.md#b2) · [B3](./02-solved-numericals.md#b3) · [B4](./02-solved-numericals.md#b4) · [B5](./02-solved-numericals.md#b5) · [B6](./02-solved-numericals.md#b6) · [B7](./02-solved-numericals.md#b7) · [B8](./02-solved-numericals.md#b8) · [B9](./02-solved-numericals.md#b9) · [B12](./02-solved-numericals.md#b12) · [B13](./02-solved-numericals.md#b13) · [B15](./02-solved-numericals.md#b15) · [M1](./02-solved-numericals.md#m1) · [M3](./02-solved-numericals.md#m3) · [M4](./02-solved-numericals.md#m4) · [A2](./02-solved-numericals.md#a2) · [P1](./03-practice.md#p1) · [P2](./03-practice.md#p2) · [P3](./03-practice.md#p3) · [P4](./03-practice.md#p4) · [P5](./03-practice.md#p5) · [P6](./03-practice.md#p6) · [P7](./03-practice.md#p7) · [P8](./03-practice.md#p8) · [P10](./03-practice.md#p10) · [P11](./03-practice.md#p11) · [P12](./03-practice.md#p12) · [P13](./03-practice.md#p13) · [P14](./03-practice.md#p14) · [P15](./03-practice.md#p15) · [P16](./03-practice.md#p16) · [P21](./03-practice.md#p21) · [P24](./03-practice.md#p24) · [P26](./03-practice.md#p26) · [P27](./03-practice.md#p27) · [P36](./03-practice.md#p36) · [P44](./03-practice.md#p44) · [JM8](./06-iit-jee.md#jm8) · [JA3](./06-iit-jee.md#ja3) · [JA4](./06-iit-jee.md#ja4)

⬇️ **Why go deeper?** In $ax+by+c=0$ no slope is visible. What do $a$ and $b$ mean?

---

<a id="1-one-vector-that-explains-the"></a>
## 🤿 2. One arrow explains it all

🟦🟦⬜⬜⬜⬜⬜⬜⬜

**You know:** $ax+by+c=0$.<br>
**The next question:** what does the arrow $(a,b)$ have to do with the line?

🎬 The red point moves. Foot and image follow along the normal.

<img src="./assets/deep/depth2.svg" width="600" alt="Moving picture: The normal knows everything">

<img src="./assets/deep/depth2.webp" width="600" alt="2. The normal vector">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** Two points $P$, $Q$ on the line: $a(x_Q-x_P)+b(y_Q-y_P)=0$. So $(a,b)$ stands at a **right angle** to the line.

**Step 2.** **Distance:** $\dfrac{\lvert ax_1+by_1+c\rvert}{\sqrt{a^2+b^2}}$.

**Step 3.** **Foot:** go this distance back along the normal.

**Step 4.** **Image:** go twice as far.

**Step 5.** **Side:** $ax+by+c$ grows in the direction of $(a,b)$. Same sign: same side.

**⭐ Result.** $\dfrac{x-x_1}a=\dfrac{y-y_1}b=-k\thinspace\dfrac{ax_1+by_1+c}{a^2+b^2}$: foot $k=1$, image $k=2$

**📎 Also useful.**

- $\dfrac{ax_1+by_1+c}{\sqrt{a^2+b^2}}$ without the bars is a distance **with a sign**.
- **Parallel lines:** $\dfrac{\lvert c_1-c_2\rvert}{\sqrt{a^2+b^2}}$, after making the coefficients equal.
- **Shortest way** from $P$ to the line and on to $Q$ (same side): mirror $P$, then go straight to $Q$.
- **Greatest difference** $\lvert PA-PB\rvert$: on the line $AB$; if they lie on different sides, mirror first.

</details>

> 🟡 **Key idea:** Distance, foot, image, side: four questions, one number $ax_1+by_1+c$.

> 🟢 **Tip:** Image in $y=x$: exchange the coordinates.

> 🔴 **Careful:** Reflect only if both points are on the **same** side.



### ✋ Your turn

Distance of $(1,2)$ from $3x+4y=1$?

<details><summary>💡 Hint</summary>

$\dfrac{3+8-1}5$.

</details>

<details><summary>✅ Answer</summary>

$\mathbf2$.

</details>

### 🎓 Exam level

Find the foot of the perpendicular from $(1,2)$ to $3x+4y=1$ and the image of the point.

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Distance $2$, direction $\left(\dfrac35,\dfrac45\right)$.

</details>

<details><summary>✅ <b>Solution</b></summary>

**Foot:** $(1,2)-2\left(\dfrac35,\dfrac45\right)=\mathbf{(-0.2,\ 0.4)}$.

**Image:** $(1,2)-4\left(\dfrac35,\dfrac45\right)=\mathbf{(-1.4,\ -1.2)}$.

**🔍 Test.** Foot in the line: $-0.6+1.6=1$. Right.

</details>

🎯 **More of this kind:** [B10](./02-solved-numericals.md#b10) · [B11](./02-solved-numericals.md#b11) · [M2](./02-solved-numericals.md#m2) · [M11](./02-solved-numericals.md#m11) · [A1](./02-solved-numericals.md#a1) · [A4](./02-solved-numericals.md#a4) · [A10](./02-solved-numericals.md#a10) · [A11](./02-solved-numericals.md#a11) · [A12](./02-solved-numericals.md#a12) · [P17](./03-practice.md#p17) · [P18](./03-practice.md#p18) · [P19](./03-practice.md#p19) · [P20](./03-practice.md#p20) · [P25](./03-practice.md#p25) · [P32](./03-practice.md#p32) · [P33](./03-practice.md#p33) · [P39](./03-practice.md#p39) · [P43](./03-practice.md#p43) · [JM4](./06-iit-jee.md#jm4) · [JM5](./06-iit-jee.md#jm5) · [JM6](./06-iit-jee.md#jm6) · [JA5](./06-iit-jee.md#ja5)

⬇️ **Why go deeper?** To the line is easy. What about walking **along** a line?

---

<a id="3-the-intersection-with-a-slan"></a>
## 🤿 3. Walking along the line

🟦🟦🟦⬜⬜⬜⬜⬜⬜

**You know:** a direction $\theta$.<br>
**The next question:** where am I after $r$ steps in a given direction?

🎬 The blue ball walks in a fixed direction until it meets the red line.

<img src="./assets/deep/depth3.svg" width="600" alt="Moving picture: Walk along the line">

<img src="./assets/deep/depth3.webp" width="600" alt="3. Parametric form">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** One step in the direction $\theta$: $\cos\theta$ to the right, $\sin\theta$ up.

**Step 2.** After $r$ steps: $x=x_1+r\cos\theta$, $y=y_1+r\sin\theta$.

**Step 3.** Negative $r$: you walk backwards.

**Step 4.** Distance to another line **in this direction**: put $x$ and $y$ into its equation, solve for $r$.

**Step 5.** Put them into a circle or parabola: a quadratic in $r$. Its product of roots is the product of the two distances.

**⭐ Result.** $\dfrac{x-x_1}{\cos\theta}=\dfrac{y-y_1}{\sin\theta}=r$

**📎 Also useful.**

**Example.** How far is it from $(1,2)$ to the line $x+y=9$, **measured in the direction** $\theta$ with $\tan\theta=\dfrac34$?

Walk: $x=1+\dfrac45r$, $y=2+\dfrac35r$. Put it in: $3+\dfrac75r=9$, so $r=\dfrac{30}7$.

One linear equation for $r$. No intersection point, no distance formula.

- **Turning a line** by $\alpha$ round its point: same point, angle $\theta+\alpha$.
- A square on a side: walk along the side, then the same number of steps at a right angle.

</details>

> 🟡 **Key idea:** "At a distance … on the line": take $r$ as the unknown.

> 🟢 **Tip:** $\tan\theta=\dfrac34$: a $3$-$4$-$5$ triangle, so $\cos\theta=\dfrac45$, $\sin\theta=\dfrac35$.

> 🔴 **Careful:** Two points have the distance $r$: one on each side.



### ✋ Your turn

From $(1,2)$ you walk $5$ units in the direction with $\tan\theta=\dfrac34$ to the upper right. Where are you?

<details><summary>💡 Hint</summary>

$4$ right, $3$ up.

</details>

<details><summary>✅ Answer</summary>

$\mathbf{(5,5)}$.

</details>

### 🎓 Exam level

A line through $(1,2)$ meets $x+y=4$ at the distance $\dfrac{\sqrt6}3$. Find its angle.

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Put the walking form in.

</details>

<details><summary>✅ <b>Solution</b></summary>

$3+r(\cos\theta+\sin\theta)=4$: $\cos\theta+\sin\theta=\dfrac3{\sqrt6}$.

Squared: $1+\sin2\theta=\dfrac32$: $\sin2\theta=\dfrac12$.

$\theta=\mathbf{15^\circ}$ or $\mathbf{75^\circ}$.

**🔍 Test.** The shortest way ($45^\circ$) is $\dfrac1{\sqrt2}=0.71$, and $\dfrac{\sqrt6}3=0.82$ is a bit longer: $30^\circ$ on both sides. Right.

</details>

🎯 **More of this kind:** [M13](./02-solved-numericals.md#m13) · [A13](./02-solved-numericals.md#a13) · [A15](./02-solved-numericals.md#a15) · [P30](./03-practice.md#p30)

⬇️ **Why go deeper?** Many lines through one point. Do I need to know the point?

---

<a id="family"></a>
## 🤿 4. A bundle of lines

🟦🟦🟦🟦⬜⬜⬜⬜⬜

**You know:** the intersection of two lines.<br>
**The next question:** how do I find a line through an intersection without calculating the point?

🎬 The blue line turns. Every position is one value of λ.

<img src="./assets/deep/depth4.svg" width="600" alt="Moving picture: All lines through one point">

<img src="./assets/deep/depth4.webp" width="600" alt="4. Family of lines">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** $L_1=0$ and $L_2=0$ meet in $P$. Then $L_1+\lambda L_2=0$ is true in $P$ for **every** $\lambda$.

**Step 2.** So it is the whole bundle of lines through $P$ (only $L_2$ itself is missing).

**Step 3.** One more condition gives $\lambda$.

**Step 4.** **Backwards:** a line with a parameter: sort it as $L_1+kL_2=0$. Then all lines pass through **one fixed point**.

**Step 5.** Three lines through one point: determinant $0$, or the third one fits into the bundle.

**⭐ Result.** $L_1+\lambda L_2=0$

**📎 Also useful.**

- A condition like $2a+3b+4c=0$ for $ax+by+c=0$: divide so that $c$ has the factor $1$: the fixed point is $\left(\dfrac12,\dfrac34\right)$.
- **Angle bisectors:** $\dfrac{a_1x+b_1y+c_1}{\sqrt{a_1^2+b_1^2}}=\pm\dfrac{a_2x+b_2y+c_2}{\sqrt{a_2^2+b_2^2}}$: equal distances. Two of them, at a right angle.
- Which one? Make both constants positive. Then **plus** is the bisector of the angle that contains the origin. Acute or obtuse: if $a_1a_2+b_1b_2\gt0$, then plus is the **obtuse** one.
- The line of a bundle that is **farthest** from a point $Q$ stands at a right angle to $PQ$.

</details>

> 🟡 **Key idea:** A parameter in a line that stands only in the first power: there is a fixed point.

> 🟢 **Tip:** Put two easy values for the parameter in. The two lines meet in the fixed point.

> 🔴 **Careful:** $L_2$ itself is not in the bundle $L_1+\lambda L_2$.



### ✋ Your turn

Through which point do all lines $(2+k)x+(1-k)y=5+k$ pass?

<details><summary>💡 Hint</summary>

Sort by $k$.

</details>

<details><summary>✅ Answer</summary>

$2x+y=5$ and $x-y=1$: $\mathbf{(2,1)}$.

</details>

### 🎓 Exam level

Find the line through the intersection of $x+2y=5$ and $3x-y=1$ that (a) is at a right angle to $x-3y=7$, (b) has the greatest distance from the origin.

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Here the point is easy, too: $(1,2)$.

</details>

<details><summary>✅ <b>Solution</b></summary>

**(a)** $3x+y=k$ through $(1,2)$: $\mathbf{3x+y=5}$.

**(b)** At a right angle to $OP$: $\mathbf{x+2y=5}$, distance $\sqrt5$.

**🔍 Test.** Distance of (a): $\dfrac5{\sqrt{10}}=1.58\lt2.24$. Right.

</details>

🎯 **More of this kind:** [M5](./02-solved-numericals.md#m5) · [M6](./02-solved-numericals.md#m6) · [M10](./02-solved-numericals.md#m10) · [A3](./02-solved-numericals.md#a3) · [A6](./02-solved-numericals.md#a6) · [P22](./03-practice.md#p22) · [P23](./03-practice.md#p23) · [P31](./03-practice.md#p31) · [P34](./03-practice.md#p34)

⬇️ **Why go deeper?** Lines make triangles. Often only strange pieces of them are given.

---

<a id="4-triangles-from-two-altitudes"></a>
## 🤿 5. A triangle from its pieces

🟦🟦🟦🟦🟦⬜⬜⬜⬜

**You know:** foot, image, right angle.<br>
**The next question:** how do I build a triangle from one corner and two special lines?

<img src="./assets/deep/depth5.webp" width="600" alt="5. Triangles from altitudes, medians, bisectors">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** **Altitudes** from $B$ and $C$: $AC$ is at a right angle to the one from $B$, $AB$ to the one from $C$.

**Step 2.** **Medians:** the middle of $AC$ lies on the median from $B$. Or use $G$.

**Step 3.** **Bisectors** from $B$ and $C$: mirror $A$ in both. Both images lie on $BC$.

**Step 4.** **Perpendicular bisectors** of $AB$ and $AC$: $B$ and $C$ are the images of $A$.

**Step 5.** Always ask: which corner lies on which line?

**⭐ Result.** mirror $A$ twice, join the images: that is $BC$

**📎 Also useful.**

| Given with corner $A$ | Idea |
|---|---|
| altitudes from $B$ and $C$ | $AC\perp$ altitude from $B$, $AB\perp$ altitude from $C$ |
| medians from $B$ and $C$ | midpoint of $AC$ lies on the median from $B$; or use $G$ |
| angle bisectors from $B$ and $C$ | the images of $A$ in both bisectors lie on $BC$ |
| perpendicular bisectors of $AB$ and $AC$ | $B$ and $C$ are the images of $A$ |

- **Parallelogram:** the diagonals halve each other: $A+C=B+D$.

</details>

> 🟡 **Key idea:** A bisector is a mirror: it exchanges the two sides of the angle.

> 🟢 **Tip:** Draw a rough picture with the names. Then you see which line belongs to which corner.

> 🔴 **Careful:** The altitude **from** $B$ passes through $B$, but stands on $AC$.



### ✋ Your turn

$A=(1,2)$, and $x=3$ is the perpendicular bisector of $AB$. Find $B$.

<details><summary>💡 Hint</summary>

Mirror.

</details>

<details><summary>✅ Answer</summary>

$\mathbf{(5,2)}$.

</details>

### 🎓 Exam level

$A=(0,4)$. The altitude from $B$ is $y=x+2$, the one from $C$ is $x+2y=4$. Find $B$ and $C$.

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Right angles.

</details>

<details><summary>✅ <b>Solution</b></summary>

$AC$ has the slope $-1$: $y=4-x$. With $x+2y=4$: $\mathbf{C=(4,0)}$.

$AB$ has the slope $2$: $y=2x+4$. With $y=x+2$: $\mathbf{B=(-2,0)}$.

**🔍 Test.** Both altitudes meet in $(0,2)$. The third one, from $A$, is $x=0$: also through $(0,2)$. Right.

</details>

🎯 **More of this kind:** [M7](./02-solved-numericals.md#m7) · [M14](./02-solved-numericals.md#m14) · [A8](./02-solved-numericals.md#a8) · [P9](./03-practice.md#p9) · [JM1](./06-iit-jee.md#jm1) · [JM2](./06-iit-jee.md#jm2) · [JM3](./06-iit-jee.md#jm3) · [JM7](./06-iit-jee.md#jm7)

⬇️ **Why go deeper?** The special lines meet in special points. What do these know about each other?

---

<a id="5-useful-facts-about-the-centr"></a>
## 🤿 6. Three centres in a row

🟦🟦🟦🟦🟦🟦⬜⬜⬜

**You know:** medians, altitudes, bisectors.<br>
**The next question:** do I have to calculate each centre anew?

🎬 The top corner wanders. O, G and H always stay on one line.

<img src="./assets/deep/depth6.svg" width="600" alt="Moving picture: Three centres on one line">

<img src="./assets/deep/depth6.webp" width="600" alt="6. Centres of a triangle">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** **Centroid** $G$: the average of the corners. It divides each median $2:1$, seen from the corner.

**Step 2.** **Circumcentre** $O$: equal distance to the corners.

**Step 3.** **Orthocentre** $H$: the altitudes meet.

**Step 4.** $O$, $G$, $H$ lie on **one line** (Euler), and $OG:GH=1:2$.

**Step 5.** So two of them give the third: $H=3G-2O$.

**⭐ Result.** $G=\dfrac{A+B+C}3,\qquad H=3G-2O$

**📎 Also useful.**

- $\overrightarrow{OH}=3\thinspace\overrightarrow{OG}$. With the circumcentre as origin: $H=A+B+C$.
- **Incentre** with the opposite sides $a,b,c$: $I=\dfrac{aA+bB+cC}{a+b+c}$.
- **Right triangle:** $H$ is the corner with the right angle, $O$ the middle of the longest side.
- The image of $H$ in any side lies on the circumcircle.
- If all corners have rational coordinates, then $G$, $O$, $H$ do too. $I$ may not.
- So an **equilateral** triangle never has three corners with integer coordinates. Why? Its area is $\dfrac{\sqrt3}4s^2$ with $s^2$ an integer: irrational. The area formula with integer coordinates gives a rational number.

</details>

> 🟡 **Key idea:** $G$ costs nothing. Of $O$ and $H$ calculate only the easier one.

> 🟢 **Tip:** First look for a right angle. Then you are finished in ten seconds.

> 🔴 **Careful:** Euler's line has no place for $I$ (except in special triangles).



### ✋ Your turn

$O=(1,2)$ and $H=(4,8)$. Find $G$.

<details><summary>💡 Hint</summary>

One third of the way.

</details>

<details><summary>✅ Answer</summary>

$\mathbf{(2,4)}$.

</details>

### 🎓 Exam level

The triangle $(0,0)$, $(4,0)$, $(1,3)$: find $H$, $G$ and $O$.

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

$H$ is easy here.

</details>

<details><summary>✅ <b>Solution</b></summary>

**$H$:** altitude from $(1,3)$: $x=1$. Altitude from $(0,0)$: the opposite side has slope $-1$, so $y=x$: $\mathbf{(1,1)}$.

**$G$:** $\mathbf{\left(\dfrac53,1\right)}$. **$O$:** $\dfrac{3G-H}2=\mathbf{(2,1)}$.

**🔍 Test.** Distances from $(2,1)$: $\sqrt5,\sqrt5,\sqrt{1+4}=\sqrt5$. Right.

</details>

🎯 **More of this kind:** [B14](./02-solved-numericals.md#b14) · [M8](./02-solved-numericals.md#m8) · [M9](./02-solved-numericals.md#m9) · [A7](./02-solved-numericals.md#a7) · [A14](./02-solved-numericals.md#a14) · [P28](./03-practice.md#p28) · [P42](./03-practice.md#p42) · [JA2](./06-iit-jee.md#ja2) · [JA6](./06-iit-jee.md#ja6) · [JA9](./06-iit-jee.md#ja9)

⬇️ **Why go deeper?** Two lines in **one** equation: what is that good for?

---

<a id="6-making-a-curve-homogeneous"></a>
## 🤿 7. Two lines in one equation

🟦🟦🟦🟦🟦🟦🟦⬜⬜

**You know:** a product is zero if one factor is.<br>
**The next question:** what does $ax^2+2hxy+by^2=0$ show?

🎬 The red chord turns so that the green angle stays 90°. It always passes the same violet point.

<img src="./assets/deep/depth7.svg" width="600" alt="Moving picture: Right angle at the top">

<img src="./assets/deep/depth7.webp" width="600" alt="7. Pair of lines and homogenisation">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** $ax^2+2hxy+by^2=0$ is a pair of lines through the origin. Divide by $x^2$: a quadratic for the slope $m$.

**Step 2.** Sum and product: $m_1+m_2=-\dfrac{2h}b$, $m_1m_2=\dfrac ab$.

**Step 3.** Angle: $\tan\phi=\dfrac{2\sqrt{h^2-ab}}{\lvert a+b\rvert}$. Right angle: $a+b=0$. One double line: $h^2=ab$.

**Step 4.** A line $lx+my=1$ cuts a curve of degree $2$ in $A$, $B$. Make every term of the curve have degree $2$: multiply by $(lx+my)$, which is $1$.

**Step 5.** The result is the pair $OA$, $OB$.

**⭐ Result.** $a+b=0$: right angle $\qquad h^2=ab$: equal lines

**📎 Also useful.**

**Making a curve homogeneous:**

1. Terms of degree $2$: leave them.
2. Terms of degree $1$: multiply by $(lx+my)$.
3. Constant: multiply by $(lx+my)^2$.

Now every term has degree $2$: a pair of lines through $O$. "$\angle AOB=90^\circ$" is: coefficient of $x^2$ $+$ coefficient of $y^2$ $=0$. You multiply by $1$, only written in another way. See [A9](./02-solved-numericals.md#a9).

- General pair $ax^2+2hxy+by^2+2gx+2fy+c=0$: condition $abc+2fgh-af^2-bg^2-ch^2=0$ (see [Quadratics, depth 7](../02-quadratic-equations/04-deep-dive.md#6-integer-roots)).
- The bisectors of the pair: $\dfrac{x^2-y^2}{a-b}=\dfrac{xy}h$.
- New origin $(h,k)$: $x=X+h$, $y=Y+k$.

</details>

> 🟡 **Key idea:** A pair of lines is a quadratic for $m$. Use sum and product.

> 🟢 **Tip:** Lines at a right angle to the pair: exchange $a$ and $b$ and change the sign of $h$.

> 🔴 **Careful:** The number in front of $xy$ is $2h$, not $h$.



### ✋ Your turn

Angle between the lines $2x^2-5xy+2y^2=0$?

<details><summary>💡 Hint</summary>

Slopes $2$ and $\dfrac12$.

</details>

<details><summary>✅ Answer</summary>

$\tan\phi=\dfrac{1.5}2$: $\tan\phi=\mathbf{\dfrac34}$.

</details>

### 🎓 Exam level

The line $y=2x+c$ cuts the circle $x^2+y^2=5$ in $A$ and $B$, and $\angle AOB=90^\circ$. Find $c$.

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

$1=\dfrac{y-2x}c$.

</details>

<details><summary>✅ <b>Solution</b></summary>

$x^2+y^2-\dfrac5{c^2}(y-2x)^2=0$.

$x^2$: $1-\dfrac{20}{c^2}$. $y^2$: $1-\dfrac5{c^2}$. Sum $0$: $c^2=12.5$: $\mathbf{c=\pm\dfrac5{\sqrt2}}$.

**🔍 Test.** With $90^\circ$ the chord has the distance $\dfrac{\sqrt5}{\sqrt2}$ from $O$; and $\dfrac{\lvert c\rvert}{\sqrt5}=\dfrac{\sqrt5}{\sqrt2}$. Right.

</details>

🎯 **More of this kind:** [M15](./02-solved-numericals.md#m15) · [A5](./02-solved-numericals.md#a5) · [A9](./02-solved-numericals.md#a9) · [P29](./03-practice.md#p29) · [P37](./03-practice.md#p37) · [P38](./03-practice.md#p38) · [JA8](./06-iit-jee.md#ja8)

⬇️ **Why go deeper?** Lines are fixed. Now a point begins to move.

---

<a id="8-path-or-part-of-a-path"></a>
## 🤿 8. The track of a moving point

🟦🟦🟦🟦🟦🟦🟦🟦⬜

**You know:** writing a condition as an equation.<br>
**The next question:** on which curve does a point move that follows a rule?

🎬 The ladder slides up and down. Its middle runs on a quarter circle.

<img src="./assets/deep/depth8.svg" width="600" alt="Moving picture: The sliding ladder">

<img src="./assets/deep/depth8.webp" width="600" alt="8. Locus and modulus figures">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** Call the moving point $(h,k)$.

**Step 2.** Write the rule as an equation with $h$, $k$ and the help quantity (an angle, a length).

**Step 3.** Get rid of the help quantity.

**Step 4.** Write $x$, $y$ instead of $h$, $k$.

**Step 5.** Ask at the end: is **every** point of the curve reached?

**⭐ Result.** point $(h,k)$, rule, no parameter left

**📎 Also useful.**

**Path or part of a path?**

- $PA+PB=AB$: only the **segment** $AB$.
- $\lvert PA-PB\rvert=AB$: the line **without** the open segment.
- The sliding ladder ($x\ge0$, $y\ge0$) gives only a quarter circle for its midpoint.

After removing a parameter, ask which values the parameter could take.

<a id="7-shapes-from-modulus-equation"></a>

**Shapes from modulus equations:**

| Equation | Figure | Area |
|---|---|---|
| $\lvert x\rvert+\lvert y\rvert=k$ | square, corners on the axes | $2k^2$ |
| $\lvert ax\rvert+\lvert by\rvert=k$ | rhombus | $\dfrac{2k^2}{\lvert ab\rvert}$ |
| $\max(\lvert x\rvert,\lvert y\rvert)=k$ | square, sides parallel to the axes | $4k^2$ |

Draw only the first quadrant ($x+y=k$) and mirror it.

</details>

> 🟡 **Key idea:** Middle of a segment with ends on the axes: the ends are $(2h,0)$ and $(0,2k)$.

> 🟢 **Tip:** Two equations with $\cos\theta$ and $\sin\theta$: square and add.

> 🔴 **Careful:** A track may be only a **piece** of the curve.



### ✋ Your turn

Area inside $\lvert x\rvert+\lvert y\rvert=3$?

<details><summary>💡 Hint</summary>

$2k^2$.

</details>

<details><summary>✅ Answer</summary>

$\mathbf{18}$.

</details>

### 🎓 Exam level

A line through $(2,3)$ cuts the axes in $A$ and $B$. On which curve does the middle of $AB$ move?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

$A=(2h,0)$, $B=(0,2k)$.

</details>

<details><summary>✅ <b>Solution</b></summary>

$\dfrac x{2h}+\dfrac y{2k}=1$ contains $(2,3)$: $\dfrac1h+\dfrac3{2k}=1$.

$\mathbf{2k+3h=2hk}$, so $3x+2y=2xy$.

**🔍 Test.** The line $\dfrac x4+\dfrac y6=1$ goes through $(2,3)$, its middle is $(2,3)$: $6+6=12$ and $2\cdot6=12$. Right.

</details>

🎯 **More of this kind:** [M12](./02-solved-numericals.md#m12) · [P35](./03-practice.md#p35) · [P40](./03-practice.md#p40) · [P41](./03-practice.md#p41) · [JM9](./06-iit-jee.md#jm9) · [JM10](./06-iit-jee.md#jm10) · [JA1](./06-iit-jee.md#ja1) · [JA7](./06-iit-jee.md#ja7) · [JA10](./06-iit-jee.md#ja10)

⬇️ **Why go deeper?** In the sky straight lines lead to comets and shooting stars.

---

<a id="9-how-astronomers-use-straight"></a>
## 🤿 9. Lines in the night

🟦🟦🟦🟦🟦🟦🟦🟦🟦

**You know:** points on one line, bundles.<br>
**The next question:** what do straight lines tell an astronomer?

🎬 Each meteor leaves a bright track. Drawn backwards, all tracks meet in the red point.

<img src="./assets/deep/depth9.svg" width="600" alt="Moving picture: The radiant of a meteor shower">

<img src="./assets/deep/depth9.webp" width="600" alt="9. Straight lines in astronomy">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** **Finding a comet:** photos from different times show a moving dot among fixed stars. For a short time its path is nearly straight.

**Step 2.** Two photos give the line, a third one tests it: are the three points on one line?

**Step 3.** **Where will it be?** The walking form with constant speed tells where to point the telescope next.

**Step 4.** **Meteors** of one shower move on nearly parallel paths. On the sky their tracks, drawn backwards, seem to meet in one point, the **radiant**, as railway tracks do far away.

**Step 5.** **Best line:** Edwin Hubble ($1929$) plotted speed against distance of galaxies and drew a straight line through the points.

**⭐ Result.** the farther a galaxy, the faster it moves away: $v=H_0d$

**📎 Also useful.**

- The slope of this line is the Hubble constant.
- The Perseids are named after the constellation Perseus, where their radiant lies. They come every August.

</details>

> 🟡 **Key idea:** Two points make a line. Only the third one is a proof.

> 🔵 **Note:** Parallel lines that seem to meet: painters call this point the vanishing point.



### ✋ Your turn

Three photos show a dot at $(1,2)$, $(3,5)$, $(7,11)$. On one line?

<details><summary>💡 Hint</summary>

Compare slopes.

</details>

<details><summary>✅ Answer</summary>

$\dfrac32$ and $\dfrac64$: **yes**.

</details>

### 🎓 Exam level

A comet is at $(2,1)$ on the photo, two hours later at $(5,3)$. Where is it after $6$ hours? When does it pass nearest to the star $(10,2)$?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Direction $(3,2)$ in two hours.

</details>

<details><summary>✅ <b>Solution</b></summary>

After $6$ h: $(2,1)+3(3,2)=\mathbf{(11,7)}$.

Nearest: arrow to the star at a right angle to $(3,2)$: $3(8-3s)+2(1-2s)=0$: $s=2$: after $\mathbf4$ **hours**, at $(8,5)$.

**🔍 Test.** From $(8,5)$ to $(10,2)$: $(2,-3)$, and $3\cdot2+2\cdot(-3)=0$. Right.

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
| A point and a direction | 1, 3, 9 | Slope, walking form, track of a comet. |
| The normal is a mirror | 2, 5, 6 | Distance, foot, image; mirrors build triangles and their centres. |
| One equation, many lines | 4, 7, 8 | Bundles, pairs of lines, and tracks of moving points. |

### 🏁 The last dive

$O=(0,0)$, $A=(4,0)$, $B=(0,3)$. (a) Equation of $AB$? (b) Distance of $O$ from $AB$? (c) Foot of the perpendicular from $O$ and image of $O$ in $AB$? (d) Centroid, orthocentre, circumcentre, incentre? (e) Through which fixed point do all lines $3x+4y-12+k(x-y)=0$ pass? (f) $A$ and $B$ slide on the axes, $AB$ stays equally long. Track of the middle?

<details><summary>🧭 <b>Strategy: which depths do I need?</b></summary>

1. Intercepts (depth 1).
2. Normal $(3,4)$ (depth 2).
3. Go along the normal (depth 2).
4. Right angle at $O$ (depth 6).
5. Bundle (depth 4).
6. Ladder (depth 8).

</details>

<details><summary>✅ <b>Solution</b></summary>

**(a)** $\mathbf{3x+4y=12}$.

**(b)** $\mathbf{\dfrac{12}5}$.

**(c)** $\dfrac{12}5\left(\dfrac35,\dfrac45\right)=\mathbf{\left(\dfrac{36}{25},\dfrac{48}{25}\right)}$, image $\mathbf{\left(\dfrac{72}{25},\dfrac{96}{25}\right)}$.

**(d)** $G=\left(\dfrac43,1\right)$, $H=(0,0)$, $O_c=\left(2,\dfrac32\right)$, $I=\left(\dfrac{5\cdot0+3\cdot4+4\cdot0}{12},\dfrac{4\cdot3}{12}\right)=(1,1)$.

**(e)** $x=y$ and $7x=12$: $\mathbf{\left(\dfrac{12}7,\dfrac{12}7\right)}$.

**(f)** Circle with radius $\dfrac52$ round $O$ (quarter in the first quadrant).

**🔍 Does it make sense?** (d): $3G-2O_c=(4-4,3-3)=(0,0)=H$. ✓

</details>

🎮 **Solved it alone? Now play the boss:** [The kite festival](https://namansinghpatel.github.io/JEE-Forge/play/straight-lines.html)

---

<a id="8-checks"></a>
## 🔍 11. Check your answer in ten seconds

<img src="./assets/deep/checks.webp" width="600" alt="Check your answer in ten seconds">

<details><summary>📝 Text version (copy / search)</summary>

- **Put the point in.** Does your line really contain the given points?
- **Drawing.** A rough drawing on squared paper shows a wrong sign at once.
- **Upright line.** Did you forget $x=a$?
- **Middle.** The middle of point and image must lie on the line.
- **Number.** One line or two? Mirrors and distances often give two.

</details>

> 🟢 **Tip:** Draw first, calculate second. With squared paper you can often read the answer and need the calculation only as a proof.

---

<a id="9-exam-traps"></a>
## ⚠️ 12. Exam traps checklist

<img src="./assets/deep/traps.webp" width="600" alt="Exam traps checklist">

<details><summary>📝 Text version (copy / search)</summary>

> 🔴 **Careful:**
>
> - [ ] The **vertical line** has no slope.
> - [ ] **Ratio** $m:n$: $m$ goes with the far point.
> - [ ] **Equal intercepts:** also a line through the origin.
> - [ ] **Area** with the axes: $\frac12\lvert ab\rvert$.
> - [ ] **Parallel distance:** equal coefficients first.
> - [ ] **Image:** factor $2$.
> - [ ] **Bisectors:** two of them; constants positive before choosing.
> - [ ] **Pair of lines:** middle coefficient is $2h$.
> - [ ] **Reflect** only if both points are on the same side.
> - [ ] **New origin:** $x=X+h$.

</details>

---

**Back to:** [Concepts](./01-concepts.md) · [Practice](./03-practice.md) · [IIT-JEE Zone](./06-iit-jee.md)
