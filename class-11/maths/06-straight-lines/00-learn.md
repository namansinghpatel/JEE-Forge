# Straight Lines — Learn It Step by Step

> **Start here if the chapter is new for you.** From "where is the point?" to mirrors, families and shortest ways.
> You need only: Pythagoras, simple equations, and $\tan$ of an angle.
> Already know it? Use [Concepts](./01-concepts.md) for revision.

> 🖨️ **Print it in colour:** [learn.pdf](./assets/learn.pdf)

## 📑 Lessons

1. [Every point has an address](#l1) 🎬
2. [Area from the coordinates](#l2) 🎬
3. [Slope: how steep?](#l3) 🎬
4. [The equation is a test](#l4)
5. [The angle between two lines](#l5)
6. [Walking along the line](#l6) 🎬
7. [The arrow (a, b)](#l7) 🎬
8. [Foot and mirror image](#l8) 🎬
9. [All lines through one point](#l9) 🎬
10. [The centres of a triangle](#l10) 🎬
11. [Exactly in the middle: bisectors](#l11)
12. [Two lines in one equation](#l12)
13. [The path of a moving point](#l13) 🎬
14. [Which tool? Least and greatest](#l14) 🎬

**How to use it:** one or two lessons a day. Guess before you read on. Solve the three steps on paper, then open the answers.

![The road of this chapter](./assets/learn/l0.webp)

---

<a id="l1"></a>
## 1. Every point has an address

![1. Every point has an address](./assets/learn/l1.webp)

🎬 **Moving picture.** P walks from A to B. Its x and its y grow evenly, both by the same part.

![Moving picture: divide](./assets/anim/divide.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

Descartes lay in bed and watched a fly on the ceiling. How could he tell someone where it sits? Two numbers are enough. Since then geometry can be **calculated**.


**🤔 Think**

1. From $A$ to $B$: go right by $x_2-x_1$, then up by $y_2-y_1$. Pythagoras gives the distance.
2. A point $P$ on the way: when it has done $\frac25$ of the way, it has done $\frac25$ of the "right" and $\frac25$ of the "up".
3. $AP:PB=m:n$ means: $P$ has done the part $\frac m{m+n}$. So $x=x_1+\frac m{m+n}(x_2-x_1)$.
4. Tidy up: $\frac{mx_2+nx_1}{m+n}$: a mean with weights.
5. Outside the segment: go on over $B$: put $-n$.

**⭐ Result**

$$\boxed{AB=\sqrt{(x_2-x_1)^2+(y_2-y_1)^2}\qquad P=\left(\frac{mx_2+nx_1}{m+n},\ \frac{my_2+ny_1}{m+n}\right)}$$

Centroid of a triangle: the mean of the three corners.

**🔍 Test it**

$m=n$: $\frac{x_1+x_2}2$: the midpoint. $m=0$: $P=A$. Correct.

**⚠️ A common wrong idea**

Multiplying $m$ with $A$ because both come first. $m$ large means **near $B$**: so $m$ belongs to $B$.

</details>

### ✏️ Now you

![Now you: lesson 1](./assets/learn/l1-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 1](./assets/learn/l1-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Why is the centroid the mean of the corners?

*Answer:* It divides the median from $A$ to the midpoint $M$ in $2:1$: $\frac{2M+A}3$, and $2M=B+C$.

**Step 1 (easy).** $A(1,2)$, $B(6,-3)$. Find the point with $AP:PB=2:3$, and the length $AB$.

*Answer:* $\frac25$ of the way $(5,-5)$: $(2,-2)$: $P=\mathbf{(3,0)}$. $AB=\sqrt{50}=\mathbf{5\sqrt2}$.

**Step 2 (medium).** In which ratio does the $x$-axis divide the segment from $(2,-3)$ to $(5,6)$?

*Answer:* Height: from $-3$ to $0$, then from $0$ to $6$: $3:6=\mathbf{1:2}$. (The point is $(3,0)$.)

**Step 3 (hard).** Three corners of a parallelogram are $(1,2)$, $(4,3)$, $(6,7)$. Find **all** possible fourth corners.

*Answer:* Diagonals halve each other: the fourth is the sum of two minus the third.

$A+B-C=\mathbf{(-1,-2)}$, $A+C-B=\mathbf{(3,6)}$, $B+C-A=\mathbf{(9,8)}$. Three answers, because the order is not given.

</details>

🎯 **More of this kind:** [B1](./02-solved-numericals.md#b1--distance-and-midpoint) · [B2](./02-solved-numericals.md#b2--dividing-a-segment) · [B14](./02-solved-numericals.md#b14--centroid) · [P1](./03-practice.md#p1--distance) · [P2](./03-practice.md#p2--unknown-coordinate) · [P3](./03-practice.md#p3--external-division) · [P9](./03-practice.md#p9--third-corner) · [P12](./03-practice.md#p12--midpoint-given) · [M14](./02-solved-numericals.md#m14--parallelogram)

---

<a id="l2"></a>
## 2. Area from the coordinates

![2. Area from the coordinates](./assets/learn/l2.webp)

🎬 **Moving picture.** The top slides parallel to the base. The triangle looks different, but its area stays the same.

![Moving picture: shear](./assets/anim/shear.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

A field has three corner stones with known coordinates. You want its area, but no height is given and no right angle. Must you calculate one?


**🤔 Think**

1. Move the triangle, so that one corner is at $(0,0)$. The other two are $(a,b)$ and $(c,d)$. Moving changes no area.
2. The area is $\frac12|ad-bc|$: rectangle minus the corners gives exactly this.
3. In general use the differences to one corner.
4. If the area is $0$, the three points lie on **one line**.
5. Many corners: go round once and add $x_1y_2-x_2y_1$ for each side ("shoelace").

**⭐ Result**

$$\boxed{\text{area}=\tfrac12\bigl|x_1(y_2-y_3)+x_2(y_3-y_1)+x_3(y_1-y_2)\bigr|}$$

**🔍 Test it**

$(0,0)$, $(4,0)$, $(0,3)$: $\frac12|4\cdot3|=6$: half of base times height. Correct.

**⚠️ A common wrong idea**

Forgetting the $|\ |$ when the area is **given**. "Area $5$" means that the bracket is $+10$ **or** $-10$: usually two solutions.

</details>

### ✏️ Now you

![Now you: lesson 2](./assets/learn/l2-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 2](./assets/learn/l2-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** What does the sign without $|\ |$ tell you?

*Answer:* The direction: plus if you go round the corners anticlockwise, minus if clockwise.

**Step 1 (easy).** Find the area of $(1,1)$, $(4,2)$, $(2,5)$.

*Answer:* Differences to the first: $(3,1)$ and $(1,4)$: $\frac12|12-1|=\mathbf{5.5}$.

**Step 2 (medium).** For which $k$ are $(1,2)$, $(3,k)$, $(7,14)$ on one line?

*Answer:* Differences $(2,k-2)$, $(6,12)$: $24-6(k-2)=0$: $k=\mathbf6$.

**Step 3 (hard).** $A(0,0)$, $B(4,2)$. Find the points $C$ on the line $y=x+3$ for which the triangle has the area $6$.

*Answer:* $C=(x,x+3)$: $\frac12|4(x+3)-2x|=|x+6|=6$.

$x=0$: $\mathbf{(0,3)}$. $x=-12$: $\mathbf{(-12,-9)}$. One on each side of $AB$.

</details>

🎯 **More of this kind:** [B3](./02-solved-numericals.md#b3--area-of-a-triangle) · [B12](./02-solved-numericals.md#b12--on-one-line) · [P21](./03-practice.md#p21--collinear) · [P44](./03-practice.md#p44--area-by-coordinates) · [A14](./02-solved-numericals.md#a14--integer-coordinates)

---

<a id="l3"></a>
## 3. Slope: how steep?

![3. Slope: how steep?](./assets/learn/l3.webp)

🎬 **Moving picture.** The line turns. Near the vertical the slope grows without limit, then it comes back from below.

![Moving picture: slope](./assets/anim/slope.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

A road sign says $10\thinspace\%$: per $100$ m forward you go $10$ m up. One number describes the direction of the whole road, wherever you stand on it.


**🤔 Think**

1. Slope $m=\frac{\text{up}}{\text{right}}$. On a straight line every step gives the same number.
2. In the right triangle this is $\tan\theta$, with $\theta$ from the $x$-axis.
3. Parallel lines: the same direction, the same $m$.
4. Turn a line by $90^\circ$: "right $1$, up $m$" becomes "right $-m$, up $1$". The new slope is $-\frac1m$.
5. Vertical: "right" is $0$. There is **no** slope.

**⭐ Result**

$$\boxed{m=\frac{y_2-y_1}{x_2-x_1}=\tan\theta\qquad\text{parallel: }m_1=m_2\qquad\text{perpendicular: }m_1m_2=-1}$$

**🔍 Test it**

Slope $1$ is $45^\circ$, slope $-1$ is $135^\circ$. Difference $90^\circ$, product $-1$. Correct.

**⚠️ A common wrong idea**

"A horizontal line has no slope." It has the slope $0$. The **vertical** one has none.

</details>

### ✏️ Now you

![Now you: lesson 3](./assets/learn/l3-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 3](./assets/learn/l3-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Why does $m_1m_2=-1$ fail for the two axes?

*Answer:* They are perpendicular, but one of them is vertical and has no slope. The rule holds only if both slopes exist.

**Step 1 (easy).** Find the slope of the line through $(1,5)$ and $(4,-1)$, and that of a perpendicular line.

*Answer:* $\frac{-6}3=\mathbf{-2}$. $\mathbf{\frac12}$.

**Step 2 (medium).** Is the triangle $(1,2)$, $(4,8)$, $(8,6)$ right-angled? Where?

*Answer:* Slopes: $\frac63=2$, $\frac{-2}4=-\frac12$. Product $-1$: **right angle at $\mathbf{(4,8)}$**.

**Step 3 (hard).** $A(2,3)$, $B(8,1)$. Find the points $P$ on the $x$-axis for which the angle $APB$ is $90^\circ$.

*Answer:* $P=(p,0)$: $\frac3{2-p}\cdot\frac1{8-p}=-1$: $(2-p)(8-p)=-3$: $p^2-10p+19=0$.

$p=5\pm\sqrt6$: $\mathbf{(7.45,0)}$ and $\mathbf{(2.55,0)}$.

</details>

🎯 **More of this kind:** [B4](./02-solved-numericals.md#b4--slope) · [P4](./03-practice.md#p4--slope-from-the-equation) · [P5](./03-practice.md#p5--perpendicular-slope) · [P13](./03-practice.md#p13--angle-of-a-line) · [P14](./03-practice.md#p14--right-angle) · [P36](./03-practice.md#p36--matching-slopes)

---

<a id="l4"></a>
## 4. The equation is a test

![4. The equation is a test](./assets/learn/l4.webp)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

$2x+3y=12$. What **is** this? Not a task to solve for $x$. It is a gatekeeper: every point of the plane comes with its two numbers. Only those that fit may stay.


**🤔 Think**

1. Take one known point $(x_1,y_1)$ and the slope $m$. A point $(x,y)$ is on the line if the slope to it is $m$.
2. So $y-y_1=m(x-x_1)$. This **one** form is enough for everything.
3. Two points given: first the slope, then step 2.
4. The point on the $y$-axis $(0,c)$: $y=mx+c$.
5. Intercepts $a$ and $b$: $\frac xa+\frac yb=1$. Test: $(a,0)$ and $(0,b)$ fit.

**⭐ Result**

$$\boxed{y-y_1=m(x-x_1)\qquad y=mx+c\qquad\frac xa+\frac yb=1}$$

Vertical: $x=k$.

**🔍 Test it**

$\frac x6+\frac y4=1$: times $12$: $2x+3y=12$. $(6,0)$: $12=12$. Correct.

**⚠️ A common wrong idea**

Forgetting the special line. $y=mx+c$ misses the **vertical** ones. $\frac xa+\frac yb=1$ misses those through the **origin**.

</details>

### ✏️ Now you

![Now you: lesson 4](./assets/learn/l4-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 4](./assets/learn/l4-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** How do you find the slope of $ax+by+c=0$ without any formula?

*Answer:* Solve for $y$: $y=-\frac abx-\frac cb$. The number before $x$ is the slope.

**Step 1 (easy).** Find the line through $(2,-1)$ and $(5,5)$.

*Answer:* $m=2$: $y+1=2(x-2)$: $\mathbf{y=2x-5}$.

**Step 2 (medium).** A line through $(3,4)$ cuts off equal intercepts on both axes. Find **all** such lines.

*Answer:* $\frac xa+\frac ya=1$: $a=7$: $\mathbf{x+y=7}$.

And through the origin both intercepts are $0$: $\mathbf{y=\frac43x}$. Most people forget this one.

**Step 3 (hard).** A line through $(2,3)$ has the part between the axes halved by this point. Find it, and the triangle's area with the axes.

*Answer:* Ends $(a,0)$, $(0,b)$: midpoint $\left(\frac a2,\frac b2\right)=(2,3)$: $a=4$, $b=6$.

$\frac x4+\frac y6=1$: $\mathbf{3x+2y=12}$. Area $\frac12\cdot4\cdot6=\mathbf{12}$.

</details>

🎯 **More of this kind:** [B5](./02-solved-numericals.md#b5--point-and-slope) · [B6](./02-solved-numericals.md#b6--two-points) · [B7](./02-solved-numericals.md#b7--intercepts) · [B15](./02-solved-numericals.md#b15--lines-parallel-to-the-axes) · [M3](./02-solved-numericals.md#m3--equal-intercepts) · [P6](./03-practice.md#p6--from-intercepts) · [P7](./03-practice.md#p7--horizontal) · [P8](./03-practice.md#p8--is-it-on-the-line) · [P15](./03-practice.md#p15--through-the-origin) · [P17](./03-practice.md#p17--perpendicular-bisector)

---

<a id="l5"></a>
## 5. The angle between two lines

![5. The angle between two lines](./assets/learn/l5.webp)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

Two roads cross. One has the slope $2$, the other $\frac13$. How sharp is the corner? You cannot subtract slopes. But you can subtract **angles**.


**🤔 Think**

1. The lines make the angles $\theta_1$ and $\theta_2$ with the $x$-axis. Between them: $\theta_1-\theta_2$.
2. You know only the tangents. But there is a formula: $\tan(\theta_1-\theta_2)=\frac{\tan\theta_1-\tan\theta_2}{1+\tan\theta_1\tan\theta_2}$.
3. Put in $m_1,m_2$. The $|\ |$ picks the **acute** angle.
4. $1+m_1m_2=0$: the tangent does not exist: $90^\circ$. That is the rule of lesson 3 again.
5. Backwards: "a line at $45^\circ$ to this one" has **two** answers, left and right.

**⭐ Result**

$$\boxed{\tan\theta=\left|\frac{m_1-m_2}{1+m_1m_2}\right|}$$

**🔍 Test it**

$2$ and $\frac13$: $\frac{5/3}{5/3}=1$: $45^\circ$. ($63.4^\circ-18.4^\circ=45^\circ$.) Correct.

**⚠️ A common wrong idea**

Only one solution found, and stopped. If the equation gives only one $m$, the other line is **vertical**.

</details>

### ✏️ Now you

![Now you: lesson 5](./assets/learn/l5-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 5](./assets/learn/l5-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** One line is vertical, the other has the slope $\sqrt3$. The angle?

*Answer:* Do not use the formula. Take the angles: $90^\circ-60^\circ=30^\circ$.

**Step 1 (easy).** Find the angle between $y=3x+1$ and $x+2y=4$.

*Answer:* $m=3$ and $-\frac12$: $\left|\frac{3.5}{1-1.5}\right|=7$: $\arctan7=\mathbf{81.9^\circ}$.

**Step 2 (medium).** Find the lines through $(1,1)$ that make $45^\circ$ with $y=2x$.

*Answer:* $\left|\frac{m-2}{1+2m}\right|=1$: $m-2=1+2m$: $m=-3$. $m-2=-1-2m$: $m=\frac13$.

$\mathbf{3x+y=4}$ and $\mathbf{x-3y+2=0}$. They are perpendicular, as they must be.

**Step 3 (hard).** Find the lines through the origin that make $60^\circ$ with $x+\sqrt3y=1$.

*Answer:* Slope $-\frac1{\sqrt3}$: angle $150^\circ$. $150^\circ-60^\circ=90^\circ$ and $150^\circ+60^\circ=210^\circ$, like $30^\circ$.

$\mathbf{x=0}$ and $\mathbf{y=\frac x{\sqrt3}}$. The formula alone would have shown only the second.

</details>

🎯 **More of this kind:** [M1](./02-solved-numericals.md#m1--angle-between-lines) · [P16](./03-practice.md#p16--angle-of-45-degrees)

---

<a id="l6"></a>
## 6. Walking along the line

![6. Walking along the line](./assets/learn/l6.webp)

🎬 **Moving picture.** From the point (1, 2) in the direction 3 : 4. After 5 steps you are at (4, 6).

![Moving picture: walk](./assets/anim/walk.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

"Find the points on the line that are $5$ away from $P$." You can put a circle on it and solve a quadratic equation. Or you can simply **walk** $5$ steps.


**🤔 Think**

1. The direction $\theta$. One step along the line: right $\cos\theta$, up $\sin\theta$.
2. After $r$ steps: $(x_1+r\cos\theta,\ y_1+r\sin\theta)$.
3. $r$ is the real distance, with sign: minus means backwards.
4. From the slope: $\tan\theta=\frac43$: triangle $3,4,5$: $\cos\theta=\frac35$, $\sin\theta=\frac45$.
5. "How far to the other line, **along** this direction?" Put the walking point into its equation and solve for $r$.

**⭐ Result**

$$\boxed{x=x_1+r\cos\theta\qquad y=y_1+r\sin\theta}$$

**🔍 Test it**

Distance from the start: $\sqrt{r^2\cos^2\theta+r^2\sin^2\theta}=|r|$. Correct.

**⚠️ A common wrong idea**

Walking $r$ to the right and $rm$ up. Then the way is $r\sqrt{1+m^2}$, too long. The step must have the length $1$.

</details>

### ✏️ Now you

![Now you: lesson 6](./assets/learn/l6-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 6](./assets/learn/l6-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** What do you get for $r=5$ and $r=-5$?

*Answer:* The two points on the line at the distance $5$: one forward, one backward.

**Step 1 (easy).** Find the points on the line through $(1,2)$ with slope $\frac43$, $5$ away from it.

*Answer:* $(1\pm3,\ 2\pm4)$: $\mathbf{(4,6)}$ and $\mathbf{(-2,-2)}$.

**Step 2 (medium).** How far is $(2,3)$ from the line $x+y=11$, measured in the direction with slope $\frac34$?

*Answer:* $\left(2+\frac45r,\ 3+\frac35r\right)$: $5+\frac75r=11$: $r=\mathbf{\frac{30}7}$.

**Step 3 (hard).** In which directions through $(1,2)$ is the way to the line $x+y=4$ exactly $\frac{\sqrt6}3$ long?

*Answer:* $3+r(\cos\theta+\sin\theta)=4$: $\cos\theta+\sin\theta=\frac1r=\frac3{\sqrt6}=\frac{\sqrt6}2$.

$\sqrt2\cos(\theta-45^\circ)=\frac{\sqrt6}2$: $\cos=\frac{\sqrt3}2$: $\theta=45^\circ\pm30^\circ$: $\mathbf{15^\circ}$ and $\mathbf{75^\circ}$.

</details>

🎯 **More of this kind:** [M13](./02-solved-numericals.md#m13--points-on-a-line-at-a-distance) · [P11](./03-practice.md#p11--normal-form) · [A11](./02-solved-numericals.md#a11--fixed-distance)

---

<a id="l7"></a>
## 7. The arrow (a, b)

![7. The arrow (a, b)](./assets/learn/l7.webp)

🎬 **Moving picture.** The line 3x + 4y = k moves along the arrow (3, 4). Each step of length 1 raises the value by 5.

![Moving picture: normal](./assets/anim/normal.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

In $3x+4y=10$ the numbers $3$ and $4$ look like nothing special. But draw the arrow $(3,4)$: it stands exactly **perpendicular** on the line. The line shows you its own normal.


**🤔 Think**

1. $3x+4y$ is a number for each point of the plane, like a height on a map. The line is one contour.
2. Along the line it stays the same. Along $(3,4)$ it grows fastest.
3. One step of length $1$ along the arrow: $\left(\frac35,\frac45\right)$. The value grows by $3\cdot\frac35+4\cdot\frac45=5=\sqrt{3^2+4^2}$.
4. So: the value of a point minus the value of the line, divided by $5$: that is the **distance**.
5. The sign tells the **side**.

**⭐ Result**

$$\boxed{d=\frac{|ax_1+by_1+c|}{\sqrt{a^2+b^2}}\qquad\text{parallels: }\frac{|c_1-c_2|}{\sqrt{a^2+b^2}}}$$

Parallel: $ax+by+k=0$. Perpendicular: $bx-ay+k=0$.

**🔍 Test it**

Origin and $3x+4y-10=0$: $\frac{10}5=2$. Walk $2$ along the arrow: $(1.2,1.6)$: $3.6+6.4=10$. Correct.

**⚠️ A common wrong idea**

Parallels $3x+4y=5$ and $6x+8y=30$ with $30-5$. First make the coefficients **equal**: $3x+4y=15$. Then $\frac{10}5=2$.

</details>

### ✏️ Now you

![Now you: lesson 7](./assets/learn/l7-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 7](./assets/learn/l7-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** How do you see whether two points are on the same side of a line?

*Answer:* Put both into $ax+by+c$. Equal signs: same side.

**Step 1 (easy).** Find the distance of $(2,-1)$ from $5x-12y+4=0$.

*Answer:* $\frac{|10+12+4|}{13}=\mathbf2$.

**Step 2 (medium).** Find the lines parallel to $3x-4y+7=0$ at the distance $2$ from it.

*Answer:* $\frac{|k-7|}5=2$: $k=17$ or $-3$: $\mathbf{3x-4y+17=0}$, $\mathbf{3x-4y-3=0}$.

**Step 3 (hard).** Two sides of a square lie on $5x-12y-65=0$ and $5x-12y+26=0$. Find its area.

*Answer:* Side $\frac{|26+65|}{13}=7$. Area $\mathbf{49}$.

</details>

🎯 **More of this kind:** [B8](./02-solved-numericals.md#b8--parallel-line) · [B9](./02-solved-numericals.md#b9--perpendicular-line) · [B10](./02-solved-numericals.md#b10--distance-from-a-point) · [B11](./02-solved-numericals.md#b11--parallel-lines) · [M11](./02-solved-numericals.md#m11--same-side) · [P10](./03-practice.md#p10--distance-from-the-origin) · [P25](./03-practice.md#p25--parallels-at-a-distance) · [P26](./03-practice.md#p26--rectangle) · [P43](./03-practice.md#p43--greatest-distance) · [A15](./02-solved-numericals.md#a15--square-from-the-origin)

---

<a id="l8"></a>
## 8. Foot and mirror image

![8. Foot and mirror image](./assets/learn/l8.webp)

🎬 **Moving picture.** P moves on the line. The way A–P–B is as long as A′–P–B. It is shortest when A′, P and B are in a straight line.

![Moving picture: mirror](./assets/anim/mirror.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

You stand in front of a mirror. Your image is as far behind the glass as you are in front. To find it: walk to the mirror, and the same way once more.


**🤔 Think**

1. The shortest way to the line is along the arrow $(a,b)$.
2. From $(x_1,y_1)$ go $t$ arrows: the value $ax+by+c$ changes by $t(a^2+b^2)$.
3. It must become $0$: $t=-\frac{ax_1+by_1+c}{a^2+b^2}$. That is the **foot**.
4. Go $2t$: the **image**.
5. Shortest way $A$ → line → $B$ on the same side: replace $A$ by its image. Then the way is a straight line.

**⭐ Result**

$$\boxed{\frac{x-x_1}a=\frac{y-y_1}b=-k\thinspace\frac{ax_1+by_1+c}{a^2+b^2}\qquad\text{foot }k=1,\ \text{image }k=2}$$

**🔍 Test it**

Image of $(3,1)$ in $y=x$ ($x-y=0$): $t=-\frac22=-1$, twice: $-2$: $(3-2,\ 1+2)=(1,3)$. Coordinates exchanged. Correct.

**⚠️ A common wrong idea**

Reflecting when $A$ and $B$ are already on **different** sides. Then the straight line $AB$ is the shortest way. First check the signs.

</details>

### ✏️ Now you

![Now you: lesson 8](./assets/learn/l8-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 8](./assets/learn/l8-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Why is no other point $P$ better than the one on $A'B$?

*Answer:* $AP=A'P$. So the way is $A'P+PB$, and a bent way from $A'$ to $B$ is longer than the straight one.

**Step 1 (easy).** Find the foot of the perpendicular from $(3,5)$ to $x+2y=3$, and the image.

*Answer:* $t=-\frac{3+10-3}5=-2$: foot $(3-2,\ 5-4)=\mathbf{(1,1)}$. Image $\mathbf{(-1,-3)}$.

**Step 2 (medium).** $A(1,2)$, $B(5,4)$, $P$ on the $x$-axis. Find the least $AP+PB$ and the point.

*Answer:* $A'(1,-2)$: $A'B=\sqrt{16+36}=\mathbf{2\sqrt{13}}$.

Slope $\frac64$: from $(1,-2)$ up $2$ means right $\frac43$: $P=\mathbf{\left(\frac73,0\right)}$.

**Step 3 (hard).** A ray from $(1,3)$ hits the line $x+y=1$ and then passes $(4,2)$. Where does it hit?

*Answer:* Same side ($3$ and $5$ are positive). Image of $(1,3)$: $t=-\frac32$, twice $-3$: $(-2,0)$.

Line to $(4,2)$: $y=\frac{x+2}3$. With $x+y=1$: $4x+2=3$: $\mathbf{\left(\frac14,\frac34\right)}$.

</details>

🎯 **More of this kind:** [M2](./02-solved-numericals.md#m2--foot-of-the-perpendicular) · [P18](./03-practice.md#p18--image-in-a-line) · [P19](./03-practice.md#p19--image-again) · [P32](./03-practice.md#p32--reflected-ray) · [P33](./03-practice.md#p33--shortest-path) · [A1](./02-solved-numericals.md#a1--shortest-way-with-a-mirror) · [A10](./02-solved-numericals.md#a10--greatest-difference)

---

<a id="l9"></a>
## 9. All lines through one point

![9. All lines through one point](./assets/learn/l9.webp)

🎬 **Moving picture.** λ changes, the line turns round the fixed point (2, 1). Every λ gives one line of the bundle.

![Moving picture: family](./assets/anim/family.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

$(2x+y-5)+k(x-y-1)=0$. For each $k$ another line. You try $k=0$, $1$, $5$, … and all of them go through the same point. Magic?


**🤔 Think**

1. Let $L_1=0$ and $L_2=0$ meet in $S$. At $S$ **both** are $0$.
2. So $L_1+\lambda L_2=0+\lambda\cdot0=0$: $S$ fits, for every $\lambda$.
3. And it is a line, because everything stays linear. So: a line through $S$.
4. One more condition (a point, a slope) fixes $\lambda$. You never need the coordinates of $S$.
5. Backwards: a parameter $k$ in the equation? Collect: (without $k$) $+\ k\cdot$(rest). Both brackets $0$: the fixed point.

**⭐ Result**

$$\boxed{L_1+\lambda L_2=0:\ \text{all lines through the meeting point (except }L_2)}$$

Three lines are **concurrent** if the meeting point of two lies on the third.

**🔍 Test it**

Above: $2x+y=5$, $x-y=1$: $(2,1)$. $k=5$: $7x-4y-10=0$: $14-4-10=0$. Correct.

**⚠️ A common wrong idea**

"$a,b,c$ are unknown, so I can say nothing about $ax+by+c=0$." If $a+b+c=0$, it always passes $(1,1)$. A condition between $a,b,c$ is a fixed point.

</details>

### ✏️ Now you

![Now you: lesson 9](./assets/learn/l9-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 9](./assets/learn/l9-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Why can the line $L_2$ itself not be written as $L_1+\lambda L_2=0$?

*Answer:* $L_1$ would have to disappear. This happens only for "infinite" $\lambda$.

**Step 1 (easy).** Through which point do all lines $(k+1)x+(k-1)y=2k$ pass?

*Answer:* $(x-y)+k(x+y-2)=0$: $x=y$, $x+y=2$: $\mathbf{(1,1)}$.

**Step 2 (medium).** Find the line through the meeting point of $x+2y=5$ and $3x-y=1$ that also passes the origin.

*Answer:* $(x+2y-5)+\lambda(3x-y-1)=0$ with $(0,0)$: $\lambda=-5$: $-14x+7y=0$: $\mathbf{y=2x}$.

**Step 3 (hard).** $3a+2b+c=0$. Which line $ax+by+c=0$ is farthest from the origin?

*Answer:* Fixed point: $x=3$, $y=2$. The distance is at most $\sqrt{13}$, when the line is perpendicular to the way from the origin.

Normal $(3,2)$: $\mathbf{3x+2y=13}$.

</details>

🎯 **More of this kind:** [B13](./02-solved-numericals.md#b13--intersection) · [M5](./02-solved-numericals.md#m5--family-of-lines) · [M6](./02-solved-numericals.md#m6--concurrent-lines) · [P22](./03-practice.md#p22--family-with-a-point) · [P23](./03-practice.md#p23--family-perpendicular) · [P31](./03-practice.md#p31--fixed-point) · [P34](./03-practice.md#p34--three-lines) · [A3](./02-solved-numericals.md#a3--always-through-one-point)

---

<a id="l10"></a>
## 10. The centres of a triangle

![10. The centres of a triangle](./assets/learn/l10.webp)

🎬 **Moving picture.** One corner wanders. The orthocentre H, the centroid G and the circumcentre O always stay on one line, with HG = 2 · GO.

![Moving picture: centres](./assets/anim/centres.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

A triangle has no single middle. It has four! The point on which it balances, the point equally far from the corners, the one equally far from the sides, and the crossing of the heights.


**🤔 Think**

1. **Centroid** $G$: medians. The mean of the corners.
2. **Circumcentre** $O$: equally far from the corners. So it lies on the perpendicular bisectors. Set $OA^2=OB^2=OC^2$: the squares cancel, two easy equations.
3. **Orthocentre** $H$: write two altitudes (point and perpendicular slope), intersect.
4. **Incentre** $I$: equally far from the sides. Mean with the side lengths as weights.
5. $H$, $G$, $O$ lie on one line, $HG=2\thinspace GO$. Two known, the third is free.

**⭐ Result**

$$\boxed{G=\frac{A+B+C}3\qquad I=\frac{aA+bB+cC}{a+b+c}\qquad H=3G-2O}$$

($a$ is the side **opposite** $A$.) Right triangle: $H$ = right corner, $O$ = middle of the hypotenuse.

**🔍 Test it**

$(0,0),(6,0),(0,8)$: $H=(0,0)$, $O=(3,4)$, $G=\left(2,\frac83\right)$: $3G-2O=(0,0)$. Correct.

**⚠️ A common wrong idea**

"All centres lie inside." $H$ and $O$ are **outside** if the triangle is obtuse.

</details>

### ✏️ Now you

![Now you: lesson 10](./assets/learn/l10-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 10](./assets/learn/l10-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Which centre is the fire station that has the same way to three villages?

*Answer:* The circumcentre $O$.

**Step 1 (easy).** Find $G$ and $I$ of $(0,0)$, $(3,0)$, $(0,4)$.

*Answer:* $G=\mathbf{\left(1,\frac43\right)}$. $r=\frac{3+4-5}2=1$: $I=\mathbf{(1,1)}$.

**Step 2 (medium).** Find the orthocentre of $A(1,1)$, $B(5,3)$, $C(2,7)$.

*Answer:* $BC$ has slope $-\frac43$: altitude from $A$: $y-1=\frac34(x-1)$. $AC$ has slope $6$: from $B$: $y-3=-\frac16(x-5)$.

$\frac34x+\frac14=-\frac16x+\frac{23}6$: $x=\frac{43}{11}$, $y=\frac{35}{11}$: $\mathbf{\left(\frac{43}{11},\frac{35}{11}\right)}$.

**Step 3 (hard).** $A(3,4)$, $B(-4,3)$, $C(5,0)$. Find $O$ and $H$ without any line.

*Answer:* All three have the distance $5$ from the origin: $O=\mathbf{(0,0)}$.

$H=3G-2O=A+B+C=\mathbf{(4,7)}$.

</details>

🎯 **More of this kind:** [M7](./02-solved-numericals.md#m7--median-altitude) · [M8](./02-solved-numericals.md#m8--orthocentre) · [M9](./02-solved-numericals.md#m9--circumcentre) · [P28](./03-practice.md#p28--incentre) · [P42](./03-practice.md#p42--euler-line) · [A7](./02-solved-numericals.md#a7--matching-centres) · [A8](./02-solved-numericals.md#a8--triangle-from-two-altitudes)

---

<a id="l11"></a>
## 11. Exactly in the middle: bisectors

![11. Exactly in the middle: bisectors](./assets/learn/l11.webp)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

You walk between two walls that meet in a corner, and you want to stay equally far from both. There is one way through the narrow angle, and one through the wide angle.


**🤔 Think**

1. "Equally far": $\frac{|a_1x+b_1y+c_1|}{\sqrt{a_1^2+b_1^2}}=\frac{|a_2x+b_2y+c_2|}{\sqrt{a_2^2+b_2^2}}$.
2. Without the $|\ |$ you get $\pm$: two lines.
3. They are perpendicular, because the two angles together make $180^\circ$.
4. Which one is which? Make both $c$ **positive**. Then the origin has two positive values. So the $+$ line goes through the angle where the origin is.
5. Acute or obtuse? Take the angle between one line and the bisector: under $45^\circ$ means acute.

**⭐ Result**

$$\boxed{\frac{a_1x+b_1y+c_1}{\sqrt{a_1^2+b_1^2}}=\pm\frac{a_2x+b_2y+c_2}{\sqrt{a_2^2+b_2^2}}}$$

**🔍 Test it**

The axes $x=0$ and $y=0$: $x=\pm y$. Correct.

**⚠️ A common wrong idea**

Forgetting the roots. $3x+4y=0$ and $5x+12y=0$: the bisector is **not** $3x+4y=5x+12y$. First divide by $5$ and $13$.

</details>

### ✏️ Now you

![Now you: lesson 11](./assets/learn/l11-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 11](./assets/learn/l11-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Why does the incentre have the same distance from all three sides?

*Answer:* It lies on the bisector at $A$ (same distance from $AB$ and $AC$) and on the one at $B$ (same from $AB$ and $BC$).

**Step 1 (easy).** Find the bisectors of $3x+4y=2$ and $4x+3y=5$.

*Answer:* Both roots are $5$. $3x+4y-2=\pm(4x+3y-5)$: $\mathbf{x-y=3}$ and $\mathbf{x+y=1}$.

**Step 2 (medium).** Find the bisector of $3x-4y+7=0$ and $12x+5y-2=0$ for the angle that contains the origin.

*Answer:* $c$ positive: $3x-4y+7$, $-12x-5y+2$. Then $+$: $13(3x-4y+7)=5(-12x-5y+2)$: $\mathbf{99x-27y+81=0}$, that is $\mathbf{11x-3y+9=0}$.

**Step 3 (hard).** Is this the bisector of the acute or the obtuse angle?

*Answer:* $m=\frac{11}3$ against $\frac34$: $\left|\frac{\frac{11}3-\frac34}{1+\frac{11}4}\right|=\frac{35/12}{15/4}=\frac79\lt1$.

Under $45^\circ$: the **acute** angle.

</details>

🎯 **More of this kind:** [M10](./02-solved-numericals.md#m10--bisectors) · [A6](./02-solved-numericals.md#a6--which-bisector)

---

<a id="l12"></a>
## 12. Two lines in one equation

![12. Two lines in one equation](./assets/learn/l12.webp)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

$6x^2-5xy+y^2=0$. Quadratic, so a curve? Factorise: $(2x-y)(3x-y)=0$. A product is $0$ if one factor is. So it is simply **two lines**.


**🤔 Think**

1. Lines $y=m_1x$ and $y=m_2x$ together: $(y-m_1x)(y-m_2x)=0$.
2. So the other way: divide $ax^2+2hxy+by^2=0$ by $x^2$ and put $m=\frac yx$: $bm^2+2hm+a=0$.
3. A quadratic for the slopes! Sum $-\frac{2h}b$, product $\frac ab$.
4. Perpendicular: product $-1$: $a+b=0$. The same line twice: $h^2=ab$.
5. The angle: $|m_1-m_2|$ comes from sum and product.

**⭐ Result**

$$\boxed{m_1+m_2=-\frac{2h}b\qquad m_1m_2=\frac ab\qquad\tan\theta=\left|\frac{2\sqrt{h^2-ab}}{a+b}\right|}$$

**🔍 Test it**

$6x^2-5xy+y^2$: slopes $2$ and $3$: sum $5=-\frac{-5}1$, product $6=\frac61$. Correct.

**⚠️ A common wrong idea**

Taking the whole middle number as $h$. The middle is $2h$: here $h=-\frac52$.

</details>

### ✏️ Now you

![Now you: lesson 12](./assets/learn/l12-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 12](./assets/learn/l12-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Why does every such equation, with only terms of degree $2$, go through the origin?

*Answer:* $(0,0)$ fits. And if $(x,y)$ fits, then $(2x,2y)$ fits, too: so it consists of whole lines through the origin.

**Step 1 (easy).** Which lines are $x^2-xy-6y^2=0$?

*Answer:* $(x-3y)(x+2y)=0$: $\mathbf{x=3y}$ and $\mathbf{x=-2y}$.

**Step 2 (medium).** Find the angle between the lines $2x^2-7xy+3y^2=0$.

*Answer:* $h=-\frac72$: $\frac{2\sqrt{\frac{49}4-6}}5=\frac{2\cdot2.5}5=1$: $\mathbf{45^\circ}$.

**Step 3 (hard).** The line $x+y=1$ cuts $x^2+y^2=k$ in $P$ and $Q$, and $OP\perp OQ$. Find $k$.

*Answer:* Make it homogeneous: $x^2+y^2=k(x+y)^2$. This is the pair $OP$, $OQ$.

$(1-k)x^2-2kxy+(1-k)y^2=0$. Perpendicular: $2(1-k)=0$: $k=\mathbf1$.

</details>

🎯 **More of this kind:** [P37](./03-practice.md#p37--pair-of-lines-angle) · [P38](./03-practice.md#p38--pair-of-lines-equal) · [P39](./03-practice.md#p39--two-parallel-lines) · [A5](./02-solved-numericals.md#a5--pair-of-lines) · [A9](./02-solved-numericals.md#a9--joint-equation)

---

<a id="l13"></a>
## 13. The path of a moving point

![13. The path of a moving point](./assets/learn/l13.webp)

🎬 **Moving picture.** A ladder slides down the wall. Its middle draws a quarter of a circle.

![Moving picture: ladder](./assets/anim/ladder.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

A ladder leans on a wall and slides down. On its middle sits a cat. Which path does the cat fly: straight, bent inwards, bent outwards? Most people guess wrong.


**🤔 Think**

1. Give the moving point a **name**: $(h,k)$.
2. Write what always holds. Ladder of length $6$, ends $(p,0)$ and $(0,q)$: $p^2+q^2=36$.
3. Connect: middle $h=\frac p2$, $k=\frac q2$: $p=2h$, $q=2k$.
4. Throw out $p$ and $q$: $4h^2+4k^2=36$.
5. Write $x,y$: $x^2+y^2=9$: a circle.

**⭐ Result**

$$\boxed{\text{name }(h,k)\to\text{condition}\to\text{remove the helpers}\to(x,y)}$$

Moving the origin to $(h,k)$: $x=X+h$, $y=Y+k$.

**🔍 Test it**

Ladder upright: middle $(0,3)$. Lying: $(3,0)$. Both on the circle. Correct.

**⚠️ A common wrong idea**

Giving the whole circle as answer. The ladder is only in the first quadrant: a **quarter**. Check which part is reached.

</details>

### ✏️ Now you

![Now you: lesson 13](./assets/learn/l13-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 13](./assets/learn/l13-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Why does the middle stay $3$ away from the corner?

*Answer:* In a right triangle the middle of the hypotenuse is equally far from all three corners: half of $6$.

**Step 1 (easy).** Which points are equally far from $(1,2)$ and $(5,4)$?

*Answer:* $(x-1)^2+(y-2)^2=(x-5)^2+(y-4)^2$: $8x+4y=36$: $\mathbf{2x+y=9}$.

**Step 2 (medium).** A line through $(2,3)$ cuts the axes in $A$ and $B$. Find the path of the corner $R$ of the rectangle $OARB$.

*Answer:* $R(h,k)$: $A(h,0)$, $B(0,k)$: $\frac xh+\frac yk=1$ with $(2,3)$: $\frac2h+\frac3k=1$: $\mathbf{\frac2x+\frac3y=1}$.

**Step 3 (hard).** $A(-2,0)$, $B(2,0)$. Find the path of $P$ if (a) $PA^2+PB^2=26$, (b) $PA=3PB$.

*Answer:* (a) $2x^2+2y^2+8=26$: $\mathbf{x^2+y^2=9}$.

(b) $(x+2)^2+y^2=9(x-2)^2+9y^2$: $8x^2-40x+8y^2+32=0$: $\mathbf{x^2+y^2-5x+4=0}$: a circle, too.

</details>

🎯 **More of this kind:** [M12](./02-solved-numericals.md#m12--locus) · [M15](./02-solved-numericals.md#m15--shifted-origin) · [P20](./03-practice.md#p20--equal-distance) · [P29](./03-practice.md#p29--shifting) · [P40](./03-practice.md#p40--moving-ladder) · [P41](./03-practice.md#p41--moving-point) · [A12](./02-solved-numericals.md#a12--sum-of-the-squares-of-distances) · [A13](./02-solved-numericals.md#a13--rotated-line)

---

<a id="l14"></a>
## 14. Which tool? Least and greatest

![14. Which tool? Least and greatest](./assets/learn/l14.webp)

🎬 **Moving picture.** A line turns round the point (3, 4). The triangle with the axes is smallest when the point is exactly in the middle.

![Moving picture: least](./assets/anim/least.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

Through $(3,4)$ you may draw any line. It cuts off a triangle from the corner of the axes. Steep: a tall one. Flat: a long one. Somewhere in between it is smallest. Where?


**🤔 Think**

1. $\frac xa+\frac yb=1$ with $(3,4)$: $\frac3a+\frac4b=1$. Wanted: small $\frac12ab$.
2. For two positive numbers: $\frac3a+\frac4b\ge2\sqrt{\frac{12}{ab}}$.
3. So $1\ge2\sqrt{\frac{12}{ab}}$: $ab\ge48$: area at least $24$.
4. Equal when $\frac3a=\frac4b=\frac12$: $a=6$, $b=8$: the point is the **middle**.

**⭐ Result**


| You read | Take |
|---|---|
| slope, parallel, perpendicular | lesson 3, 7 |
| distance to a line, side | the arrow $(a,b)$ |
| distance **along** a line | walking |
| shortest way over a line | mirror image |
| parameter in the equation | fixed point |
| moving point | $(h,k)$ |

$$\boxed{\text{draw}\to\text{name the unknown}\to\text{one condition per unknown}}$$

**🔍 Test it**

$a=7$: $\frac4b=\frac47$: $b=7$: area $24.5$, larger. Correct.

**⚠️ A common wrong idea**

Starting to calculate without a drawing. Half of the lost points in this chapter are a forgotten second line or a wrong side.

</details>

### ✏️ Now you

![Now you: lesson 14](./assets/learn/l14-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 14](./assets/learn/l14-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Two of the unknown lines are asked, you found one. Where is the second one most often hidden?

*Answer:* It is vertical, passes the origin, or lies on the other side.

**Step 1 (easy).** The line $3x+ky=12$ makes a triangle of area $8$ with the axes. Find $k$.

*Answer:* Intercepts $4$ and $\frac{12}k$: $\frac12\cdot4\cdot\frac{12}{|k|}=8$: $k=\mathbf{\pm3}$.

**Step 2 (medium).** For which $k$ do $x+y=3$, $x-y=1$ and $kx+y=5$ make **no** triangle?

*Answer:* Concurrent in $(2,1)$: $2k+1=5$: $k=\mathbf2$. Parallel to the first: $k=\mathbf1$. To the second: $k=\mathbf{-1}$.

**Step 3 (hard).** A line through $(3,4)$ cuts the positive axes in $A$, $B$. Find the least $OA+OB$.

*Answer:* $a+b=(a+b)\left(\frac3a+\frac4b\right)=7+\frac{3b}a+\frac{4a}b\ge7+2\sqrt{12}$.

Least $\mathbf{7+4\sqrt3}\approx13.9$. (Another line than for the area.)

</details>

🎯 **More of this kind:** [M4](./02-solved-numericals.md#m4--triangle-with-the-axes) · [P24](./03-practice.md#p24--area-with-the-axes) · [P27](./03-practice.md#p27--intercept-halved) · [P30](./03-practice.md#p30--line-cuts-a-segment) · [P35](./03-practice.md#p35--which-are-true) · [P45](./03-practice.md#p45--three-stars) · [A2](./02-solved-numericals.md#a2--least-area) · [A4](./02-solved-numericals.md#a4--statements-about-four-lines)

---

**Next:** [Concepts for revision →](./01-concepts.md) · [Solved Numericals →](./02-solved-numericals.md)
