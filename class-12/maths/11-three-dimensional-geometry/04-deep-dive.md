# Three-Dimensional Geometry — Deep Dive

> **Start at the surface and go down, one step at a time.** Every depth answers a question that the depth above left open. Nothing falls from the sky.
> At each depth: look at the picture, follow the steps, then do **✋ Your turn** on paper. Did it work? Go deeper. Did it not? Go up one depth.
> $\vec d$: direction of a line. $\vec n$: normal of a plane. SD: shortest distance.

> 🎮 **Play the chapter:** [The drone pilots of Canyon City](https://namansinghpatel.github.io/JEE-Forge/play/three-dimensional-geometry.html) joins the ideas in one story, with points and a boss. It opens in the browser, on the laptop and on the phone.

> 🖨️ **Print it in colour:** [deep-dive.pdf](./assets/deep-dive.pdf)

## 📑 The way down

<img src="./assets/deep/map.webp" width="600" alt="Map of the dive">

1. [Points, directions and a cube](#6-cube-side-1)
2. [A line: one letter for every point](#1-three-tools-for-everything)
3. [Foot and mirror image](#foot-and-image)
4. [Two lines that miss each other](#4-why-is-the-sd-formula-a-proj)
5. [A plane hangs on its normal](#2-which-direction-do-you-need)
6. [Angle and distance](#3-why-sine-for-line-and-plane)
7. [Line meets plane, and the mirror](#5-distance-measured-in-a-slant)
8. [Families of planes](#7-smallest-tetrahedron)
9. [Geometry from space](#geometry-from-space)
10. [The bottom: everything together](#bottom)
11. [Check your answer in ten seconds](#8-checks)
12. [Exam traps checklist](#9-exam-traps)

New here? Begin with [Learn](./00-learn.md). Related: [Concepts](./01-concepts.md) · [Solved Numericals](./02-solved-numericals.md) · [Formula Sheet](./05-formula-recap.md)

---

<a id="6-cube-side-1"></a>
## 🤿 1. Points, directions and a cube

🟦⬜⬜⬜⬜⬜⬜⬜⬜

**You know:** vectors.<br>
**The next question:** how do you describe places and directions in space?

🎬 The cube turns. The two diagonals always keep the same angle.

<img src="./assets/deep/depth1.svg" width="600" alt="Moving picture: Inside a turning cube">

<img src="./assets/deep/depth1.webp" width="600" alt="1. Cube with space diagonals">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** **Distance:** $\sqrt{(x_2-x_1)^2+(y_2-y_1)^2+(z_2-z_1)^2}$.

**Step 2.** From the $x$-axis: $\sqrt{y^2+z^2}$; from the $xy$-plane: $|z|$.

**Step 3.** **Direction** $\vec d=(a,b,c)$: any multiple does. Direction cosines: divide by the length.

**Step 4.** $l^2+m^2+n^2=1$, $\ \cos^2\alpha+\cos^2\beta+\cos^2\gamma=1$.

**Step 5.** Angle: $\cos\theta=\dfrac{|\vec d_1\cdot\vec d_2|}{d_1d_2}$.

**⭐ Result.** two space diagonals of a cube: $\cos\theta=\dfrac13$

**📎 Also useful.**

**Cube, side 1**

| Angle or distance | Value |
|---|---|
| two space diagonals | $\cos^{-1}\frac13$ |
| space diagonal and edge | $\cos^{-1}\frac1{\sqrt3}$ |
| space diagonal and a face diagonal that does not meet it | $90^\circ$ |
| space diagonal and a skew edge | SD $\frac1{\sqrt2}$ |
| any line with the four diagonals | $\sum\cos^2=\frac43$ |

- Ratio $m:n$: as with vectors: $\dfrac{mx_2+nx_1}{m+n}$ for each coordinate.
- The $xy$-plane divides $AB$ in the ratio $-z_1:z_2$.

</details>

> 🟡 **Key idea:** Put a cube into the corner of the axes: all its points are $0$ or $1$.

> 🟢 **Tip:** Two angles with the axes are known? The third has two values: $\gamma$ and $180^\circ-\gamma$.

> 🔴 **Careful:** Not every triple of angles is possible: the squares must add up to $1$.



### ✋ Your turn

Distance of $(2,3,4)$ from the $x$-axis?

<details><summary>💡 Hint</summary>

$\sqrt{y^2+z^2}$.

</details>

<details><summary>✅ Answer</summary>

$\mathbf5$.

</details>

### 🎓 Exam level

(a) Can a line make $45^\circ$, $60^\circ$, $45^\circ$ with the axes? (b) Direction cosines of a line with equal angles to all axes? (c) Angle between $(1,1,2)$ and $(\sqrt3-1,-\sqrt3-1,4)$?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Squares; dot.

</details>

<details><summary>✅ <b>Solution</b></summary>

**(a)** $\frac12+\frac14+\frac12\gt1$: **no**. **(b)** $3l^2=1$: $\mathbf{\pm\frac1{\sqrt3}}$ each.

**(c)** Dot: $-2+8=6$; lengths $\sqrt6$, $\sqrt{24}$: $\cos\theta=\dfrac6{12}$: $\mathbf{60^\circ}$.

**🔍 Test.** (c) $(\sqrt3-1)^2+(\sqrt3+1)^2+16=8+16$. Right.

</details>

🎯 **More of this kind:** [B1](./02-solved-numericals.md#b1) · [B2](./02-solved-numericals.md#b2) · [P1](./03-practice.md#p1) · [P2](./03-practice.md#p2) · [P3](./03-practice.md#p3) · [P8](./03-practice.md#p8) · [P16](./03-practice.md#p16) · [P17](./03-practice.md#p17) · [P31](./03-practice.md#p31) · [A8](./02-solved-numericals.md#a8) · [JA4](./06-iit-jee.md#ja4)

⬇️ **Why go deeper?** One point and one direction: that is a line.

---

<a id="1-three-tools-for-everything"></a>
## 🤿 2. A line: one letter for every point

🟦🟦⬜⬜⬜⬜⬜⬜⬜

**You know:** $\vec r=\vec a+\lambda\vec d$.<br>
**The next question:** how do you calculate with a line in space?

🎬 The number $\lambda$ runs, and the point runs along the line.

<img src="./assets/deep/depth2.svg" width="600" alt="Moving picture: One number for every point">

<img src="./assets/deep/depth2.webp" width="600" alt="2. Line in space with parameter">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** $\dfrac{x-x_1}a=\dfrac{y-y_1}b=\dfrac{z-z_1}c=\lambda$: point below the minus, direction below the line.

**Step 2.** **General point** $(x_1+\lambda a,\ y_1+\lambda b,\ z_1+\lambda c)$: always start with it.

**Step 3.** First make the coefficients of $x,y,z$ equal to $+1$.

**Step 4.** Two lines: two **different** letters. Equal points? Two equations give $\lambda,\mu$, the third tests.

**Step 5.** Right angle: $\vec d_1\cdot\vec d_2=0$.

**⭐ Result.** write the general point, then the condition

**📎 Also useful.**

**Three tools for everything**

| Need | Tool |
|---|---|
| a direction at right angles to two others | cross product |
| a point on a line | general point with $\lambda$ |
| "at right angles" | dot product $=0$ |

- $b=0$: write $y=y_1$.
- Points of the line at the distance $k$ from $A$: $\lambda=\pm\dfrac kd$.
- Line through two points: direction = tip minus tail.
- A line given by two planes: direction $\vec n_1\times\vec n_2$, a point with $z=0$.

</details>

> 🟡 **Key idea:** A line has one degree of freedom: one letter.

> 🟢 **Tip:** Choose the point with easy numbers; any point of the line will do.

> 🔴 **Careful:** $\frac{1-x}3$: first $\frac{x-1}{-3}$. $\ \frac{2y-4}6=\frac{y-2}3$.



### ✋ Your turn

Direction of $\dfrac{3-x}2=\dfrac{y+1}3=\dfrac{2z-4}4$?

<details><summary>💡 Hint</summary>

Coefficients $+1$.

</details>

<details><summary>✅ Answer</summary>

$\mathbf{(-2,3,2)}$.

</details>

### 🎓 Exam level

(a) Do $\dfrac{x-1}2=\dfrac{y-2}3=\dfrac{z-3}4$ and $\dfrac{x-4}5=\dfrac{y-1}2=z$ meet? (b) Points on the first line at the distance $2\sqrt{29}$ from $(1,2,3)$?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

General points.

</details>

<details><summary>✅ <b>Solution</b></summary>

**(a)** $1+2\lambda=4+5\mu$, $3+4\lambda=\mu$: $\lambda=\mu=-1$; $y$: $-1=-1$ ✓: $\mathbf{(-1,-1,-1)}$.

**(b)** $d=\sqrt{29}$: $\lambda=\pm2$: $\mathbf{(5,8,11)}$ and $\mathbf{(-3,-4,-5)}$.

**🔍 Test.** (b) $(4,6,8)$ has the length $\sqrt{116}=2\sqrt{29}$. Right.

</details>

🎯 **More of this kind:** [B3](./02-solved-numericals.md#b3) · [B4](./02-solved-numericals.md#b4) · [B5](./02-solved-numericals.md#b5) · [B6](./02-solved-numericals.md#b6) · [M1](./02-solved-numericals.md#m1) · [M2](./02-solved-numericals.md#m2) · [M4](./02-solved-numericals.md#m4) · [M5](./02-solved-numericals.md#m5) · [P4](./03-practice.md#p4) · [P5](./03-practice.md#p5) · [P6](./03-practice.md#p6) · [P18](./03-practice.md#p18) · [P19](./03-practice.md#p19) · [P27](./03-practice.md#p27) · [P30](./03-practice.md#p30) · [P39](./03-practice.md#p39) · [A9](./02-solved-numericals.md#a9) · [JM2](./06-iit-jee.md#jm2)

⬇️ **Why go deeper?** Which point of the line is nearest to a given point?

---

<a id="foot-and-image"></a>
## 🤿 3. Foot and mirror image

🟦🟦🟦⬜⬜⬜⬜⬜⬜

**You know:** general point, dot $=0$.<br>
**The next question:** how far is a point from a line, and where is its mirror image?

🎬 The orange way is always longer than the green one. Only at $F$ there is a right angle.

<img src="./assets/deep/depth3.svg" width="600" alt="Moving picture: Foot and mirror image">

<img src="./assets/deep/depth3.webp" width="600" alt="3. Foot of the perpendicular">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** $F$ = general point with $\lambda$.

**Step 2.** $\overrightarrow{PF}\cdot\vec d=0$ gives $\lambda$.

**Step 3.** Distance $=\lvert\overrightarrow{PF}\rvert$.

**Step 4.** **Image:** $P'=2F-P$.

**Step 5.** Only the distance: $\dfrac{\lvert(\vec p-\vec a)\times\vec d\rvert}d$.

**⭐ Result.** $F$ is the midpoint of $P$ and $P'$

**📎 Also useful.**

- $\lambda=\dfrac{(\vec p-\vec a)\cdot\vec d}{d^2}$: the shadow, measured in steps of $\vec d$.
- Points of the line at a given distance from $P$: Pythagoras from $F$ to both sides.
- Mirror line between $P$ and $P'$: it passes through the midpoint and is at right angles to $PP'$.

</details>

> 🟡 **Key idea:** Nearest means: right angle.

> 🟢 **Tip:** The foot first, everything else follows from it.

> 🔴 **Careful:** Image: **twice** the way.



### ✋ Your turn

Distance of the origin from the line $x=3$, $y=4$ (parallel to the $z$-axis)?

<details><summary>💡 Hint</summary>

Only $x$ and $y$ count.

</details>

<details><summary>✅ Answer</summary>

$\mathbf5$.

</details>

### 🎓 Exam level

$P(1,6,3)$ and the line $\dfrac x1=\dfrac{y-1}2=\dfrac{z-2}3$: foot, distance, image?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

$F=(\lambda,1+2\lambda,2+3\lambda)$.

</details>

<details><summary>✅ <b>Solution</b></summary>

$(\lambda-1)+2(2\lambda-5)+3(3\lambda-1)=0$: $\lambda=1$.

$F=\mathbf{(1,3,5)}$, distance $\mathbf{\sqrt{13}}$, image $\mathbf{(1,0,7)}$.

**🔍 Test.** $(0,-3,2)\cdot(1,2,3)=-6+6=0$. Right.

</details>

🎯 **More of this kind:** [B7](./02-solved-numericals.md#b7) · [M3](./02-solved-numericals.md#m3) · [P7](./03-practice.md#p7) · [P20](./03-practice.md#p20) · [P21](./03-practice.md#p21) · [P44](./03-practice.md#p44) · [JM1](./06-iit-jee.md#jm1) · [JM7](./06-iit-jee.md#jm7) · [JM8](./06-iit-jee.md#jm8) · [JM9](./06-iit-jee.md#jm9)

⬇️ **Why go deeper?** Two lines in space can miss each other completely.

---

<a id="4-why-is-the-sd-formula-a-proj"></a>
## 🤿 4. Two lines that miss each other

🟦🟦🟦🟦⬜⬜⬜⬜⬜

**You know:** box product.<br>
**The next question:** how long is the shortest bridge between two lines?

🎬 The two lines lie in two parallel planes. The green bridge is the distance of the planes.

<img src="./assets/deep/depth4.svg" width="600" alt="Moving picture: Two lines that miss each other">

<img src="./assets/deep/depth4.webp" width="600" alt="4. Skew lines">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** **Skew:** not parallel and no common point.

**Step 2.** $SD=\dfrac{\lvert(\vec a_2-\vec a_1)\cdot(\vec d_1\times\vec d_2)\rvert}{\lvert\vec d_1\times\vec d_2\rvert}$.

**Step 3.** $SD=0$: they **meet** (one plane). For $\vec d_1\times\vec d_2=\vec0$: parallel, other formula.

**Step 4.** **Parallel:** $\dfrac{\lvert(\vec a_2-\vec a_1)\times\vec d\rvert}d$.

**Step 5.** Feet of the bridge wanted? $P(\lambda)$, $Q(\mu)$, $\overrightarrow{PQ}$ at right angles to both.

**⭐ Result.** SD = box volume : floor area

**📎 Also useful.**

**Why is the formula a projection?** Take any arrow from line 1 to line 2: $\vec a_2-\vec a_1$. Its shadow on the common normal $\vec d_1\times\vec d_2$ is the distance. Also: box volume divided by floor area.

| | $\vec d_1\times\vec d_2$ | SD |
|---|---|---|
| parallel | $\vec0$ | other formula |
| meet | $\ne\vec0$ | $0$ |
| **skew** | $\ne\vec0$ | $\gt0$ |

- Two lines in one plane: $(\vec a_2-\vec a_1)\cdot(\vec d_1\times\vec d_2)=0$.

</details>

> 🟡 **Key idea:** The bridge stands at right angles to both lines.

> 🟢 **Tip:** Look at the directions first: multiples of each other?

> 🔴 **Careful:** SD $=0$ means **meet**, not at right angles.



### ✋ Your turn

The $x$-axis and the line through $(0,0,3)$ parallel to the $y$-axis: SD?

<details><summary>💡 Hint</summary>

Two floors.

</details>

<details><summary>✅ Answer</summary>

$\mathbf3$.

</details>

### 🎓 Exam level

(a) $\vec r=(1,2,1)+\lambda(1,-1,1)$ and $\vec r=(2,-1,-1)+\mu(2,1,2)$: SD? (b) $\vec r=(1,2,-4)+\lambda(2,3,6)$ and $\vec r=(3,3,-5)+\mu(2,3,6)$?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

(b) Parallel!

</details>

<details><summary>✅ <b>Solution</b></summary>

**(a)** $\vec d_1\times\vec d_2=(-3,0,3)$, $(1,-3,-2)\cdot(-3,0,3)=-9$: $\dfrac9{3\sqrt2}=\mathbf{\dfrac3{\sqrt2}}$.

**(b)** $(2,1,-1)\times(2,3,6)=(9,-14,4)$: $\mathbf{\dfrac{\sqrt{293}}7}$.

**🔍 Test.** (b) $2.45$, and $|\vec a_2-\vec a_1|=\sqrt6=2.45$: nearly at a right angle ($\vec d$-part $\frac17$). Right.

</details>

🎯 **More of this kind:** [B8](./02-solved-numericals.md#b8) · [B9](./02-solved-numericals.md#b9) · [M12](./02-solved-numericals.md#m12) · [P22](./03-practice.md#p22) · [P23](./03-practice.md#p23) · [P36](./03-practice.md#p36) · [P37](./03-practice.md#p37) · [P38](./03-practice.md#p38) · [A3](./02-solved-numericals.md#a3) · [A11](./02-solved-numericals.md#a11) · [JM5](./06-iit-jee.md#jm5) · [JM6](./06-iit-jee.md#jm6) · [JM10](./06-iit-jee.md#jm10) · [JA10](./06-iit-jee.md#ja10)

⬇️ **Why go deeper?** Now planes. One arrow is enough to hold them.

---

<a id="2-which-direction-do-you-need"></a>
## 🤿 5. A plane hangs on its normal

🟦🟦🟦🟦🟦⬜⬜⬜⬜

**You know:** dot $=0$, cross product.<br>
**The next question:** how do you write down a plane?

🎬 The red arrow turns in the plane. The green normal stands at a right angle to all of them.

<img src="./assets/deep/depth5.svg" width="600" alt="Moving picture: A plane and its arrow">

<img src="./assets/deep/depth5.webp" width="600" alt="5. Plane with normal">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** Point and normal: $a(x-x_1)+b(y-y_1)+c(z-z_1)=0$.

**Step 2.** In $ax+by+cz+d=0$ the normal is $(a,b,c)$.

**Step 3.** Three points: $\vec n=\overrightarrow{AB}\times\overrightarrow{AC}$.

**Step 4.** Cuts the axes at $a,b,c$: $\dfrac xa+\dfrac yb+\dfrac zc=1$.

**Step 5.** Normal form: $\vec r\cdot\hat n=p$, $p$ = distance from the origin.

**⭐ Result.** find two directions in the plane, take the cross product

**📎 Also useful.**

**Which direction do you need?**

| Line or plane | Direction or normal |
|---|---|
| line at right angles to two lines | $\vec d_1\times\vec d_2$ |
| line parallel to two planes | $\vec n_1\times\vec n_2$ |
| plane with two lines in it | normal $\vec d_1\times\vec d_2$ |
| plane with one line and a point | normal $\vec d\times\overrightarrow{AP}$ |
| plane at right angles to two planes | normal $\vec n_1\times\vec n_2$ |

- Letter missing: plane parallel to that axis ($x+y=3$ is parallel to the $z$-axis).
- Centroid of the triangle cut off on the axes: $\left(\frac a3,\frac b3,\frac c3\right)$.
- Parallel plane: same $a,b,c$, other $d$.

</details>

> 🟡 **Key idea:** Plane = one point + one normal.

> 🟢 **Tip:** Divide the normal by a common factor at once.

> 🔴 **Careful:** Put all given points into your equation: one minute that saves the question.



### ✋ Your turn

Plane through $(1,2,3)$ with the normal $(2,-1,2)$?

<details><summary>💡 Hint</summary>

Put the point in.

</details>

<details><summary>✅ Answer</summary>

$\mathbf{2x-y+2z=6}$.

</details>

### 🎓 Exam level

(a) Plane through $(1,1,0)$, $(1,2,1)$, $(-2,2,-1)$? (b) Plane through $(-1,3,2)$ at right angles to $x+2y+3z=5$ and $3x+3y+z=0$?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Cross products.

</details>

<details><summary>✅ <b>Solution</b></summary>

**(a)** $(0,1,1)\times(-3,1,-1)=(-2,-3,3)$: $\mathbf{2x+3y-3z=5}$.

**(b)** $(1,2,3)\times(3,3,1)=(-7,8,-3)$: $\mathbf{7x-8y+3z+25=0}$.

**🔍 Test.** (a) $-4+6+3=5$. Right.

</details>

🎯 **More of this kind:** [B10](./02-solved-numericals.md#b10) · [B11](./02-solved-numericals.md#b11) · [M6](./02-solved-numericals.md#m6) · [M11](./02-solved-numericals.md#m11) · [M14](./02-solved-numericals.md#m14) · [P9](./03-practice.md#p9) · [P10](./03-practice.md#p10) · [P11](./03-practice.md#p11) · [P24](./03-practice.md#p24) · [P32](./03-practice.md#p32) · [P33](./03-practice.md#p33) · [P34](./03-practice.md#p34) · [A15](./02-solved-numericals.md#a15) · [JA9](./06-iit-jee.md#ja9)

⬇️ **Why go deeper?** Distances and angles with planes come next.

---

<a id="3-why-sine-for-line-and-plane"></a>
## 🤿 6. Angle and distance

🟦🟦🟦🟦🟦🟦⬜⬜⬜

**You know:** normal.<br>
**The next question:** why is there a sine for line and plane?

🎬 The dot product measures the green angle with the normal. The red one is the rest to $90^\circ$.

<img src="./assets/deep/depth6.svg" width="600" alt="Moving picture: Why sine?">

<img src="./assets/deep/depth6.webp" width="600" alt="6. Angle between line and plane">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** **Plane, plane:** $\cos\theta=\dfrac{|\vec n_1\cdot\vec n_2|}{n_1n_2}$.

**Step 2.** **Line, plane:** $\sin\theta=\dfrac{|\vec d\cdot\vec n|}{d\thinspace n}$.

**Step 3.** Line parallel to the plane: $\vec d\cdot\vec n=0$. At right angles: $\vec d\parallel\vec n$.

**Step 4.** **Point, plane:** $\dfrac{|ax_1+by_1+cz_1+d|}{\sqrt{a^2+b^2+c^2}}$.

**Step 5.** **Parallel planes:** first equal $a,b,c$, then $\dfrac{|d_1-d_2|}{\sqrt{a^2+b^2+c^2}}$.

**⭐ Result.** distance $=$ put the point in, divide by the length of the normal

**📎 Also useful.**

**Why sine?** $\vec d\cdot\vec n$ gives the angle between the line and the **normal**. The angle with the plane is $90^\circ$ minus that: cosine becomes sine.

- **Same side?** Put both points in: equal signs mean same side.
- Plane halfway between two points: through the midpoint, normal = the arrow between them.
- Farthest plane through a point $P$ from the origin: normal $\overrightarrow{OP}$.

</details>

> 🟡 **Key idea:** A plane speaks only through its normal.

> 🟢 **Tip:** The distance without the bars has a sign: it tells the side.

> 🔴 **Careful:** Parallel planes: $2x-y+2z$ and $4x-2y+4z$ must first look the same.



### ✋ Your turn

Distance of $(2,5,-3)$ from $6x-3y+2z=4$?

<details><summary>💡 Hint</summary>

Length $7$.

</details>

<details><summary>✅ Answer</summary>

$\dfrac{|12-15-6-4|}7=\mathbf{\dfrac{13}7}$.

</details>

### 🎓 Exam level

(a) Angle between $\dfrac{x+1}2=\dfrac y3=\dfrac{z-3}6$ and $10x+2y-11z=3$? (b) Distance between $2x-y+2z=3$ and $4x-2y+4z+5=0$?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

(a) Sine. (b) Double the first.

</details>

<details><summary>✅ <b>Solution</b></summary>

**(a)** $\sin\theta=\dfrac{|20+6-66|}{7\cdot15}=\dfrac8{21}$: $\mathbf{22.4^\circ}$.

**(b)** $4x-2y+4z-6=0$: $\dfrac{11}6$.

**🔍 Test.** (b) Point $(0,-3,0)$ of the first: $\dfrac{|6+5|}6$. Right.

</details>

🎯 **More of this kind:** [B12](./02-solved-numericals.md#b12) · [B13](./02-solved-numericals.md#b13) · [B14](./02-solved-numericals.md#b14) · [B15](./02-solved-numericals.md#b15) · [M10](./02-solved-numericals.md#m10) · [M15](./02-solved-numericals.md#m15) · [P12](./03-practice.md#p12) · [P13](./03-practice.md#p13) · [P14](./03-practice.md#p14) · [P25](./03-practice.md#p25) · [P26](./03-practice.md#p26) · [P28](./03-practice.md#p28) · [A12](./02-solved-numericals.md#a12) · [JA2](./06-iit-jee.md#ja2) · [JA6](./06-iit-jee.md#ja6)

⬇️ **Why go deeper?** A drone flies along a line towards a plane. Where does it arrive?

---

<a id="5-distance-measured-in-a-slant"></a>
## 🤿 7. Line meets plane, and the mirror

🟦🟦🟦🟦🟦🟦🟦⬜⬜

**You know:** general point, normal.<br>
**The next question:** where does a line hit a plane, and how is it thrown back?

🎬 Orange: the slanted way. Green: the straight way. Violet: the ray after the mirror.

<img src="./assets/deep/depth7.svg" width="600" alt="Moving picture: Straight down or slanted">

<img src="./assets/deep/depth7.webp" width="600" alt="7. Slanted distance">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** Put the general point into the plane: $\lambda$.

**Step 2.** $\vec d\cdot\vec n=0$: parallel, or the line lies in the plane (test one point).

**Step 3.** **Foot:** go $t\thinspace(a,b,c)$ with $t=-\dfrac{ax_1+by_1+cz_1+d}{a^2+b^2+c^2}$. **Image:** go $2t$.

**Step 4.** **Distance parallel to a line:** go along that line until you hit the plane.

**Step 5.** **Mirrored direction:** $\vec d'=\vec d-2\dfrac{\vec d\cdot\vec n}{n^2}\vec n$.

**⭐ Result.** image of a point in a plane: twice the way to the foot

**📎 Also useful.**

**Distance measured in a slanted direction.** "Distance of $P$ from the plane **parallel to** a line": go from $P$ along that line until you hit the plane. The length of this way is the answer, not the perpendicular.

- **Mirrored line:** the point where it meets the plane stays, mirror one more point.
- **Shadow** of a line in a plane: factor $1$ instead of $2$.
- Length of the shadow of $AB$: $AB\cos\theta$ with the angle to the plane.

</details>

> 🟡 **Key idea:** Hit point: one letter, one equation.

> 🟢 **Tip:** Foot and image with $t$ take three lines. No system of equations.

> 🔴 **Careful:** "Measured parallel to" means slanted.



### ✋ Your turn

Where does the line through $(3,-4,-5)$ and $(2,-3,1)$ meet $2x+y+z=7$?

<details><summary>💡 Hint</summary>

$(3-\lambda,-4+\lambda,-5+6\lambda)$.

</details>

<details><summary>✅ Answer</summary>

$\lambda=2$: $\mathbf{(1,-2,7)}$.

</details>

### 🎓 Exam level

(a) Distance of $(1,-2,3)$ from $x-y+z=5$, measured parallel to $\dfrac x2=\dfrac y3=\dfrac z{-6}$? (b) Image of $(1,3,4)$ in $2x-y+z+3=0$?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

(a) Go along $(2,3,-6)$. (b) $2t$.

</details>

<details><summary>✅ <b>Solution</b></summary>

**(a)** $(1+2\lambda)-(-2+3\lambda)+(3-6\lambda)=5$: $\lambda=\dfrac17$; way $\dfrac17\cdot7=\mathbf1$.

**(b)** $t=-\dfrac{6}{6}=-1$: $(1,3,4)-2\thinspace(2,-1,1)=\mathbf{(-3,5,2)}$.

**🔍 Test.** (b) Midpoint $(-1,4,3)$: $-2-4+3+3=0$. Right.

</details>

🎯 **More of this kind:** [M7](./02-solved-numericals.md#m7) · [M8](./02-solved-numericals.md#m8) · [M9](./02-solved-numericals.md#m9) · [M13](./02-solved-numericals.md#m13) · [P15](./03-practice.md#p15) · [P29](./03-practice.md#p29) · [P41](./03-practice.md#p41) · [P42](./03-practice.md#p42) · [P43](./03-practice.md#p43) · [A4](./02-solved-numericals.md#a4) · [A13](./02-solved-numericals.md#a13) · [JM3](./06-iit-jee.md#jm3) · [JM4](./06-iit-jee.md#jm4) · [JA7](./06-iit-jee.md#ja7)

⬇️ **Why go deeper?** Two planes meet in a line. How many planes go through this line?

---

<a id="7-smallest-tetrahedron"></a>
## 🤿 8. Families of planes

🟦🟦🟦🟦🟦🟦🟦🟦⬜

**You know:** planes.<br>
**The next question:** how do you find a plane through a line that is given only by two planes?

🎬 All blue pages have the same back. The orange page turns with $\lambda$.

<img src="./assets/deep/depth8.svg" width="600" alt="Moving picture: A book of planes">

<img src="./assets/deep/depth8.webp" width="600" alt="8. Pencil of planes">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** All planes through the line of $P_1=0$ and $P_2=0$: $P_1+\lambda P_2=0$.

**Step 2.** One more condition gives $\lambda$.

**Step 3.** **Line of two planes:** direction $\vec n_1\times\vec n_2$, point with $z=0$.

**Step 4.** **Halfway planes:** $\dfrac{P_1}{n_1}=\pm\dfrac{P_2}{n_2}$.

**Step 5.** **Three planes:** $\Delta\ne0$: a point. $\Delta=0$: a common line, a prism, or parallel.

**⭐ Result.** $P_1+\lambda P_2=0$

**📎 Also useful.**

**Smallest tetrahedron.** A plane through $(\alpha,\beta,\gamma)$ cuts the positive axes: smallest volume when the point is the centroid of the cut triangle: $\frac x{3\alpha}+\frac y{3\beta}+\frac z{3\gamma}=1$, $V=\frac92\alpha\beta\gamma$.

- Halfway planes: make $d_1,d_2\gt0$. $+$: the angle that contains the origin. $\vec n_1\cdot\vec n_2\gt0$: the origin lies in the **obtuse** angle.
- The family does not contain $P_2=0$ itself. Check it separately if no $\lambda$ fits.

</details>

> 🟡 **Key idea:** Do not calculate the line. Use the family.

> 🟢 **Tip:** Condition "at right angles": dot product of the normals, $\lambda$ stands in the first one.

> 🔴 **Careful:** After $\Delta=0$ look closer: line, prism or parallel.



### ✋ Your turn

Plane through $(1,2,3)$ that cuts off the smallest tetrahedron from the positive corner: volume?

<details><summary>💡 Hint</summary>

$\frac92\alpha\beta\gamma$.

</details>

<details><summary>✅ Answer</summary>

$\mathbf{27}$.

</details>

### 🎓 Exam level

Plane through the line of $x+y+z=1$ and $2x+3y+4z=5$, at right angles to $x-y+z=0$?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Normal $(1+2\lambda,1+3\lambda,1+4\lambda)$.

</details>

<details><summary>✅ <b>Solution</b></summary>

$(1+2\lambda)-(1+3\lambda)+(1+4\lambda)=0$: $\lambda=-\dfrac13$.

$\dfrac13x-\dfrac13z+\dfrac23=0$: $\mathbf{x-z+2=0}$.

**🔍 Test.** Point of the line with $z=0$: $(-2,3,0)$: $-2-0+2=0$. Right.

</details>

🎯 **More of this kind:** [P35](./03-practice.md#p35) · [P40](./03-practice.md#p40) · [A1](./02-solved-numericals.md#a1) · [A2](./02-solved-numericals.md#a2) · [A5](./02-solved-numericals.md#a5) · [A6](./02-solved-numericals.md#a6) · [A7](./02-solved-numericals.md#a7) · [A10](./02-solved-numericals.md#a10) · [A14](./02-solved-numericals.md#a14) · [JA1](./06-iit-jee.md#ja1) · [JA3](./06-iit-jee.md#ja3) · [JA8](./06-iit-jee.md#ja8)

⬇️ **Why go deeper?** All this is at work in your pocket, every day.

---

<a id="geometry-from-space"></a>
## 🤿 9. Geometry from space

🟦🟦🟦🟦🟦🟦🟦🟦🟦

**You know:** distance, planes, three equations.<br>
**The next question:** how does a phone know where it is?

🎬 Each satellite sends its time. From the delay follows the distance: a ball around the satellite.

<img src="./assets/deep/depth9.svg" width="600" alt="Moving picture: Three distances find you">

<img src="./assets/deep/depth9.webp" width="600" alt="9. Satellite navigation">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** Distance $=c\cdot$ (time of receiving $-$ time of sending).

**Step 2.** **Ball:** $(x-x_1)^2+(y-y_1)^2+(z-z_1)^2=r_1^2$.

**Step 3.** Ball minus ball: the squares vanish, a **plane** remains.

**Step 4.** Three balls give two points; one of them is far out in space.

**Step 5.** The clock of the phone is bad: a **fourth** satellite gives the missing equation.

**⭐ Result.** $2\thinspace\vec r\cdot(\vec s_2-\vec s_1)=(s_2^2-r_2^2)-(s_1^2-r_1^2)$

**📎 Also useful.**

- Mistake of one millionth of a second: $300$ m.
- The satellites also need Einstein: their clocks run $38$ millionths of a second per day faster than ours. Without correction: about $11$ km wrong after one day.
- **Parallax:** two lines of sight from two sides of the Earth's orbit meet at the star. Near star, large angle.
- **Eclipse:** the line from the Sun through the Moon is cut with the surface of the Earth: so the track of the shadow is known for centuries ahead.

</details>

> 🟡 **Key idea:** Subtract two balls and you get a plane.

> 🟢 **Tip:** The normal of that plane is the arrow from satellite to satellite.

> 🔴 **Careful:** Three distances: two solutions. Common sense chooses.



### ✋ Your turn

A signal needs $0.07$ s. How far is the satellite?

<details><summary>💡 Hint</summary>

$c=300\thinspace000$ km/s.

</details>

<details><summary>✅ Answer</summary>

$\mathbf{21\thinspace000}$ **km**.

</details>

### 🎓 Exam level

Satellites at $(1,2,10)$, $(5,5,14)$, $(3,8,5)$, $(9,6,3)$ measure the distances $8,13,7,9$. Where are you?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Subtract the first ball from the others.

</details>

<details><summary>✅ <b>Solution</b></summary>

$4x+3y+4z=18$, $\ 2x+6y-5z=4$, $\ 8x+4y-7z=2$: $\mathbf{(1,2,2)}$.

**🔍 Test.** To $(5,5,14)$: $\sqrt{16+9+144}=13$. Right.

</details>

🎯 **More of this kind:** [P45](./03-practice.md#p45) · [JA5](./06-iit-jee.md#ja5)

⬇️ **Why go deeper?** You are at the bottom. Now put everything together.

---

<a id="bottom"></a>
## 💎 10. The bottom: everything together

🟦🟦🟦🟦🟦🟦🟦🟦🟦 💎

Nine depths, but only **three ideas**:

| Idea | Depths | In one sentence |
|---|---|---|
| One letter per line | 1, 2, 3 | Write the general point, then the condition; nearest means right angle. |
| Normals | 4, 5, 6 | The cross product holds bridges and planes. |
| Meeting | 7, 8, 9 | Lines hit planes, planes share lines, balls find your place. |

### 🏁 The last dive

$A(1,0,0)$, $B(0,2,0)$, $C(0,0,2)$, $P(3,3,3)$. (a) Plane $ABC$? (b) Distance of $P$ from it, foot and image? (c) Line $OP$: where does it meet the plane, and at which angle? (d) SD of the lines $AB$ and $OC$? (e) Plane through the line $AB$ that contains $P$? (f) Volume of the tetrahedron $OABC$?

<details><summary>🧭 <b>Strategy: which depths do I need?</b></summary>

1. Intercept form (depth 5).
2. Put in, go $t\vec n$ (depths 6, 7).
3. General point; sine (depths 6, 7).
4. Bridge (depth 4).
5. Family or cross product (depths 5, 8).
6. One sixth of the box.

</details>

<details><summary>✅ <b>Solution</b></summary>

**(a)** $\dfrac x1+\dfrac y2+\dfrac z2=1$: $\mathbf{2x+y+z=2}$.

**(b)** $\dfrac{12-2}{\sqrt6}=\mathbf{\dfrac{10}{\sqrt6}}$; $t=-\dfrac53$: $F=\mathbf{\left(-\frac13,\frac43,\frac43\right)}$, image $\mathbf{\left(-\frac{11}3,-\frac13,-\frac13\right)}$.

**(c)** $(\lambda,\lambda,\lambda)$: $\lambda=\dfrac12$: $\mathbf{\left(\frac12,\frac12,\frac12\right)}$; $\sin\theta=\dfrac4{\sqrt{18}}$: $\mathbf{70.5^\circ}$.

**(d)** $(-1,2,0)\times(0,0,1)=(2,1,0)$, $\overrightarrow{OA}=(1,0,0)$: $\mathbf{\dfrac2{\sqrt5}}$.

**(e)** $(-1,2,0)\times(2,3,3)=(6,3,-7)$: $\mathbf{6x+3y-7z=6}$.

**(f)** $\dfrac{1\cdot2\cdot2}6=\mathbf{\dfrac23}$.

**🔍 Does it make sense?** (e) $P$: $18+9-21=6$ ✓, $B$: $6$ ✓

</details>

🎮 **Solved it alone? Now play the boss:** [The drone pilots of Canyon City](https://namansinghpatel.github.io/JEE-Forge/play/three-dimensional-geometry.html)

---

<a id="8-checks"></a>
## 🔍 11. Check your answer in ten seconds

<img src="./assets/deep/checks.webp" width="600" alt="Check your answer in ten seconds">

<details><summary>📝 Text version (copy / search)</summary>

- Coefficients of $x,y,z$ equal to $+1$?
- $\lambda$ **and** $\mu$?
- Line and plane: **sine**?
- Parallel? Then the other formula?
- Points put back in?

</details>

> 🟢 **Tip:** Foot: dot product must be $0$. Plane: put all points in. Both take ten seconds.

---

<a id="9-exam-traps"></a>
## ⚠️ 12. Exam traps checklist

<img src="./assets/deep/traps.webp" width="600" alt="Exam traps checklist">

<details><summary>📝 Text version (copy / search)</summary>

> 🔴 **Careful:**
>
> - [ ] $\frac{1-x}3$: first $\frac{x-1}{-3}$.
> - [ ] $\frac{2y-4}6=\frac{y-2}3$.
> - [ ] Two lines: different letters $\lambda,\mu$.
> - [ ] SD $=0$ means **meet**, not at right angles.
> - [ ] Parallel lines: other formula.
> - [ ] Parallel planes: equal $a,b,c$ first.
> - [ ] Line and plane: sine.
> - [ ] Image: twice the way.
> - [ ] After $\Delta=0$ look closer: line, prism or parallel.

</details>

---

**Back to:** [Concepts](./01-concepts.md) · [Practice](./03-practice.md) · [IIT-JEE Zone](./06-iit-jee.md)
