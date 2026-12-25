# Vector Algebra — Learn It Step by Step

> **Start here if the chapter is new for you.** Arrows that can be added, stretched, and multiplied in two ways: one gives a number, one gives a new arrow.
> You need only: coordinates, sine and cosine, and Pythagoras.
> Already know it? Use [Concepts](./01-concepts.md) for revision.

> 🖨️ **Print it in colour:** [learn.pdf](./assets/learn.pdf)

## 📑 Lessons

1. [Add arrows](#l1) 🎬
2. [Arrows as numbers](#l2)
3. [Points between points](#l3) 🎬
4. [Dot: how much they agree](#l4) 🎬
5. [Along and across](#l5) 🎬
6. [Cross: how much they turn](#l6) 🎬
7. [Areas and lines](#l7)
8. [Three arrows, one volume](#l8) 🎬
9. [bac minus cab](#l9)
10. [Identities without fear](#l10)
11. [New axes](#l11) 🎬
12. [Equations with an unknown arrow](#l12) 🎬
13. [Geometry with arrows](#l13)

**How to use it:** one or two lessons a day. Guess before you read on. Solve the three steps on paper, then open the answers.

![The road of this chapter](./assets/learn/l0.webp)

---

<a id="l1"></a>
## 1. Add arrows

![1. Add arrows](./assets/learn/l1.webp)

🎬 **Moving picture.** b turns, the sum grows and shrinks.

![Moving picture: add](./assets/anim/add.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

Walk $5$ km, then $4$ km. How far are you from home? Between $1$ km and $9$ km: it depends on the **turn** you took.


**🤔 Think**

1. A vector is an arrow: length and direction. Where it starts does not matter.
2. Sum: put the tail of $\vec b$ on the tip of $\vec a$.
3. $\vec a-\vec b$: from the tip of $\vec b$ to the tip of $\vec a$.
4. $k\vec a$: longer, shorter, or turned round if $k\lt0$.
5. Unit vector: divide by the length.
6. Length of a sum: square it: $\lvert\vec a+\vec b\rvert^2=a^2+b^2+2ab\cos\theta$.

**⭐ Result**

$$\boxed{\lvert\vec a\pm\vec b\rvert^2=a^2+b^2\pm2\thinspace \vec a\cdot\vec b}$$

**🔍 Test it**

$\theta=0$: $(a+b)^2$. $\theta=90^\circ$: Pythagoras. $\theta=180^\circ$: $(a-b)^2$. Correct.

**⚠️ A common wrong idea**

$\lvert\vec a+\vec b\rvert=a+b$. Only if both point the same way.

</details>

### ✏️ Now you

![Now you: lesson 1](./assets/learn/l1-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 1](./assets/learn/l1-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** $\vec a+\vec b+\vec c=\vec0$ with unit vectors. What figure do they make?

*Answer:* An equilateral triangle, walked round once.

**Step 1 (easy).** $a=6$, $b=8$, right angle: $\lvert\vec a+\vec b\rvert$?

*Answer:* $\mathbf{10}$.

**Step 2 (medium).** $\lvert\vec a\rvert=\lvert\vec b\rvert=\lvert\vec a+\vec b\rvert$: angle?

*Answer:* $1=2+2\cos\theta$: $\mathbf{120^\circ}$.

**Step 3 (hard).** $\vec a+\vec b+\vec c=\vec0$, lengths $2,3,4$: $\vec a\cdot\vec b+\vec b\cdot\vec c+\vec c\cdot\vec a$?

*Answer:* $-\frac{4+9+16}2=\mathbf{-14.5}$.

</details>

🎯 **More of this kind:** [A4](./02-solved-numericals.md#a4--largest-sum) · [B1](./02-solved-numericals.md#b1--unit-vector) · [B2](./02-solved-numericals.md#b2--add-and-scale) · [B9](./02-solved-numericals.md#b9--lengths) · [M1](./02-solved-numericals.md#m1--closed-triangle) · [M2](./02-solved-numericals.md#m2--three-units) · [M7](./02-solved-numericals.md#m7--units) · [P1](./03-practice.md#p1--parallel) · [P2](./03-practice.md#p2--opposite-unit-vector) · [P3](./03-practice.md#p3--largest-and-smallest) · [P16](./03-practice.md#p16--fourth-corner) · [P17](./03-practice.md#p17--three-lengths) · [P18](./03-practice.md#p18--rule-of-the-parallelogram)

---

<a id="l2"></a>
## 2. Arrows as numbers

![2. Arrows as numbers](./assets/learn/l2.webp)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

A fly in a room: $3$ steps to you, $4$ to the right, $12$ up. Its distance from the corner is Pythagoras used twice: $13$.


**🤔 Think**

1. $\vec a=a_1\hat i+a_2\hat j+a_3\hat k$. Adding: part by part.
2. Length: $\sqrt{a_1^2+a_2^2+a_3^2}$.
3. $\overrightarrow{AB}=\vec b-\vec a$: tip minus tail.
4. **Direction cosines:** $\frac{a_1}a,\frac{a_2}a,\frac{a_3}a$: the parts of the unit vector.
5. So $l^2+m^2+n^2=1$. Two angles given: the third has two answers.

**⭐ Result**

$$\boxed{\cos^2\alpha+\cos^2\beta+\cos^2\gamma=1}$$

**🔍 Test it**

$(2,-3,6)$: $\frac4{49}+\frac9{49}+\frac{36}{49}=1$. Correct.

**⚠️ A common wrong idea**

$\alpha+\beta+\gamma=180^\circ$. No! For equal angles each is $54.7^\circ$.

</details>

### ✏️ Now you

![Now you: lesson 2](./assets/learn/l2-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 2](./assets/learn/l2-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Can a vector make $30^\circ$ with the x-axis and $45^\circ$ with the y-axis?

*Answer:* $\frac34+\frac12\gt1$: no.

**Step 1 (easy).** Length of $(1,-2,2)$ and its unit vector?

*Answer:* $\mathbf3$; $\mathbf{\left(\frac13,-\frac23,\frac23\right)}$.

**Step 2 (medium).** Vector of length $14$ along $(3,-2,6)$?

*Answer:* $\mathbf{(6,-4,12)}$.

**Step 3 (hard).** $\sin^2\alpha+\sin^2\beta+\sin^2\gamma$?

*Answer:* $3-1=\mathbf2$.

</details>

🎯 **More of this kind:** [B3](./02-solved-numericals.md#b3--direction-cosines) · [B4](./02-solved-numericals.md#b4--third-angle) · [P4](./03-practice.md#p4--length) · [P5](./03-practice.md#p5--equal-angles) · [P19](./03-practice.md#p19--two-planes)

---

<a id="l3"></a>
## 3. Points between points

![3. Points between points](./assets/learn/l3.webp)

🎬 **Moving picture.** P slides, and its vector is a mixture.

![Moving picture: section](./assets/anim/section.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

Mix red and blue paint. Two parts red, one part blue: the mixture is nearer to red. A point between $A$ and $B$ is such a mixture of $\vec a$ and $\vec b$.


**🤔 Think**

1. $AP:PB=m:n$: $\vec p=\vec a+\frac m{m+n}(\vec b-\vec a)$.
2. Multiply out: $\frac{m\vec b+n\vec a}{m+n}$: $m$ stands by the **far** end.
3. Parts add up to $1$. Both positive: inside.
4. Outside: replace $n$ by $-n$.
5. Centroid: one third of each corner.

**⭐ Result**

$$\boxed{\vec p=\frac{m\vec b+n\vec a}{m+n}}$$

**🔍 Test it**

$m=0$: $P=A$. $n=0$: $P=B$. Correct.

**⚠️ A common wrong idea**

$\frac{m\vec a+n\vec b}{m+n}$: then the point is on the wrong side of the middle.

</details>

### ✏️ Now you

![Now you: lesson 3](./assets/learn/l3-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 3](./assets/learn/l3-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** $\vec p=2\vec a-\vec b$. Where is $P$?

*Answer:* Parts $2$ and $-1$, sum $1$: on the line $AB$, outside, beyond $A$.

**Step 1 (easy).** $A(0,3,1)$, $B(6,0,4)$, ratio $1:2$?

*Answer:* $\mathbf{(2,2,2)}$.

**Step 2 (medium).** In which ratio does the xy-plane divide $(1,2,3)$, $(4,5,-6)$?

*Answer:* $z=0$: $\frac{-6m+3n}{m+n}=0$: $\mathbf{1:2}$.

**Step 3 (hard).** $D$ divides $BC$ in $2:1$, $E$ divides $AD$ in $3:1$. $\vec e$ in $\vec a,\vec b,\vec c$?

*Answer:* $\vec d=\frac{2\vec c+\vec b}3$, $\vec e=\frac{3\vec d+\vec a}4=\mathbf{\frac{\vec a+\vec b+2\vec c}4}$.

</details>

🎯 **More of this kind:** [B5](./02-solved-numericals.md#b5--one-third) · [M8](./02-solved-numericals.md#m8--hexagon) · [P6](./03-practice.md#p6--centroid) · [P20](./03-practice.md#p20--outside)

---

<a id="l4"></a>
## 4. Dot: how much they agree

![4. Dot: how much they agree](./assets/learn/l4.webp)

🎬 **Moving picture.** Same way: large. Right angle: zero. Against: negative.

![Moving picture: dot](./assets/anim/dot.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

Pull a sledge with a rope. Only the part of your pull **along** the road moves it. The dot product counts exactly this part.


**🤔 Think**

1. $\vec a\cdot\vec b=ab\cos\theta$: a **number**.
2. With numbers: $a_1b_1+a_2b_2+a_3b_3$, since $\hat i\cdot\hat j=0$, $\hat i\cdot\hat i=1$.
3. $0$: right angle. Positive: acute. Negative: obtuse.
4. $\vec a\cdot\vec a=a^2$: every length question becomes a dot question.
5. Multiply out as with numbers: $(\vec a+\vec b)\cdot(\vec a-\vec b)=a^2-b^2$.

**⭐ Result**

$$\boxed{\cos\theta=\frac{a_1b_1+a_2b_2+a_3b_3}{ab}}$$

**🔍 Test it**

$(1,0,0)$ and $(1,1,0)$: $\frac1{\sqrt2}$: $45^\circ$. Correct.

**⚠️ A common wrong idea**

From $\vec a\cdot\vec b=\vec a\cdot\vec c$ follows $\vec b=\vec c$. No: only $\vec a\perp(\vec b-\vec c)$.

</details>

### ✏️ Now you

![Now you: lesson 4](./assets/learn/l4-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 4](./assets/learn/l4-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Diagonals of a rhombus: why at right angles?

*Answer:* $(\vec a+\vec b)\cdot(\vec a-\vec b)=a^2-b^2=0$.

**Step 1 (easy).** Angle between $(1,1,0)$ and $(0,1,1)$?

*Answer:* $\mathbf{60^\circ}$.

**Step 2 (medium).** Angle between two space diagonals of a cube?

*Answer:* $(1,1,1)$, $(1,1,-1)$: $\mathbf{\cos^{-1}\frac13}=70.5^\circ$.

**Step 3 (hard).** $\lvert\vec a+\vec b\rvert=\lvert\vec a-\vec b\rvert$: angle?

*Answer:* $\mathbf{90^\circ}$.

</details>

🎯 **More of this kind:** [A9](./02-solved-numericals.md#a9--right-angle-between-sums) · [A12](./02-solved-numericals.md#a12--always-obtuse) · [B6](./02-solved-numericals.md#b6--angle) · [B7](./02-solved-numericals.md#b7--right-angle) · [M3](./02-solved-numericals.md#m3--sum-and-difference) · [M6](./02-solved-numericals.md#m6--unit-vector-of-a-sum) · [P7](./03-practice.md#p7--dot) · [P8](./03-practice.md#p8--work) · [P21](./03-practice.md#p21--equally-inclined) · [P22](./03-practice.md#p22--acute)

---

<a id="l5"></a>
## 5. Along and across

![5. Along and across](./assets/learn/l5.webp)

🎬 **Moving picture.** a stays, b turns: a is split in two parts, again and again.

![Moving picture: split](./assets/anim/split.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

The shadow of a stick on the ground: the light comes from straight above. The shadow is the projection.


**🤔 Think**

1. Shadow of $\vec a$ on $\vec b$: $a\cos\theta=\frac{\vec a\cdot\vec b}b$: a number with sign.
2. As a vector: times $\hat b$: $\frac{\vec a\cdot\vec b}{b^2}\vec b$.
3. The rest is **across**: $\vec a$ minus that.
4. The rest has the length $\frac{\lvert\vec a\times\vec b\rvert}b$: the distance of the tip from the line of $\vec b$.

**⭐ Result**

$$\boxed{\vec a=\frac{\vec a\cdot\vec b}{b^2}\vec b+\vec a_\perp}$$

**🔍 Test it**

Dot of the rest with $\vec b$: $\vec a\cdot\vec b-\frac{\vec a\cdot\vec b}{b^2}b^2=0$. Correct.

**⚠️ A common wrong idea**

$(a\cos\theta)\thinspace \vec b$ as vector projection (coaching notes). It needs the **unit** vector $\hat b$.

</details>

### ✏️ Now you

![Now you: lesson 5](./assets/learn/l5-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 5](./assets/learn/l5-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Projection of $\vec a$ on $\vec b$ equals that of $\vec b$ on $\vec a$. When?

*Answer:* $a=b$, or $\vec a\perp\vec b$.

**Step 1 (easy).** Projection of $(1,2,3)$ on $(2,-1,2)$?

*Answer:* $\mathbf2$.

**Step 2 (medium).** Split $(5,0,0)$ along $(1,2,0)$?

*Answer:* $\mathbf{(1,2,0)+(4,-2,0)}$.

**Step 3 (hard).** Distance of $(3,1,1)$ from the line through the origin along $(1,1,1)$?

*Answer:* $a^2=11$, projection $\frac5{\sqrt3}$: $\sqrt{11-\frac{25}3}=\mathbf{\sqrt{\frac83}}$.

</details>

🎯 **More of this kind:** [A15](./02-solved-numericals.md#a15--shortest) · [B8](./02-solved-numericals.md#b8--projection) · [M4](./02-solved-numericals.md#m4--along-and-across) · [P9](./03-practice.md#p9--on-an-axis) · [P23](./03-practice.md#p23--equal-projections)

---

<a id="l6"></a>
## 6. Cross: how much they turn

![6. Cross: how much they turn](./assets/learn/l6.webp)

🎬 **Moving picture.** The green arrow grows, shrinks and turns over.

![Moving picture: cross](./assets/anim/cross.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

Open a screw: you turn in the plane, the screw moves **out** of the plane. Turn the other way, it goes in.


**🤔 Think**

1. $\vec a\times\vec b$: a **vector**, at right angles to both.
2. Length $ab\sin\theta$. Parallel: zero.
3. Side: right hand, fingers from $\vec a$ to $\vec b$. So $\vec b\times\vec a=-\vec a\times\vec b$.
4. Determinant with $\hat i,\hat j,\hat k$ in the first row. The $\hat j$ part has a minus.
5. Check: dot with $\vec a$ and with $\vec b$ must be $0$.
6. $\sin\theta=\frac{\lvert\vec a\times\vec b\rvert}{ab}$ gives two angles: ask the dot product.

**⭐ Result**

$$\boxed{\vec a\times\vec b=(a_2b_3-a_3b_2,\ a_3b_1-a_1b_3,\ a_1b_2-a_2b_1)}$$

**🔍 Test it**

$\hat i\times\hat j=(0,0,1)=\hat k$. Correct.

**⚠️ A common wrong idea**

$\vec a\times\vec b=\vec a\times\vec c$ gives $\vec b=\vec c$. Only $\vec a\parallel\vec b-\vec c$.

</details>

### ✏️ Now you

![Now you: lesson 6](./assets/learn/l6-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 6](./assets/learn/l6-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Why is $(\hat i\times\hat i)\times\hat j\ne\hat i\times(\hat i\times\hat j)$?

*Answer:* Left: $\vec0$. Right: $\hat i\times\hat k=-\hat j$. Brackets matter.

**Step 1 (easy).** $(1,2,3)\times(4,5,6)$?

*Answer:* $\mathbf{(-3,6,-3)}$.

**Step 2 (medium).** A vector of length $6$ at right angles to $(1,2,2)$ and $(2,1,-2)$?

*Answer:* Cross $(-6,6,-3)$, length $9$: $\mathbf{\pm(-4,4,-2)}$.

**Step 3 (hard).** $(\vec a+2\vec b)\times(2\vec a-\vec b)$?

*Answer:* $-\vec a\times\vec b+4\vec b\times\vec a=\mathbf{-5\thinspace \vec a\times\vec b}$.

</details>

🎯 **More of this kind:** [B10](./02-solved-numericals.md#b10--cross) · [B14](./02-solved-numericals.md#b14--perpendicular-to-both) · [B15](./02-solved-numericals.md#b15--sine-from-cosine) · [M5](./02-solved-numericals.md#m5--three-conditions) · [M12](./02-solved-numericals.md#m12--moment) · [M13](./02-solved-numericals.md#m13--find-b) · [P10](./03-practice.md#p10--units) · [P11](./03-practice.md#p11--itself) · [P24](./03-practice.md#p24--sine) · [P25](./03-practice.md#p25--expand)

---

<a id="l7"></a>
## 7. Areas and lines

![7. Areas and lines](./assets/learn/l7.webp)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

Lay two arrows from one corner: they open a parallelogram. Its area is ready: the length of the cross product.


**🤔 Think**

1. Parallelogram: base $a$, height $b\sin\theta$: $\lvert\vec a\times\vec b\rvert$.
2. Triangle: half.
3. Diagonals $\vec p=\vec a+\vec b$, $\vec q=\vec a-\vec b$: $\vec p\times\vec q=-2\vec a\times\vec b$: so half.
4. Three points on one line: area $0$.
5. Height of a triangle: $\frac{2\cdot\text{area}}{\text{base}}$.

**⭐ Result**

$$\boxed{\text{triangle }ABC:\ \frac12\lvert\overrightarrow{AB}\times\overrightarrow{AC}\rvert}$$

**🔍 Test it**

$(3,0,0)$, $(0,4,0)$, corner in $O$: $\frac12\cdot12=6$. Correct.

**⚠️ A common wrong idea**

Forgetting the half with diagonals.

</details>

### ✏️ Now you

![Now you: lesson 7](./assets/learn/l7-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 7](./assets/learn/l7-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Why is $\frac12\lvert\vec p\times\vec q\rvert$ right for every quadrilateral in a plane?

*Answer:* The two diagonals cut it into four triangles; each has $\frac12\sin$ times the pieces. Together $\frac12pq\sin\theta$.

**Step 1 (easy).** Area of the parallelogram $(1,2,0)$, $(3,1,0)$?

*Answer:* $\mathbf5$.

**Step 2 (medium).** Height from $C$ in the triangle $A(0,0,0)$, $B(2,0,0)$, $C(1,2,2)$?

*Answer:* $\lvert\overrightarrow{AB}\times\overrightarrow{AC}\rvert=4\sqrt2$, base $2$: $\mathbf{2\sqrt2}$.

**Step 3 (hard).** $A(k,1,2)$, $B(3,3,0)$, $C(5,5,-2)$ on one line: $k$?

*Answer:* $\mathbf1$.

</details>

🎯 **More of this kind:** [B11](./02-solved-numericals.md#b11--triangle) · [B12](./02-solved-numericals.md#b12--from-the-diagonals) · [B13](./02-solved-numericals.md#b13--on-one-line) · [M10](./02-solved-numericals.md#m10--triangle-on-the-axes) · [M11](./02-solved-numericals.md#m11--two-equations) · [P12](./03-practice.md#p12--parallelogram) · [P13](./03-practice.md#p13--square-of-sides) · [P14](./03-practice.md#p14--same-line) · [P26](./03-practice.md#p26--area) · [P27](./03-practice.md#p27--height) · [P28](./03-practice.md#p28--values)

---

<a id="l8"></a>
## 8. Three arrows, one volume

![8. Three arrows, one volume](./assets/learn/l8.webp)

🎬 **Moving picture.** Lean it: same volume. Let it sink: zero.

![Moving picture: box](./assets/anim/box.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

A pack of paper sheets: push it sideways, it leans. The volume stays, because floor and **height** stay.


**🤔 Think**

1. Floor: $\lvert\vec b\times\vec c\rvert$.
2. Height: projection of $\vec a$ on $\vec b\times\vec c$.
3. Volume $=\lvert\vec a\cdot(\vec b\times\vec c)\rvert$: a $3\times3$ determinant.
4. Dot and cross may be exchanged: $\vec a\cdot(\vec b\times\vec c)=(\vec a\times\vec b)\cdot\vec c$.
5. **Coplanar:** no height: $0$.
6. Four points: three edges from one point. Tetrahedron: $\frac16$.

**⭐ Result**

$$\boxed{V_{box}=\lvert[\vec a\thinspace \vec b\thinspace \vec c]\rvert,\qquad V_{tetra}=\frac16\lvert[\vec a\thinspace \vec b\thinspace \vec c]\rvert}$$

**🔍 Test it**

Edges $2,3,4$ along the axes: $24$. Correct.

**⚠️ A common wrong idea**

"$[\vec a\thinspace \vec b\thinspace \vec c]\lt0$ means a negative volume." It means left-handed order. Take the absolute value.

</details>

### ✏️ Now you

![Now you: lesson 8](./assets/learn/l8-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 8](./assets/learn/l8-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Why is $[\vec a\thinspace \vec b\thinspace \vec a]=0$?

*Answer:* Two arrows are equal: all lie in one plane.

**Step 1 (easy).** Box of $(1,0,0)$, $(1,1,0)$, $(1,1,1)$?

*Answer:* $\mathbf1$.

**Step 2 (medium).** $k$, so that $(1,1,1)$, $(1,2,3)$, $(2,3,k)$ are coplanar?

*Answer:* Third = sum of the first two: $\mathbf4$.

**Step 3 (hard).** Tetrahedron with the corners $(0,0,0)$, $(1,1,0)$, $(1,0,1)$, $(0,1,1)$: volume?

*Answer:* $\frac26=\mathbf{\frac13}$.

</details>

🎯 **More of this kind:** [A5](./02-solved-numericals.md#a5--leaning-box) · [A11](./02-solved-numericals.md#a11--height) · [M14](./02-solved-numericals.md#m14--coplanar) · [M15](./02-solved-numericals.md#m15--tetrahedron) · [P15](./03-practice.md#p15--unit-cube) · [P29](./03-practice.md#p29--box) · [P30](./03-practice.md#p30--four-points) · [P31](./03-practice.md#p31--zero) · [P32](./03-practice.md#p32--largest-box)

---

<a id="l9"></a>
## 9. bac minus cab

![9. bac minus cab](./assets/learn/l9.webp)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

$\vec b\times\vec c$ stands up from the floor. Cross it with $\vec a$: the result falls back **into** the floor. So it is a mixture of $\vec b$ and $\vec c$.


**🤔 Think**

1. $\vec a\times(\vec b\times\vec c)\perp(\vec b\times\vec c)$: it lies in the plane of $\vec b,\vec c$: $x\vec b+y\vec c$.
2. It is also $\perp\vec a$: $x(\vec a\cdot\vec b)+y(\vec a\cdot\vec c)=0$.
3. So $x=\vec a\cdot\vec c$, $y=-\vec a\cdot\vec b$ (test with $\hat i,\hat j,\hat k$ fixes the factor).
4. Say it: "**bac minus cab**".
5. Useful: a vector in the plane of $\vec b$ and $\vec c$, at right angles to $\vec a$.

**⭐ Result**

$$\boxed{\vec a\times(\vec b\times\vec c)=\vec b(\vec a\cdot\vec c)-\vec c(\vec a\cdot\vec b)}$$

**🔍 Test it**

$\hat i\times(\hat i\times\hat j)=\hat i(\hat i\cdot\hat j)-\hat j(\hat i\cdot\hat i)=-\hat j$; and $\hat i\times\hat k=-\hat j$. Correct.

**⚠️ A common wrong idea**

Using the same formula for $(\vec a\times\vec b)\times\vec c$. That one lies in the plane of $\vec a$ and $\vec b$.

</details>

### ✏️ Now you

![Now you: lesson 9](./assets/learn/l9-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 9](./assets/learn/l9-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** When is $\vec a\times(\vec b\times\vec c)=(\vec a\times\vec b)\times\vec c$?

*Answer:* When $\vec c(\vec a\cdot\vec b)=\vec a(\vec b\cdot\vec c)$: $\vec a\parallel\vec c$, or $\vec b$ at right angles to both.

**Step 1 (easy).** $\hat j\times(\hat k\times\hat j)$?

*Answer:* $\mathbf{\hat k}$.

**Step 2 (medium).** $\vec a\times(\vec a\times\vec b)$ for $\vec a\perp\vec b$, $a=2$?

*Answer:* $\mathbf{-4\vec b}$.

**Step 3 (hard).** $(1,1,1)\times\big((1,0,0)\times(0,1,2)\big)$ with the formula?

*Answer:* $\vec b\cdot3-\vec c\cdot1=\mathbf{(3,-1,-2)}$.

</details>

🎯 **More of this kind:** [A1](./02-solved-numericals.md#a1--angles-from-the-triple-product) · [A6](./02-solved-numericals.md#a6--in-the-plane-across) · [P33](./03-practice.md#p33--three-i) · [P34](./03-practice.md#p34--sum)

---

<a id="l10"></a>
## 10. Identities without fear

![10. Identities without fear](./assets/learn/l10.webp)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

Long products with four vectors look terrible. Two tools open all of them: exchange dot and cross, then bac minus cab.


**🤔 Think**

1. $\sin^2+\cos^2=1$: $\lvert\vec a\times\vec b\rvert^2+(\vec a\cdot\vec b)^2=a^2b^2$.
2. $(\vec a\times\vec b)\cdot(\vec c\times\vec d)$: call $\vec c\times\vec d=\vec e$: $\vec a\cdot(\vec b\times\vec e)$, then bac minus cab.
3. Box product: like a determinant: factors come out, rows may be added.
4. $[\vec a+\vec b\ \ \vec b+\vec c\ \ \vec c+\vec a]$: multiplier determinant $\begin{vmatrix}1&1&0\\0&1&1\\1&0&1\end{vmatrix}=2$.
5. In a test: put in $\hat i,\hat j,\hat k$ and compare the choices.

**⭐ Result**

$$\boxed{[\vec a\times\vec b\ \ \vec b\times\vec c\ \ \vec c\times\vec a]=[\vec a\thinspace \vec b\thinspace \vec c]^2}$$

**🔍 Test it**

$\hat i,\hat j,\hat k$: $[\hat k\thinspace \hat i\thinspace \hat j]=1=1^2$. Correct.

**⚠️ A common wrong idea**

One example proves an identity. It can only show that a choice is **wrong**.

</details>

### ✏️ Now you

![Now you: lesson 10](./assets/learn/l10-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 10](./assets/learn/l10-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Why is $[\vec a-\vec b\ \ \vec b-\vec c\ \ \vec c-\vec a]=0$?

*Answer:* The three add up to $\vec0$: they are coplanar.

**Step 1 (easy).** $a=3$, $b=5$, $\vec a\cdot\vec b=9$: $\lvert\vec a\times\vec b\rvert$?

*Answer:* $\mathbf{12}$.

**Step 2 (medium).** $[\vec a+2\vec b\ \ \vec b+2\vec c\ \ \vec c+2\vec a]$ in $[\vec a\thinspace \vec b\thinspace \vec c]$?

*Answer:* $1+8=\mathbf9$ times.

**Step 3 (hard).** $[\vec a\thinspace \vec b\thinspace \vec c]^2$ from dot products, all three units and at right angles except $\vec a\cdot\vec b=\frac12$?

*Answer:* $\begin{vmatrix}1&\frac12&0\\\frac12&1&0\\0&0&1\end{vmatrix}=\mathbf{\frac34}$.

</details>

🎯 **More of this kind:** [A2](./02-solved-numericals.md#a2--boxes-from-boxes) · [A10](./02-solved-numericals.md#a10--true-or-false) · [P35](./03-practice.md#p35--lagrange) · [P36](./03-practice.md#p36--around) · [P37](./03-practice.md#p37--plus-and-minus)

---

<a id="l11"></a>
## 11. New axes

![11. New axes](./assets/learn/l11.webp)

🎬 **Moving picture.** x and y change, and every point of the plane is reached.

![Moving picture: basis](./assets/anim/basis.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

On a slanted grid of streets you can still say: "two blocks this way, one block that way". You do not need right angles, only two different directions.


**🤔 Think**

1. In a plane: any two non-parallel vectors are enough: $\vec r=x\vec a+y\vec b$.
2. In space: three that are not coplanar: $[\vec a\thinspace \vec b\thinspace \vec c]\ne0$.
3. The numbers are **unique**: so you may compare: $x\vec a+y\vec b=2\vec a-\vec b$ gives $x=2$, $y=-1$.
4. Find them: dot with $\vec b\times\vec c$: only $x$ is left.
5. **Dependent** = one of them is a mixture of the others = determinant zero.

**⭐ Result**

$$\boxed{x=\frac{\vec r\cdot(\vec b\times\vec c)}{\vec a\cdot(\vec b\times\vec c)}}$$

**🔍 Test it**

$\vec r=\vec a$: $x=1$, $y=0$. Correct.

**⚠️ A common wrong idea**

$x=\vec r\cdot\vec a$. Only when the three are at right angles and have length $1$.

</details>

### ✏️ Now you

![Now you: lesson 11](./assets/learn/l11-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 11](./assets/learn/l11-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** $\vec a,\vec b$ not parallel and $(x-2)\vec a+(y+1)\vec b=\vec0$. What follows?

*Answer:* $x=2$ and $y=-1$.

**Step 1 (easy).** $(5,1)=x(1,1)+y(1,-1)$?

*Answer:* $\mathbf{x=3,\ y=2}$.

**Step 2 (medium).** Are $(1,2,3)$, $(4,5,6)$, $(7,8,9)$ a basis?

*Answer:* **No:** the first and third give twice the second.

**Step 3 (hard).** $\vec a,\vec b$ not parallel; $\vec a+k\vec b$ and $3\vec a-\vec b$ parallel: $k$?

*Answer:* $\frac13=\frac k{-1}$: $\mathbf{k=-\frac13}$.

</details>

🎯 **More of this kind:** [A7](./02-solved-numericals.md#a7--new-axes) · [P38](./03-practice.md#p38--independent) · [P39](./03-practice.md#p39--in-a-plane)

---

<a id="l12"></a>
## 12. Equations with an unknown arrow

![12. Equations with an unknown arrow](./assets/learn/l12.webp)

🎬 **Moving picture.** All these r have the same area with b.

![Moving picture: line](./assets/anim/line.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

"Which $\vec r$ gives with $\vec b$ this parallelogram?" Many! The tip may slide along $\vec b$: the area stays.


**🤔 Think**

1. $\vec r\times\vec b=\vec c\times\vec b$: $(\vec r-\vec c)\times\vec b=\vec0$: $\vec r=\vec c+t\vec b$.
2. A second fact, $\vec r\cdot\vec a=k$, fixes $t$.
3. $\vec r\times\vec b=\vec d$ is solvable only if $\vec d\perp\vec b$.
4. $\vec r$ in several places: dot with $\vec a$, cross with $\vec a$, then put together.
5. Never divide by a vector.

**⭐ Result**

$$\boxed{\vec r=\vec c+t\vec b,\qquad t=\frac{k-\vec a\cdot\vec c}{\vec a\cdot\vec b}}$$

**🔍 Test it**

Put in: $\vec r\cdot\vec a=\vec c\cdot\vec a+k-\vec a\cdot\vec c=k$. Correct.

**⚠️ A common wrong idea**

"$\vec r\times\vec b=\vec c\times\vec b$, so $\vec r=\vec c$."

</details>

### ✏️ Now you

![Now you: lesson 12](./assets/learn/l12-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 12](./assets/learn/l12-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** $\vec r\cdot\vec b=0$ and $\vec r\times\vec b=\vec d$ (with $\vec d\perp\vec b$). $\vec r$?

*Answer:* $\vec b\times(\vec r\times\vec b)=b^2\vec r$: $\vec r=\frac{\vec b\times\vec d}{b^2}$.

**Step 1 (easy).** $\vec r\times\hat i=\hat j\times\hat i$ and $\vec r\cdot\hat i=4$?

*Answer:* $\mathbf{\vec r=4\hat i+\hat j}$.

**Step 2 (medium).** $\vec r\times(1,1,0)=(1,2,3)\times(1,1,0)$, $\vec r\cdot(1,0,0)=0$?

*Answer:* $t=-1$: $\mathbf{(0,1,3)}$.

**Step 3 (hard).** Is $\vec r\times(1,0,0)=(1,2,0)$ solvable?

*Answer:* **No:** $(1,2,0)\cdot(1,0,0)\ne0$.

</details>

🎯 **More of this kind:** [A3](./02-solved-numericals.md#a3--line-and-plane) · [A13](./02-solved-numericals.md#a13--unknown-on-both-sides) · [P40](./03-practice.md#p40--line) · [P41](./03-practice.md#p41--both-products)

---

<a id="l13"></a>
## 13. Geometry with arrows

![13. Geometry with arrows](./assets/learn/l13.webp)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

Theorems about triangles that needed half a page become two lines of vector algebra. No figure, no cases.


**🤔 Think**

1. Choose a clever origin: a corner, the centre of the circle.
2. **Bisector:** $\hat b+\hat c$ (unit vectors: a rhombus). It divides $BC$ in $AB:AC$.
3. **Circumcentre as origin:** $a=b=c=R$; orthocentre $\vec h=\vec a+\vec b+\vec c$.
4. **Weights:** $x\overrightarrow{PA}+y\overrightarrow{PB}+z\overrightarrow{PC}=\vec0$: areas opposite to the corners are $x:y:z$.
5. Midpoints of any quadrilateral: parallelogram.

**⭐ Result**

$$\boxed{\text{bisector at }A:\ \hat b+\hat c,\qquad BD:DC=AB:AC}$$

**🔍 Test it**

Weights $1:1:1$: three equal areas: the centroid. Correct.

**⚠️ A common wrong idea**

Bisector $=\vec b+\vec c$. That is the direction of the **median**.

</details>

### ✏️ Now you

![Now you: lesson 13](./assets/learn/l13-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 13](./assets/learn/l13-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Why is $G$ always between $O$ and $H$?

*Answer:* $\vec g=\frac{\vec a+\vec b+\vec c}3=\frac{\vec h}3$ with origin $O$: one third of the way.

**Step 1 (easy).** Bisector direction of $(3,0,4)$ and $(0,5,0)$?

*Answer:* $\frac15(3,0,4)+(0,1,0)$: $\mathbf{(3,5,4)}$.

**Step 2 (medium).** $\overrightarrow{PA}+\overrightarrow{PB}+4\overrightarrow{PC}=\vec0$: area $PAB$ : area $ABC$?

*Answer:* $\mathbf{4:6=2:3}$.

**Step 3 (hard).** In a triangle $\overrightarrow{AB}\cdot\overrightarrow{AC}=6$, $AB=3$, $AC=4$. $BC$?

*Answer:* $9+16-12=13$: $\mathbf{\sqrt{13}}$.

</details>

🎯 **More of this kind:** [A8](./02-solved-numericals.md#a8--foot-of-the-bisector) · [A14](./02-solved-numericals.md#a14--areas-inside) · [M9](./02-solved-numericals.md#m9--bisector) · [P42](./03-practice.md#p42--medians) · [P43](./03-practice.md#p43--circumcentre) · [P44](./03-practice.md#p44--semicircle) · [P45](./03-practice.md#p45--midpoints)

---

**Next:** [Concepts for revision →](./01-concepts.md) · [Solved Numericals →](./02-solved-numericals.md)
