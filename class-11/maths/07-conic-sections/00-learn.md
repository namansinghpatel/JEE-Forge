# Conic Sections — Learn It Step by Step

> **Start here if the chapter is new for you.** From "slice a cone" to tangents, mirrors and comets.
> You need only: distance of two points, distance of a point from a line, and completing the square.
> Already know it? Use [Concepts](./01-concepts.md) for revision.

> 🖨️ **Print it in colour:** [learn.pdf](./assets/learn.pdf)

## 📑 Lessons

1. [One number makes all the curves](#l1) 🎬
2. [The circle: Pythagoras, always](#l2)
3. [Circle and line: only d counts](#l3) 🎬
4. [Two circles](#l4) 🎬
5. [The parabola: equally far](#l5) 🎬
6. [Tangent and normal of the parabola](#l6)
7. [The ellipse: a string and two pins](#l7) 🎬
8. [The ellipse is a pressed circle](#l8) 🎬
9. [The hyperbola: a constant difference](#l9) 🎬
10. [Tangents of the hyperbola, and xy = c²](#l10) 🎬
11. [One recipe for all: T and S₁](#l11)
12. [Families of circles](#l12) 🎬
13. [Mirrors and chords through the focus](#l13) 🎬
14. [Which conic, which tool?](#l14)

**How to use it:** one or two lessons a day. Guess before you read on. Solve the three steps on paper, then open the answers.

![The road of this chapter](./assets/learn/l0.webp)

---

<a id="l1"></a>
## 1. One number makes all the curves

![1. One number makes all the curves](./assets/learn/l1.webp)

🎬 **Moving picture.** The number e grows. The ellipse becomes longer, at e = 1 it opens to a parabola, then a hyperbola.

![Moving picture: family](./assets/anim/family.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

Shine a torch on a wall. Straight: a circle. Tilt it: an ellipse, longer and longer. A little more and the light runs away to infinity. It is always the same cone of light, only cut differently.


**🤔 Think**

1. Take a fixed point $S$ (**focus**) and a fixed line (**directrix**).
2. A point $P$ moves with one rule: distance to $S$ is $e$ times the distance to the line.
3. $e\lt1$: it must stay near $S$: closed: **ellipse**.
4. $e=1$: equally far: it can just run away: **parabola**.
5. $e\gt1$: it can also exist on the other side of the line: two branches: **hyperbola**.
6. Square the rule: only $x^2$, $y^2$ (and $xy$) appear. So: equations of degree $2$.

**⭐ Result**

$$\boxed{PS=e\cdot PM}$$

| Squares in the equation (no $xy$) | Curve |
|---|---|
| equal numbers | circle |
| same sign, different numbers | ellipse |
| only one square | parabola |
| different signs | hyperbola |

**🔍 Test it**

$S=(1,0)$, line $x=-1$, $e=1$: $(x-1)^2+y^2=(x+1)^2$: $y^2=4x$: one square. Correct.

**⚠️ A common wrong idea**

"A parabola is one half of a hyperbola." A hyperbola becomes nearly **straight** far out (it has asymptotes), a parabola never does.

</details>

### ✏️ Now you

![Now you: lesson 1](./assets/learn/l1-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 1](./assets/learn/l1-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Why does a circle not fit the rule with a directrix?

*Answer:* It is the limit $e\to0$: the line moves away to infinity. One describes it more simply: same distance from the centre.

**Step 1 (easy).** Name the curves: $x^2+y^2=4x$; $4x^2+y^2=8$; $x^2=6y+1$; $x^2-3y^2=5$.

*Answer:* **Circle, ellipse, parabola, hyperbola**.

**Step 2 (medium).** Focus $(2,0)$, directrix $x=8$, $e=\frac12$. Find the equation and name the curve.

*Answer:* $4[(x-2)^2+y^2]=(x-8)^2$: $3x^2+4y^2=48$: $\mathbf{\frac{x^2}{16}+\frac{y^2}{12}=1}$: **ellipse**.

**Step 3 (hard).** For which $k$ is $\frac{x^2}{9-k}+\frac{y^2}{k-4}=1$ an ellipse, a circle, a hyperbola?

*Answer:* Both positive: $4\lt k\lt9$. Equal: $9-k=k-4$: $k=6.5$: **circle**. So ellipse: $\mathbf{4\lt k\lt9,\ k\ne6.5}$.

Different signs: $\mathbf{k\lt4}$ or $\mathbf{k\gt9}$: **hyperbola**.

</details>

🎯 **More of this kind:** [B10](./02-solved-numericals.md#b10--which-conic) · [P34](./03-practice.md#p34--which-are-true) · [P35](./03-practice.md#p35--matching-foci) · [A9](./02-solved-numericals.md#a9--matching-equations)

---

<a id="l2"></a>
## 2. The circle: Pythagoras, always

![2. The circle: Pythagoras, always](./assets/learn/l2.webp)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

A goat on a rope of $5$ m, tied to a post at $(3,2)$. Which points can it just reach? All points with one distance. That is already the whole equation.


**🤔 Think**

1. Distance from the centre $(h,k)$ is $r$: $(x-h)^2+(y-k)^2=r^2$.
2. Multiplied out: $x^2+y^2+2gx+2fy+c=0$ with $g=-h$, $f=-k$.
3. Back: complete the squares: centre $(-g,-f)$, $r^2=g^2+f^2-c$.
4. Three unknowns: three conditions fix a circle.
5. Diameter $AB$: from every point of the circle you see it at $90^\circ$. Slopes: product $-1$: gives the diameter form.

**⭐ Result**

$$\boxed{(x-h)^2+(y-k)^2=r^2\qquad\text{centre }(-g,-f),\ r=\sqrt{g^2+f^2-c}}$$

Diameter $AB$: $(x-x_1)(x-x_2)+(y-y_1)(y-y_2)=0$

**🔍 Test it**

Goat: $(x-3)^2+(y-2)^2=25$. $(6,6)$: $9+16=25$. Correct.

**⚠️ A common wrong idea**

Reading $g$ from $2x^2+2y^2-8x+\dots$ at once. First divide, so that $x^2$ has the number $1$.

</details>

### ✏️ Now you

![Now you: lesson 2](./assets/learn/l2-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 2](./assets/learn/l2-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** A circle touches the $x$-axis. What do you know about its centre?

*Answer:* Its height is the radius: $|k|=r$. So one unknown less.

**Step 1 (easy).** Find centre and radius of $x^2+y^2-6x+4y-12=0$.

*Answer:* $\mathbf{(3,-2)}$, $r=\sqrt{9+4+12}=\mathbf5$.

**Step 2 (medium).** Find the circle through $(0,0)$, $(6,0)$, $(0,8)$.

*Answer:* Right angle at the origin: the other two are the ends of a diameter: centre $(3,4)$, $r=5$: $\mathbf{x^2+y^2-6x-8y=0}$.

**Step 3 (hard).** Find the circles that touch both axes and pass through $(1,2)$.

*Answer:* First quadrant: centre $(r,r)$: $(1-r)^2+(2-r)^2=r^2$: $r^2-6r+5=0$: $r=1$ or $5$.

$\mathbf{(x-1)^2+(y-1)^2=1}$ and $\mathbf{(x-5)^2+(y-5)^2=25}$.

</details>

🎯 **More of this kind:** [B1](./02-solved-numericals.md#b1--centre-and-radius) · [B2](./02-solved-numericals.md#b2--circle-from-centre) · [B3](./02-solved-numericals.md#b3--diameter-given) · [B4](./02-solved-numericals.md#b4--inside-or-outside) · [M1](./02-solved-numericals.md#m1--circle-through-three-points) · [M13](./02-solved-numericals.md#m13--circle-touching-the-axes) · [P1](./03-practice.md#p1--read-off) · [P2](./03-practice.md#p2--is-it-a-circle) · [P3](./03-practice.md#p3--touching-an-axis) · [P4](./03-practice.md#p4--same-centre) · [P30](./03-practice.md#p30--circle-and-origin)

---

<a id="l3"></a>
## 3. Circle and line: only d counts

![3. Circle and line: only d counts](./assets/learn/l3.webp)

🎬 **Moving picture.** A line comes nearer to the centre. Too far: no point. d = r: it touches. Nearer: a chord that grows.

![Moving picture: sweep](./assets/anim/sweep.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

A knife comes down on an orange. First it does not touch. At one moment it just scratches the skin. Then it cuts, and the cut gets wider. One number tells the whole story.


**🤔 Think**

1. $d$ = distance of the centre from the line. Compare with $r$.
2. $d\lt r$: draw the radius to the end of the chord: right triangle: half chord $=\sqrt{r^2-d^2}$.
3. $d=r$: tangent. The radius to the contact point stands perpendicular on it.
4. From an outside point $P$: the tangent, the radius and $PO$ make a right triangle: length $\sqrt{PO^2-r^2}$.
5. And $PO^2-r^2$ is exactly what comes out if you put $P$ into the equation: $S_1$.

**⭐ Result**

$$\boxed{\text{chord}=2\sqrt{r^2-d^2}\qquad\text{touches: }d=r\qquad\text{tangent length}=\sqrt{S_1}}$$

Tangent at $(x_1,y_1)$ of $x^2+y^2=r^2$: $xx_1+yy_1=r^2$. Slope $m$: $y=mx\pm r\sqrt{1+m^2}$.

**🔍 Test it**

$x^2+y^2=25$ at $(3,4)$: $3x+4y=25$: distance from $0$: $\frac{25}5=5$. Correct.

**⚠️ A common wrong idea**

Putting the line into the circle and solving a long quadratic, only to see **whether** it touches. $d=r$ does it in one line.

</details>

### ✏️ Now you

![Now you: lesson 3](./assets/learn/l3-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 3](./assets/learn/l3-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** What is the shortest distance from a point outside to the circle, and the longest?

*Answer:* Along the line through the centre: $PO-r$ and $PO+r$.

**Step 1 (easy).** The line $3x+4y=15$ cuts $x^2+y^2=25$. How long is the chord?

*Answer:* $d=3$: $2\sqrt{25-9}=\mathbf8$.

**Step 2 (medium).** Find the tangents from $(7,1)$ to $x^2+y^2=25$, and their length.

*Answer:* $y-1=m(x-7)$: $\frac{|1-7m|}{\sqrt{1+m^2}}=5$: $12m^2-7m-12=0$: $m=\frac43$, $-\frac34$.

$\mathbf{4x-3y=25}$, $\mathbf{3x+4y=25}$. Length $\sqrt{49+1-25}=\mathbf5$.

**Step 3 (hard).** Tangents from $P(7,1)$ touch this circle in $A$ and $B$. Find the area of $PAOB$ and the length $AB$.

*Answer:* Two right triangles $5\cdot5$: area $\mathbf{25}$. The tangents are perpendicular, so $PAOB$ is a square with side $5$: $AB=\mathbf{5\sqrt2}$.

</details>

🎯 **More of this kind:** [B11](./02-solved-numericals.md#b11--tangent-at-a-point) · [B12](./02-solved-numericals.md#b12--does-the-line-touch) · [B15](./02-solved-numericals.md#b15--length-of-the-tangent) · [M2](./02-solved-numericals.md#m2--chord-length) · [M3](./02-solved-numericals.md#m3--tangents-from-a-point) · [P16](./03-practice.md#p16--tangent-circle) · [P17](./03-practice.md#p17--tangent-length) · [P19](./03-practice.md#p19--line-and-circle) · [P31](./03-practice.md#p31--greatest-distance) · [A1](./02-solved-numericals.md#a1--circle-and-its-tangents)

---

<a id="l4"></a>
## 4. Two circles

![4. Two circles](./assets/learn/l4.webp)

🎬 **Moving picture.** The small circle comes nearer. The number of common tangents counts down: 4, 3, 2, 1, 0.

![Moving picture: two](./assets/anim/two.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

Two coins on the table. Apart, touching, overlapping, one on the other. Again you need only one distance: that of the centres.


**🤔 Think**

1. $d$ = distance of the centres. Compare with $r_1+r_2$ and $|r_1-r_2|$.
2. Touching from outside: the contact point lies on the line of centres: $d=r_1+r_2$.
3. From inside: $d=|r_1-r_2|$.
4. Common tangent: draw both radii to it, both perpendicular. Push the small one along: right triangle with hypotenuse $d$ and one side $r_1-r_2$.
5. Crossing tangent: the side is $r_1+r_2$.

**⭐ Result**


| $d$ | Position | Common tangents |
|---|---|---|
| $\gt r_1+r_2$ | apart | $4$ |
| $=r_1+r_2$ | touch outside | $3$ |
| between | cut twice | $2$ |
| $=\lvert r_1-r_2\rvert$ | touch inside | $1$ |
| smaller | inside | $0$ |

$$\boxed{\text{direct }\sqrt{d^2-(r_1-r_2)^2}\qquad\text{crossing }\sqrt{d^2-(r_1+r_2)^2}}$$

**🔍 Test it**

Equal circles: direct tangent $=d$: parallel to the line of centres. Correct.

**⚠️ A common wrong idea**

"$d\lt r_1+r_2$, so they cut." Perhaps one is completely **inside** the other. Check the difference, too.

</details>

### ✏️ Now you

![Now you: lesson 4](./assets/learn/l4-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 4](./assets/learn/l4-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Two circles touch from outside. How long is the direct tangent?

*Answer:* $\sqrt{(r_1+r_2)^2-(r_1-r_2)^2}=2\sqrt{r_1r_2}$.

**Step 1 (easy).** How do $x^2+y^2=4$ and $(x-3)^2+(y-4)^2=9$ lie? How many common tangents?

*Answer:* $d=5=2+3$: they **touch from outside**: $\mathbf3$.

**Step 2 (medium).** For which $r$ do $x^2+y^2=r^2$ and $(x-6)^2+(y-8)^2=9$ cut in two points?

*Answer:* $d=10$: $|r-3|\lt10\lt r+3$: $\mathbf{7\lt r\lt13}$.

**Step 3 (hard).** Circles with radii $9$ and $4$ touch from outside and stand on a straight line. Between them a small circle touches both and the line. Find its radius.

*Answer:* Contact points on the line: $2\sqrt{9\cdot4}=12$ apart. Also $2\sqrt{9r}+2\sqrt{4r}=10\sqrt r$.

$10\sqrt r=12$: $r=\mathbf{1.44}$.

</details>

🎯 **More of this kind:** [M4](./02-solved-numericals.md#m4--two-circles) · [P18](./03-practice.md#p18--position-of-circles) · [P32](./03-practice.md#p32--common-tangent-length)

---

<a id="l5"></a>
## 5. The parabola: equally far

![5. The parabola: equally far](./assets/learn/l5.webp)

🎬 **Moving picture.** P moves. Its way to the focus and its way to the directrix always stay equal.

![Moving picture: para](./assets/anim/para.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

The jet of a fountain, the path of a ball, the dish on the roof, the cable of a bridge. Behind it is the fairest rule of all: as far from the point as from the line.


**🤔 Think**

1. Put the middle between focus and line at the origin: focus $(a,0)$, line $x=-a$.
2. $PS=PM$: $\sqrt{(x-a)^2+y^2}=x+a$. Square: $y^2=4ax$.
3. So the distance of a point from the focus is simply $x+a$. No root needed!
4. Through the focus, upright: $x=a$: $y=\pm2a$: the **latus rectum**, length $4a$.
5. One variable for each point: $y=2at$, then $x=at^2$.
6. Moved: $(y-k)^2=4a(x-h)$: the vertex is $(h,k)$, everything else moves with it.

**⭐ Result**

$$\boxed{y^2=4ax:\ \text{focus }(a,0),\ \text{line }x=-a,\ PS=x+a,\ \text{point }(at^2,2at)}$$

The square tells: $y^2$: axis along $x$. $x^2$: axis along $y$.

**🔍 Test it**

$y^2=8x$, point $(2,4)$: $PS=\sqrt{0+16}=4=2+2$. Correct.

**⚠️ A common wrong idea**

"$a$ is the number in front of $x$." It is a **quarter** of it. $y^2=12x$: $a=3$.

</details>

### ✏️ Now you

![Now you: lesson 5](./assets/learn/l5-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 5](./assets/learn/l5-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Two parabolas look different: one wide, one narrow. Yet all parabolas are similar. How?

*Answer:* Only $a$ differs. Zoom by $\frac{a_2}{a_1}$ and one covers the other exactly, like circles.

**Step 1 (easy).** Find focus, directrix and latus rectum of $x^2=-12y$.

*Answer:* $a=3$, opens down: $\mathbf{(0,-3)}$, $\mathbf{y=3}$, $\mathbf{12}$.

**Step 2 (medium).** Find vertex and focus of $y^2-4y-8x+28=0$.

*Answer:* $(y-2)^2=8x-24=8(x-3)$: vertex $\mathbf{(3,2)}$, $a=2$: focus $\mathbf{(5,2)}$.

**Step 3 (hard).** The cable of a bridge is a parabola. The towers are $100$ m apart and $30$ m above the road, the lowest point is $5$ m above it. How high is the cable $20$ m from the middle?

*Answer:* Lowest point as vertex: $x^2=4ay$ with $(50,25)$: $4a=100$.

$20^2=100y$: $y=4$. Above the road: $\mathbf9$ **m**.

</details>

🎯 **More of this kind:** [B5](./02-solved-numericals.md#b5--parabola-parts) · [B6](./02-solved-numericals.md#b6--parabola-from-the-focus) · [B13](./02-solved-numericals.md#b13--point-on-the-parabola) · [M5](./02-solved-numericals.md#m5--moved-parabola) · [P5](./03-practice.md#p5--focus-of-a-parabola) · [P6](./03-practice.md#p6--opens-to-the-left) · [P7](./03-practice.md#p7--latus-rectum) · [P20](./03-practice.md#p20--moved-parabola) · [P21](./03-practice.md#p21--double-the-ordinate) · [P29](./03-practice.md#p29--bridge) · [P44](./03-practice.md#p44--equilateral-in-a-parabola)

---

<a id="l6"></a>
## 6. Tangent and normal of the parabola

![6. Tangent and normal of the parabola](./assets/learn/l6.webp)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

A stone in a sling flies off along the tangent. In a parabola tangents are especially simple. You get them without any derivative.


**🤔 Think**

1. **At a point:** replace $y^2\to yy_1$ and $x\to\frac{x+x_1}2$: $yy_1=2a(x+x_1)$.
2. At $t$: put $(at^2,2at)$ in: $ty=x+at^2$. Slope $\frac1t$.
3. With slope $m$: $t=\frac1m$: $y=mx+\frac am$.
4. It cuts the axis at $x=-at^2$: as far **behind** the vertex as the point is in front of it.
5. **Normal:** slope $-t$ through the point: $y=-tx+2at+at^3$.

**⭐ Result**

$$\boxed{ty=x+at^2\qquad y=mx+\frac am\qquad\text{normal: }y=-tx+2at+at^3}$$

Tangents at $t_1,t_2$ meet at $\bigl(at_1t_2,\ a(t_1+t_2)\bigr)$.

**🔍 Test it**

$y^2=4x$ at $(1,2)$: $t=1$: $y=x+1$. Put in: $(x+1)^2=4x$: $(x-1)^2=0$: only one point. Correct.

**⚠️ A common wrong idea**

Using $y=mx+\frac am$ for $x^2=4ay$. There it is $y=mx-am^2$. The formula belongs to **one** position.

</details>

### ✏️ Now you

![Now you: lesson 6](./assets/learn/l6-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 6](./assets/learn/l6-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Shortest distance from a parabola to a line: why look for a parallel tangent?

*Answer:* Push the line towards the curve. The point that it touches first is the nearest. At this moment it is a tangent.

**Step 1 (easy).** Find the tangent to $y^2=12x$ with slope $2$ and its contact point.

*Answer:* $a=3$: $\mathbf{y=2x+\frac32}$. $\left(\frac a{m^2},\frac{2a}m\right)=\mathbf{\left(\frac34,3\right)}$.

**Step 2 (medium).** Find the shortest distance from $y^2=4x$ to the line $x-y+4=0$.

*Answer:* Parallel tangent $m=1$: $y=x+1$. Distance to $y=x+4$: $\frac3{\sqrt2}=\mathbf{2.12}$, at $(1,2)$.

**Step 3 (hard).** How many normals of $y^2=4x$ pass through $(5,0)$? Give their feet.

*Answer:* $0=-5t+2t+t^3=t(t^2-3)$: $t=0,\pm\sqrt3$: **three**.

Feet $(t^2,2t)$: $\mathbf{(0,0)}$, $\mathbf{(3,\pm2\sqrt3)}$. (Only for $h\gt2a=2$ are there three.)

</details>

🎯 **More of this kind:** [M6](./02-solved-numericals.md#m6--tangent-with-a-given-slope) · [P15](./03-practice.md#p15--tangent) · [A3](./02-solved-numericals.md#a3--least-distance-to-a-parabola) · [A5](./02-solved-numericals.md#a5--normals-from-a-point)

---

<a id="l7"></a>
## 7. The ellipse: a string and two pins

![7. The ellipse: a string and two pins](./assets/learn/l7.webp)

🎬 **Moving picture.** The string has a fixed length. Its ends sit on two pins. The pencil draws an ellipse.

![Moving picture: string](./assets/anim/string.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

Gardeners make oval beds with two pegs, a loose rope and a stick. Planets use the same curve, with the sun at one of the pegs. The other peg is empty.


**🤔 Think**

1. The rope is constant: $PF_1+PF_2=2a$. At the far end you see: this is the **long** axis.
2. Foci at $(\pm c,0)$. Take the top point: both halves of the rope are $a$. Right triangle: $a^2=b^2+c^2$.
3. $e=\frac ca$: how far the pegs are apart, compared with the axis. $e=0$: circle.
4. The rule with two roots, squared twice, gives $\frac{x^2}{a^2}+\frac{y^2}{b^2}=1$.
5. Distances to the foci without a root: $a-ex$ and $a+ex$. Their sum is $2a$.
6. Point with one variable: $(a\cos\theta,b\sin\theta)$.

**⭐ Result**

$$\boxed{\frac{x^2}{a^2}+\frac{y^2}{b^2}=1\qquad c^2=a^2-b^2\qquad e=\frac ca\qquad PF_1+PF_2=2a}$$

Latus rectum $\frac{2b^2}a$, directrices $x=\pm\frac ae$.

**🔍 Test it**

$a=5$, $b=4$: $c=3$. Point $(3,3.2)$: $PF=3.2$ and $\sqrt{36+10.24}=6.8$: sum $10$. Correct.

**⚠️ A common wrong idea**

"$a^2$ is always under $x^2$." $a$ is the **larger** half axis. $\frac{x^2}9+\frac{y^2}{25}=1$ stands upright: foci $(0,\pm4)$.

</details>

### ✏️ Now you

![Now you: lesson 7](./assets/learn/l7-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 7](./assets/learn/l7-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** What happens to the ellipse if you move the pegs together, with the same rope?

*Answer:* $c$ gets smaller, $b$ grows to $a$: it becomes rounder. With both pegs in one point it is a circle.

**Step 1 (easy).** Find foci, $e$ and latus rectum of $9x^2+25y^2=225$.

*Answer:* $\frac{x^2}{25}+\frac{y^2}9=1$: $c=4$: $\mathbf{(\pm4,0)}$, $e=\mathbf{\frac45}$, $\frac{18}5=\mathbf{3.6}$.

**Step 2 (medium).** Foci $(\pm2,0)$, and the ellipse passes $(2,3)$. Find its equation.

*Answer:* Rope: $3+\sqrt{16+9}=8$: $a=4$, $b^2=16-4=12$: $\mathbf{\frac{x^2}{16}+\frac{y^2}{12}=1}$.

**Step 3 (hard).** A comet is $0.5$ from the sun when nearest and $31.5$ when farthest (distance earth–sun as unit). Find $a$, $e$ and $b$.

*Answer:* $a-c=0.5$, $a+c=31.5$: $a=\mathbf{16}$, $c=15.5$, $e=\mathbf{0.969}$.

$b^2=(a-c)(a+c)=15.75$: $b=\mathbf{3.97}$: a very thin ellipse.

</details>

🎯 **More of this kind:** [B7](./02-solved-numericals.md#b7--ellipse-parts) · [B8](./02-solved-numericals.md#b8--sum-of-distances) · [B14](./02-solved-numericals.md#b14--ellipse-from-data) · [M8](./02-solved-numericals.md#m8--upright-ellipse) · [M15](./02-solved-numericals.md#m15--eccentricity-from-the-latus-rectum) · [P8](./03-practice.md#p8--axes-of-an-ellipse) · [P9](./03-practice.md#p9--eccentricity) · [P10](./03-practice.md#p10--ellipse-from-vertices) · [P22](./03-practice.md#p22--moved-ellipse) · [P23](./03-practice.md#p23--ellipse-through-two-points) · [P28](./03-practice.md#p28--focal-distance) · [P45](./03-practice.md#p45--halleys-comet)

---

<a id="l8"></a>
## 8. The ellipse is a pressed circle

![8. The ellipse is a pressed circle](./assets/learn/l8.webp)

🎬 **Moving picture.** Every height of the circle is pressed to three fifths. Tangents stay tangents, and meet the axis at the same place.

![Moving picture: press](./assets/anim/press.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

Look at a cup from the side: its round rim is an ellipse. It is still the same circle, only pressed flat. So everything you know about circles you may press, too.


**🤔 Think**

1. Circle $(a\cos\theta,a\sin\theta)$. Multiply every height by $\frac ba$: $(a\cos\theta,b\sin\theta)$: the ellipse.
2. A tangent has one common point. Pressing keeps this. So: tangents stay tangents.
3. Circle tangent $xx_1+yy_1=a^2$ becomes $\frac{xx_1}{a^2}+\frac{yy_1}{b^2}=1$.
4. With slope $m$: $y=mx\pm\sqrt{a^2m^2+b^2}$.
5. Areas are pressed by the same factor: $\pi a^2\cdot\frac ba=\pi ab$.

**⭐ Result**

$$\boxed{\frac{xx_1}{a^2}+\frac{yy_1}{b^2}=1\qquad y=mx\pm\sqrt{a^2m^2+b^2}\qquad\text{area }\pi ab}$$

Perpendicular tangents meet on the circle $x^2+y^2=a^2+b^2$.

**🔍 Test it**

$a=b$: $y=mx\pm a\sqrt{1+m^2}$: the circle. Correct.

**⚠️ A common wrong idea**

"$\theta$ is the angle of the point $P$ from the centre." It is the angle of the point on the **circle** above it. (They agree only on the axes.)

</details>

### ✏️ Now you

![Now you: lesson 8](./assets/learn/l8-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 8](./assets/learn/l8-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Which rectangle in an ellipse is the largest, and why?

*Answer:* In the circle it is the square, $\theta=45^\circ$. Pressing changes all areas by the same factor. So also $45^\circ$: area $2ab$.

**Step 1 (easy).** Find the tangent to $\frac{x^2}{18}+\frac{y^2}8=1$ at $(3,2)$.

*Answer:* $\frac{3x}{18}+\frac{2y}8=1$: $\mathbf{2x+3y=12}$.

**Step 2 (medium).** Find the tangents to $\frac{x^2}9+\frac{y^2}4=1$ that are perpendicular to $x+2y=5$.

*Answer:* $m=2$: $\pm\sqrt{36+4}$: $\mathbf{y=2x\pm2\sqrt{10}}$.

**Step 3 (hard).** A tangent to $\frac{x^2}{16}+\frac{y^2}9=1$ makes a triangle with the axes. Find its least area.

*Answer:* At $\theta$: $\frac{x\cos\theta}4+\frac{y\sin\theta}3=1$: intercepts $\frac4{\cos\theta}$, $\frac3{\sin\theta}$.

Area $\frac{6}{\sin\theta\cos\theta}=\frac{12}{\sin2\theta}\ge\mathbf{12}$ (that is $ab$), at $45^\circ$.

</details>

🎯 **More of this kind:** [M9](./02-solved-numericals.md#m9--tangent-to-an-ellipse) · [M12](./02-solved-numericals.md#m12--director-circle) · [A6](./02-solved-numericals.md#a6--rectangle-in-an-ellipse) · [P24](./03-practice.md#p24--tangent-slope) · [P37](./03-practice.md#p37--perpendicular-tangents) · [P40](./03-practice.md#p40--product-of-perpendiculars) · [P43](./03-practice.md#p43--normal-of-an-ellipse)

---

<a id="l9"></a>
## 9. The hyperbola: a constant difference

![9. The hyperbola: a constant difference](./assets/learn/l9.webp)

🎬 **Moving picture.** One way is always 6 longer than the other. Far out the curve comes ever closer to two straight lines.

![Moving picture: hyper](./assets/anim/hyper.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

Two microphones hear a bang, one of them $0.01$ s later. So the bang was $3.4$ m nearer to the first. Where was it? Not at one point, but anywhere on one curve: a hyperbola. That is how one finds thunder and ships.


**🤔 Think**

1. $|PF_1-PF_2|=2a$. On the axis you see: $2a$ is the distance of the two vertices.
2. The same calculation as for the ellipse, but now $c\gt a$. So $a^2-c^2$ is negative; write $b^2=c^2-a^2$.
3. $\frac{x^2}{a^2}-\frac{y^2}{b^2}=1$. The minus is the whole difference.
4. Far away the $1$ does not matter: $\frac xa=\pm\frac yb$: the **asymptotes** $y=\pm\frac bax$.
5. Draw the box $2a$ by $2b$: its diagonals are the asymptotes, half a diagonal is $c$.

**⭐ Result**

$$\boxed{\frac{x^2}{a^2}-\frac{y^2}{b^2}=1\qquad c^2=a^2+b^2\qquad e=\frac ca\gt1\qquad y=\pm\frac bax}$$

Latus rectum $\frac{2b^2}a$, point $(a\sec\theta,b\tan\theta)$.

**🔍 Test it**

$a=3$, $b=4$, $c=5$. Point $\left(5,\frac{16}3\right)$: $\frac{16}3$ and $\sqrt{100+\frac{256}9}=\frac{34}3$: difference $6=2a$. Correct.

**⚠️ A common wrong idea**

"$a$ is the larger one." Here $a$ belongs to the **plus** sign, large or small. $\frac{y^2}4-\frac{x^2}9=1$: $a=2$, opens up and down.

</details>

### ✏️ Now you

![Now you: lesson 9](./assets/learn/l9-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 9](./assets/learn/l9-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** In which formula do ellipse and hyperbola differ most dangerously?

*Answer:* Ellipse: $c^2=a^2-b^2$. Hyperbola: $c^2=a^2+b^2$. Draw the triangle, then you cannot mix them up.

**Step 1 (easy).** Find foci, $e$ and asymptotes of $16x^2-9y^2=144$.

*Answer:* $\frac{x^2}9-\frac{y^2}{16}=1$: $c=5$: $\mathbf{(\pm5,0)}$, $\mathbf{\frac53}$, $\mathbf{y=\pm\frac43x}$.

**Step 2 (medium).** A hyperbola has the foci of $\frac{x^2}{25}+\frac{y^2}9=1$ and $e=2$. Find it.

*Answer:* $c=4$, $a=2$, $b^2=16-4=12$: $\mathbf{\frac{x^2}4-\frac{y^2}{12}=1}$.

**Step 3 (hard).** The asymptotes make an angle of $60^\circ$ (around the $x$-axis). Find $e$. And with $120^\circ$?

*Answer:* $\frac ba=\tan30^\circ$: $e^2=1+\frac{b^2}{a^2}=\frac43$: $e=\mathbf{\frac2{\sqrt3}}$.

$\tan60^\circ$: $e^2=1+3$: $e=\mathbf2$.

</details>

🎯 **More of this kind:** [B9](./02-solved-numericals.md#b9--hyperbola-parts) · [M10](./02-solved-numericals.md#m10--hyperbola-from-data) · [P11](./03-practice.md#p11--hyperbola-foci) · [P12](./03-practice.md#p12--upright-hyperbola) · [P13](./03-practice.md#p13--hyperbola-latus-rectum) · [P14](./03-practice.md#p14--difference-of-distances) · [P26](./03-practice.md#p26--asymptotes) · [P42](./03-practice.md#p42--same-foci) · [A7](./02-solved-numericals.md#a7--triangle-with-the-foci) · [A14](./02-solved-numericals.md#a14--hyperbola-and-foci)

---

<a id="l10"></a>
## 10. Tangents of the hyperbola, and xy = c²

![10. Tangents of the hyperbola, and xy = c²](./assets/learn/l10.webp)

🎬 **Moving picture.** A tangent of xy = c² slides along. The triangle with the axes always has the same area.

![Moving picture: rect](./assets/anim/rect.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

$p\cdot V=$ constant: every gas draws a hyperbola. It does not look like the last one. It is the same curve, turned by $45^\circ$, with the axes as asymptotes.


**🤔 Think**

1. From the ellipse to the hyperbola: write $-b^2$ for $b^2$. So the tangent with slope $m$ is $y=mx\pm\sqrt{a^2m^2-b^2}$.
2. The root must be real: only for $|m|\gt\frac ba$. Tangents are always **steeper** than the asymptotes.
3. $a=b$: asymptotes at $90^\circ$. Use them as axes: $xy=c^2$, points $\left(ct,\frac ct\right)$.
4. Tangent there: $\frac x{x_1}+\frac y{y_1}=2$. Intercepts $2x_1$ and $2y_1$.
5. So the contact point is the **middle**, and the triangle has the area $2x_1y_1=2c^2$: always.

**⭐ Result**

$$\boxed{y=mx\pm\sqrt{a^2m^2-b^2}\qquad xy=c^2:\ \frac x{x_1}+\frac y{y_1}=2}$$

**🔍 Test it**

$xy=4$ at $(2,2)$: $x+y=4$. Triangle $\frac12\cdot4\cdot4=8=2\cdot4$. Correct.

**⚠️ A common wrong idea**

"A line that meets the hyperbola only once is a tangent." A line parallel to an asymptote also meets it only once, and it cuts through.

</details>

### ✏️ Now you

![Now you: lesson 10](./assets/learn/l10-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 10](./assets/learn/l10-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Why has the rectangular hyperbola always $e=\sqrt2$?

*Answer:* $a=b$: $c^2=2a^2$. Size does not matter: all of them are similar.

**Step 1 (easy).** Find the tangents to $\frac{x^2}{9}-\frac{y^2}{16}=1$ with slope $2$.

*Answer:* $\sqrt{36-16}$: $\mathbf{y=2x\pm2\sqrt5}$.

**Step 2 (medium).** For which slopes has $x^2-4y^2=4$ no tangent?

*Answer:* $a=2$, $b=1$: $4m^2-1\gt0$ is needed. None for $\mathbf{|m|\le\frac12}$.

**Step 3 (hard).** The tangent to $xy=9$ at $P$ cuts the axes in $A$ and $B$ with $AB=10$. Find $P$ in the first quadrant.

*Answer:* $A(2x_1,0)$, $B(0,2y_1)$: $x_1^2+y_1^2=25$ and $x_1y_1=9$.

$(x_1+y_1)^2=43$, $(x_1-y_1)^2=7$: $\mathbf{\left(\frac{\sqrt{43}\pm\sqrt7}2,\frac{\sqrt{43}\mp\sqrt7}2\right)}$, about $(4.6,1.96)$ and exchanged.

</details>

🎯 **More of this kind:** [M11](./02-solved-numericals.md#m11--tangent-to-a-hyperbola) · [P25](./03-practice.md#p25--tangent-to-a-hyperbola) · [A8](./02-solved-numericals.md#a8--rectangular-hyperbola)

---

<a id="l11"></a>
## 11. One recipe for all: T and S₁

![11. One recipe for all: T and S₁](./assets/learn/l11.webp)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

Tangent, chord with a given middle, chord of contact, pair of tangents: for four curves this makes sixteen formulas. Or **one** recipe that you can write down blindly.


**🤔 Think**

1. Write the curve as $S=0$. $S_1$: put the point $(x_1,y_1)$ in: a **number**.
2. $T$: put the point in only **half**: $x^2\to xx_1$, $y^2\to yy_1$, $x\to\frac{x+x_1}2$, $y\to\frac{y+y_1}2$, $xy\to\frac{xy_1+yx_1}2$.
3. Point **on** the curve: $T=0$ is the tangent.
4. Point **outside**: $T=0$ is the line through both contact points.
5. Point as **middle** of a chord: a parallel line through this point: $T=S_1$. (Test: at the point $T$ becomes $S_1$.)

**⭐ Result**

$$\boxed{T=0:\text{ tangent or chord of contact}\qquad T=S_1:\text{ middle}\qquad T^2=S\thinspace S_1:\text{ both tangents}}$$

**🔍 Test it**

$x^2+y^2=25$, middle $(2,1)$: $2x+y-25=5-25$: $2x+y=5$. Passes $(2,1)$, perpendicular to the way from the centre. Correct.

**⚠️ A common wrong idea**

Using $T=0$ for a point **inside**. This line exists, but it does not touch or cut where you think. Look first at the sign of $S_1$.

</details>

### ✏️ Now you

![Now you: lesson 11](./assets/learn/l11-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 11](./assets/learn/l11-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Why is the chord with middle $M$ in a circle perpendicular to $OM$?

*Answer:* The triangle $OAB$ has two equal sides, so the line to the middle is also the height.

**Step 1 (easy).** Find the chord of $y^2=8x$ with the middle $(3,2)$.

*Answer:* $2y-4(x+3)=4-24$: $2y=4x-8$: $\mathbf{y=2x-4}$.

**Step 2 (medium).** From $(4,3)$ tangents go to $\frac{x^2}{16}+\frac{y^2}9=1$. Find the chord of contact and the contact points.

*Answer:* $\frac{4x}{16}+\frac{3y}9=1$: $\mathbf{\frac x4+\frac y3=1}$. Points $\mathbf{(4,0)}$ and $\mathbf{(0,3)}$.

**Step 3 (hard).** Find the path of the middles of all chords of $y^2=4ax$ that pass the focus.

*Answer:* Middle $(h,k)$: $yk-2a(x+h)=k^2-4ah$. Put $(a,0)$ in: $-2a^2-2ah=k^2-4ah$: $k^2=2a(h-a)$.

$\mathbf{y^2=2a(x-a)}$: again a parabola.

</details>

🎯 **More of this kind:** [M14](./02-solved-numericals.md#m14--midpoint-of-a-chord) · [P39](./03-practice.md#p39--midpoint-chord-of-a-parabola) · [A12](./02-solved-numericals.md#a12--two-points-and-a-tangent-line) · [A15](./02-solved-numericals.md#a15--midpoints-of-parallel-chords)

---

<a id="l12"></a>
## 12. Families of circles

![12. Families of circles](./assets/learn/l12.webp)

🎬 **Moving picture.** λ changes. All these circles pass through the same two points. One of them is a straight line: the common chord.

![Moving picture: pencil](./assets/anim/pencil.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

Through two nails on the wall you can hang infinitely many rings, small and large. You look for the one that also touches a line, or passes a third point. Do you have to find the two nails first? No.


**🤔 Think**

1. Two circles $S=0$ and $S'=0$ meet in $A$ and $B$. There both are $0$.
2. So $S+\lambda S'=0$ also passes $A$ and $B$, for every $\lambda$: the same trick as with lines.
3. With a line: $S+\lambda L=0$.
4. $S-S'=0$: the squares cancel: a **line** through $A$ and $B$: the common chord.
5. If the circles do not meet, this line still has a meaning: from its points the tangents to both are equally long (**radical axis**).

**⭐ Result**

$$\boxed{S+\lambda S'=0\qquad S+\lambda L=0\qquad S-S'=0:\text{ common chord, radical axis}}$$

Cut at $90^\circ$: $d^2=r_1^2+r_2^2$, that is $2g_1g_2+2f_1f_2=c_1+c_2$.

**🔍 Test it**

At a point $P$: $S_1=S_1'$ means: squares of the tangent lengths are equal. That is $S-S'=0$. Correct.

**⚠️ A common wrong idea**

Subtracting when $x^2$ has different numbers. First divide both, so that $x^2$ and $y^2$ have the number $1$.

</details>

### ✏️ Now you

![Now you: lesson 12](./assets/learn/l12-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 12](./assets/learn/l12-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Three circles: why do their three radical axes meet in one point?

*Answer:* Where two of them meet, the tangent lengths to all three circles are equal. So the third passes there, too.

**Step 1 (easy).** Find the common chord of $x^2+y^2=25$ and $x^2+y^2-8x-6y+15=0$ and its length.

*Answer:* $8x+6y=40$: $\mathbf{4x+3y=20}$. $d=4$: $2\sqrt{25-16}=\mathbf6$.

**Step 2 (medium).** Find the circle through the meeting points of $x^2+y^2=4$ and $x+y=1$ that also passes $(2,2)$.

*Answer:* $x^2+y^2-4+\lambda(x+y-1)=0$: $4+3\lambda=0$: $\lambda=-\frac43$: $\mathbf{3x^2+3y^2-4x-4y-8=0}$.

**Step 3 (hard).** Find the smallest circle through the meeting points of $x^2+y^2=4$ and $x+y=1$.

*Answer:* The chord is its diameter: the centre $\left(-\frac\lambda2,-\frac\lambda2\right)$ lies on the line: $\lambda=-1$.

$\mathbf{x^2+y^2-x-y-3=0}$.

</details>

🎯 **More of this kind:** [A2](./02-solved-numericals.md#a2--common-chord) · [A11](./02-solved-numericals.md#a11--circle-that-cuts-at-right-angles) · [P27](./03-practice.md#p27--radical-axis) · [P36](./03-practice.md#p36--right-angle-circle)

---

<a id="l13"></a>
## 13. Mirrors and chords through the focus

![13. Mirrors and chords through the focus](./assets/learn/l13.webp)

🎬 **Moving picture.** Rays parallel to the axis hit the dish. All of them are thrown to the focus, and all ways are equally long.

![Moving picture: dish](./assets/anim/dish.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

A satellite dish collects weak signals in one point. A torch does it backwards. In some old halls you whisper at one place, and only one person far away hears it. All this is geometry of tangents.


**🤔 Think**

1. Parabola: tangent at $P$ meets the axis at $T$ with $ST=at^2+a=SP$. So the triangle $SPT$ has two equal sides, and the angles at $P$ and $T$ are equal: the ray **parallel** to the axis goes to $S$.
2. Ellipse: the tangent makes equal angles with both rope ends. So from one focus to the other.
3. **Focal chord** of the parabola from $t_1$ to $t_2$: the line through both points must contain $(a,0)$: $t_1t_2=-1$.
4. Its length: $(at_1^2+a)+(at_2^2+a)=a\left(t+\frac1t\right)^2$. Least for $t=1$: $4a$.
5. Tangent slopes $\frac1{t_1}\cdot\frac1{t_2}=-1$: they meet at $90^\circ$, on the directrix.

**⭐ Result**

$$\boxed{t_1t_2=-1\qquad PQ=a\left(t+\frac1t\right)^2=\frac{4a}{\sin^2\theta}\qquad\frac1{SP}+\frac1{SQ}=\frac1a}$$

**🔍 Test it**

Latus rectum: $SP=SQ=2a$: $\frac1{2a}+\frac1{2a}=\frac1a$. Correct.

**⚠️ A common wrong idea**

Using $t_1t_2=-1$ for **any** chord. It holds only through the focus. A chord seen at $90^\circ$ from the vertex has $t_1t_2=-4$.

</details>

### ✏️ Now you

![Now you: lesson 13](./assets/learn/l13-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 13](./assets/learn/l13-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Why do all signals arrive in the dish at the same time?

*Answer:* $PS=PM$: the way to the focus is as long as the way on to the directrix. So all ways are equal.

**Step 1 (easy).** One end of a focal chord of $y^2=8x$ is $(8,8)$. Find the other end.

*Answer:* $a=2$: $2t=4$: $t=2$, the other $-\frac12$: $\mathbf{\left(\frac12,-2\right)}$.

**Step 2 (medium).** Find the length of this chord in two ways.

*Answer:* $2\left(2+\frac12\right)^2=\mathbf{12.5}$. Or $SP+SQ=(8+2)+\left(\frac12+2\right)=12.5$.

**Step 3 (hard).** From a focus of $\frac{x^2}{25}+\frac{y^2}{16}=1$ a ray starts (not along the axis). After two reflections it is back. How long is its way? And what is the product of the distances of both foci from a tangent?

*Answer:* First reflection: to the other focus, way $2a=10$. Second: back, $10$. Together $\mathbf{20}$, whatever the direction.

The product of the distances is always $b^2=\mathbf{16}$. Test with the tangent $y=4$: $4\cdot4$.

</details>

🎯 **More of this kind:** [M7](./02-solved-numericals.md#m7--focal-chord) · [P33](./03-practice.md#p33--focal-chord-length) · [P38](./03-practice.md#p38--perpendicular-tangents-again) · [P41](./03-practice.md#p41--perpendicular-chord-at-the-vertex) · [A4](./02-solved-numericals.md#a4--statements-about-a-focal-chord)

---

<a id="l14"></a>
## 14. Which conic, which tool?

![14. Which conic, which tool?](./assets/learn/l14.webp)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

$9x^2+4y^2-36x+8y+4=0$. No name, no centre, no focus in sight. In JEE it comes like this. But there is a fixed way through the forest.


**🤔 Think**

1. **Squares:** same sign, different numbers: ellipse.
2. **Complete:** $9(x-2)^2+4(y+1)^2=36$: $\frac{(x-2)^2}4+\frac{(y+1)^2}9=1$.
3. **Move:** $X=x-2$, $Y=y+1$: centre $(2,-1)$.
4. **Name:** larger number under $Y$: upright, $a=3$, $b=2$, $c=\sqrt5$.
5. **Move back:** foci $(2,-1\pm\sqrt5)$.

**⭐ Result**


| You read | Take |
|---|---|
| touches | $d=r$, or the condition for $c$ |
| nearest, farthest | parallel tangent, or one variable $\theta$, $t$ |
| distance to a focus | $x+a$, $a\pm ex$: no root |
| middle of a chord | $T=S_1$ |
| line and curve, angle at the origin | make it homogeneous |

$$\boxed{\text{squares}\to\text{complete}\to\text{move}\to\text{name}\to\text{move back}}$$

**🔍 Test it**

The top $(2,2)$: $36+16-72+16+4=0$. Correct.

**⚠️ A common wrong idea**

Forgetting to move back: what you found with $X,Y$ must return to $x,y$.

</details>

### ✏️ Now you

![Now you: lesson 14](./assets/learn/l14-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 14](./assets/learn/l14-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** A common tangent of two curves: how do you start?

*Answer:* Write it as $y=mx+c$. Each curve gives a condition for $c$. Set them equal: an equation for $m$.

**Step 1 (easy).** Name $x^2-4y^2-2x+16y-19=0$ and find its centre.

*Answer:* $(x-1)^2-4(y-2)^2=19+1-16=4$: **hyperbola**, centre $\mathbf{(1,2)}$, $a=2$, $b=1$.

**Step 2 (medium).** Find the common tangents of $y^2=4x$ and $x^2+y^2=\frac12$.

*Answer:* $c=\frac1m$ and $c^2=\frac12(1+m^2)$: $m^4+m^2-2=0$: $m^2=1$: $\mathbf{y=\pm(x+1)}$.

**Step 3 (hard).** A chord $AB$ of $\frac{x^2}{a^2}+\frac{y^2}{b^2}=1$ is seen from the centre at $90^\circ$. Show that its distance from the centre is constant.

*Answer:* Line $x\cos\alpha+y\sin\alpha=p$. Homogeneous: $\frac{x^2}{a^2}+\frac{y^2}{b^2}=\frac{(x\cos\alpha+y\sin\alpha)^2}{p^2}$.

Perpendicular: numbers of $x^2$ and $y^2$ add to $0$: $\frac1{a^2}+\frac1{b^2}=\frac1{p^2}$.

$p=\mathbf{\frac{ab}{\sqrt{a^2+b^2}}}$: no $\alpha$ in it. All these chords touch one circle.

</details>

🎯 **More of this kind:** [A10](./02-solved-numericals.md#a10--right-angle-at-the-centre) · [A13](./02-solved-numericals.md#a13--common-tangent) · [M3](./02-solved-numericals.md#m3--tangents-from-a-point) · [P31](./03-practice.md#p31--greatest-distance)

---

**Next:** [Concepts for revision →](./01-concepts.md) · [Solved Numericals →](./02-solved-numericals.md)
