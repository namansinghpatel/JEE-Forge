# Three-Dimensional Geometry — Learn It Step by Step

> **Start here if the chapter is new for you.** Points, lines and planes in space with only two tools: the dot product for right angles and the cross product for directions.
> You need only: vectors with dot and cross product from Chapter 10.
> Already know it? Use [Concepts](./01-concepts.md) for revision.

> 🖨️ **Print it in colour:** [learn.pdf](./assets/learn.pdf)

## 📑 Lessons

1. [A direction in space](#l1)
2. [A line is a walk](#l2) 🎬
3. [Angles between lines](#l3)
4. [The way to a line](#l4) 🎬
5. [Two lines that miss each other](#l5) 🎬
6. [A plane and its arrow](#l6)
7. [Leaning](#l7) 🎬
8. [Distance and mirror](#l8) 🎬
9. [Through the plane](#l9) 🎬
10. [Two planes, one line, many planes](#l10) 🎬
11. [The feet and the halves](#l11)
12. [Three planes](#l12) 🎬
13. [Mirrors and shadows of lines](#l13)

**How to use it:** one or two lessons a day. Guess before you read on. Solve the three steps on paper, then open the answers.

![The road of this chapter](./assets/learn/l0.webp)

---

<a id="l1"></a>
## 1. A direction in space

![1. A direction in space](./assets/learn/l1.webp)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

Point with your finger to the lamp. The direction needs three numbers: how much to you, to the right, up. Only the **ratio** counts, not the length of the arm.


**🤔 Think**

1. Direction ratios (dr): any multiple of $(a,b,c)$. From two points: subtract.
2. Direction cosines (dc): the unit vector: divide by $\sqrt{a^2+b^2+c^2}$.
3. $l=\cos\alpha$ and so on: angles with the axes. $l^2+m^2+n^2=1$.
4. A line has two sets of dc: $\pm$.
5. Distance: Pythagoras with three parts. Distance from an axis: leave out this axis.

**⭐ Result**

$$\boxed{(l,m,n)=\pm\frac{(a,b,c)}{\sqrt{a^2+b^2+c^2}}}$$

**🔍 Test it**

$(1,2,2)$: $\left(\frac13,\frac23,\frac23\right)$: $\frac{1+4+4}9=1$. Correct.

**⚠️ A common wrong idea**

Using dr in place of dc in a formula with dc.

</details>

### ✏️ Now you

![Now you: lesson 1](./assets/learn/l1-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 1](./assets/learn/l1-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Can a line make $45^\circ$ with all three axes?

*Answer:* $3\cdot\frac12\ne1$: no.

**Step 1 (easy).** dc of the line from $(1,1,0)$ to $(3,4,6)$?

*Answer:* $\mathbf{\left(\frac27,\frac37,\frac67\right)}$.

**Step 2 (medium).** Angles with x and z are $45^\circ$ and $60^\circ$. Angle with y?

*Answer:* $m^2=\frac14$: $\mathbf{60^\circ}$ **or** $\mathbf{120^\circ}$.

**Step 3 (hard).** $l+m+n=0$ and $lm=0$: angle between the two lines?

*Answer:* $(0,1,-1)$, $(1,0,-1)$: $\mathbf{60^\circ}$.

</details>

🎯 **More of this kind:** [A8](./02-solved-numericals.md#a8--four-diagonals) · [B1](./02-solved-numericals.md#b1--distance) · [B2](./02-solved-numericals.md#b2--direction-cosines) · [M1](./02-solved-numericals.md#m1--two-hidden-lines) · [P1](./03-practice.md#p1--from-an-axis) · [P2](./03-practice.md#p2--from-a-plane) · [P3](./03-practice.md#p3--possible) · [P16](./03-practice.md#p16--ratio) · [P17](./03-practice.md#p17--equal-angles)

---

<a id="l2"></a>
## 2. A line is a walk

![2. A line is a walk](./assets/learn/l2.webp)

🎬 **Moving picture.** λ is the time. Each λ gives one point.

![Moving picture: line](./assets/anim/line.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

An ant starts at $A$ and walks straight on. After $\lambda$ minutes it has gone $\lambda$ times the step $\vec d$. That is all: $\vec r=\vec a+\lambda\vec d$.


**🤔 Think**

1. **General point:** $(x_1+\lambda a,\ y_1+\lambda b,\ z_1+\lambda c)$. Nearly every task begins with it.
2. Solve each part for $\lambda$: $\frac{x-x_1}a=\frac{y-y_1}b=\frac{z-z_1}c$.
3. To read: $x$ must stand with $+1$: $\frac{6-z}2=\frac{z-6}{-2}$, $\frac{2x-1}4=\frac{x-\frac12}2$.
4. A zero below only means: this coordinate does not change.
5. Point on the line? All three fractions equal.

**⭐ Result**

$$\boxed{(x,y,z)=(x_1+\lambda a,\ y_1+\lambda b,\ z_1+\lambda c)}$$

**🔍 Test it**

$\lambda=0$ gives $A$, $\lambda=1$ gives $A+\vec d$. Correct.

**⚠️ A common wrong idea**

"One line has one equation." Another starting point, another multiple of $\vec d$: the same line.

</details>

### ✏️ Now you

![Now you: lesson 2](./assets/learn/l2-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 2](./assets/learn/l2-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Is $\vec r=(1,1,1)+\lambda(1,2,1)$ the same line as $\vec r=(2,3,2)+\mu(2,4,2)$?

*Answer:* Directions parallel, and $(2,3,2)$ is the point with $\lambda=1$: yes.

**Step 1 (easy).** Point and direction of $\frac{3-x}2=\frac{y}{1}=\frac{2z+4}6$?

*Answer:* $\mathbf{(3,0,-2)}$, $\mathbf{(-2,1,3)}$.

**Step 2 (medium).** Where does $\frac{x-1}2=\frac{y-4}{-1}=\frac{z}3$ cross the xy-plane?

*Answer:* $z=0$: $\mathbf{(1,4,0)}$.

**Step 3 (hard).** Points of $x=y=z$ at distance $\sqrt6$ from $(1,2,3)$?

*Answer:* $(\lambda-1)^2+(\lambda-2)^2+(\lambda-3)^2=6$: $3\lambda^2-12\lambda+8=0$: $\lambda=\mathbf{2\pm\frac{2}{\sqrt3}}$.

</details>

🎯 **More of this kind:** [B4](./02-solved-numericals.md#b4--write-it) · [B5](./02-solved-numericals.md#b5--read-it) · [M2](./02-solved-numericals.md#m2--points-at-a-distance) · [P4](./03-practice.md#p4--two-points) · [P5](./03-practice.md#p5--on-the-line) · [P18](./03-practice.md#p18--hidden-point)

---

<a id="l3"></a>
## 3. Angles between lines

![3. Angles between lines](./assets/learn/l3.webp)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

Two lines need not meet to have an angle. Move one until they meet: directions do not care about places.


**🤔 Think**

1. Only the directions count: $\cos\theta=\frac{\lvert\vec d_1\cdot\vec d_2\rvert}{d_1d_2}$.
2. Absolute value: we take the acute angle.
3. Right angle: $a_1a_2+b_1b_2+c_1c_2=0$. First make all $x,y,z$ positive with coefficient $1$!
4. Parallel: proportional.
5. In space two lines at right angles to a third need **not** be parallel.

**⭐ Result**

$$\boxed{\cos\theta=\frac{\lvert a_1a_2+b_1b_2+c_1c_2\rvert}{\sqrt{a_1^2+b_1^2+c_1^2}\sqrt{a_2^2+b_2^2+c_2^2}}}$$

**🔍 Test it**

x-axis and y-axis: $0$: $90^\circ$. Correct.

**⚠️ A common wrong idea**

Reading $(3,\ldots)$ from $\frac{1-x}3$. It is $-3$.

</details>

### ✏️ Now you

![Now you: lesson 3](./assets/learn/l3-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 3](./assets/learn/l3-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Name an edge of a room at right angles to two edges that are not parallel.

*Answer:* The upright edge in a corner: at right angles to both floor edges.

**Step 1 (easy).** Angle between $(1,0,1)$ and $(0,1,1)$?

*Answer:* $\mathbf{60^\circ}$.

**Step 2 (medium).** $\frac{x}{1}=\frac{y}{k}=\frac{z}{2}$ and $\frac{2-x}{4}=\frac{y}{2}=\frac{z}{1}$ at right angles: $k$?

*Answer:* $-4+2k+2=0$: $\mathbf{1}$.

**Step 3 (hard).** Direction at right angles to $(1,2,0)$ and $(0,1,1)$?

*Answer:* $\mathbf{(2,-1,1)}$.

</details>

🎯 **More of this kind:** [A9](./02-solved-numericals.md#a9--in-space) · [B3](./02-solved-numericals.md#b3--angle) · [B6](./02-solved-numericals.md#b6--find-p) · [P6](./03-practice.md#p6--right-angle) · [P19](./03-practice.md#p19--angle-of-lines)

---

<a id="l4"></a>
## 4. The way to a line

![4. The way to a line](./assets/learn/l4.webp)

🎬 **Moving picture.** F runs. At the right angle PF is shortest.

![Moving picture: foot](./assets/anim/foot.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

You stand in a field and want to reach the road the quickest way. You walk at a **right angle** to the road.


**🤔 Think**

1. $F=$ general point with $\lambda$.
2. $\overrightarrow{PF}\cdot\vec d=0$: one equation for $\lambda$.
3. $PF$ is the distance.
4. **Image:** $F$ is the middle of $P$ and $P'$: $P'=2F-P$.
5. Only the distance wanted? $\frac{\lvert\overrightarrow{AP}\times\vec d\rvert}d$ (area divided by base).

**⭐ Result**

$$\boxed{\lambda=\frac{\overrightarrow{AP}\cdot\vec d}{d^2},\qquad F=A+\lambda\vec d}$$

**🔍 Test it**

$P$ on the line: $F=P$, distance $0$. Correct.

**⚠️ A common wrong idea**

Giving $F$ as the image.

</details>

### ✏️ Now you

![Now you: lesson 4](./assets/learn/l4-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 4](./assets/learn/l4-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** How can you check a foot in five seconds?

*Answer:* $\overrightarrow{PF}\cdot\vec d$ must be $0$, and $F$ must be on the line.

**Step 1 (easy).** Foot from $(1,2,3)$ on the z-axis?

*Answer:* $\mathbf{(0,0,3)}$.

**Step 2 (medium).** Distance of $(1,1,4)$ from $\frac x1=\frac y1=\frac z0$?

*Answer:* $\mathbf4$.

**Step 3 (hard).** Image of $(5,9,3)$ in $\frac{x-1}2=\frac{y-2}3=\frac{z-3}4$?

*Answer:* $29\lambda=8+21=29$: $F(3,5,7)$: $\mathbf{(1,1,11)}$.

</details>

🎯 **More of this kind:** [B7](./02-solved-numericals.md#b7--foot) · [M3](./02-solved-numericals.md#m3--mirror-in-a-line) · [P7](./03-practice.md#p7--distance-from-a-line) · [P20](./03-practice.md#p20--foot-again) · [P21](./03-practice.md#p21--its-image)

---

<a id="l5"></a>
## 5. Two lines that miss each other

![5. Two lines that miss each other](./assets/learn/l5.webp)

🎬 **Moving picture.** Both ends slide. The shortest piece is at right angles to both.

![Moving picture: skew](./assets/anim/skew.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

A road and a bridge above it: they never meet and are not parallel. They are **skew**. How high is the bridge? That is the shortest distance.


**🤔 Think**

1. Parallel? Then: distance of a point from a line.
2. Otherwise the common normal is $\vec d_1\times\vec d_2$.
3. Take any arrow from line to line: $\vec a_2-\vec a_1$. Its shadow on the normal is the SD.
4. SD $=0$ (box product $0$): the lines **meet**, they lie in one plane.
5. Where do they meet? $\lambda$ and $\mu$: two equations; test the third.

**⭐ Result**

$$\boxed{SD=\frac{\lvert(\vec a_2-\vec a_1)\cdot(\vec d_1\times\vec d_2)\rvert}{\lvert\vec d_1\times\vec d_2\rvert}}$$

**🔍 Test it**

x-axis, and $y$-direction at height $3$: $(0,0,3)\cdot(0,0,1)=3$. Correct.

**⚠️ A common wrong idea**

"Box product $0$: the lines are perpendicular" (coaching notes). They **meet**.

</details>

### ✏️ Now you

![Now you: lesson 5](./assets/learn/l5-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 5](./assets/learn/l5-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Why does it not matter which points $\vec a_1,\vec a_2$ you take?

*Answer:* Other points add multiples of $\vec d_1,\vec d_2$. Their dot with $\vec d_1\times\vec d_2$ is $0$.

**Step 1 (easy).** $\vec r=(1,2,-1)+\lambda(2,-1,1)$ and $\vec r=(3,1,2)+\mu(1,2,3)$: SD? (An example in the notes.)

*Answer:* $\frac{10}{5\sqrt3}=\mathbf{\frac2{\sqrt3}}$.

**Step 2 (medium).** Do $\frac{x-1}1=\frac{y-1}2=\frac{z}{1}$ and $\frac{x-2}{1}=\frac{y-1}{0}=\frac{z-1}{1}$ meet?

*Answer:* $(1,0,1)\cdot(2,0,-2)=0$: **yes, at** $\mathbf{(1,1,0)}$.

**Step 3 (hard).** Distance between $x=y=z$ and $x-1=y=z$?

*Answer:* Parallel: $\frac{\lvert(1,0,0)\times(1,1,1)\rvert}{\sqrt3}=\mathbf{\sqrt{\frac23}}$.

</details>

🎯 **More of this kind:** [A11](./02-solved-numericals.md#a11--diagonal-and-edge) · [A15](./02-solved-numericals.md#a15--through-the-origin) · [B8](./02-solved-numericals.md#b8--shortest-distance) · [B9](./02-solved-numericals.md#b9--parallel-lines) · [M4](./02-solved-numericals.md#m4--do-they-meet) · [M5](./02-solved-numericals.md#m5--make-them-meet) · [M12](./02-solved-numericals.md#m12--in-one-plane) · [P8](./03-practice.md#p8--axes) · [P22](./03-practice.md#p22--sd) · [P23](./03-practice.md#p23--meet)

---

<a id="l6"></a>
## 6. A plane and its arrow

![6. A plane and its arrow](./assets/learn/l6.webp)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

A table top. How do you describe its position with one arrow? Put a pencil upright on it: the **normal**. Tip it, and the table tips.


**🤔 Think**

1. All points $\vec r$ with $(\vec r-\vec a)\cdot\vec n=0$: that is the plane.
2. Multiplied out: $ax+by+cz=k$: the normal is in front of $x,y,z$.
3. Need a normal? Two directions in the plane, cross product.
4. Cuts the axes at $a,b,c$: $\frac xa+\frac yb+\frac zc=1$.
5. Halving plane of $AB$: midpoint and normal $\overrightarrow{AB}$.
6. The plane through $P$ farthest from $O$ has the normal $\overrightarrow{OP}$.

**⭐ Result**

$$\boxed{a(x-x_1)+b(y-y_1)+c(z-z_1)=0}$$

**🔍 Test it**

$x+y+z=1$ contains $(1,0,0)$, $(0,1,0)$, $(0,0,1)$. Correct.

**⚠️ A common wrong idea**

Taking the direction of a line **in** the plane as normal.

</details>

### ✏️ Now you

![Now you: lesson 6](./assets/learn/l6-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 6](./assets/learn/l6-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** What does $z=3$ look like? And $x+y=1$ in space?

*Answer:* A floor at height $3$. A wall, parallel to the z-axis.

**Step 1 (easy).** Plane through $(2,0,1)$ with normal $(1,3,-1)$?

*Answer:* $\mathbf{x+3y-z=1}$.

**Step 2 (medium).** Plane through the points $(1,0,0)$, $(0,1,0)$, $(1,1,1)$?

*Answer:* $\mathbf{x+y-z=1}$.

**Step 3 (hard).** Plane with the line $\frac x1=\frac y2=\frac z3$ and the point $(1,0,0)$?

*Answer:* $(1,2,3)\times(1,0,0)=(0,3,-2)$: $\mathbf{3y=2z}$.

</details>

🎯 **More of this kind:** [A6](./02-solved-numericals.md#a6--smallest-volume) · [A12](./02-solved-numericals.md#a12--farthest-plane) · [A14](./02-solved-numericals.md#a14--cut-triangle) · [B10](./02-solved-numericals.md#b10--plane) · [B11](./02-solved-numericals.md#b11--intercepts) · [M6](./02-solved-numericals.md#m6--three-points) · [M11](./02-solved-numericals.md#m11--right-angles-to-two-planes) · [M14](./02-solved-numericals.md#m14--centroid-given) · [M15](./02-solved-numericals.md#m15--halving-plane) · [P9](./03-practice.md#p9--normal) · [P10](./03-practice.md#p10--intercepts) · [P11](./03-practice.md#p11--parallel-plane) · [P24](./03-practice.md#p24--with-a-line)

---

<a id="l7"></a>
## 7. Leaning

![7. Leaning](./assets/learn/l7.webp)

🎬 **Moving picture.** Orange with the plane, violet with the normal: together 90°.

![Moving picture: tilt](./assets/anim/tilt.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

A ladder leans: its angle with the floor and its angle with the upright pencil add up to $90^\circ$.


**🤔 Think**

1. Two planes: the angle of their normals: **cos**.
2. Line and plane: $\vec d\cdot\vec n$ gives the angle with the normal: so **sin** for the plane.
3. Line parallel to the plane: $\vec d\perp\vec n$.
4. Line at right angles to the plane: $\vec d\parallel\vec n$.

**⭐ Result**

$$\boxed{\sin\theta=\frac{\lvert\vec d\cdot\vec n\rvert}{d\thinspace n}}$$

**🔍 Test it**

z-axis and floor: $\vec d=\vec n$: $\sin\theta=1$: $90^\circ$. Correct.

**⚠️ A common wrong idea**

Cosine for line and plane.

</details>

### ✏️ Now you

![Now you: lesson 7](./assets/learn/l7-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 7](./assets/learn/l7-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** A line makes $30^\circ$ with a plane. What is the angle with its normal?

*Answer:* $60^\circ$.

**Step 1 (easy).** Angle between $x+y=1$ and $y+z=1$?

*Answer:* $\mathbf{60^\circ}$.

**Step 2 (medium).** Angle between the x-axis and $x+y+\sqrt2\thinspace z=5$?

*Answer:* $\sin\theta=\frac12$: $\mathbf{30^\circ}$.

**Step 3 (hard).** A line along $(1,k,1)$ makes $30^\circ$ with the plane $y=0$. $k$?

*Answer:* $\frac{\lvert k\rvert}{\sqrt{2+k^2}}=\frac12$: $\mathbf{\pm\sqrt{\frac23}}$.

</details>

🎯 **More of this kind:** [B12](./02-solved-numericals.md#b12--two-planes) · [B13](./02-solved-numericals.md#b13--line-and-plane) · [P12](./03-practice.md#p12--perpendicular-planes) · [P13](./03-practice.md#p13--line-on-plane) · [P25](./03-practice.md#p25--angle)

---

<a id="l8"></a>
## 8. Distance and mirror

![8. Distance and mirror](./assets/learn/l8.webp)

🎬 **Moving picture.** One step to the foot, the same step to the image.

![Moving picture: mirror](./assets/anim/mirror.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

Your image in a lake is as deep under the surface as you are above it. Straight down, along the normal.


**🤔 Think**

1. Put $P$ into $ax+by+cz+d$: the number tells the side (sign) and, divided by the length of $\vec n$, the distance.
2. Foot: from $P$ go $t\thinspace \vec n$ until the value is $0$: $t=-\frac{\text{value}}{n^2}$.
3. Image: $2t$.
4. Parallel planes: make $a,b,c$ equal, then $\frac{\lvert d_1-d_2\rvert}n$.
5. Two points on the same side: values with the same sign.

**⭐ Result**

$$\boxed{P'=P-2\thinspace \frac{ax_1+by_1+cz_1+d}{a^2+b^2+c^2}\thinspace (a,b,c)}$$

**🔍 Test it**

Mirror $z=0$, $P(1,2,3)$: $P-2\cdot3\cdot(0,0,1)=(1,2,-3)$. Correct.

**⚠️ A common wrong idea**

$x+y+z=1$ and $2x+2y+2z=5$: distance $\frac4{\ldots}$. First divide: $\frac{\lvert1-\frac52\rvert}{\sqrt3}$.

</details>

### ✏️ Now you

![Now you: lesson 8](./assets/learn/l8-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 8](./assets/learn/l8-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** How do you check an image?

*Answer:* The midpoint must lie in the plane.

**Step 1 (easy).** Distance of $(1,1,1)$ from $2x-2y+z=7$?

*Answer:* $\mathbf2$.

**Step 2 (medium).** Image of the origin in $x+2y+2z=9$?

*Answer:* $\mathbf{(2,4,4)}$.

**Step 3 (hard).** Shortest way from $(1,0,1)$ to $(3,1,2)$ that touches the plane $z=0$?

*Answer:* Mirror: $(3,1,-2)$: $\sqrt{4+1+9}=\mathbf{\sqrt{14}}$.

</details>

🎯 **More of this kind:** [B14](./02-solved-numericals.md#b14--point-and-plane) · [B15](./02-solved-numericals.md#b15--parallel-planes) · [M9](./02-solved-numericals.md#m9--mirror-in-a-plane) · [P14](./03-practice.md#p14--origin) · [P26](./03-practice.md#p26--same-side) · [P27](./03-practice.md#p27--two-values) · [P29](./03-practice.md#p29--contact-point)

---

<a id="l9"></a>
## 9. Through the plane

![9. Through the plane](./assets/learn/l9.webp)

🎬 **Moving picture.** The value goes to zero and changes its sign: here is the point.

![Moving picture: hit](./assets/anim/hit.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

A nail goes through a board. Where? Follow the nail point by point, until the equation of the board is true.


**🤔 Think**

1. General point into the plane: one equation for $\lambda$.
2. $\lambda$ falls out ($\vec d\cdot\vec n=0$)? Then parallel, or in the plane: test one point.
3. Line lies in the plane: **two** conditions.
4. "Distance measured parallel to a line": walk from $P$ along $\vec d$ to the plane; the way is $\lvert\lambda\rvert d$.

**⭐ Result**

$$\boxed{\lambda=\frac{k-\vec a\cdot\vec n}{\vec d\cdot\vec n}}$$

**🔍 Test it**

z-axis with $x+y+2z=8$: $\lambda=\frac82=4$: $(0,0,4)$. Correct.

**⚠️ A common wrong idea**

Giving $\lambda$ as the answer.

</details>

### ✏️ Now you

![Now you: lesson 9](./assets/learn/l9-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 9](./assets/learn/l9-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Why is the slanted distance never shorter than the perpendicular one?

*Answer:* Perpendicular $=$ slanted $\times\sin\theta$.

**Step 1 (easy).** Where does $\frac{x-1}2=\frac{y}{1}=\frac{z-2}{-1}$ meet $x+y+z=7$?

*Answer:* $3+2\lambda=7$: $\mathbf{(5,2,0)}$.

**Step 2 (medium).** Does the line $\vec r=(1,1,1)+\lambda(1,-1,0)$ lie in $x+y+2z=4$?

*Answer:* **Yes:** $1+1+2=4$, $1-1=0$.

**Step 3 (hard).** Distance of $(0,0,0)$ from $x+y+z=6$ measured along $(1,2,3)$?

*Answer:* $6\lambda=6$: $\mathbf{\sqrt{14}}$.

</details>

🎯 **More of this kind:** [M7](./02-solved-numericals.md#m7--through-the-plane) · [M8](./02-solved-numericals.md#m8--then-the-distance) · [M10](./02-solved-numericals.md#m10--line-in-a-plane) · [M13](./02-solved-numericals.md#m13--slanted-distance) · [P15](./03-practice.md#p15--hit) · [P28](./03-practice.md#p28--in-it)

---

<a id="l10"></a>
## 10. Two planes, one line, many planes

![10. Two planes, one line, many planes](./assets/learn/l10.webp)

🎬 **Moving picture.** The yellow plane turns about the common line.

![Moving picture: family](./assets/anim/family.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

An open book: all pages meet in the back. The back is the line of two planes, the pages are the family.


**🤔 Think**

1. The line lies in both planes: at right angles to both normals: $\vec n_1\times\vec n_2$.
2. A point of it: put one coordinate $0$, solve two equations.
3. Every plane through this line: $P_1+\lambda P_2=0$ (only $P_2$ itself is missing).
4. One more condition (point, right angle, distance): $\lambda$.
5. You do not need the line itself for this!

**⭐ Result**

$$\boxed{P_1+\lambda P_2=0}$$

**🔍 Test it**

A point with $P_1=0$ and $P_2=0$ fulfils it for each $\lambda$. Correct.

**⚠️ A common wrong idea**

Adding the equations gives the line. It gives only **one** plane through the line.

</details>

### ✏️ Now you

![Now you: lesson 10](./assets/learn/l10-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 10](./assets/learn/l10-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Plane through the line of $P_1,P_2$ and the point $Q$: which $\lambda$?

*Answer:* $\lambda=-\frac{P_1(Q)}{P_2(Q)}$.

**Step 1 (easy).** Direction of the line $x+2y=1$, $z=3$?

*Answer:* $\mathbf{(2,-1,0)}$.

**Step 2 (medium).** Plane through the line of $x+y+z=2$, $x-y=1$ and $(1,1,1)$?

*Answer:* $P_1=1$, $P_2=-1$: $\lambda=1$: $\mathbf{2x+z=3}$.

**Step 3 (hard).** Planes through the line $x=0,\ y=0$ at distance $1$ from $(2,0,5)$?

*Answer:* $x+\lambda y=0$: $\frac2{\sqrt{1+\lambda^2}}=1$: $\mathbf{x\pm\sqrt3\thinspace y=0}$.

</details>

🎯 **More of this kind:** [A1](./02-solved-numericals.md#a1--line-from-two-planes) · [A2](./02-solved-numericals.md#a2--family) · [A7](./02-solved-numericals.md#a7--jee-classic) · [P30](./03-practice.md#p30--direction) · [P31](./03-practice.md#p31--angle-with-an-axis) · [P32](./03-practice.md#p32--three-points-in-two-planes) · [P33](./03-practice.md#p33--through-the-origin) · [P34](./03-practice.md#p34--parallel-to-an-axis)

---

<a id="l11"></a>
## 11. The feet and the halves

![11. The feet and the halves](./assets/learn/l11.webp)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

SD gives you the length of the shortest beam between two skew pipes. The worker asks: **where** do I fix it?


**🤔 Think**

1. $P(\lambda)$ and $Q(\mu)$: general points of both lines.
2. $\overrightarrow{PQ}\cdot\vec d_1=0$ and $\overrightarrow{PQ}\cdot\vec d_2=0$: two equations.
3. Then $P$, $Q$, the length, and the line $PQ$: all at once.
4. **Bisector planes:** equal distances from two planes: $\frac{P_1}{n_1}=\pm\frac{P_2}{n_2}$. Two planes at right angles to each other.
5. Which one is in the acute angle? Both constants positive, $\vec n_1\cdot\vec n_2\gt0$: take the minus.

**⭐ Result**

$$\boxed{\frac{a_1x+\ldots+d_1}{n_1}=\pm\frac{a_2x+\ldots+d_2}{n_2}}$$

**🔍 Test it**

$x=0$ and $y=0$: $x=\pm y$. Correct.

**⚠️ A common wrong idea**

Leaving out the lengths $n_1,n_2$.

</details>

### ✏️ Now you

![Now you: lesson 11](./assets/learn/l11-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 11](./assets/learn/l11-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Why are the two bisector planes at right angles?

*Answer:* Normals $\hat n_1+\hat n_2$ and $\hat n_1-\hat n_2$: dot $=1-1=0$.

**Step 1 (easy).** Bisector planes of $x+2y+2z=3$ and $z=1$?

*Answer:* $x+2y+2z-3=\pm3(z-1)$: $\mathbf{x+2y-z=0}$ **and** $\mathbf{x+2y+5z=6}$.

**Step 2 (medium).** Feet of the common perpendicular of the x-axis and $\vec r=(0,1,2)+\mu(0,1,-1)$?

*Answer:* $Q(0,1+\mu,2-\mu)$, $\overrightarrow{OQ}\perp(0,1,-1)$: $\mu=\frac12$: $\mathbf{(0,0,0),\ \left(0,\frac32,\frac32\right)}$.

**Step 3 (hard).** And its length?

*Answer:* $\mathbf{\frac3{\sqrt2}}$.

</details>

🎯 **More of this kind:** [A3](./02-solved-numericals.md#a3--feet-of-the-common-perpendicular) · [A5](./02-solved-numericals.md#a5--acute-or-obtuse) · [P35](./03-practice.md#p35--bisectors) · [P36](./03-practice.md#p36--between-parallels) · [P37](./03-practice.md#p37--common-perpendicular) · [P38](./03-practice.md#p38--its-direction)

---

<a id="l12"></a>
## 12. Three planes

![12. Three planes](./assets/learn/l12.webp)

🎬 **Moving picture.** The determinant is zero all the time. Only the constant decides.

![Moving picture: prism](./assets/anim/prism.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

Floor and two walls meet in a corner: one point. A tent has two slanted sides and the floor: they meet in pairs, but never all three.


**🤔 Think**

1. $\Delta=\vec n_1\cdot(\vec n_2\times\vec n_3)\ne0$: one point.
2. $\Delta=0$: normals in one plane. Then:
3. two planes parallel, or
4. a **prism**: no common point, or
5. a common **line**: one equation is a mixture of the others, constants too.
6. So eliminate: left side $0$: right side $0$ (line) or not (none).

**⭐ Result**

$$\boxed{\Delta=0:\ \text{no point or infinitely many, never exactly one}}$$

**🔍 Test it**

$x+y=1$, $y+z=1$, $x-z=0$: first minus second is the third: a line. With $x-z=5$: a prism. Correct.

**⚠️ A common wrong idea**

"Determinant $0$: the planes are coplanar" (coaching notes). Planes are not coplanar; they have no **single** common point.

</details>

### ✏️ Now you

![Now you: lesson 12](./assets/learn/l12-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 12](./assets/learn/l12-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Can three planes have exactly two common points?

*Answer:* No. With two points the whole line through them is common.

**Step 1 (easy).** $x+y+z=3$, $x-y=0$, $z=1$: common point?

*Answer:* $\mathbf{(1,1,1)}$.

**Step 2 (medium).** $x+y+z=1$, $x+2y+4z=k$, $x+4y+10z=k^2$: for which $k$ is there a line?

*Answer:* Third $=3\cdot$ second $-2\cdot$ first: $k^2=3k-2$: $\mathbf{k=1}$ **or** $\mathbf2$.

**Step 3 (hard).** Three parallel planes: what is $\Delta$?

*Answer:* $\mathbf0$, no common point.

</details>

🎯 **More of this kind:** [A10](./02-solved-numericals.md#a10--three-planes) · [P39](./03-practice.md#p39--one-point) · [P40](./03-practice.md#p40--prism)

---

<a id="l13"></a>
## 13. Mirrors and shadows of lines

![13. Mirrors and shadows of lines](./assets/learn/l13.webp)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

A ray of light hits a mirror: the part along the mirror goes on, the part along the normal turns round.


**🤔 Think**

1. Split $\vec d=\vec d_\parallel+\vec d_\perp$ with $\vec d_\perp=\frac{\vec d\cdot\vec n}{n^2}\vec n$.
2. **Shadow** (light at right angles): $\vec d-\vec d_\perp$.
3. **Mirror:** $\vec d-2\vec d_\perp$.
4. A point: where the line meets the plane, it stays. If parallel: mirror any point.
5. Shadow of a **segment** on a line: $\frac{\lvert\overrightarrow{AB}\cdot\vec d\rvert}d$, on a plane: $AB\cos\theta$.
6. A ball touches a plane: radius = distance of the centre.

**⭐ Result**

$$\boxed{\vec d'=\vec d-2\thinspace \frac{\vec d\cdot\vec n}{n^2}\thinspace \vec n}$$

**🔍 Test it**

Mirror $z=0$: $(1,2,-3)\to(1,2,3)$. Correct.

**⚠️ A common wrong idea**

Mirroring only one point and keeping $\vec d$. That works only if the line is parallel to the plane.

</details>

### ✏️ Now you

![Now you: lesson 13](./assets/learn/l13-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 13](./assets/learn/l13-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Three mirrors in a corner ($x=0$, $y=0$, $z=0$). Direction of the light at the end?

*Answer:* $-\vec d$: exactly back. So work bicycle reflectors.

**Step 1 (easy).** Direction $(1,1,0)$, mirror with $\vec n=(1,0,0)$: afterwards?

*Answer:* $\mathbf{(-1,1,0)}$.

**Step 2 (medium).** Shadow of $(3,1,2)$ on the plane $x+y+z=0$?

*Answer:* $(3,1,2)-2(1,1,1)=\mathbf{(1,-1,0)}$.

**Step 3 (hard).** $x=y=z$ is mirrored in $x+y=2$. New line?

*Answer:* Meets at $(1,1,1)$; $(1,1,1)-2\cdot\frac22(1,1,0)=(-1,-1,1)$: $\mathbf{\frac{x-1}{-1}=\frac{y-1}{-1}=\frac{z-1}1}$.

</details>

🎯 **More of this kind:** [A4](./02-solved-numericals.md#a4--mirrored-line) · [A13](./02-solved-numericals.md#a13--shadow) · [P41](./03-practice.md#p41--mirror) · [P42](./03-practice.md#p42--light) · [P43](./03-practice.md#p43--shadow-length) · [P44](./03-practice.md#p44--on-a-line) · [P45](./03-practice.md#p45--ball)

---

**Next:** [Concepts for revision →](./01-concepts.md) · [Solved Numericals →](./02-solved-numericals.md)
