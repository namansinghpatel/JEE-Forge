# Application of Integrals — Learn It Step by Step

> **Start here if the chapter is new for you.** How to measure any region: from thin strips to circles, parabolas and regions given by inequalities.
> You need only: $\int_a^bf(x)dx=F(b)-F(a)$, sketches of $y=x^2$, $y^2=x$, lines and circles.
> Already know it? Use [Concepts](./01-concepts.md) for revision.

> 🖨️ **Print it in colour:** [learn.pdf](./assets/learn.pdf)

## 📑 Lessons

1. [A region of thin strips](#l1) 🎬
2. [Below the axis](#l2) 🎬
3. [Between two curves](#l3) 🎬
4. [Lay the strips flat](#l4) 🎬
5. [Sketch, corners, symmetry](#l5)
6. [Circle and ellipse](#l6) 🎬
7. [Parabolas: learn three results](#l7)
8. [Bars: triangles and squares](#l8)
9. [Regions given by conditions](#l9) 🎬
10. [Curves that change places](#l10) 🎬
11. [Areas with an unknown number](#l11) 🎬
12. [Tangents, normals and turned pictures](#l12)
13. [Curves with a parameter, and the way back](#l13) 🎬

**How to use it:** one or two lessons a day. Guess before you read on. Solve the three steps on paper, then open the answers.

![The road of this chapter](./assets/learn/l0.webp)

---

<a id="l1"></a>
## 1. A region of thin strips

![1. A region of thin strips](./assets/learn/l1.webp)

🎬 **Moving picture.** A strip runs over the region. All strips together are the area.

![Moving picture: scan](./assets/anim/scan.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

How large is a lake on a map? Cut it into thin strips of paper. Each strip is nearly a rectangle: height times width. Add them all. The thinner the strips, the better.


**🤔 Think**

1. At the place $x$ the strip has the height $f(x)$ and the width $dx$.
2. Its area: $f(x)\thinspace dx$.
3. Adding all strips from $a$ to $b$ **is** the integral.
4. Which region? "Between the curve, the $x$-axis, $x=a$ and $x=b$."
5. No lines given? Then the zeros of the curve are the borders.

**⭐ Result**

$$\boxed{A=\int_a^bf(x)\thinspace dx\qquad(f\ge0)}$$

**🔍 Test it**

$y=2x$ from $0$ to $3$: $\left[x^2\right]_0^3=9$. Triangle: $\frac12\cdot3\cdot6=9$. Correct.

**⚠️ A common wrong idea**

Starting to integrate without a sketch. Most wrong answers in this chapter come from a wrong picture, not from wrong integrals.

</details>

### ✏️ Now you

![Now you: lesson 1](./assets/learn/l1-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 1](./assets/learn/l1-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** What is the unit of the area if $x$ and $y$ are in cm?

*Answer:* $\mathrm{cm^2}$: height times width.

**Step 1 (easy).** Area under $y=x^2+1$ from $0$ to $3$?

*Answer:* $9+3=\mathbf{12}$.

**Step 2 (medium).** Area under $y=\frac4{x^2}$ from $1$ to $4$?

*Answer:* $\left[-\frac4x\right]_1^4=\mathbf3$.

**Step 3 (hard).** Area under $y=\ln x$ from $1$ to $e^2$?

*Answer:* $[x\ln x-x]_1^{e^2}=e^2-(-1)=\mathbf{e^2+1}$.

</details>

🎯 **More of this kind:** [B1](./02-solved-numericals.md#b1--under-a-parabola) · [B3](./02-solved-numericals.md#b3--root-curve) · [B14](./02-solved-numericals.md#b14--two-exponentials) · [P1](./03-practice.md#p1--triangle) · [P2](./03-practice.md#p2--root) · [P4](./03-practice.md#p4--hyperbola) · [P13](./03-practice.md#p13--cosine-arch) · [P24](./03-practice.md#p24--logarithm) · [P25](./03-practice.md#p25--product)

---

<a id="l2"></a>
## 2. Below the axis

![2. Below the axis](./assets/learn/l2.webp)

🎬 **Moving picture.** The part below the axis is folded up. Every area counts plus.

![Moving picture: flip](./assets/anim/flip.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

A hole in the ground is $2$ m deep, that is $-2$ m high. But to paint its walls you need real paint. An area is never negative.


**🤔 Think**

1. Below the axis $f\lt0$, so the integral is negative.
2. Area = absolute value of the integral, for each piece **alone**.
3. So first find the zeros between $a$ and $b$. There the sign can change.
4. Curve crossing from minus to plus without cutting: plus and minus cancel, the answer is too small.

**⭐ Result**

$$\boxed{A=\int_a^b|f(x)|\thinspace dx=\left|\int_a^{c}f\right|+\left|\int_c^{b}f\right|}$$

**🔍 Test it**

$y=x$ from $-1$ to $1$: integral $0$, two triangles of $\frac12$: area $1$. Correct.

**⚠️ A common wrong idea**

$\left|\int_a^bf\right|$ for the whole way. The bars must stand around each piece.

</details>

### ✏️ Now you

![Now you: lesson 2](./assets/learn/l2-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 2](./assets/learn/l2-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Between $1$ and $3$ the curve $y=x^2-4x+3$ lies below the axis. Is $\int_1^3$ positive?

*Answer:* No, $-\frac43$. The area is $\frac43$.

**Step 1 (easy).** Area between $y=x^2-1$ and the $x$-axis?

*Answer:* $\frac{2^3}6=\mathbf{\frac43}$.

**Step 2 (medium).** Area between $y=\sin x$ and the axis from $0$ to $\frac{3\pi}2$?

*Answer:* $2+1=\mathbf3$.

**Step 3 (hard).** Area between $y=x^3-4x$ and the $x$-axis?

*Answer:* $2\left|\int_0^2(x^3-4x)dx\right|=2\cdot4=\mathbf8$.

</details>

🎯 **More of this kind:** [B5](./02-solved-numericals.md#b5--cosine) · [B11](./02-solved-numericals.md#b11--both-sides) · [P8](./03-practice.md#p8--one-arch) · [P9](./03-practice.md#p9--below) · [P30](./03-practice.md#p30--three-zeros) · [P44](./03-practice.md#p44--two-dips) · [M13](./02-solved-numericals.md#m13--sign-inside)

---

<a id="l3"></a>
## 3. Between two curves

![3. Between two curves](./assets/learn/l3.webp)

🎬 **Moving picture.** The strip hangs between the curves: upper minus lower.

![Moving picture: between](./assets/anim/between.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

A strip of grass between two winding paths. How long is a cut across it at the place $x$? From the lower path to the upper one: **difference** of the heights.


**🤔 Think**

1. Set $f(x)=g(x)$: the common points. They are the borders $a$ and $b$.
2. Which curve is above? Take one number between $a$ and $b$ and compare.
3. Strip: (upper $-$ lower) times $dx$.
4. The $x$-axis plays no role: move both curves up, the strip stays the same.
5. More than two common points: cut there, the curves may change places.

**⭐ Result**

$$\boxed{A=\int_a^b(\text{upper}-\text{lower})\thinspace dx}$$

**🔍 Test it**

$y=x$ and $y=x^2$: at $\frac12$: $0.5\gt0.25$. $\int_0^1(x-x^2)dx=\frac16$. It must be smaller than the triangle $\frac12$. Correct.

**⚠️ A common wrong idea**

Coaching notes, page 7: between $y=4$ and $y=x^2$ they get $16$. But the whole rectangle $4\times4$ has $16$! Right is $\frac{32}3$.

</details>

### ✏️ Now you

![Now you: lesson 3](./assets/learn/l3-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 3](./assets/learn/l3-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** The result is $-5$. What has happened?

*Answer:* Upper and lower were exchanged. The area is $5$.

**Step 1 (easy).** Area between $y=x^2$ and $y=2x$?

*Answer:* $\int_0^2(2x-x^2)dx=\mathbf{\frac43}$.

**Step 2 (medium).** Area between $y=x^2$ and $y=8-x^2$?

*Answer:* $x=\pm2$: $\int_{-2}^2(8-2x^2)dx=\mathbf{\frac{64}3}$.

**Step 3 (hard).** Area between $y=e^x$, $y=1$ and $x=\ln3$?

*Answer:* $\int_0^{\ln3}(e^x-1)dx=\mathbf{2-\ln3}$.

</details>

🎯 **More of this kind:** [B6](./02-solved-numericals.md#b6--parabola-and-line) · [P3](./03-practice.md#p3--curve-and-line) · [P11](./03-practice.md#p11--cubic-and-line) · [P15](./03-practice.md#p15--two-lines) · [P17](./03-practice.md#p17--two-arches) · [P28](./03-practice.md#p28--power-of-two) · [M2](./02-solved-numericals.md#m2--parabola-and-chord) · [M10](./02-solved-numericals.md#m10--chord-above-the-axis) · [A11](./02-solved-numericals.md#a11--bell-and-parabola)

---

<a id="l4"></a>
## 4. Lay the strips flat

![4. Lay the strips flat](./assets/learn/l4.webp)

🎬 **Moving picture.** The strip lies flat: right minus left.

![Moving picture: sideways](./assets/anim/sideways.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

You can slice a loaf of bread, or cut it in layers. The amount of bread is the same. Take the way that needs fewer cuts.


**🤔 Think**

1. A flat strip at the height $y$ has the length (right $x$) $-$ (left $x$) and the thickness $dy$.
2. So solve each curve for $x$: $y^2=2x+1$ becomes $x=\frac{y^2-1}2$.
3. The limits are **heights**: $y$-values of the common points.
4. When? For $y^2=\ldots$, and when a vertical strip would hit different curves in different places.

**⭐ Result**

$$\boxed{A=\int_c^d(\text{right}-\text{left})\thinspace dy}$$

**🔍 Test it**

Triangle under $y=x$, $0\le x\le1$: flat strip from $x=y$ to $x=1$: $\int_0^1(1-y)dy=\frac12$. Correct.

**⚠️ A common wrong idea**

Using $x$-values as limits together with $dy$. After $dy$ everything belongs to $y$.

</details>

### ✏️ Now you

![Now you: lesson 4](./assets/learn/l4-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 4](./assets/learn/l4-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Area between $x=y^2$ and $x=4$: limits for $dy$?

*Answer:* $-2$ and $2$.

**Step 1 (easy).** Area between $x=y^2$ and $x=4$?

*Answer:* $\int_{-2}^2(4-y^2)dy=\mathbf{\frac{32}3}$.

**Step 2 (medium).** Area between $y^2=x$ and $y=x-2$?

*Answer:* $y=-1,2$: $\int_{-1}^2(y+2-y^2)dy=\mathbf{\frac92}$.

**Step 3 (hard).** Area between $y=\ln x$, the axes and $y=1$?

*Answer:* $x=e^y$: $\int_0^1e^ydy=\mathbf{e-1}$.

</details>

🎯 **More of this kind:** [B9](./02-solved-numericals.md#b9--along-the-y-axis) · [P7](./03-practice.md#p7--against-the-y-axis) · [P14](./03-practice.md#p14--up-to-a-height) · [P22](./03-practice.md#p22--lying-parabola) · [P26](./03-practice.md#p26--between-two-bowls) · [P42](./03-practice.md#p42--turn-it) · [M11](./02-solved-numericals.md#m11--lying-parabola) · [M14](./02-solved-numericals.md#m14--root-line-axis)

---

<a id="l5"></a>
## 5. Sketch, corners, symmetry

![5. Sketch, corners, symmetry](./assets/learn/l5.webp)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

A butterfly has two equal wings. Measure one, double it. Many curves are butterflies.


**🤔 Think**

1. **Sketch** every curve: where does it cut the axes? Where is its vertex?
2. Common points: solve both equations together. **All** of them.
3. $y^2=\ldots$ has an upper and a lower branch: $y=\pm\sqrt{\ldots}$.
4. $x$ only as $x^2$: left and right are equal. $y$ only as $y^2$: above and below are equal.
5. Take the simplest piece, integrate, multiply.
6. At the end: compare with a rectangle around the region.

**⭐ Result**

$$\boxed{\text{sketch}\to\text{corners}\to\text{strip}\to\text{integral}\to\text{size possible?}}$$

**🔍 Test it**

$y^2=4x$, $x=1$: upper half $\int_0^12\sqrt x\thinspace dx=\frac43$, whole $\frac83$. Rectangle around: $1\cdot4=4$. $\frac23$ of it. Correct.

**⚠️ A common wrong idea**

Forgetting the lower branch of $y^2=4x$. Then the answer is exactly half.

</details>

### ✏️ Now you

![Now you: lesson 5](./assets/learn/l5-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 5](./assets/learn/l5-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Which symmetry has $x^2+4y^2=4$?

*Answer:* Both. Four equal quarters.

**Step 1 (easy).** Area between $y^2=x$ and $x=9$?

*Answer:* $2\int_0^9\sqrt x\thinspace dx=\mathbf{36}$.

**Step 2 (medium).** Area between $y=9-x^2$ and $y=5$?

*Answer:* $2\int_0^2(4-x^2)dx=\mathbf{\frac{32}3}$.

**Step 3 (hard).** Area between $y=x^2$ and $y=|x|+2$?

*Answer:* $x=\pm2$: $2\int_0^2(x+2-x^2)dx=\mathbf{\frac{20}3}$.

</details>

🎯 **More of this kind:** [B7](./02-solved-numericals.md#b7--two-branches) · [B8](./02-solved-numericals.md#b8--arch) · [B13](./02-solved-numericals.md#b13--triangle) · [P12](./03-practice.md#p12--line-and-axes) · [P23](./03-practice.md#p23--up-to-the-crossing) · [P27](./03-practice.md#p27--bowl-in-a-circle) · [A15](./02-solved-numericals.md#a15--two-loops)

---

<a id="l6"></a>
## 6. Circle and ellipse

![6. Circle and ellipse](./assets/learn/l6.webp)

🎬 **Moving picture.** Every strip of the circle is stretched by the same factor.

![Moving picture: stretch](./assets/anim/stretch.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

Pull a rubber disc in one direction to double length: an ellipse, with double area. So its area is that of the circle times the factor.


**🤔 Think**

1. Circle $x^2+y^2=r^2$: quarter $\int_0^r\sqrt{r^2-x^2}dx=\frac{\pi r^2}4$.
2. Ellipse: $y=\frac ba\sqrt{a^2-x^2}$: the circle with radius $a$, each height times $\frac ba$. So $\pi a^2\cdot\frac ba=\pi ab$.
3. Piece cut off by a **line through the centre**: sector $\frac12r^2\theta$.
4. Cut off by another line: sector minus triangle.
5. Two circles: two segments. Find the common line first.
6. If you integrate: $\int\sqrt{a^2-x^2}=\frac x2\sqrt{a^2-x^2}+\frac{a^2}2\sin^{-1}\frac xa$: triangle plus sector!

**⭐ Result**

$$\boxed{A_{ellipse}=\pi ab\qquad A_{sector}=\tfrac12r^2\theta\qquad A_{segment}=\tfrac12r^2(\theta-\sin\theta)}$$

**🔍 Test it**

$a=b=r$: $\pi r^2$. $\theta=\pi$: segment $\frac12\pi r^2$, half the disc. Correct.

**⚠️ A common wrong idea**

Using degrees for $\theta$ or $\sin^{-1}$. Areas need radians.

</details>

### ✏️ Now you

![Now you: lesson 6](./assets/learn/l6-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 6](./assets/learn/l6-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Area of $\frac{x^2}{25}+\frac{y^2}4=1$?

*Answer:* $10\pi$.

**Step 1 (easy).** Area of the quarter $x^2+y^2\le36$, $x,y\ge0$?

*Answer:* $\mathbf{9\pi}$.

**Step 2 (medium).** The line $x=\frac r2$ cuts a small piece off a circle. Its area?

*Answer:* $\theta=\frac{2\pi}3$: $\mathbf{r^2\left(\frac\pi3-\frac{\sqrt3}4\right)}$.

**Step 3 (hard).** Area inside $x^2+y^2=4$, above $y=\sqrt3|x|$?

*Answer:* Angle between the lines $60°$: $\frac12\cdot4\cdot\frac\pi3=\mathbf{\frac{2\pi}3}$.

</details>

🎯 **More of this kind:** [B2](./02-solved-numericals.md#b2--quarter-circle) · [B4](./02-solved-numericals.md#b4--ellipse) · [P5](./03-practice.md#p5--standing-ellipse) · [P18](./03-practice.md#p18--circle-and-parabola) · [P21](./03-practice.md#p21--slice-of-cake) · [M3](./02-solved-numericals.md#m3--small-part-of-a-circle) · [M4](./02-solved-numericals.md#m4--sector) · [M5](./02-solved-numericals.md#m5--two-circles) · [M12](./02-solved-numericals.md#m12--ellipse-and-line)

---

<a id="l7"></a>
## 7. Parabolas: learn three results

![7. Parabolas: learn three results](./assets/learn/l7.webp)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

Archimedes found it without integrals: the arch of a parabola fills exactly two thirds of its rectangle. Everything else follows from this.


**🤔 Think**

1. Parabola $y=ax^2+bx+c$ and a line meet at $x_1,x_2$. Their difference is $a(x-x_1)(x-x_2)$.
2. Its integral is always $\frac{|a|}6(x_2-x_1)^3$. Only the **distance** of the corners counts.
3. For $y^2=4ax$ turn the paper: the same with $dy$.
4. $y^2=4ax$ and $x^2=4by$: corner at $x=4\sqrt[3]{ab^2}$, area $\frac{16ab}3$.
5. $y^2=4ax$, $y=mx$: $\frac{8a^2}{3m^3}$.

**⭐ Result**

$$\boxed{\frac{|a|}6|x_2-x_1|^3\qquad\frac{16ab}3\qquad\frac{8a^2}{3m^3}}$$

**🔍 Test it**

$y=x^2$, $y=x$: $\frac16\cdot1^3=\frac16$. As above. Correct.

**⚠️ A common wrong idea**

Coaching notes, page 10: $\frac{8a^2}{3m^2}$. Test with $a=1$, $m=2$: the integral $\int_0^1(2\sqrt x-2x)dx=\frac13$. With $m^3$: $\frac8{24}=\frac13$. With $m^2$: $\frac23$, wrong.

</details>

### ✏️ Now you

![Now you: lesson 7](./assets/learn/l7-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 7](./assets/learn/l7-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** A parabola and a line meet at $x=1$ and $x=4$; the parabola is $y=2x^2+\ldots$ Area?

*Answer:* $\frac26\cdot27=9$.

**Step 1 (easy).** Area between $y=x^2$ and $y=3x+4$?

*Answer:* $x=-1,4$: $\mathbf{\frac{125}6}$.

**Step 2 (medium).** Area between $y^2=8x$ and $x^2=8y$?

*Answer:* $a=b=2$: $\mathbf{\frac{64}3}$.

**Step 3 (hard).** Area between $y^2=12x$ and $y=3x$?

*Answer:* $a=3$, $m=3$: $\frac{72}{81}=\mathbf{\frac89}$.

</details>

🎯 **More of this kind:** [B12](./02-solved-numericals.md#b12--cut-off-by-the-axis) · [B15](./02-solved-numericals.md#b15--latus-rectum) · [P6](./03-practice.md#p6--between-two-lines) · [P16](./03-practice.md#p16--parabola-and-line) · [P29](./03-practice.md#p29--ratio) · [P39](./03-practice.md#p39--two-lying-parabolas) · [M1](./02-solved-numericals.md#m1--two-parabolas)

---

<a id="l8"></a>
## 8. Bars: triangles and squares

![8. Bars: triangles and squares](./assets/learn/l8.webp)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

$|x|$ makes straight lines with corners. Straight lines mean triangles. For triangles nobody needs an integral.


**🤔 Think**

1. $y=|x-a|$: a V with the corner at $a$.
2. $|x|+|y|=a$: one line in each quadrant: a square on its corner with diagonals $2a$. Area $\frac12(2a)^2=2a^2$.
3. V and roof: find the corners, see the shape, use geometry.
4. $|f(x)|$ with a curve: fold up the lower part, then integrate the pieces.
5. $[x]$: rectangles; between $x$ and $[x]$ small triangles of $\frac12$.

**⭐ Result**

$$\boxed{|x|+|y|\le a:\ \text{area }2a^2}$$

**🔍 Test it**

$a=1$: four triangles with $\frac12$: $2$. Correct.

**⚠️ A common wrong idea**

"$|x|+|y|=a$ is a circle-like curve with area $\pi a^2$." It consists of four straight pieces.

</details>

### ✏️ Now you

![Now you: lesson 8](./assets/learn/l8-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 8](./assets/learn/l8-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Area between $y=|x|$ and $y=5$?

*Answer:* Triangle with base $10$ and height $5$: $25$.

**Step 1 (easy).** Area of $|x-2|+|y+1|\le3$?

*Answer:* Only moved: $\mathbf{18}$.

**Step 2 (medium).** Area between $y=|x|$ and $y=4-|x|$?

*Answer:* Square with diagonal $4$: $\mathbf8$.

**Step 3 (hard).** Area between $y=|x-1|$ and $y=\frac x2+2$?

*Answer:* Corners $x=-\frac23$ and $6$, V at $1$. Height at $1$: $\frac52$. $\frac12\cdot\frac52\cdot\frac{20}3=\mathbf{\frac{25}3}$.

</details>

🎯 **More of this kind:** [B10](./02-solved-numericals.md#b10--bars) · [P10](./03-practice.md#p10--v-and-line) · [P19](./03-practice.md#p19--diamond) · [P20](./03-practice.md#p20--folded-parabola) · [P31](./03-practice.md#p31--roof-on-a-bowl) · [P36](./03-practice.md#p36--stairs-and-line) · [M7](./02-solved-numericals.md#m7--two-bars)

---

<a id="l9"></a>
## 9. Regions given by conditions

![9. Regions given by conditions](./assets/learn/l9.webp)

🎬 **Moving picture.** First one condition, then the second one. Only the common part stays.

![Moving picture: both](./assets/anim/both.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

"Find a flat: near the station **and** below 20 000 rupees." Each condition cuts something away. What survives all conditions is the region.


**🤔 Think**

1. Replace $\le$ by $=$: that is a border. Draw it.
2. Which side? Put in a simple point. $y^2\le4x$ with $(1,0)$: $0\le4$, true: the inside.
3. Shade the common part of all conditions.
4. Walk along the border from left to right. Where another curve takes over, cut.
5. $y\le f$ and $y\le g$: the lower one counts. $y\ge f$ and $y\ge g$: the upper one.

**⭐ Result**

$$\boxed{A=\int(\text{lowest roof}-\text{highest floor})\thinspace dx}$$

**🔍 Test it**

$0\le y\le x$, $x\le1$: roof $x$, floor $0$: $\frac12$. Correct.

**⚠️ A common wrong idea**

Adding the areas of both conditions. "And" means common part, not sum.

</details>

### ✏️ Now you

![Now you: lesson 9](./assets/learn/l9-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 9](./assets/learn/l9-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Is $(1,1)$ in the region $x^2+y^2\le4$, $y\ge x^2$?

*Answer:* $2\le4$ and $1\ge1$: yes, on the border.

**Step 1 (easy).** Area of $x^2\le y\le4$?

*Answer:* $\mathbf{\frac{32}3}$.

**Step 2 (medium).** Area of $0\le y\le\sqrt x$, $y\ge x-2$?

*Answer:* $dy$: $\int_0^2(y+2-y^2)dy=\mathbf{\frac{10}3}$.

**Step 3 (hard).** Area of $y^2\le x$, $x^2+y^2\le2$?

*Answer:* Meet at $x=1$. $2\int_0^1\sqrt x\thinspace dx+$ segment $\left(\frac\pi2-1\right)=\frac43+\frac\pi2-1=\mathbf{\frac\pi2+\frac13}$.

</details>

🎯 **More of this kind:** [P37](./03-practice.md#p37--circle-without-square) · [P45](./03-practice.md#p45--three-conditions) · [M6](./02-solved-numericals.md#m6--parabola-in-a-circle) · [M9](./02-solved-numericals.md#m9--between-parabola-and-v) · [A2](./02-solved-numericals.md#a2--below-both)

---

<a id="l10"></a>
## 10. Curves that change places

![10. Curves that change places](./assets/learn/l10.webp)

🎬 **Moving picture.** Sine and cosine cross. Each colour is one piece.

![Moving picture: cross](./assets/anim/cross.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

Two runners overtake each other again and again. The distance between them is always positive, no matter who leads. So you must notice each overtaking.


**🤔 Think**

1. Solve $f=g$ for **all** places in the interval.
2. In each piece: who is above?
3. Add the pieces, each upper minus lower.
4. $\sin x=\cos x$: $\tan x=1$: $\frac\pi4,\frac{5\pi}4,\ldots$
5. Periodic: calculate one piece, multiply.
6. No formula for the integral (like $e^{-x^2}$)? Compare with simple curves.

**⭐ Result**

$$\boxed{A=\int_a^b|f-g|\thinspace dx}$$

**🔍 Test it**

$\int_{\pi/4}^{5\pi/4}(\sin x-\cos x)dx=2\sqrt2\approx2.83$. Largest height $\sqrt2$, width $\pi$: rectangle $4.44$, two thirds nearly. Correct in size.

**⚠️ A common wrong idea**

$\int_0^{2\pi}(\sin x-\cos x)dx=0$, "so no area". The area is $4\sqrt2$.

</details>

### ✏️ Now you

![Now you: lesson 10](./assets/learn/l10-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 10](./assets/learn/l10-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** How often do $y=x^3$ and $y=x$ meet?

*Answer:* Three times: $-1,0,1$. Two pieces.

**Step 1 (easy).** Whole area between $y=x^3$ and $y=x$?

*Answer:* $2\cdot\frac14=\mathbf{\frac12}$.

**Step 2 (medium).** Area between $y=\sin x$ and $y=\cos x$ from $0$ to $\frac\pi2$?

*Answer:* $2(\sqrt2-1)=\mathbf{2\sqrt2-2}$.

**Step 3 (hard).** Area between $y=\sin x$ and $y=\sin2x$ from $0$ to $\pi$?

*Answer:* Crossing at $\frac\pi3$. $\int_0^{\pi/3}(\sin2x-\sin x)=\frac14$, $\int_{\pi/3}^\pi(\sin x-\sin2x)=\frac94$: $\mathbf{\frac52}$.

</details>

🎯 **More of this kind:** [M8](./02-solved-numericals.md#m8--sine-and-cosine) · [A9](./02-solved-numericals.md#a9--bars-of-sine-and-cosine) · [A12](./02-solved-numericals.md#a12--estimate-the-area)

---

<a id="l11"></a>
## 11. Areas with an unknown number

![11. Areas with an unknown number](./assets/learn/l11.webp)

🎬 **Moving picture.** The line turns about the green point. The smallest area: the point is the middle of the chord.

![Moving picture: chord](./assets/anim/chord.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

Cut a piece of cake through a given cherry so that the piece is as small as possible. Turn the knife slowly and watch the size. It gets smaller, then larger again.


**🤔 Think**

1. Do the area as always, but keep the letter: $A(m)$.
2. Condition given ($A=36$): solve for $m$. Look for **negative** solutions, too.
3. Smallest or largest: $A'(m)=0$, or complete the square.
4. Halving: area up to $k$ is half of the total.
5. Parabola results make $A(m)$ short: $\frac{(x_2-x_1)^3}6$ with $x_2-x_1=\sqrt D$.

**⭐ Result**

$$\boxed{y=x^2+\ldots\text{ and a line}:\ A=\frac{D^{3/2}}6}$$

**🔍 Test it**

$y=x^2$, $y=mx$: $D=m^2$, $A=\frac{m^3}6$. $m=1$: $\frac16$. Correct.

**⚠️ A common wrong idea**

"Half the area means half the length." For $y^2=x$ up to $x=4$ half of the area is reached at $2.52$, not at $2$.

</details>

### ✏️ Now you

![Now you: lesson 11](./assets/learn/l11-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 11](./assets/learn/l11-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** $A(m)=\frac{m^3}6$ and $m$ doubles. What happens to the area?

*Answer:* It becomes $8$ times as large.

**Step 1 (easy).** $y=x^2$ and $y=c$: area $\frac{32}3$. Find $c$.

*Answer:* $\frac43c^{3/2}=\frac{32}3$: $\mathbf4$.

**Step 2 (medium).** Which $x=k$ halves the area under $y=x^2$ from $0$ to $2$?

*Answer:* $k^3=4$: $\mathbf{\sqrt[3]4}$.

**Step 3 (hard).** A line through $(0,1)$ cuts $y=x^2$. Smallest area?

*Answer:* $D=m^2+4$, smallest $4$: $\frac86=\mathbf{\frac43}$.

</details>

🎯 **More of this kind:** [P35](./03-practice.md#p35--given-area) · [P38](./03-practice.md#p38--halving-line) · [P43](./03-practice.md#p43--steep-enough) · [M15](./02-solved-numericals.md#m15--equal-halves) · [A4](./02-solved-numericals.md#a4--slope-wanted) · [A5](./02-solved-numericals.md#a5--smallest-chord-area) · [A10](./02-solved-numericals.md#a10--best-parameter)

---

<a id="l12"></a>
## 12. Tangents, normals and turned pictures

![12. Tangents, normals and turned pictures](./assets/learn/l12.webp)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

$\ln x$ and $e^x$ are mirror pictures. If one region is hard, look at it in the mirror $y=x$. The area is the same.


**🤔 Think**

1. **Tangent:** contact point, slope $f'$, equation. Where does it cut the axis?
2. The region between curve, tangent and axis: often area under the curve minus a triangle.
3. **Normal** of $y^2=4x$: it meets the parabola a second time. Work with $dy$.
4. **Inverse function** $g$: exchange $x$ and $y$. The area under $g$ is the area between $f$ and the $y$-axis.
5. So nobody must solve $x^3+3x+2=y$.

**⭐ Result**

$$\boxed{\int_0^{f(b)}g(y)\thinspace dy=b\thinspace f(b)-\int_0^bf(x)\thinspace dx\qquad(f(0)=0,\ f\text{ rising})}$$

**🔍 Test it**

$y=x^2$, tangent at $1$: $y=2x-1$, cuts at $\frac12$. $\frac13-\frac12\cdot\frac12\cdot1=\frac1{12}$. Small and positive. Correct.

**⚠️ A common wrong idea**

Taking the triangle from $0$ to the contact point. It begins where the **tangent** meets the axis.

</details>

### ✏️ Now you

![Now you: lesson 12](./assets/learn/l12-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 12](./assets/learn/l12-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Where does the tangent of $y=x^2$ at $t$ cut the $x$-axis?

*Answer:* At $\frac t2$.

**Step 1 (easy).** Area between $y=x^2$, its tangent at $(3,9)$ and the $x$-axis?

*Answer:* $9-\frac12\cdot\frac32\cdot9=\mathbf{\frac94}$.

**Step 2 (medium).** Area between $y=e^x$, its tangent through the origin and the $y$-axis?

*Answer:* Contact $(1,e)$: $\int_0^1(e^x-ex)dx=\mathbf{\frac e2-1}$.

**Step 3 (hard).** $f(x)=x+x^3$, inverse $g$. Area under $g$ from $0$ to $10$?

*Answer:* $f(2)=10$: $20-(2+4)=\mathbf{14}$.

</details>

🎯 **More of this kind:** [P32](./03-practice.md#p32--tangent-and-axis) · [P33](./03-practice.md#p33--tangent-through-the-origin) · [A1](./02-solved-numericals.md#a1--tangent-of-a-lying-parabola) · [A3](./02-solved-numericals.md#a3--logarithm-and-its-square) · [A7](./02-solved-numericals.md#a7--area-of-the-inverse) · [A14](./02-solved-numericals.md#a14--normal-of-a-parabola)

---

<a id="l13"></a>
## 13. Curves with a parameter, and the way back

![13. Curves with a parameter, and the way back](./assets/learn/l13.webp)

🎬 **Moving picture.** A wheel rolls. A point on its rim draws a cycloid. The area under one arch is three wheels.

![Moving picture: roll](./assets/anim/roll.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

A lamp on the rim of a wheel draws arches in the dark. Galileo cut one out of metal and weighed it: about three times the wheel. The integral says: **exactly** three times.


**🤔 Think**

1. The curve is given by $x(t)$, $y(t)$. Strip: $y\cdot dx$, and $dx=\dot x\thinspace dt$.
2. Limits: values of $t$.
3. Cycloid: $y=1-\cos t$, $\dot x=1-\cos t$: $\int_0^{2\pi}(1-\cos t)^2dt=3\pi$.
4. The sign depends on the direction of the walk: take the absolute value.
5. **Way back:** the area up to $x$ is given as $G(x)$. Then the curve is $f=G'$.
6. Area law like "a third of the rectangle": differentiate, solve the simple equation.

**⭐ Result**

$$\boxed{A=\left|\int y\thinspace \dot x\thinspace dt\right|\qquad\int_a^xf=G(x)\Rightarrow f=G'}$$

**🔍 Test it**

Circle $x=\cos t$, $y=\sin t$: $\int_0^{2\pi}\sin t\cdot\sin t\thinspace dt=\pi$. Correct.

**⚠️ A common wrong idea**

$\int y\thinspace dt$. The width of the strip is $dx$, not $dt$.

</details>

### ✏️ Now you

![Now you: lesson 13](./assets/learn/l13-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 13](./assets/learn/l13-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Area up to $x$ is $x^3$. What is the curve?

*Answer:* $y=3x^2$.

**Step 1 (easy).** Ellipse $x=3\cos t$, $y=2\sin t$: area with the formula?

*Answer:* $6\int_0^{2\pi}\sin^2t\thinspace dt=\mathbf{6\pi}$.

**Step 2 (medium).** The area under $f$ from $0$ to $x$ is $x\sin x$. Find $f\left(\frac\pi2\right)$.

*Answer:* $f=\sin x+x\cos x$: $\mathbf1$.

**Step 3 (hard).** $x=t^2$, $y=t-t^3$: area of the loop ($-1\le t\le1$)?

*Answer:* $\left|\int_{-1}^1(t-t^3)2t\thinspace dt\right|=4\left(\frac13-\frac15\right)=\mathbf{\frac8{15}}$.

</details>

🎯 **More of this kind:** [P34](./03-practice.md#p34--cycloid) · [P40](./03-practice.md#p40--find-the-curve) · [P41](./03-practice.md#p41--endless-region) · [A6](./02-solved-numericals.md#a6--function-from-an-area) · [A8](./02-solved-numericals.md#a8--astroid) · [A13](./02-solved-numericals.md#a13--areas-of-tangent-powers)

---

**Next:** [Concepts for revision →](./01-concepts.md) · [Solved Numericals →](./02-solved-numericals.md)
