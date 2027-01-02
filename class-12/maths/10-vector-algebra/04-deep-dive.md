# Vector Algebra — Deep Dive

> **Start at the surface and go down, one step at a time.** Every depth answers a question that the depth above left open. Nothing falls from the sky.
> At each depth: look at the picture, follow the steps, then do **✋ Your turn** on paper. Did it work? Go deeper. Did it not? Go up one depth.
> $a=\lvert\vec a\rvert$: length. $\hat a$: unit vector. $(1,2,2)$ is short for $\hat i+2\hat j+2\hat k$.

> 🎮 **Play the chapter:** [The kite flyers of Windy Bay](https://namansinghpatel.github.io/JEE-Forge/play/vector-algebra.html) joins the ideas in one story, with points and a boss. It opens in the browser, on the laptop and on the phone.

> 🖨️ **Print it in colour:** [deep-dive.pdf](./assets/deep-dive.pdf)

## 📑 The way down

<img src="./assets/deep/map.webp" width="600" alt="Map of the dive">

1. [Arrows](#1-what-to-do-with-which-words)
2. [Arrows name points](#points)
3. [Dot product: the shadow](#dot-and-shadow)
4. [Square the sum](#2-square-the-sum)
5. [Cross product: area and direction](#3-dot-or-cross-what-do-they-lo)
6. [Box product: volume](#4-why-does-the-box-product-giv)
7. [Bac minus cab](#5-bac-minus-cab)
8. [Equations for an arrow](#vector-equations)
9. [Arrows in the sky](#arrows-in-the-sky)
10. [The bottom: everything together](#bottom)
11. [Check your answer in ten seconds](#8-checks)
12. [Exam traps checklist](#9-exam-traps)

New here? Begin with [Learn](./00-learn.md). Related: [Concepts](./01-concepts.md) · [Solved Numericals](./02-solved-numericals.md) · [Formula Sheet](./05-formula-recap.md)

---

<a id="1-what-to-do-with-which-words"></a>
## 🤿 1. Arrows

🟦⬜⬜⬜⬜⬜⬜⬜⬜

**You know:** numbers have size only.<br>
**The next question:** how do you calculate with things that also have a direction?

🎬 The blue arrow slides to the tip of the red one. From start to end: the sum.

<img src="./assets/deep/depth1.svg" width="600" alt="Moving picture: Tip to tail">

<img src="./assets/deep/depth1.webp" width="600" alt="1. Adding vectors">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** A vector has **length** and **direction**. It may be moved parallel to itself.

**Step 2.** **Adding:** tip to tail. $\vec a-\vec b$ points from the tip of $\vec b$ to the tip of $\vec a$.

**Step 3.** Length: $a=\sqrt{a_1^2+a_2^2+a_3^2}$.

**Step 4.** **Unit vector:** $\hat a=\dfrac{\vec a}a$. Wanted length $k$: $k\hat a$.

**Step 5.** **Parallel:** $\vec a=k\vec b$ ($k\gt0$ same way, $k\lt0$ opposite).

**⭐ Result.** $\lvert a-b\rvert\le\lvert\vec a+\vec b\rvert\le a+b$

**📎 Also useful.**

**What to do with which words**

| You read | Do |
|---|---|
| "perpendicular" | dot $=0$ |
| "parallel", "collinear" | cross $=\vec0$ or $\vec a=k\vec b$ |
| "coplanar" | box product $=0$ |
| "perpendicular to both" | $k(\vec a\times\vec b)$ |
| "in the plane of $\vec a$ and $\vec b$" | $x\vec a+y\vec b$ |
| $\vec a+\vec b+\vec c=\vec0$ | square it, or take one to the other side and square |
| "equally inclined" | dot products of unit vectors are equal |
| "area", "volume" | cross, box |

- Regular hexagon $ABCDEF$ with centre $O$: $\overrightarrow{AO}=\overrightarrow{AB}+\overrightarrow{AF}=\overrightarrow{BC}$.
- Largest sum of vectors with fixed lengths: all in the same direction.

</details>

> 🟡 **Key idea:** A closed walk has the sum $\vec0$.

> 🟢 **Tip:** Large numbers? Take out a common factor first: $(10,20,20)=10\thinspace(1,2,2)$.

> 🔴 **Careful:** $\lvert\vec a+\vec b\rvert$ is not $a+b$.



### ✋ Your turn

Unit vector of $(2,-1,2)$?

<details><summary>💡 Hint</summary>

Length $3$.

</details>

<details><summary>✅ Answer</summary>

$\mathbf{\left(\frac23,-\frac13,\frac23\right)}$.

</details>

### 🎓 Exam level

(a) Vector of length $15$ opposite to $(1,2,-2)$? (b) Regular hexagon $ABCDEF$ with $\overrightarrow{AB}=\vec a$, $\overrightarrow{BC}=\vec b$: $\overrightarrow{CD}$, and $\overrightarrow{AB}+\overrightarrow{AC}+\overrightarrow{AD}+\overrightarrow{AE}+\overrightarrow{AF}$?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

(b) Centre $O$: $\overrightarrow{AD}=2\vec b$.

</details>

<details><summary>✅ <b>Solution</b></summary>

**(a)** $-5\thinspace(1,2,-2)=\mathbf{(-5,-10,10)}$.

**(b)** $\overrightarrow{CD}=\mathbf{\vec b-\vec a}$; the sum is $6\thinspace\overrightarrow{AO}=\mathbf{6\vec b}$.

**🔍 Test.** (b) $\vec a+(\vec a+\vec b)+2\vec b+(2\vec b-\vec a)+(\vec b-\vec a)=6\vec b$. Right.

</details>

🎯 **More of this kind:** [B1](./02-solved-numericals.md#b1) · [B2](./02-solved-numericals.md#b2) · [M1](./02-solved-numericals.md#m1) · [M8](./02-solved-numericals.md#m8) · [P1](./03-practice.md#p1) · [P2](./03-practice.md#p2) · [P3](./03-practice.md#p3) · [A4](./02-solved-numericals.md#a4)

⬇️ **Why go deeper?** Arrows that start at one fixed point can name places.

---

<a id="points"></a>
## 🤿 2. Arrows name points

🟦🟦⬜⬜⬜⬜⬜⬜⬜

**You know:** $\overrightarrow{AB}=\vec b-\vec a$.<br>
**The next question:** how do you describe the point one third of the way from $A$ to $B$?

🎬 The red arrow from $O$ follows the point on its way from $A$ to $B$.

<img src="./assets/deep/depth2.svg" width="600" alt="Moving picture: A point on the way">

<img src="./assets/deep/depth2.webp" width="600" alt="2. Section formula">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** **Tip minus tail:** $\overrightarrow{AB}=\vec b-\vec a$.

**Step 2.** Ratio $m:n$ inside: $\dfrac{m\vec b+n\vec a}{m+n}$, outside: $\dfrac{m\vec b-n\vec a}{m-n}$.

**Step 3.** Midpoint $\dfrac{\vec a+\vec b}2$, centroid $\dfrac{\vec a+\vec b+\vec c}3$.

**Step 4.** **On one line:** $\overrightarrow{AB}=k\thinspace\overrightarrow{AC}$.

**Step 5.** **Direction cosines:** $\cos\alpha=\dfrac{a_1}a,\ldots$ with $l^2+m^2+n^2=1$.

**⭐ Result.** parallelogram $ABCD$: $\vec d=\vec a+\vec c-\vec b$

**📎 Also useful.**

- **Bisector** at $A$: direction $\hat b+\hat c$ (unit vectors along the sides); it meets $BC$ in the ratio $AB:AC$.
- $x\overrightarrow{PA}+y\overrightarrow{PB}+z\overrightarrow{PC}=\vec0$: areas $PBC:PCA:PAB=x:y:z$.
- Equal angles with all axes: $\cos\alpha=\pm\dfrac1{\sqrt3}$.
- The direction cosines are just the unit vector.

</details>

> 🟡 **Key idea:** Point $=$ start $+$ part of the way: $\vec a+t\thinspace(\vec b-\vec a)$.

> 🟢 **Tip:** Ratio $1:2$ from $A$: $t=\frac13$. No formula needed.

> 🔴 **Careful:** Ratio $m:n$: $m$ goes with the **far** end.



### ✋ Your turn

$A(1,2,3)$, $B(4,5,9)$: point with $AP:PB=1:2$?

<details><summary>💡 Hint</summary>

One third of $(3,3,6)$.

</details>

<details><summary>✅ Answer</summary>

$\mathbf{(2,3,5)}$.

</details>

### 🎓 Exam level

(a) A line makes $45^\circ$ with the $x$-axis and $60^\circ$ with the $y$-axis. Angle with the $z$-axis? (b) Are $(1,-2,3)$, $(2,3,-4)$, $(0,-7,10)$ on one line?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

(a) Squares. (b) Two arrows.

</details>

<details><summary>✅ <b>Solution</b></summary>

**(a)** $\cos^2\gamma=1-\dfrac12-\dfrac14=\dfrac14$: $\mathbf{60^\circ}$ or $\mathbf{120^\circ}$.

**(b)** $\overrightarrow{AB}=(1,5,-7)$, $\overrightarrow{AC}=(-1,-5,7)$: **yes**.

**🔍 Test.** (b) $A$ is the midpoint of $BC$. Right.

</details>

🎯 **More of this kind:** [B3](./02-solved-numericals.md#b3) · [B4](./02-solved-numericals.md#b4) · [B5](./02-solved-numericals.md#b5) · [B13](./02-solved-numericals.md#b13) · [M9](./02-solved-numericals.md#m9) · [M10](./02-solved-numericals.md#m10) · [P4](./03-practice.md#p4) · [P5](./03-practice.md#p5) · [P6](./03-practice.md#p6) · [P14](./03-practice.md#p14) · [P16](./03-practice.md#p16) · [P20](./03-practice.md#p20) · [P42](./03-practice.md#p42) · [P43](./03-practice.md#p43) · [P44](./03-practice.md#p44) · [P45](./03-practice.md#p45) · [A8](./02-solved-numericals.md#a8) · [A14](./02-solved-numericals.md#a14) · [JM10](./06-iit-jee.md#jm10)

⬇️ **Why go deeper?** How do you find the angle between two arrows?

---

<a id="dot-and-shadow"></a>
## 🤿 3. Dot product: the shadow

🟦🟦🟦⬜⬜⬜⬜⬜⬜

**You know:** cosine.<br>
**The next question:** how much of $\vec a$ goes in the direction of $\vec b$?

🎬 The red arrow turns. Its orange shadow shrinks, disappears at $90^\circ$ and grows to the other side.

<img src="./assets/deep/depth3.svg" width="600" alt="Moving picture: The shadow">

<img src="./assets/deep/depth3.webp" width="600" alt="3. Dot product as projection">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** $\vec a\cdot\vec b=ab\cos\theta=a_1b_1+a_2b_2+a_3b_3$: a **number**.

**Step 2.** Right angle $\iff\vec a\cdot\vec b=0$. Positive: acute, negative: obtuse.

**Step 3.** **Projection** of $\vec a$ on $\vec b$: $\dfrac{\vec a\cdot\vec b}b$.

**Step 4.** Part **along** $\vec b$: $\dfrac{\vec a\cdot\vec b}{b^2}\vec b$. Part **across**: $\vec a$ minus that.

**Step 5.** $\vec a\cdot\vec a=a^2$. Work: $W=\vec F\cdot\vec s$.

**⭐ Result.** $\cos\theta=\dfrac{\vec a\cdot\vec b}{ab}$

**📎 Also useful.**

- "Acute for all $x$": dot product is a quadratic in $x$ that is always positive: $D\lt0$.
- $\lvert\vec b+x\vec a\rvert$ is smallest when it is at right angles to $\vec a$: $x=-\dfrac{\vec a\cdot\vec b}{a^2}$.
- In the plane of $\vec a,\vec b$ and at right angles to $\vec a$: the part of $\vec b$ across $\vec a$.
- Equal projections of $\vec b$ and $\vec c$ on $\vec a$: $\vec a\cdot\vec b=\vec a\cdot\vec c$.

</details>

> 🟡 **Key idea:** Dot = length of one $\times$ shadow of the other.

> 🟢 **Tip:** A component is a projection: $a_2=\vec a\cdot\hat j$.

> 🔴 **Careful:** Divide by the length of the vector **on** which you project.



### ✋ Your turn

$(2,\lambda,1)\perp(1,-2,3)$: $\lambda$?

<details><summary>💡 Hint</summary>

$2-2\lambda+3=0$.

</details>

<details><summary>✅ Answer</summary>

$\mathbf{\dfrac52}$.

</details>

### 🎓 Exam level

(a) Projection of $(2,3,2)$ on $(1,2,1)$? (b) Split $\vec b=(2,1,-3)$ into a part along $\vec a=(3,-1,0)$ and a part across.

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Formulas.

</details>

<details><summary>✅ <b>Solution</b></summary>

**(a)** $\dfrac{2+6+2}{\sqrt6}=\mathbf{\dfrac{10}{\sqrt6}}$.

**(b)** $\dfrac5{10}\vec a=\mathbf{\left(\frac32,-\frac12,0\right)}$, rest $\mathbf{\left(\frac12,\frac32,-3\right)}$.

**🔍 Test.** $\frac32\cdot\frac12-\frac12\cdot\frac32=0$. Right.

</details>

🎯 **More of this kind:** [B6](./02-solved-numericals.md#b6) · [B7](./02-solved-numericals.md#b7) · [B8](./02-solved-numericals.md#b8) · [M4](./02-solved-numericals.md#m4) · [M5](./02-solved-numericals.md#m5) · [M6](./02-solved-numericals.md#m6) · [P7](./03-practice.md#p7) · [P8](./03-practice.md#p8) · [P9](./03-practice.md#p9) · [P10](./03-practice.md#p10) · [P21](./03-practice.md#p21) · [P22](./03-practice.md#p22) · [P23](./03-practice.md#p23) · [A6](./02-solved-numericals.md#a6) · [A12](./02-solved-numericals.md#a12) · [A15](./02-solved-numericals.md#a15) · [JM5](./06-iit-jee.md#jm5) · [JM9](./06-iit-jee.md#jm9) · [JA2](./06-iit-jee.md#ja2)

⬇️ **Why go deeper?** Often there are no coordinates at all, only lengths.

---

<a id="2-square-the-sum"></a>
## 🤿 4. Square the sum

🟦🟦🟦🟦⬜⬜⬜⬜⬜

**You know:** $\vec a\cdot\vec a=a^2$.<br>
**The next question:** how do you find angles if only lengths are given?

🎬 The green sum is long for a small angle and short for a large one.

<img src="./assets/deep/depth4.svg" width="600" alt="Moving picture: Square it">

<img src="./assets/deep/depth4.webp" width="600" alt="4. Length of a sum">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** $\lvert\vec a\pm\vec b\rvert^2=a^2+b^2\pm2\thinspace\vec a\cdot\vec b$.

**Step 2.** $\vec a+\vec b+\vec c=\vec0$: bring $\vec c$ to the other side and square: angle between $\vec a$ and $\vec b$.

**Step 3.** Three vectors: $\lvert\vec a+\vec b+\vec c\rvert^2=a^2+b^2+c^2+2(\vec a\cdot\vec b+\vec b\cdot\vec c+\vec c\cdot\vec a)$.

**Step 4.** Unit vectors: $\lvert\hat a+\hat b\rvert=2\cos\dfrac\theta2$, $\lvert\hat a-\hat b\rvert=2\sin\dfrac\theta2$.

**Step 5.** $\lvert\vec a+\vec b\rvert^2+\lvert\vec a-\vec b\rvert^2=2a^2+2b^2$.

**⭐ Result.** a length is unknown? square it

**📎 Also useful.**

$\vec a+\vec b+\vec c=\vec0$ with unit vectors: $0=3+2(\vec a\cdot\vec b+\vec b\cdot\vec c+\vec c\cdot\vec a)$: the sum is $-\frac32$. The arrows form an equilateral triangle: $120^\circ$ between each two.

For any three unit vectors $\lvert\vec a+\vec b+\vec c\rvert^2\ge0$ gives: $\lvert\vec a-\vec b\rvert^2+\lvert\vec b-\vec c\rvert^2+\lvert\vec c-\vec a\rvert^2\le9$.

</details>

> 🟡 **Key idea:** Squaring turns arrows into numbers.

> 🟢 **Tip:** Each vector at right angles to the sum of the other two: all mixed products vanish together.

> 🔴 **Careful:** Do not forget the factor $2$.



### ✋ Your turn

$a=3$, $b=4$, $\lvert\vec a+\vec b\rvert=5$: angle?

<details><summary>💡 Hint</summary>

$25=9+16+2\vec a\cdot\vec b$.

</details>

<details><summary>✅ Answer</summary>

$\mathbf{90^\circ}$.

</details>

### 🎓 Exam level

(a) $\vec a+\vec b+\vec c=\vec0$, lengths $3,5,7$: angle between $\vec a$ and $\vec b$? (b) $\vec a,\vec b,\vec c$ pairwise at right angles with lengths $2,3,6$: $\lvert\vec a+\vec b+\vec c\rvert$?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

(a) $\vec c$ alone.

</details>

<details><summary>✅ <b>Solution</b></summary>

**(a)** $49=9+25+30\cos\theta$: $\cos\theta=\dfrac12$: $\mathbf{60^\circ}$.

**(b)** $\sqrt{4+9+36}=\mathbf7$.

**🔍 Test.** (a) In the triangle with the sides $3,5,7$ the angle opposite $7$ is $120^\circ$, its neighbour angle $60^\circ$. Right.

</details>

🎯 **More of this kind:** [B9](./02-solved-numericals.md#b9) · [M2](./02-solved-numericals.md#m2) · [M3](./02-solved-numericals.md#m3) · [M7](./02-solved-numericals.md#m7) · [P13](./03-practice.md#p13) · [P17](./03-practice.md#p17) · [P18](./03-practice.md#p18) · [A9](./02-solved-numericals.md#a9) · [JM2](./06-iit-jee.md#jm2) · [JM3](./06-iit-jee.md#jm3) · [JA1](./06-iit-jee.md#ja1)

⬇️ **Why go deeper?** The dot product gives a number. There is a second product that gives an arrow.

---

<a id="3-dot-or-cross-what-do-they-lo"></a>
## 🤿 5. Cross product: area and direction

🟦🟦🟦🟦🟦⬜⬜⬜⬜

**You know:** sine, area of a parallelogram.<br>
**The next question:** which arrow stands at right angles to two given ones?

🎬 The blue arrow turns in the plane. The green one grows with the yellow area.

<img src="./assets/deep/depth5.svg" width="600" alt="Moving picture: At right angles to both">

<img src="./assets/deep/depth5.webp" width="600" alt="5. Cross product">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** $\vec a\times\vec b$ stands at right angles to both (right hand), length $ab\sin\theta$.

**Step 2.** $\vec a\times\vec b=\begin{vmatrix}\hat i&\hat j&\hat k\cr a_1&a_2&a_3\cr b_1&b_2&b_3\end{vmatrix}$.

**Step 3.** $\vec b\times\vec a=-\vec a\times\vec b$. Parallel $\iff\vec a\times\vec b=\vec0$.

**Step 4.** Area: parallelogram $\lvert\vec a\times\vec b\rvert$, triangle half of it.

**Step 5.** From the **diagonals**: $\frac12\lvert\vec p\times\vec q\rvert$.

**⭐ Result.** unit vectors at right angles to both: $\pm\dfrac{\vec a\times\vec b}{\lvert\vec a\times\vec b\rvert}$

**📎 Also useful.**

**Dot or cross: what do they lose?** $\vec a\cdot\vec b=\vec a\cdot\vec c$ does **not** give $\vec b=\vec c$, only $\vec a\perp(\vec b-\vec c)$. $\vec a\times\vec b=\vec a\times\vec c$ gives only $\vec a\parallel(\vec b-\vec c)$. Both together (and $\vec a\ne\vec0$): $\vec b=\vec c$.

- Triangle $ABC$: $\frac12\lvert\vec a\times\vec b+\vec b\times\vec c+\vec c\times\vec a\rvert$.
- Torque $\vec r\times\vec F$, force on a charge $q\thinspace\vec v\times\vec B$.
- Height of a triangle $=\dfrac{\lvert\vec a\times\vec b\rvert}{\text{base}}$.

</details>

> 🟡 **Key idea:** Dot measures "along", cross measures "across".

> 🟢 **Tip:** Check at once: $(\vec a\times\vec b)\cdot\vec a=0$?

> 🔴 **Careful:** The middle part ($\hat j$) gets a minus.



### ✋ Your turn

$(1,2,3)\times(3,2,1)$?

<details><summary>💡 Hint</summary>

Determinant.

</details>

<details><summary>✅ Answer</summary>

$\mathbf{(-4,8,-4)}$.

</details>

### 🎓 Exam level

(a) Triangle $(1,1,1)$, $(1,2,3)$, $(2,3,1)$: area? (b) Parallelogram with the diagonals $(3,1,-2)$ and $(1,-3,4)$: area?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Side vectors; factor $\frac12$.

</details>

<details><summary>✅ <b>Solution</b></summary>

**(a)** $(0,1,2)\times(1,2,0)=(-4,2,-1)$: $\mathbf{\dfrac{\sqrt{21}}2}$.

**(b)** $(-2,-14,-10)$, length $\sqrt{300}$: $\mathbf{5\sqrt3}$.

**🔍 Test.** (b) $(-2)\cdot3-14+20=0$. Right.

</details>

🎯 **More of this kind:** [B10](./02-solved-numericals.md#b10) · [B11](./02-solved-numericals.md#b11) · [B12](./02-solved-numericals.md#b12) · [B14](./02-solved-numericals.md#b14) · [B15](./02-solved-numericals.md#b15) · [M12](./02-solved-numericals.md#m12) · [P11](./03-practice.md#p11) · [P12](./03-practice.md#p12) · [P24](./03-practice.md#p24) · [P25](./03-practice.md#p25) · [P26](./03-practice.md#p26) · [P41](./03-practice.md#p41) · [JM1](./06-iit-jee.md#jm1) · [JM4](./06-iit-jee.md#jm4) · [JM6](./06-iit-jee.md#jm6) · [JM8](./06-iit-jee.md#jm8) · [JA4](./06-iit-jee.md#ja4) · [JA6](./06-iit-jee.md#ja6) · [JA10](./06-iit-jee.md#ja10)

⬇️ **Why go deeper?** Two arrows make an area. Three arrows make a room.

---

<a id="4-why-does-the-box-product-giv"></a>
## 🤿 6. Box product: volume

🟦🟦🟦🟦🟦🟦⬜⬜⬜

**You know:** dot, cross, determinants.<br>
**The next question:** how large is the box of three vectors, and when is it flat?

🎬 The top slides to and fro. Base and height stay, so the volume stays.

<img src="./assets/deep/depth6.svg" width="600" alt="Moving picture: Base times height">

<img src="./assets/deep/depth6.webp" width="600" alt="6. Parallelepiped">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** $[\vec a\thinspace\vec b\thinspace\vec c]=\vec a\cdot(\vec b\times\vec c)$ = determinant of the three rows.

**Step 2.** Volume of the box: its absolute value. Tetrahedron: $\frac16$.

**Step 3.** Turning round $a\to b\to c$: same value. Swapping two: minus.

**Step 4.** **In one plane** $\iff[\vec a\thinspace\vec b\thinspace\vec c]=0$.

**Step 5.** Four points in one plane: $[\overrightarrow{AB}\ \overrightarrow{AC}\ \overrightarrow{AD}]=0$.

**⭐ Result.** volume $=\lvert[\vec a\thinspace\vec b\thinspace\vec c]\rvert$

**📎 Also useful.**

**Why does it give the volume?** Base area $\lvert\vec b\times\vec c\rvert$. $\vec b\times\vec c$ stands at right angles to the base. The height is the projection of $\vec a$ on it: $\frac{\lvert\vec a\cdot(\vec b\times\vec c)\rvert}{\lvert\vec b\times\vec c\rvert}$. Base times height: done.

<a id="6-tetrahedron"></a>

**Tetrahedron:** volume $\frac16\lvert[\overrightarrow{AB}\ \overrightarrow{AC}\ \overrightarrow{AD}]\rvert$. Height over a face $=\frac{3V}{\text{area}}$.

- $[\vec a+\vec b\ \ \vec b+\vec c\ \ \vec c+\vec a]=2[\vec a\thinspace\vec b\thinspace\vec c]$.
- $[\vec a\times\vec b\ \ \vec b\times\vec c\ \ \vec c\times\vec a]=[\vec a\thinspace\vec b\thinspace\vec c]^2$.
- Only dot products known: $[\vec a\thinspace\vec b\thinspace\vec c]^2$ = determinant of the nine dot products.

</details>

> 🟡 **Key idea:** Flat box = zero = linearly dependent.

> 🟢 **Tip:** Two equal or parallel vectors in the box: $0$ at once.

> 🔴 **Careful:** Volume is never negative: take the bars.



### ✋ Your turn

Box of $(2,-3,4)$, $(1,2,-1)$, $(3,-1,2)$: volume?

<details><summary>💡 Hint</summary>

Determinant $-7$.

</details>

<details><summary>✅ Answer</summary>

$\mathbf7$.

</details>

### 🎓 Exam level

(a) $(1,3,1)$, $(2,-1,-1)$, $(0,\lambda,3)$ in one plane: $\lambda$? (b) Tetrahedron $(1,1,1)$, $(2,1,3)$, $(3,2,2)$, $(3,3,4)$: volume?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

(b) Three arrows from $A$.

</details>

<details><summary>✅ <b>Solution</b></summary>

**(a)** $1(-3+\lambda)-3\cdot6+2\lambda=0$: $\lambda=\mathbf7$.

**(b)** $(1,0,2)$, $(2,1,1)$, $(2,2,3)$: $1\cdot1-0+2\cdot2=5$: $\mathbf{\dfrac56}$.

**🔍 Test.** (a) $(0,7,3)=2\thinspace(1,3,1)-(2,-1,-1)$. Right.

</details>

🎯 **More of this kind:** [M14](./02-solved-numericals.md#m14) · [M15](./02-solved-numericals.md#m15) · [P15](./03-practice.md#p15) · [P27](./03-practice.md#p27) · [P28](./03-practice.md#p28) · [P29](./03-practice.md#p29) · [P30](./03-practice.md#p30) · [P31](./03-practice.md#p31) · [P32](./03-practice.md#p32) · [P33](./03-practice.md#p33) · [P37](./03-practice.md#p37) · [P38](./03-practice.md#p38) · [P39](./03-practice.md#p39) · [A2](./02-solved-numericals.md#a2) · [A5](./02-solved-numericals.md#a5) · [A11](./02-solved-numericals.md#a11) · [JA3](./06-iit-jee.md#ja3)

⬇️ **Why go deeper?** Cross product twice in a row: where does the arrow go?

---

<a id="5-bac-minus-cab"></a>
## 🤿 7. Bac minus cab

🟦🟦🟦🟦🟦🟦🟦⬜⬜

**You know:** cross product.<br>
**The next question:** what is $\vec a\times(\vec b\times\vec c)$?

🎬 The red arrow turns in space. The result, green, always lies in the plane of $\vec b$ and $\vec c$.

<img src="./assets/deep/depth7.svg" width="600" alt="Moving picture: Back into the plane">

<img src="./assets/deep/depth7.webp" width="600" alt="7. Vector triple product">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** $\vec b\times\vec c$ stands on the plane of $\vec b,\vec c$. At right angles to that means: back **in** the plane.

**Step 2.** $\vec a\times(\vec b\times\vec c)=(\vec a\cdot\vec c)\thinspace\vec b-(\vec a\cdot\vec b)\thinspace\vec c$.

**Step 3.** The brackets matter: $(\vec a\times\vec b)\times\vec c$ lies in the plane of $\vec a,\vec b$.

**Step 4.** $\lvert\vec a\times\vec b\rvert^2+(\vec a\cdot\vec b)^2=a^2b^2$.

**Step 5.** Compare coefficients: $\vec b,\vec c$ not parallel, $x\vec b+y\vec c=\vec0$: $x=y=0$.

**⭐ Result.** $\vec a\times(\vec b\times\vec c)=\vec b\thinspace(\vec a\cdot\vec c)-\vec c\thinspace(\vec a\cdot\vec b)$

**📎 Also useful.**

For the other bracket turn first: $(\vec a\times\vec b)\times\vec c=-\vec c\times(\vec a\times\vec b)=\vec b(\vec a\cdot\vec c)-\vec a(\vec b\cdot\vec c)$.

- $(\vec a\times\vec b)\cdot(\vec c\times\vec d)=(\vec a\cdot\vec c)(\vec b\cdot\vec d)-(\vec a\cdot\vec d)(\vec b\cdot\vec c)$.
- $\vec a\times(\vec b\times\vec c)+\vec b\times(\vec c\times\vec a)+\vec c\times(\vec a\times\vec b)=\vec0$.
- Vector in the plane of $\vec b,\vec c$ and at right angles to $\vec a$: $k\thinspace\vec a\times(\vec b\times\vec c)$.

</details>

> 🟡 **Key idea:** The **middle** vector of the formula comes first and with plus.

> 🟢 **Tip:** Use the formula; a second determinant takes longer.

> 🔴 **Careful:** Without brackets $\vec a\times\vec b\times\vec c$ has no meaning.



### ✋ Your turn

$\hat i\times(\hat i\times\hat j)$?

<details><summary>💡 Hint</summary>

$\hat i(\hat i\cdot\hat j)-\hat j(\hat i\cdot\hat i)$.

</details>

<details><summary>✅ Answer</summary>

$\mathbf{-\hat j}$.

</details>

### 🎓 Exam level

(a) $\vec a=(1,2,3)$, $\vec b=(1,0,1)$, $\vec c=(0,1,1)$: $\vec a\times(\vec b\times\vec c)$? (b) Unit vectors, $\vec b\nparallel\vec c$, $\vec a\times(\vec b\times\vec c)=\frac12\vec b$: angles of $\vec a$ with $\vec b$ and $\vec c$?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

(b) Compare coefficients.

</details>

<details><summary>✅ <b>Solution</b></summary>

**(a)** $5\vec b-4\vec c=\mathbf{(5,-4,1)}$.

**(b)** $\vec a\cdot\vec c=\dfrac12$, $\vec a\cdot\vec b=0$: $\mathbf{90^\circ}$ and $\mathbf{60^\circ}$.

**🔍 Test.** (a) $(5,-4,1)\cdot(1,2,3)=0$. Right.

</details>

🎯 **More of this kind:** [M11](./02-solved-numericals.md#m11) · [P19](./03-practice.md#p19) · [P34](./03-practice.md#p34) · [P35](./03-practice.md#p35) · [P36](./03-practice.md#p36) · [A1](./02-solved-numericals.md#a1) · [A3](./02-solved-numericals.md#a3) · [JA9](./06-iit-jee.md#ja9)

⬇️ **Why go deeper?** Now solve equations whose unknown is an arrow.

---

<a id="vector-equations"></a>
## 🤿 8. Equations for an arrow

🟦🟦🟦🟦🟦🟦🟦🟦⬜

**You know:** dot and cross.<br>
**The next question:** how do you find an unknown vector $\vec r$?

🎬 The red arrow points to the line. Only at one point its tip also lies in the yellow plane.

<img src="./assets/deep/depth8.svg" width="600" alt="Moving picture: Two conditions, one vector">

<img src="./assets/deep/depth8.webp" width="600" alt="8. Line and plane as vector equations">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** $\vec r\times\vec b=\vec c\times\vec b$: $(\vec r-\vec c)\parallel\vec b$: $\vec r=\vec c+t\vec b$: a **line**.

**Step 2.** $\vec r\cdot\vec n=k$: a **plane**.

**Step 3.** Both: put the line into the plane, find $t$.

**Step 4.** Given $\vec a\times\vec r=\vec b$ and $\vec a\cdot\vec r=k$: multiply with $\vec a\times$ and use "bac minus cab".

**Step 5.** **Basis:** $\vec r=x\vec a+y\vec b+z\vec c$ with $x=\dfrac{[\vec r\thinspace\vec b\thinspace\vec c]}{[\vec a\thinspace\vec b\thinspace\vec c]}$ and so on.

**⭐ Result.** $\vec r=\dfrac{k\vec a-\vec a\times\vec b}{a^2}$ for $\vec a\times\vec r=\vec b$, $\vec a\cdot\vec r=k$

**📎 Also useful.**

- $\vec a\times\vec r=\vec b$ is possible only if $\vec a\cdot\vec b=0$.
- Unknown on both sides, $\vec r+\vec r\times\vec a=\vec b$: take once $\cdot\vec a$, once $\times\vec a$, then eliminate.
- With coordinates: write $\vec r=(x,y,z)$, three equations. Often just as fast.
- Three pairwise perpendicular unit vectors: $x=\vec r\cdot\vec a$, and so on: only dot products.

</details>

> 🟡 **Key idea:** One product loses information, both together find the arrow.

> 🟢 **Tip:** Same cross product with $\vec b$: bring everything to one side and factor.

> 🔴 **Careful:** No division by a vector.



### ✋ Your turn

$\vec r\times\vec a=\vec b\times\vec a$ and $\vec r\times\vec b=\vec a\times\vec b$: $\vec r$?

<details><summary>💡 Hint</summary>

$\vec r=\vec b+t\vec a=\vec a+s\vec b$.

</details>

<details><summary>✅ Answer</summary>

$\mathbf{\vec a+\vec b}$.

</details>

### 🎓 Exam level

(a) $\vec a=(1,1,1)$, $\vec b=(0,1,-1)$: $\vec c$ with $\vec a\times\vec c=\vec b$, $\vec a\cdot\vec c=3$? (b) $\vec a=(2,0,1)$, $\vec b=(1,1,1)$, $\vec c=(4,-3,7)$: $\vec r\times\vec b=\vec c\times\vec b$, $\vec r\cdot\vec a=0$?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

(a) Formula. (b) $\vec c+t\vec b$.

</details>

<details><summary>✅ <b>Solution</b></summary>

**(a)** $\vec a\times\vec b=(-2,1,1)$: $\dfrac{(3,3,3)-(-2,1,1)}3=\mathbf{\left(\frac53,\frac23,\frac23\right)}$.

**(b)** $15+3t=0$: $t=-5$: $\mathbf{(-1,-8,2)}$.

**🔍 Test.** (b) $-2+2=0$. Right.

</details>

🎯 **More of this kind:** [M13](./02-solved-numericals.md#m13) · [P40](./03-practice.md#p40) · [A7](./02-solved-numericals.md#a7) · [A10](./02-solved-numericals.md#a10) · [A13](./02-solved-numericals.md#a13) · [JM7](./06-iit-jee.md#jm7) · [JA5](./06-iit-jee.md#ja5) · [JA7](./06-iit-jee.md#ja7) · [JA8](./06-iit-jee.md#ja8)

⬇️ **Why go deeper?** In the sky, one cross product never changes.

---

<a id="arrows-in-the-sky"></a>
## 🤿 9. Arrows in the sky

🟦🟦🟦🟦🟦🟦🟦🟦🟦

**You know:** dot, cross.<br>
**The next question:** why does a planet stay in one plane?

🎬 Position (orange) and velocity (blue) change all the time. The green arrow $\vec r\times\vec v$ stays.

<img src="./assets/deep/depth9.svg" width="600" alt="Moving picture: r × v stays">

<img src="./assets/deep/depth9.webp" width="600" alt="9. Angular momentum">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** **Angular momentum** $\vec L=m\thinspace\vec r\times\vec v$.

**Step 2.** Gravity points along $\vec r$: torque $\vec r\times\vec F=\vec0$: $\vec L$ is constant.

**Step 3.** Constant **direction:** the orbit lies in one plane. Constant **length:** equal areas (Kepler).

**Step 4.** **Angle between two stars:** unit vectors $\hat s_1\cdot\hat s_2=\cos\theta$.

**Step 5.** **Telescope:** the mirror turns a ray: $\vec r=\vec d-2(\vec d\cdot\hat n)\thinspace\hat n$.

**⭐ Result.** $\vec r\times\vec v$ is constant for every central force

**📎 Also useful.**

- Star with the height $\delta$ above the equator and the angle $\alpha$ along it: $\hat s=(\cos\delta\cos\alpha,\ \cos\delta\sin\alpha,\ \sin\delta)$.
- Solar panel: power $\sim\hat s\cdot\hat n$: full when the Sun shines straight on it.
- **Gravity assist:** a probe flies past a planet; in the system of the planet only the **direction** of $\vec v$ changes, for the Sun also its length: free speed.

</details>

> 🟡 **Key idea:** A force towards the centre cannot change $\vec r\times\vec v$.

> 🟢 **Tip:** Nearest and farthest point: $\vec r\perp\vec v$, so $rv$ is equal.

> 🔴 **Careful:** Angles between stars only with **unit** vectors, or divide by the lengths.



### ✋ Your turn

Solar panel turned $60^\circ$ away from the Sun: how much power?

<details><summary>💡 Hint</summary>

$\cos60^\circ$.

</details>

<details><summary>✅ Answer</summary>

**Half**.

</details>

### 🎓 Exam level

(a) Two stars stand in the directions $(1,2,2)$ and $(2,2,1)$. Angle? (b) $\vec r=(2,0,0)$, $\vec v=(0,6,0)$ nearest to the Sun. At the farthest point $\vec r=(-6,0,0)$. $\vec v$?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

(a) Dot. (b) $\vec r\times\vec v$ constant.

</details>

<details><summary>✅ <b>Solution</b></summary>

**(a)** $\cos\theta=\dfrac89$: $\mathbf{27.3^\circ}$.

**(b)** $(0,0,12)=\vec r\times\vec v$: $\vec v=\mathbf{(0,-2,0)}$.

**🔍 Test.** (b) $(-6)(-2)=12$, and it flies back: minus. Right.

</details>

🎯 **More of this kind:** [M12](./02-solved-numericals.md#m12) · [P8](./03-practice.md#p8)

⬇️ **Why go deeper?** You are at the bottom. Now put everything together.

---

<a id="bottom"></a>
## 💎 10. The bottom: everything together

🟦🟦🟦🟦🟦🟦🟦🟦🟦 💎

Nine depths, but only **three ideas**:

| Idea | Depths | In one sentence |
|---|---|---|
| Arrows | 1, 2 | Add them tip to tail; tip minus tail gives the way from point to point. |
| Two products | 3, 4, 5, 9 | Dot measures along (a number), cross measures across (an arrow). |
| Combined | 6, 7, 8 | Box for volumes, bac minus cab, and both products find an unknown arrow. |

### 🏁 The last dive

$\vec a=(1,2,2)$, $\vec b=(2,1,-2)$, $\vec c=(3,0,3)$. (a) Lengths, and the angle between $\vec a$ and $\vec b$? (b) Projection of $\vec c$ on $\vec a$? (c) $\vec a\times\vec b$, and the area of the parallelogram? (d) Volume of the box of $\vec a,\vec b,\vec c$? (e) $\vec a\times(\vec b\times\vec c)$? (f) Write $\vec c=x\vec a+y\vec b+z\thinspace(\vec a\times\vec b)$. (g) $\lvert\vec a+\vec b\rvert$ without coordinates?

<details><summary>🧭 <b>Strategy: which depths do I need?</b></summary>

1. Dot (depth 3).
2. Shadow (depth 3).
3. Cross (depth 5).
4. Box (depth 6).
5. Bac minus cab (depth 7).
6. All at right angles: only dot products (depth 8).
7. Square (depth 4).

</details>

<details><summary>✅ <b>Solution</b></summary>

**(a)** $3$, $3$, $3\sqrt2$; $\vec a\cdot\vec b=0$: $\mathbf{90^\circ}$.

**(b)** $\dfrac93=\mathbf3$.

**(c)** $\mathbf{(-6,6,-3)}$, area $\mathbf9$.

**(d)** $\vec c\cdot(\vec a\times\vec b)=-18-9=-27$: $\mathbf{27}$.

**(e)** $\vec b\thinspace(\vec a\cdot\vec c)-\vec c\cdot0=9\vec b=\mathbf{(18,9,-18)}$.

**(f)** $x=\dfrac99=\mathbf1$, $y=\dfrac09=\mathbf0$, $z=\dfrac{-27}{81}=\mathbf{-\dfrac13}$.

**(g)** $\sqrt{9+9+0}=\mathbf{3\sqrt2}$.

**🔍 Does it make sense?** (f) $(1,2,2)+(2,-2,1)=(3,0,3)$ ✓

</details>

🎮 **Solved it alone? Now play the boss:** [The kite flyers of Windy Bay](https://namansinghpatel.github.io/JEE-Forge/play/vector-algebra.html)

---

<a id="8-checks"></a>
## 🔍 11. Check your answer in ten seconds

<img src="./assets/deep/checks.webp" width="600" alt="Check your answer in ten seconds">

<details><summary>📝 Text version (copy / search)</summary>

- Tip minus tail?
- Cross product: dot with both **zero**?
- Number or vector: what was asked?
- $\pm$: **two** answers?
- Diagonals: factor $\frac12$?

</details>

> 🟢 **Tip:** Put in $\hat i,\hat j,\hat k$ to test a formula: if it fails for them, it is wrong.

---

<a id="9-exam-traps"></a>
## ⚠️ 12. Exam traps checklist

<img src="./assets/deep/traps.webp" width="600" alt="Exam traps checklist">

<details><summary>📝 Text version (copy / search)</summary>

> 🔴 **Careful:**
>
> - [ ] Tip minus tail: $\overrightarrow{AB}=\vec b-\vec a$.
> - [ ] Ratio $m:n$: $m$ goes with the **far** end.
> - [ ] Sign of the $\hat j$ part in the cross product.
> - [ ] Diagonals: factor $\frac12$.
> - [ ] Unit vector at right angles: **two** answers, $\pm$.
> - [ ] Projection: divide by the length of the vector **on** which you project.
> - [ ] $\cos^2\gamma=\frac14$: two angles.
> - [ ] $\vec a\cdot\vec b\gt0$ for "acute", but exclude parallel vectors.
> - [ ] No division by a vector.

</details>

---

**Back to:** [Concepts](./01-concepts.md) · [Practice](./03-practice.md) · [IIT-JEE Zone](./06-iit-jee.md)
