# Three-Dimensional Geometry — Solved Numericals

> **45 worked problems**: 🟢 Basic (15) · 🟡 Medium (15, JEE Main level) · 🔴 Advanced (15, two or three ideas in one problem).
> Cover the solution, try for 5 minutes (10 for Advanced), then read **Think first** before the steps.
> **Print it in colour:** [solved-numericals.pdf](./assets/solved-numericals.pdf)

> **Convention:** dr = direction ratios $(a,b,c)$, dc = direction cosines $(l,m,n)$. $\vec d$ = direction of a line, $\vec n$ = normal of a plane. SD = shortest distance.

Related: [Concepts](./01-concepts.md) · [Practice Range](./03-practice.md) · [Deep Dive](./04-deep-dive.md) · [Formula Sheet](./05-formula-recap.md)

---

## 📑 Index

**🟢 Basic** — [B1](#b1) Distance · [B2](#b2) Direction cosines · [B3](#b3) Angle · [B4](#b4) Write it · [B5](#b5) Read it · [B6](#b6) Find p · [B7](#b7) Foot · [B8](#b8) Shortest distance · [B9](#b9) Parallel lines · [B10](#b10) Plane · [B11](#b11) Intercepts · [B12](#b12) Two planes · [B13](#b13) Line and plane · [B14](#b14) Point and plane · [B15](#b15) Parallel planes

**🟡 Medium** — [M1](#m1) Two hidden lines · [M2](#m2) Points at a distance · [M3](#m3) Mirror in a line · [M4](#m4) Do they meet? · [M5](#m5) Make them meet · [M6](#m6) Three points · [M7](#m7) Through the plane · [M8](#m8) Then the distance · [M9](#m9) Mirror in a plane · [M10](#m10) Line in a plane · [M11](#m11) Right angles to two planes · [M12](#m12) In one plane · [M13](#m13) Slanted distance · [M14](#m14) Centroid given · [M15](#m15) Halving plane

**🔴 Advanced** — [A1](#a1) Line from two planes · [A2](#a2) Family · [A3](#a3) Feet of the common perpendicular · [A4](#a4) Mirrored line · [A5](#a5) Acute or obtuse · [A6](#a6) Smallest volume · [A7](#a7) JEE classic · [A8](#a8) Four diagonals · [A9](#a9) In space · [A10](#a10) Three planes · [A11](#a11) Diagonal and edge · [A12](#a12) Farthest plane · [A13](#a13) Shadow · [A14](#a14) Cut triangle · [A15](#a15) Through the origin

**⭐ My own** — [JEE Questions by Me](#jee-questions-by-me)

---

<a id="basic"></a>
## 🟢 Basic

<a id="b1"></a>
### B1 · Distance

![B1 Distance](./assets/cards/b1.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** $A(1,-2,3)$, $B(4,2,15)$. Find $AB$ and the midpoint.

**Step 1.** $(3,4,12)$.

**✅ Answer.** $13$; $\left(\frac52,0,9\right)$

</details>

---

<a id="b2"></a>
### B2 · Direction cosines

![B2 Direction cosines](./assets/cards/b2.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Direction cosines of the line through $(-2,4,-5)$ and $(1,2,3)$?

**Step 1.** dr $(3,-2,8)$, length $\sqrt{77}$.

**✅ Answer.** $\frac3{\sqrt{77}},-\frac2{\sqrt{77}},\frac8{\sqrt{77}}$

</details>

---

<a id="b3"></a>
### B3 · Angle

![B3 Angle](./assets/cards/b3.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Angle between lines with dr $(2,2,1)$ and $(4,1,8)$?

**Step 1.** $\frac{8+2+8}{3\cdot9}$.

**✅ Answer.** $\cos^{-1}\frac23$

</details>

---

<a id="b4"></a>
### B4 · Write it

![B4 Write it](./assets/cards/b4.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Line through $(5,2,-4)$ parallel to $(3,2,-8)$: vector and Cartesian form?

**Step 1.** Point and direction.

**✅ Answer.** $\vec r=(5,2,-4)+\lambda(3,2,-8)$; $\frac{x-5}3=\frac{y-2}2=\frac{z+4}{-8}$

</details>

---

<a id="b5"></a>
### B5 · Read it

![B5 Read it](./assets/cards/b5.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Point and direction of $\frac{x-5}3=\frac{y+4}7=\frac{6-z}2$?

**Step 1.** $\frac{6-z}2=\frac{z-6}{-2}$.

**✅ Answer.** $(5,-4,6)$; $(3,7,-2)$

</details>

---

<a id="b6"></a>
### B6 · Find p

![B6 Find p](./assets/cards/b6.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** $\frac{1-x}3=\frac{7y-14}{2p}=\frac{z-3}2$ and $\frac{7-7x}{3p}=\frac{y-5}1=\frac{6-z}5$ are at right angles. $p$?

**Step 1.** dr $\left(-3,\frac{2p}7,2\right)$, $\left(-\frac{3p}7,1,-5\right)$.

**Step 2.** $\frac{9p}7+\frac{2p}7=10$.

**✅ Answer.** $\frac{70}{11}$

</details>

---

<a id="b7"></a>
### B7 · Foot

![B7 Foot](./assets/cards/b7.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Foot of the perpendicular from $(0,2,3)$ on $\frac{x+3}5=\frac{y-1}2=\frac{z+4}3$, and the distance?

**Step 1.** $F=(5\lambda-3,2\lambda+1,3\lambda-4)$, $38\lambda=38$.

**✅ Answer.** $(2,3,-1)$; $\sqrt{21}$

</details>

---

<a id="b8"></a>
### B8 · Shortest distance

![B8 Shortest distance](./assets/cards/b8.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** $\vec r=(1,1,0)+\lambda(2,-1,1)$, $\vec r=(2,1,-1)+\mu(3,-5,2)$. SD?

**Step 1.** $\vec d_1\times\vec d_2=(3,-1,-7)$; $(1,0,-1)\cdot(\ldots)=10$.

**✅ Answer.** $\frac{10}{\sqrt{59}}$

</details>

---

<a id="b9"></a>
### B9 · Parallel lines

![B9 Parallel lines](./assets/cards/b9.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** $\vec r=(1,2,-4)+\lambda(2,3,6)$, $\vec r=(3,3,-5)+\mu(2,3,6)$. Distance?

**Step 1.** $(2,1,-1)\times(2,3,6)=(9,-14,4)$.

**✅ Answer.** $\frac{\sqrt{293}}7$

</details>

---

<a id="b10"></a>
### B10 · Plane

![B10 Plane](./assets/cards/b10.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Plane through $(1,4,6)$ with normal $(1,-2,1)$?

**Step 1.** $(x-1)-2(y-4)+(z-6)=0$.

**✅ Answer.** $x-2y+z+1=0$

</details>

---

<a id="b11"></a>
### B11 · Intercepts

![B11 Intercepts](./assets/cards/b11.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Plane that cuts the axes at $2,3,6$, and its distance from the origin?

**Step 1.** $\frac x2+\frac y3+\frac z6=1$.

**✅ Answer.** $3x+2y+z=6$; $\frac6{\sqrt{14}}$

</details>

---

<a id="b12"></a>
### B12 · Two planes

![B12 Two planes](./assets/cards/b12.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Angle between $2x+y-2z=5$ and $3x-6y-2z=7$?

**Step 1.** $\frac{6-6+4}{3\cdot7}$.

**✅ Answer.** $\cos^{-1}\frac4{21}$

</details>

---

<a id="b13"></a>
### B13 · Line and plane

![B13 Line and plane](./assets/cards/b13.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Angle between $\frac{x+1}2=\frac y3=\frac{z-3}6$ and $10x+2y-11z=3$?

**Step 1.** $\frac{\lvert20+6-66\rvert}{7\cdot15}$.

**✅ Answer.** $\sin^{-1}\frac8{21}$

</details>

---

<a id="b14"></a>
### B14 · Point and plane

![B14 Point and plane](./assets/cards/b14.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Distance of $(2,5,-3)$ from $6x-3y+2z=4$?

**Step 1.** $\frac{\lvert12-15-6-4\rvert}7$.

**✅ Answer.** $\frac{13}7$

</details>

---

<a id="b15"></a>
### B15 · Parallel planes

![B15 Parallel planes](./assets/cards/b15.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Distance between $2x-y+2z+3=0$ and $4x-2y+4z+5=0$?

**Step 1.** Second: $2x-y+2z+\frac52=0$.

**✅ Answer.** $\frac16$

</details>

---

<a id="medium"></a>
## 🟡 Medium (JEE Main level)

<a id="m1"></a>
### M1 · Two hidden lines

![M1 Two hidden lines](./assets/cards/m1.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** The dc of two lines satisfy $l+m+n=0$ and $l^2+m^2-n^2=0$. Angle between them?

> [!TIP]
> 🧭 **Think first.** Put $n=-(l+m)$ into the second.

**Step 1.** $2lm=0$: $(0,1,-1)$ and $(1,0,-1)$.

**✅ Answer.** $60^\circ$

> [!WARNING]
> **Trap.** Taking only one of the two cases.

</details>

---

<a id="m2"></a>
### M2 · Points at a distance

![M2 Points at a distance](./assets/cards/m2.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Which points of $\frac{x+2}3=\frac{y+1}2=\frac{z-3}2$ have the distance $5$ from $(1,3,3)$?

> [!TIP]
> 🧭 **Think first.** General point.

**Step 1.** $(3\lambda-3)^2+(2\lambda-4)^2+(2\lambda)^2=25$: $17\lambda^2-34\lambda=0$.

**✅ Answer.** $(-2,-1,3)$ and $(4,3,7)$

> [!WARNING]
> **Trap.** Only one point.

</details>

---

<a id="m3"></a>
### M3 · Mirror in a line

![M3 Mirror in a line](./assets/cards/m3.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Image of $(1,6,3)$ in $\frac x1=\frac{y-1}2=\frac{z-2}3$?

> [!TIP]
> 🧭 **Think first.** Foot, then $2F-P$.

**Step 1.** $F=(\lambda,2\lambda+1,3\lambda+2)$: $14\lambda=14$: $F=(1,3,5)$.

**✅ Answer.** $(1,0,7)$

> [!WARNING]
> **Trap.** Giving the foot.

</details>

---

<a id="m4"></a>
### M4 · Do they meet?

![M4 Do they meet?](./assets/cards/m4.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Show that $\frac{x-1}2=\frac{y-2}3=\frac{z-3}4$ and $\frac{x-4}5=\frac{y-1}2=z$ meet. Where?

> [!TIP]
> 🧭 **Think first.** Two letters.

**Step 1.** $2\lambda+1=5\mu+4$, $3\lambda+2=2\mu+1$: $\lambda=\mu=-1$. Third: $-1=-1$.

**✅ Answer.** $(-1,-1,-1)$

> [!WARNING]
> **Trap.** The same $\lambda$ for both lines.

</details>

---

<a id="m5"></a>
### M5 · Make them meet

![M5 Make them meet](./assets/cards/m5.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** $\frac{x-1}2=\frac{y+1}3=\frac{z-1}4$ and $\frac{x-3}1=\frac{y-k}2=\frac z1$ meet. $k$?

> [!TIP]
> 🧭 **Think first.** Box product $=0$.

**Step 1.** $\begin{vmatrix}2&k+1&-1\\2&3&4\\1&2&1\end{vmatrix}=0$: $2k-9=0$.

**✅ Answer.** $\frac92$

> [!WARNING]
> **Trap.** $\vec d_1\cdot\vec d_2=0$.

</details>

---

<a id="m6"></a>
### M6 · Three points

![M6 Three points](./assets/cards/m6.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Plane through $(1,1,0)$, $(1,2,1)$, $(-2,2,-1)$?

> [!TIP]
> 🧭 **Think first.** Normal = cross product.

**Step 1.** $(0,1,1)\times(-3,1,-1)=(-2,-3,3)$.

**✅ Answer.** $2x+3y-3z=5$

> [!WARNING]
> **Trap.** Not testing with the third point.

</details>

---

<a id="m7"></a>
### M7 · Through the plane

![M7 Through the plane](./assets/cards/m7.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Where does the line through $(3,-4,-5)$ and $(2,-3,1)$ cross $2x+y+z=7$?

> [!TIP]
> 🧭 **Think first.** General point into the plane.

**Step 1.** $(3-\lambda,-4+\lambda,-5+6\lambda)$: $5\lambda-3=7$.

**✅ Answer.** $(1,-2,7)$

> [!WARNING]
> **Trap.** $\lambda$ as the answer.

</details>

---

<a id="m8"></a>
### M8 · Then the distance

![M8 Then the distance](./assets/cards/m8.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Distance of $(-1,-5,-10)$ from the point where $\vec r=(2,-1,2)+\lambda(3,4,2)$ meets $x-y+z=5$?

> [!TIP]
> 🧭 **Think first.** First the point.

**Step 1.** $5+\lambda=5$: $(2,-1,2)$: difference $(3,4,12)$.

**✅ Answer.** $13$

> [!WARNING]
> **Trap.** Distance of the point from the plane.

</details>

---

<a id="m9"></a>
### M9 · Mirror in a plane

![M9 Mirror in a plane](./assets/cards/m9.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Image of $(1,3,4)$ in $2x-y+z+3=0$?

> [!TIP]
> 🧭 **Think first.** $-2\frac{\ldots}{a^2+b^2+c^2}$.

**Step 1.** Value $6$, $n^2=6$: go $-2(2,-1,1)$.

**✅ Answer.** $(-3,5,2)$

> [!WARNING]
> **Trap.** Half the way: that is the foot $(-1,4,3)$.

</details>

---

<a id="m10"></a>
### M10 · Line in a plane

![M10 Line in a plane](./assets/cards/m10.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** $\frac{x-3}2=\frac{y+2}{-1}=\frac{z+4}3$ lies in $lx+my-z=9$. $l^2+m^2$?

> [!TIP]
> 🧭 **Think first.** Point in it and $\vec d\cdot\vec n=0$.

**Step 1.** $3l-2m+4=9$, $2l-m-3=0$: $l=1$, $m=-1$.

**✅ Answer.** $2$

> [!WARNING]
> **Trap.** Using only one of the conditions.

</details>

---

<a id="m11"></a>
### M11 · Right angles to two planes

![M11 Right angles to two planes](./assets/cards/m11.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Plane through $(-1,3,2)$ at right angles to $x+2y+3z=5$ and $3x+3y+z=0$?

> [!TIP]
> 🧭 **Think first.** Normal $\vec n_1\times\vec n_2$.

**Step 1.** $(1,2,3)\times(3,3,1)=(-7,8,-3)$.

**✅ Answer.** $7x-8y+3z+25=0$

> [!WARNING]
> **Trap.** $\vec n_1+\vec n_2$.

</details>

---

<a id="m12"></a>
### M12 · In one plane

![M12 In one plane](./assets/cards/m12.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** For which $k$ do $\frac{x-2}1=\frac{y-3}1=\frac{z-4}{-k}$ and $\frac{x-1}k=\frac{y-4}2=\frac{z-5}1$ lie in one plane?

> [!TIP]
> 🧭 **Think first.** Box product $=0$.

**Step 1.** $\begin{vmatrix}1&-1&-1\\1&1&-k\\k&2&1\end{vmatrix}=k^2+3k$.

**✅ Answer.** $0$ or $-3$

> [!WARNING]
> **Trap.** Only $0$.

</details>

---

<a id="m13"></a>
### M13 · Slanted distance

![M13 Slanted distance](./assets/cards/m13.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Distance of $(1,-2,3)$ from $x-y+z=5$, measured parallel to $\frac x2=\frac y3=\frac z{-6}$?

> [!TIP]
> 🧭 **Think first.** Walk along the direction.

**Step 1.** $(1+2\lambda,-2+3\lambda,3-6\lambda)$: $6-7\lambda=5$, $\lambda=\frac17$.

**Step 2.** Length $\frac17\cdot7$.

**✅ Answer.** $1$

> [!WARNING]
> **Trap.** $\frac1{\sqrt3}$: the perpendicular.

</details>

---

<a id="m14"></a>
### M14 · Centroid given

![M14 Centroid given](./assets/cards/m14.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** A plane cuts the axes at $A,B,C$. The centroid of $ABC$ is $(1,2,3)$. Plane?

> [!TIP]
> 🧭 **Think first.** $A(3,0,0)$ and so on.

**Step 1.** $\frac x3+\frac y6+\frac z9=1$.

**✅ Answer.** $6x+3y+2z=18$

> [!WARNING]
> **Trap.** $x+\frac y2+\frac z3=1$.

</details>

---

<a id="m15"></a>
### M15 · Halving plane

![M15 Halving plane](./assets/cards/m15.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Plane of all points with equal distance from $(1,2,3)$ and $(3,4,-1)$?

> [!TIP]
> 🧭 **Think first.** Through the midpoint, normal along the segment.

**Step 1.** Midpoint $(2,3,1)$, normal $(1,1,-2)$.

**✅ Answer.** $x+y-2z=3$

> [!WARNING]
> **Trap.** The plane through the origin.

</details>

---

<a id="advanced"></a>
## 🔴 Advanced (JEE Advanced pattern)

<a id="a1"></a>
### A1 · Line from two planes

![A1 Line from two planes](./assets/cards/a1.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Write the line $x+y+z=6$, $2x-y+z=3$ in symmetric form.

> [!TIP]
> 🧭 **Think first.** $\vec n_1\times\vec n_2$ and one point.

**Step 1.** $(2,1,-3)$; $z=0$: $x=3$, $y=3$.

**✅ Answer.** $\frac{x-3}2=\frac{y-3}1=\frac z{-3}$

> [!WARNING]
> **Trap.** Direction $\vec n_1-\vec n_2$.

</details>

---

<a id="a2"></a>
### A2 · Family

![A2 Family](./assets/cards/a2.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Plane through the line of $x+y+z=1$ and $2x+3y+4z=5$, at right angles to $x-y+z=0$?

> [!TIP]
> 🧭 **Think first.** $P_1+\lambda P_2=0$.

**Step 1.** Normal $(1+2\lambda,1+3\lambda,1+4\lambda)$; dot: $1+3\lambda=0$.

**✅ Answer.** $x-z+2=0$

> [!WARNING]
> **Trap.** Looking for the line first: long.

</details>

---

<a id="a3"></a>
### A3 · Feet of the common perpendicular

![A3 Feet of the common perpendicular](./assets/cards/a3.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** $\frac{x-3}3=\frac{y-8}{-1}=\frac{z-3}1$ and $\frac{x+3}{-3}=\frac{y+7}2=\frac{z-6}4$. Find the feet and the shortest distance.

> [!TIP]
> 🧭 **Think first.** $\overrightarrow{PQ}\cdot\vec d_1=0=\overrightarrow{PQ}\cdot\vec d_2$.

**Step 1.** The equations give $\lambda=\mu=0$.

**✅ Answer.** $(3,8,3)$, $(-3,-7,6)$; $3\sqrt{30}$

> [!WARNING]
> **Trap.** Stopping at the formula: it gives no feet.

</details>

---

<a id="a4"></a>
### A4 · Mirrored line

![A4 Mirrored line](./assets/cards/a4.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Mirror $\frac{x-1}3=\frac{y-3}1=\frac{z-4}{-5}$ in $2x-y+z+3=0$.

> [!TIP]
> 🧭 **Think first.** First $\vec d\cdot\vec n$.

**Step 1.** $6-1-5=0$: parallel: the direction stays.

**Step 2.** Image of $(1,3,4)$: $(-3,5,2)$.

**✅ Answer.** $\frac{x+3}3=\frac{y-5}1=\frac{z-2}{-5}$

> [!WARNING]
> **Trap.** Looking for a meeting point.

</details>

---

<a id="a5"></a>
### A5 · Acute or obtuse

![A5 Acute or obtuse](./assets/cards/a5.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Planes $2x-y+2z+3=0$ and $3x-2y+6z+8=0$. Which plane halves the **acute** angle?

> [!TIP]
> 🧭 **Think first.** Both constants positive; sign of $\vec n_1\cdot\vec n_2$.

**Step 1.** $6+2+12\gt0$: origin in the obtuse angle, so $-$.

**Step 2.** $7(2x-y+2z+3)=-3(3x-2y+6z+8)$.

**✅ Answer.** $23x-13y+32z+45=0$

> [!WARNING]
> **Trap.** $5x-y-4z-3=0$: the obtuse one.

</details>

---

<a id="a6"></a>
### A6 · Smallest volume

![A6 Smallest volume](./assets/cards/a6.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** A plane through $(1,2,3)$ cuts the positive axes. Smallest volume of the tetrahedron with the origin?

> [!TIP]
> 🧭 **Think first.** $\frac1a+\frac2b+\frac3c=1$: AM and GM.

**Step 1.** $1\ge3\sqrt[3]{\frac6{abc}}$: $abc\ge162$.

**✅ Answer.** $27$

> [!WARNING]
> **Trap.** $V=\frac{abc}3$.

</details>

---

<a id="a7"></a>
### A7 · JEE classic

![A7 JEE classic](./assets/cards/a7.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** The plane $Ax-2y+z=d$ has the distance $\sqrt6$ from the plane with the lines $\frac{x-1}2=\frac{y-2}3=\frac{z-3}4$ and $\frac{x-2}3=\frac{y-3}4=\frac{z-4}5$. $\lvert d\rvert$?

> [!TIP]
> 🧭 **Think first.** Find the plane of the lines.

**Step 1.** $(2,3,4)\times(3,4,5)=(-1,2,-1)$: $x-2y+z=0$, $A=1$.

**✅ Answer.** $6$

> [!WARNING]
> **Trap.** $\sqrt6$.

</details>

---

<a id="a8"></a>
### A8 · Four diagonals

![A8 Four diagonals](./assets/cards/a8.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** A line makes the angles $\alpha,\beta,\gamma,\delta$ with the four space diagonals of a cube. $\cos^2\alpha+\cos^2\beta+\cos^2\gamma+\cos^2\delta$?

> [!TIP]
> 🧭 **Think first.** Diagonals $(\pm1,\pm1,1)$ and $(1,1,1)$.

**Step 1.** $\frac13\sum(\pm l\pm m\pm n)^2=\frac43(l^2+m^2+n^2)$.

**✅ Answer.** $\frac43$

> [!WARNING]
> **Trap.** $1$.

</details>

---

<a id="a9"></a>
### A9 · In space

![A9 In space](./assets/cards/a9.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** *(More than one correct)* (A) Two lines at right angles to a third are parallel. (B) Two planes at right angles to a line are parallel. (C) Two lines at right angles to a plane are parallel. (D) Two planes at right angles to a third are parallel.

> [!TIP]
> 🧭 **Think first.** Look at the corner of a room.

**Step 1.** (A), (D): corner of a room.

**✅ Answer.** (B), (C)

> [!WARNING]
> **Trap.** (A): true only in a plane.

</details>

---

<a id="a10"></a>
### A10 · Three planes

![A10 Three planes](./assets/cards/a10.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** $x+y+z=6$, $x+2y+3z=10$, $x+2y+\lambda z=\mu$. When one point, no point, infinitely many?

> [!TIP]
> 🧭 **Think first.** Third minus second.

**Step 1.** $(\lambda-3)z=\mu-10$.

**✅ Answer.** $\lambda\ne3$; $\lambda=3$, $\mu\ne10$; $\lambda=3$, $\mu=10$

> [!WARNING]
> **Trap.** $\Delta=0$ always means no solution.

</details>

---

<a id="a11"></a>
### A11 · Diagonal and edge

![A11 Diagonal and edge](./assets/cards/a11.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Cube with side $a$. Shortest distance between a space diagonal and an edge that does not meet it?

> [!TIP]
> 🧭 **Think first.** Diagonal from $O$ along $(1,1,1)$; edge through $(a,0,0)$ along $(0,1,0)$.

**Step 1.** $\vec d_1\times\vec d_2=(-1,0,1)$; $\frac{a}{\sqrt2}$.

**✅ Answer.** $\frac a{\sqrt2}$

> [!WARNING]
> **Trap.** $\frac{a\sqrt3}2$.

</details>

---

<a id="a12"></a>
### A12 · Farthest plane

![A12 Farthest plane](./assets/cards/a12.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Which plane through $(1,2,2)$ is farthest from the origin?

> [!TIP]
> 🧭 **Think first.** The distance is never larger than $OP$.

**Step 1.** Equal when $\vec n=\overrightarrow{OP}$.

**✅ Answer.** $x+2y+2z=9$ (distance $3$)

> [!WARNING]
> **Trap.** $x+y+z=5$.

</details>

---

<a id="a13"></a>
### A13 · Shadow

![A13 Shadow](./assets/cards/a13.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Direction of the shadow of a line with $\vec d=(1,1,1)$ on the plane $x-2y+2z=0$ (light at right angles)?

> [!TIP]
> 🧭 **Think first.** $\vec d-\frac{\vec d\cdot\vec n}{n^2}\vec n$.

**Step 1.** $(1,1,1)-\frac19(1,-2,2)$.

**✅ Answer.** $(8,11,7)$

> [!WARNING]
> **Trap.** $\vec d\times\vec n$: at right angles to the shadow.

</details>

---

<a id="a14"></a>
### A14 · Cut triangle

![A14 Cut triangle](./assets/cards/a14.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** *(Numerical)* Area of the triangle that the axes cut out of the plane $6x+3y+2z=18$?

> [!TIP]
> 🧭 **Think first.** Corners $(3,0,0)$, $(0,6,0)$, $(0,0,9)$.

**Step 1.** $\frac12\sqrt{(6\cdot9)^2+(3\cdot9)^2+(3\cdot6)^2}=\frac{63}2$.

**✅ Answer.** $31.5$

> [!WARNING]
> **Trap.** $\frac12\cdot3\cdot6$.

</details>

---

<a id="a15"></a>
### A15 · Through the origin

![A15 Through the origin](./assets/cards/a15.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** A line through the origin meets $\frac{x-2}1=\frac{y-1}{-2}=\frac{z+1}1$ in $P$ and $\frac{x-\frac83}2=\frac{y+3}{-1}=\frac{z-1}1$ in $Q$. $PQ^2$?

> [!TIP]
> 🧭 **Think first.** $P(\lambda)$ and $Q(\mu)$ proportional.

**Step 1.** $P(5,-5,2)$, $Q\left(\frac{10}3,-\frac{10}3,\frac43\right)$.

**✅ Answer.** $6$

> [!WARNING]
> **Trap.** The shortest distance of the two lines.

</details>

---

<a id="jee-questions-by-me"></a>
## ⭐ JEE Questions by Me

> **How to use this section.** Paste your own problems here (from coaching sheets, PYQs, test
> series). I'll add a full **🧭 Strategy + step-by-step solution** in the same style, and tag each
> with its difficulty and sub-topic.

> [!NOTE]
> _No questions added yet._ Drop a problem in `notes/my-pages/` (photo) or paste the text, and it will
> be solved and logged here with the date.

<!--
TEMPLATE for each entry — copy below when adding one:

### Q1 · <short title> · <🟢/🟡/🔴> · <sub-topic>
> ❓ **Question.** <your question text, added YYYY-MM-DD>

> [!TIP]
> 🧭 **Strategy.** <how to approach>

**Steps.**
1. ...

**✅ Answer.** <boxed result>
-->

---

**Next:** [Practice Range →](./03-practice.md) · [Formula Sheet →](./05-formula-recap.md)
