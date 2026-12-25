# Quadratic Equations — Learn It Step by Step

> **Start here if the chapter is new for you.** From "completing a square with tiles" to where the roots lie and cubic equations.
> You need only: brackets, factorising, square roots and the coordinate plane.
> Already know it? Use [Concepts](./01-concepts.md) for revision.

> 🖨️ **Print it in colour:** [learn.pdf](./assets/learn.pdf)

## 📑 Lessons

1. [Complete the square](#l1) 🎬
2. [The judge under the root](#l2)
3. [Sum and product: roots without solving](#l3)
4. [New equations from old ones](#l4)
5. [The parabola and its three numbers](#l5) 🎬
6. [Greatest and least](#l6)
7. [Where is it positive?](#l7) 🎬
8. [The wavy line](#l8) 🎬
9. [Quadratics in disguise](#l9)
10. [Where do the roots lie?](#l10) 🎬
11. [One root in common](#l11)
12. [Range of a fraction](#l12)
13. [Cubics, and sums of high powers](#l13)

**How to use it:** one or two lessons a day. Guess before you read on. Solve the three steps on paper, then open the answers.

![The road of this chapter](./assets/learn/l0.webp)

---

<a id="l1"></a>
## 1. Complete the square

![1. Complete the square](./assets/learn/l1.webp)

🎬 **Moving picture.** A square with side x and a strip 6x. Cut the strip in two and lay the halves at two sides. A corner of 9 is missing.

![Moving picture: tiles](./assets/anim/tiles.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

Lay tiles: a big square $x^2$ and a strip $6x$. Cut the strip into two halves $3x$ and lay them at two sides. Nearly a new square: only the corner $3\cdot3$ is missing. Add it, and you can take the root.


**🤔 Think**

1. $x^2+6x=16$. Add $9$ on **both** sides: $(x+3)^2=25$.
2. $x+3=\pm5$: $x=2$ or $-8$. Do not forget the minus.
3. The same with letters: $ax^2+bx+c=0$, divide by $a$, half of $\frac ba$, square it. This gives the **formula**.
4. Quicker, if possible: **factorise**. Two numbers with product $c$ and sum $b$. A product is $0$ only if one factor is $0$.

**⭐ Result**

$$\boxed{x=\frac{-b\pm\sqrt{b^2-4ac}}{2a}}$$

**🔍 Test it**

$x^2+6x-16$: $\frac{-6\pm\sqrt{36+64}}2=\frac{-6\pm10}2$: $2$, $-8$. Correct.

**⚠️ A common wrong idea**

Dividing $x^2=5x$ by $x$: "$x=5$". You have thrown away $x=0$. Bring everything to one side: $x(x-5)=0$.

</details>

### ✏️ Now you

![Now you: lesson 1](./assets/learn/l1-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 1](./assets/learn/l1-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Why must one side be $0$ before you factorise?

*Answer:* Only $0$ has the property "one factor must be $0$". From $(x-1)(x-2)=6$ nothing follows at once.

**Step 1 (easy).** Solve $x^2-7x+12=0$ and $2x^2+x-6=0$.

*Answer:* $(x-3)(x-4)$: $\mathbf{3,4}$. $(2x-3)(x+2)$: $\mathbf{\frac32,-2}$.

**Step 2 (medium).** Solve $x^2-4x+1=0$ by completing the square.

*Answer:* $(x-2)^2=3$: $x=\mathbf{2\pm\sqrt3}$.

**Step 3 (hard).** Solve $x^2-2ax+a^2-b^2=0$ for $x$.

*Answer:* $(x-a)^2=b^2$: $x=\mathbf{a\pm b}$.

</details>

🎯 **More of this kind:** [B1](./02-solved-numericals.md#b1--factorising) · [B2](./02-solved-numericals.md#b2--splitting-the-middle-term) · [B3](./02-solved-numericals.md#b3--completing-the-square) · [B4](./02-solved-numericals.md#b4--the-formula) · [P1](./03-practice.md#p1--easy-factors) · [P2](./03-practice.md#p2--no-middle-term) · [P3](./03-practice.md#p3--no-constant) · [P28](./03-practice.md#p28--line-and-parabola)

---

<a id="l2"></a>
## 2. The judge under the root

![2. The judge under the root](./assets/learn/l2.webp)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

In the formula only one place can cause trouble: under the root. $D=b^2-4ac$ decides, before you solve anything, how many roots there are.


**🤔 Think**

1. $D\gt0$: two different real roots. $D=0$: one (double) root $-\frac b{2a}$. $D\lt0$: no real root.
2. $a$, $b$, $c$ rational and $D$ a perfect square: rational roots. Otherwise they come as a pair $p\pm\sqrt q$.
3. "Real roots for all $k$": $D$ itself must be $\ge0$ for all $k$: again a quadratic question.
4. If $a$ and $c$ have different signs, $-4ac\gt0$: always two real roots.

**⭐ Result**

$$\boxed{D=b^2-4ac:\quad D\gt0\text{ two},\quad D=0\text{ one},\quad D\lt0\text{ none (real)}}$$

**🔍 Test it**

$(x-3)^2=x^2-6x+9$: $36-36=0$: one root. Correct.

**⚠️ A common wrong idea**

Forgetting $a\ne0$. $kx^2+2x+1=0$ with "two real roots": $4-4k\gt0$, so $k\lt1$, **and** $k\ne0$.

</details>

### ✏️ Now you

![Now you: lesson 2](./assets/learn/l2-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 2](./assets/learn/l2-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** $a+b+c=0$. Why is $1$ a root?

*Answer:* Put $x=1$: $a+b+c$. The other root is $\frac ca$.

**Step 1 (easy).** For which $k$ has $x^2-6x+k=0$ equal roots?

*Answer:* $36-4k=0$: $\mathbf9$.

**Step 2 (medium).** For which $k$ has $kx^2-4x+1=0$ two different real roots?

*Answer:* $16-4k\gt0$: $k\lt4$, and $k\ne0$: $\mathbf{k\lt4,\ k\ne0}$.

**Step 3 (hard).** Show: $(x-a)(x-b)+(x-b)(x-c)+(x-c)(x-a)=0$ always has real roots.

*Answer:* $3x^2-2(a+b+c)x+(ab+bc+ca)$. $\frac D4=a^2+b^2+c^2-ab-bc-ca=\frac12\left[(a-b)^2+(b-c)^2+(c-a)^2\right]\ge\mathbf0$.

</details>

🎯 **More of this kind:** [B5](./02-solved-numericals.md#b5--nature-of-the-roots) · [B9](./02-solved-numericals.md#b9--equal-roots) · [M6](./02-solved-numericals.md#m6--real-for-all) · [M14](./02-solved-numericals.md#m14--irrational-roots-in-pairs) · [P4](./03-practice.md#p4--discriminant) · [P7](./03-practice.md#p7--equal-roots-again) · [P20](./03-practice.md#p20--real-roots)

---

<a id="l3"></a>
## 3. Sum and product: roots without solving

![3. Sum and product: roots without solving](./assets/learn/l3.webp)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

$(x-\alpha)(x-\beta)$: multiply out. In the middle stands the sum, at the end the product. The equation carries both on its forehead. You can read them without knowing the roots.


**🤔 Think**

1. $(x-\alpha)(x-\beta)=x^2-(\alpha+\beta)x+\alpha\beta$. Compare with $x^2+\frac bax+\frac ca$.
2. $s=\alpha+\beta=-\frac ba$, $p=\alpha\beta=\frac ca$.
3. Everything symmetric can be written with $s$ and $p$: $\alpha^2+\beta^2=s^2-2p$. $\alpha^3+\beta^3=s^3-3ps$. $(\alpha-\beta)^2=s^2-4p$. $\frac1\alpha+\frac1\beta=\frac sp$.
4. Whole-number roots: write a product, for example $(\alpha+1)(\beta+1)=p+s+1$, and list the divisors.

**⭐ Result**

$$\boxed{\alpha+\beta=-\frac ba\qquad\alpha\beta=\frac ca\qquad x^2-sx+p=0}$$

**🔍 Test it**

$x^2-7x+12$: roots $3$, $4$: sum $7$, product $12$, squares $25=49-24$. Correct.

**⚠️ A common wrong idea**

The sum is $+\frac ba$. No: **minus**. The middle term of $(x-3)(x-4)$ is $-7x$.

</details>

### ✏️ Now you

![Now you: lesson 3](./assets/learn/l3-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 3](./assets/learn/l3-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** The roots have opposite signs. What does the product say?

*Answer:* $\frac ca\lt0$. And then they are automatically real.

**Step 1 (easy).** $\alpha$, $\beta$ are the roots of $x^2-5x+3=0$. Find $\alpha^2+\beta^2$ and $\frac1\alpha+\frac1\beta$.

*Answer:* $25-6=\mathbf{19}$. $\mathbf{\frac53}$.

**Step 2 (medium).** Find $\alpha^3+\beta^3$ and $|\alpha-\beta|$ for the same equation.

*Answer:* $125-45=\mathbf{80}$. $\sqrt{25-12}=\mathbf{\sqrt{13}}$.

**Step 3 (hard).** Find all $k$ for which $x^2-kx+2k+3=0$ has only whole-number roots.

*Answer:* $\alpha\beta-2(\alpha+\beta)=3$: $(\alpha-2)(\beta-2)=7$: $(1,7)$ or $(-1,-7)$.

Roots $3,9$: $k=\mathbf{12}$. Roots $1,-5$: $k=\mathbf{-4}$.

</details>

🎯 **More of this kind:** [B6](./02-solved-numericals.md#b6--sum-and-product) · [B7](./02-solved-numericals.md#b7--equation-from-roots) · [B8](./02-solved-numericals.md#b8--sum-of-squares) · [P5](./03-practice.md#p5--sum-and-product) · [P6](./03-practice.md#p6--from-roots) · [P13](./03-practice.md#p13--reciprocals) · [P14](./03-practice.md#p14--square-of-the-difference) · [P15](./03-practice.md#p15--two-numbers) · [P19](./03-practice.md#p19--fourth-powers) · [P35](./03-practice.md#p35--which-are-true) · [M1](./02-solved-numericals.md#m1--cubes-and-reciprocals) · [M4](./02-solved-numericals.md#m4--difference-of-roots) · [P41](./03-practice.md#p41--integer-roots) · [A9](./02-solved-numericals.md#a9--integer-roots)

---

<a id="l4"></a>
## 4. New equations from old ones

![4. New equations from old ones](./assets/learn/l4.webp)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

You want an equation whose roots are each $2$ larger. Do you have to solve the old one? No. Let the new $x$ be the old one plus $2$. Then the old one is $x-2$. Put that in. Done.


**🤔 Think**

1. New root $y=\alpha+2$: old $\alpha=y-2$: replace $x$ by $x-2$.
2. New $y=3\alpha$: replace $x$ by $\frac x3$. New $y=\frac1\alpha$: replace by $\frac1x$: the coefficients appear **backwards**.
3. If the new roots are mixed ($\alpha+\frac1\beta$): new sum, new product, then $x^2-Sx+P=0$.
4. Ratio $m:n$: roots $mk$, $nk$. Then $\frac{b^2}{ac}=\frac{(m+n)^2}{mn}$.

**⭐ Result**

$$\boxed{y=\alpha+h:\ x\to x-h\qquad y=k\alpha:\ x\to\frac xk\qquad y=\frac1\alpha:\ x\to\frac1x}$$

**🔍 Test it**

$x^2-5x+6$ ($2$, $3$). Backwards: $6x^2-5x+1$: roots $\frac12$, $\frac13$. Correct.

**⚠️ A common wrong idea**

Roots $2$ larger, and replacing $x$ by $x+2$. That makes them $2$ **smaller**. Always solve for the **old** one.

</details>

### ✏️ Now you

![Now you: lesson 4](./assets/learn/l4-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 4](./assets/learn/l4-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** An equation reads the same forwards and backwards, like $2x^2-5x+2$. What about its roots?

*Answer:* They are reciprocals: $2$ and $\frac12$.

**Step 1 (easy).** $x^2-3x+1=0$ has the roots $\alpha$, $\beta$. Which equation has $\alpha+2$, $\beta+2$?

*Answer:* $(x-2)^2-3(x-2)+1=\mathbf{x^2-7x+11=0}$.

**Step 2 (medium).** One root of $x^2-6x+k=0$ is twice the other. Find $k$.

*Answer:* $r+2r=6$: $r=2$: $k=2\cdot4=\mathbf8$.

**Step 3 (hard).** $\alpha$, $\beta$ are the roots of $x^2-4x+2=0$. Find the equation with $\alpha+\frac1\beta$, $\beta+\frac1\alpha$.

*Answer:* $S=4+\frac42=6$. $P=2+2+\frac12=\frac92$: $\mathbf{2x^2-12x+9=0}$.

</details>

🎯 **More of this kind:** [M2](./02-solved-numericals.md#m2--new-roots) · [M3](./02-solved-numericals.md#m3--ratio-of-roots) · [P16](./03-practice.md#p16--shifted-roots) · [P17](./03-practice.md#p17--reciprocal-roots) · [P18](./03-practice.md#p18--one-root-doubled) · [P42](./03-practice.md#p42--two-parameters)

---

<a id="l5"></a>
## 5. The parabola and its three numbers

![5. The parabola and its three numbers](./assets/learn/l5.webp)

🎬 **Moving picture.** First a changes, then c, then b. Watch what happens to the opening, the height and the place.

![Moving picture: parab](./assets/anim/parab.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

Throw a ball: its way is a parabola. Three numbers fix it. $a$: open upwards or downwards, narrow or wide. $c$: where it cuts the $y$-axis. $b$: pushes the vertex sideways.


**🤔 Think**

1. $y=a\left(x+\frac b{2a}\right)^2-\frac D{4a}$. So the vertex is at $x=-\frac b{2a}$: in the middle between the roots.
2. $a\gt0$: smile. $a\lt0$: frown. $f(0)=c$. $f(1)=a+b+c$, $f(-1)=a-b+c$.
3. Roots = cuts with the $x$-axis: $D$ tells how many.
4. Reading a graph: $a$ from the opening, $c$ from the $y$-axis, $b$ from the side of the vertex (vertex right of $0$: $b$ and $a$ have different signs).
5. A line touches the parabola: set equal, $D=0$.

**⭐ Result**

$$\boxed{\text{vertex }\left(-\frac b{2a},\ -\frac D{4a}\right)}$$

**🔍 Test it**

$x^2-4x+3$: vertex $x=2$, $y=-\frac44=-1$. Directly: $4-8+3=-1$. Correct.

**⚠️ A common wrong idea**

"$b$ is the slope somewhere, so it does not matter." It does: $b$ is the slope exactly at the $y$-axis. $b\gt0$: it rises there.

</details>

### ✏️ Now you

![Now you: lesson 5](./assets/learn/l5-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 5](./assets/learn/l5-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Why does $c\lt0$ with $a\gt0$ mean two real roots, without any calculation?

*Answer:* At $x=0$ the graph is below the axis, far outside above. So it must cross twice.

**Step 1 (easy).** Find the vertex of $y=2x^2-8x+5$.

*Answer:* $x=2$, $y=8-16+5=-3$: $\mathbf{(2,-3)}$.

**Step 2 (medium).** For which $m$ does $y=mx$ touch $y=x^2+4$?

*Answer:* $x^2-mx+4=0$: $m^2=16$: $\mathbf{\pm4}$.

**Step 3 (hard).** A parabola has the vertex $(3,-4)$ and passes through $(1,0)$. Find it and its second root.

*Answer:* $y=a(x-3)^2-4$, $4a=4$: $\mathbf{y=x^2-6x+5}$. Mirror of $1$ in $3$: $\mathbf5$.

</details>

🎯 **More of this kind:** [B10](./02-solved-numericals.md#b10--vertex) · [P9](./03-practice.md#p9--vertex-form) · [P29](./03-practice.md#p29--tangent-line) · [P36](./03-practice.md#p36--matching-graphs) · [P45](./03-practice.md#p45--a-ball-on-the-moon) · [A3](./02-solved-numericals.md#a3--statements-from-a-graph)

---

<a id="l6"></a>
## 6. Greatest and least

![6. Greatest and least](./assets/learn/l6.webp)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

You have $20$ m of fence for a rectangle. Long and narrow: small area. The best is in the middle. "Greatest" and "least" of a quadratic always sit at the **vertex**.


**🤔 Think**

1. A square is never negative: $5+(x-3)^2$ is least at $x=3$: $5$.
2. $a\gt0$: least value $-\frac D{4a}$ at the vertex. $a\lt0$: greatest.
3. In a problem: write the wanted thing with **one** letter.
4. Only an interval is allowed? Vertex inside: compare it **and** both ends. Vertex outside: only the ends.
5. $x+\frac kx$ for $x\gt0$: $\left(\sqrt x-\sqrt{\frac kx}\right)^2\ge0$: at least $2\sqrt k$.

**⭐ Result**

$$\boxed{x=-\frac b{2a}:\ \text{least }(a\gt0)\text{ or greatest }(a\lt0)=-\frac D{4a}}$$

**🔍 Test it**

Fence: $x(10-x)$: vertex $x=5$: a square, $25$. $4\cdot6=24$, $1\cdot9=9$. Correct.

**⚠️ A common wrong idea**

Taking the vertex although it is not allowed. $x^2-4x$ on $[3,5]$: the vertex $2$ is outside: least $-3$ at $3$, not $-4$.

</details>

### ✏️ Now you

![Now you: lesson 6](./assets/learn/l6-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 6](./assets/learn/l6-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Two numbers have a fixed sum. When is the product greatest, when the sum of squares least?

*Answer:* Both when the numbers are equal.

**Step 1 (easy).** Find the greatest value of $7+4x-x^2$.

*Answer:* $11-(x-2)^2$: $\mathbf{11}$.

**Step 2 (medium).** Find the greatest and least value of $x^2-6x+10$ for $0\le x\le5$.

*Answer:* Vertex $3$: least $\mathbf1$. Ends: $f(0)=10$, $f(5)=5$: greatest $\mathbf{10}$.

**Step 3 (hard).** $\alpha$, $\beta$ are the roots of $x^2-(k-2)x-(k+1)=0$. For which $k$ is $\alpha^2+\beta^2$ least?

*Answer:* $(k-2)^2+2(k+1)=k^2-2k+6=(k-1)^2+5$: $k=\mathbf1$ (value $5$; $D=9\gt0$, so the roots are real).

</details>

🎯 **More of this kind:** [B11](./02-solved-numericals.md#b11--smallest-value) · [P8](./03-practice.md#p8--greatest-value) · [P30](./03-practice.md#p30--profit) · [P39](./03-practice.md#p39--sum-of-reciprocals) · [P44](./03-practice.md#p44--least-value-in-an-interval) · [M13](./02-solved-numericals.md#m13--largest-area) · [A8](./02-solved-numericals.md#a8--greatest-of-a-product) · [A15](./02-solved-numericals.md#a15--smallest-sum-of-squares)

---

<a id="l7"></a>
## 7. Where is it positive?

![7. Where is it positive?](./assets/learn/l7.webp)

🎬 **Moving picture.** A point walks under the parabola x² − 4x + 3. Outside the roots the value is positive, between them negative.

![Moving picture: sign](./assets/anim/sign.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

Look at the picture of a smile with two roots. Outside it is above the axis, between the roots below. This one picture solves every quadratic inequality.


**🤔 Think**

1. Bring all to one side: $f(x)\gt0$. Find the roots. Draw a rough parabola.
2. $a\gt0$: positive **outside**, negative **between**.
3. No roots ($D\lt0$): no change of sign: always the sign of $a$.
4. So "always positive": $a\gt0$ **and** $D\lt0$. "Never negative": $D\le0$.
5. With a parameter before $x^2$: look separately at $a=0$.

**⭐ Result**

$$\boxed{f\gt0\text{ for all }x\iff a\gt0,\ D\lt0}$$

**🔍 Test it**

$x^2-4x+3$: at $0$: $3$ (outside, $+$). At $2$: $-1$ (between, $-$). Correct.

**⚠️ A common wrong idea**

$x^2\gt9$, so $x\gt\pm3$. This sentence means nothing. Draw: outside: $x\lt-3$ **or** $x\gt3$.

</details>

### ✏️ Now you

![Now you: lesson 7](./assets/learn/l7-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 7](./assets/learn/l7-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Why may you not simply divide $x^2\gt5x$ by $x$?

*Answer:* $x$ could be negative: then the sign turns. $x(x-5)\gt0$: $x\lt0$ or $x\gt5$.

**Step 1 (easy).** Solve $x^2-2x-15\lt0$ and $x^2-2x-15\ge0$.

*Answer:* Roots $-3$, $5$: $\mathbf{(-3,5)}$; $\mathbf{(-\infty,-3]\cup[5,\infty)}$.

**Step 2 (medium).** For which $k$ is $x^2+2kx+4\gt0$ for all $x$?

*Answer:* $4k^2-16\lt0$: $\mathbf{-2\lt k\lt2}$.

**Step 3 (hard).** For which $m$ is $mx^2+2mx+3\gt0$ for all $x$?

*Answer:* $m=0$: $3\gt0$: yes. $m\gt0$ and $4m^2-12m\lt0$: $0\lt m\lt3$. Together $\mathbf{0\le m\lt3}$.

</details>

🎯 **More of this kind:** [B12](./02-solved-numericals.md#b12--inequality) · [B13](./02-solved-numericals.md#b13--other-inequality) · [B14](./02-solved-numericals.md#b14--always-positive) · [P10](./03-practice.md#p10--outside) · [P11](./03-practice.md#p11--between) · [P12](./03-practice.md#p12--always-negative) · [P21](./03-practice.md#p21--always-above)

---

<a id="l8"></a>
## 8. The wavy line

![8. The wavy line](./assets/learn/l8.webp)

🎬 **Moving picture.** The sign of a product changes at every simple root. At the double root it only touches and keeps its sign.

![Moving picture: wave](./assets/anim/wave.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

$(x+1)(x-2)(x-4)$: three factors, three gates. Each time you walk through a gate, exactly one factor changes its sign. So the sign of the whole swings: plus, minus, plus, minus.


**🤔 Think**

1. All on one side, $0$ on the other. Everything into factors, above and below.
2. Mark all zeros on a line. Far right all factors are positive: $+$ (if every $x$ has a positive coefficient).
3. From right to left: change the sign at each root with **odd** power. Keep it at **even** power.
4. Zeros of the denominator are always excluded.
5. **Never** multiply by an expression with $x$: you do not know its sign.

**⭐ Result**

$$\boxed{\text{odd power: sign changes}\qquad\text{even power: stays}}$$

**🔍 Test it**

$\frac{x-1}{x+2}$: at $5$: $\frac47$, $+$. At $0$: $-\frac12$, $-$. At $-3$: $4$, $+$. Correct.

**⚠️ A common wrong idea**

$\frac1x\lt1$, so $x\gt1$. But $x=-5$ works too. Right: $\frac{1-x}x\lt0$: $x\lt0$ or $x\gt1$.

</details>

### ✏️ Now you

![Now you: lesson 8](./assets/learn/l8-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 8](./assets/learn/l8-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** In $\frac{(x-1)^2(x-3)}{x+2}\ge0$: why is $1$ a solution, though left and right of it are none?

*Answer:* There the value is $0$, and $\ge$ allows this. A single point.

**Step 1 (easy).** Solve $\frac{x-3}{x+1}\le0$.

*Answer:* $\mathbf{(-1,3]}$.

**Step 2 (medium).** Solve $\frac{2x+1}{x-1}\lt1$.

*Answer:* $\frac{2x+1-x+1}{x-1}=\frac{x+2}{x-1}\lt0$: $\mathbf{(-2,1)}$.

**Step 3 (hard).** Solve $\frac{(x-1)^2(x-3)}{x+2}\ge0$.

*Answer:* Signs from the right: $+$, at $3$ $-$, at $1$ $-$ (even), at $-2$ $+$: $\mathbf{(-\infty,-2)\cup\{1\}\cup[3,\infty)}$.

</details>

🎯 **More of this kind:** [M9](./02-solved-numericals.md#m9--rational-inequality) · [P22](./03-practice.md#p22--double-inequality) · [P23](./03-practice.md#p23--fraction) · [P24](./03-practice.md#p24--with-a-square-factor)

---

<a id="l9"></a>
## 9. Quadratics in disguise

![9. Quadratics in disguise](./assets/learn/l9.webp)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

$x^4-5x^2+4$: fourth power, bad? Say $t=x^2$: $t^2-5t+4$. Often a quadratic only wears a mask. Find the piece that appears once alone and once squared.


**🤔 Think**

1. $x^4$, $x^2$: $t=x^2\ge0$. $9^x$, $3^x$: $t=3^x\gt0$. $x$, $\sqrt x$: $t=\sqrt x\ge0$.
2. $x^2+\frac1{x^2}$ and $x+\frac1x$: $t=x+\frac1x$, then $x^2+\frac1{x^2}=t^2-2$. And $|t|\ge2$.
3. $(x+1)(x+2)(x+3)(x+4)$: multiply outer with outer, inner with inner: both begin with $x^2+5x$.
4. **Roots:** bring the root alone, square, and at the end **test**: squaring brings false solutions.
5. $|x|$: cases, or $t=|x|$, because $x^2=|x|^2$.
6. Nested without end: $x=\sqrt{6+x}$: the inside is again $x$.

**⭐ Result**

$$\boxed{t=\text{the repeated piece}\ \to\ \text{solve}\ \to\ \text{go back}\ \to\ \text{test}}$$

**🔍 Test it**

$x^4-5x^2+4=0$: $t=1$, $4$: $x=\pm1,\pm2$. Four solutions, fourth power. Correct.

**⚠️ A common wrong idea**

Keeping $t=-1$ for $t=3^x$. A power of $3$ is never negative: throw it away.

</details>

### ✏️ Now you

![Now you: lesson 9](./assets/learn/l9-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 9](./assets/learn/l9-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** How many solutions has $x^2-3|x|+2=0$?

*Answer:* $|x|=1$ or $2$: four: $\pm1$, $\pm2$.

**Step 1 (easy).** Solve $4^x-10\cdot2^x+16=0$.

*Answer:* $t=2$, $8$: $x=\mathbf{1,3}$.

**Step 2 (medium).** Solve $\sqrt{x+7}=x-5$.

*Answer:* $x+7=x^2-10x+25$: $x^2-11x+18=0$: $2$, $9$. Test: $2$: $3=-3$ false. $x=\mathbf9$.

**Step 3 (hard).** Solve $2\left(x^2+\frac1{x^2}\right)-9\left(x+\frac1x\right)+14=0$.

*Answer:* $2t^2-9t+10=0$: $t=2$, $\frac52$.

$x+\frac1x=2$: $\mathbf1$. $x+\frac1x=\frac52$: $\mathbf{2,\ \frac12}$.

</details>

🎯 **More of this kind:** [B15](./02-solved-numericals.md#b15--hidden-quadratic) · [M10](./02-solved-numericals.md#m10--root-equation) · [M11](./02-solved-numericals.md#m11--exponential-in-disguise) · [M12](./02-solved-numericals.md#m12--reciprocal-equation) · [P25](./03-practice.md#p25--square-root) · [P26](./03-practice.md#p26--ninths) · [P37](./03-practice.md#p37--modulus) · [P38](./03-practice.md#p38--infinite-fraction) · [P40](./03-practice.md#p40--product-of-four) · [A6](./02-solved-numericals.md#a6--equation-with-modulus) · [A13](./02-solved-numericals.md#a13--nested-roots) · [A14](./02-solved-numericals.md#a14--how-many-solutions)

---

<a id="l10"></a>
## 10. Where do the roots lie?

![10. Where do the roots lie?](./assets/learn/l10.webp)

🎬 **Moving picture.** The parabola is pushed sideways. The three questions are asked each time: D, the vertex, the value at k.

![Moving picture: place](./assets/anim/place.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

"Both roots are greater than $3$." Do not solve for the roots: horrible square roots. Draw the picture you want, and describe it with **three** simple sentences.


**🤔 Think**

Let $a\gt0$ (otherwise multiply by $-1$).

1. **Both greater than** $k$: they exist ($D\ge0$), the vertex is right of $k$, and at $k$ the graph is still above: $f(k)\gt0$.
2. **Both less:** vertex left of $k$, the rest the same.
3. $k$ **between** the roots: only $f(k)\lt0$. $D$ is then positive by itself.
4. **Both between** $k_1$ and $k_2$: $D\ge0$, vertex between, $f(k_1)\gt0$, $f(k_2)\gt0$.
5. **Exactly one** between: $f(k_1)f(k_2)\lt0$ (test the ends separately).

**⭐ Result**

$$\boxed{\text{both}\gt k:\ D\ge0,\ -\tfrac b{2a}\gt k,\ f(k)\gt0\qquad k\text{ between}:\ f(k)\lt0}$$

**🔍 Test it**

$x^2-9x+20$ ($4$, $5$), $k=3$: $D=1$, vertex $4.5$, $f(3)=2$: all three yes. Correct.

**⚠️ A common wrong idea**

Leaving out the vertex. $D\ge0$ and $f(k)\gt0$ also hold when both roots are **smaller** than $k$.

</details>

### ✏️ Now you

![Now you: lesson 10](./assets/learn/l10-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 10](./assets/learn/l10-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Both roots positive: write it with sum and product.

*Answer:* $D\ge0$, sum $\gt0$, product $\gt0$. The same three conditions with $k=0$.

**Step 1 (easy).** For which $m$ does $2$ lie between the roots of $x^2-mx+1=0$?

*Answer:* $f(2)=5-2m\lt0$: $\mathbf{m\gt\frac52}$.

**Step 2 (medium).** For which $m$ are both roots of $x^2-2mx+m^2-1=0$ greater than $3$?

*Answer:* Here the roots are $m\pm1$ ($D=4$): $m-1\gt3$: $\mathbf{m\gt4}$. With the conditions: vertex $m\gt3$, $f(3)=(m-3)^2-1\gt0$: the same.

**Step 3 (hard).** For which $a$ are both roots of $x^2-ax+2=0$ in $(0,3)$?

*Answer:* $D$: $a^2\ge8$. Vertex: $0\lt a\lt6$. $f(0)=2\gt0$. $f(3)=11-3a\gt0$: $a\lt\frac{11}3$.

$\mathbf{2\sqrt2\le a\lt\frac{11}3}$.

</details>

🎯 **More of this kind:** [M7](./02-solved-numericals.md#m7--both-roots-positive) · [M8](./02-solved-numericals.md#m8--opposite-signs) · [P31](./03-practice.md#p31--between-the-roots) · [P32](./03-practice.md#p32--both-less-than-two) · [P43](./03-practice.md#p43--both-conditions) · [A1](./02-solved-numericals.md#a1--between-two-numbers) · [A2](./02-solved-numericals.md#a2--three-between-two) · [A7](./02-solved-numericals.md#a7--matching-conditions) · [A10](./02-solved-numericals.md#a10--two-conditions-on-a-parameter) · [A11](./02-solved-numericals.md#a11--roots-larger-than-a-number)

---

<a id="l11"></a>
## 11. One root in common

![11. One root in common](./assets/learn/l11.webp)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

Two equations share one root. Then this one number satisfies both. So it also satisfies their **difference**. And there the $x^2$ can be thrown out.


**🤔 Think**

1. Let the common root be $r$. Write both equations with $r$.
2. Make the $x^2$ equal, subtract: a linear equation: $r$.
3. Put $r$ in one of them: the condition for the parameter.
4. General: $r=\frac{c_1a_2-c_2a_1}{a_1b_2-a_2b_1}$.
5. **Both** in common: the equations are multiples of each other. This is forced, if one of them has irrational or non-real roots and all coefficients are rational (or real).

**⭐ Result**

$$\boxed{(c_1a_2-c_2a_1)^2=(b_1c_2-b_2c_1)(a_1b_2-a_2b_1)\qquad\text{both: }\frac{a_1}{a_2}=\frac{b_1}{b_2}=\frac{c_1}{c_2}}$$

**🔍 Test it**

$x^2-3x+2$ and $x^2-5x+6$: difference $2x-4$: $r=2$. True for both. Correct.

**⚠️ A common wrong idea**

Stopping at $r$ without putting it back. The difference has a solution, but it must also satisfy the equations themselves.

</details>

### ✏️ Now you

![Now you: lesson 11](./assets/learn/l11-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 11](./assets/learn/l11-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** $x^2+x+1=0$ and $ax^2+bx+c=0$ (real) have one common root. Why $a=b=c$?

*Answer:* The root is not real. Its mirror image is a root of both, too. So both in common: multiples.

**Step 1 (easy).** Which root have $x^2-7x+10=0$ and $x^2-9x+20=0$ in common?

*Answer:* $2x-10=0$: $\mathbf5$ (test: $25-35+10=0$).

**Step 2 (medium).** $x^2+kx+6=0$ and $x^2+3x+2k=0$ have a common root, $k\ne3$. Find it and $k$.

*Answer:* $(k-3)r+6-2k=0$: $r=2$. $4+2k+6=0$: $k=\mathbf{-5}$, root $\mathbf2$. (Second: $4+6-10=0$. Correct.)

**Step 3 (hard).** $x^2+bx+c=0$ and $x^2+cx+b=0$ ($b\ne c$) have a common root. Find $b+c$ and the other roots.

*Answer:* $(b-c)r=b-c$: $r=1$: $b+c=\mathbf{-1}$. Products: the others are $\mathbf c$ and $\mathbf b$.

</details>

🎯 **More of this kind:** [M5](./02-solved-numericals.md#m5--common-root) · [A12](./02-solved-numericals.md#a12--common-root-in-general)

---

<a id="l12"></a>
## 12. Range of a fraction

![12. Range of a fraction](./assets/learn/l12.webp)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

$\frac{x^2+x+1}{x^2+1}$: which heights does it reach? Ask it backwards: "is there an $x$ with this height $y$?" That is a quadratic in $x$. Its judge $D$ answers.


**🤔 Think**

1. Set $y=\frac{\ldots}{\ldots}$, multiply out, sort by $x$.
2. There is a real $x$ exactly if $D\ge0$: a quadratic inequality for $y$.
3. The value of $y$ where the $x^2$ disappears: test separately.
4. First look for a common factor above and below: then there is a hole.
5. Sometimes shorter: divide out: $1+\frac x{x^2+1}$ and $\left|\frac x{x^2+1}\right|\le\frac12$.

**⭐ Result**

$$\boxed{y\text{ is reached}\iff\text{quadratic in }x\text{ has }D\ge0}$$

**🔍 Test it**

$y=1+\frac x{x^2+1}$: from $\frac12$ to $\frac32$. At $x=1$: $\frac32$, at $x=-1$: $\frac12$. Correct.

**⚠️ A common wrong idea**

Putting in $D\gt0$. Equality is allowed: there the highest and lowest points sit.

</details>

### ✏️ Now you

![Now you: lesson 12](./assets/learn/l12-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 12](./assets/learn/l12-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** If the $D$-inequality for $y$ holds for **all** $y$, what is the range?

*Answer:* All real numbers (after testing the special $y$).

**Step 1 (easy).** Find the range of $\frac1{x^2-2x+3}$.

*Answer:* $(x-1)^2+2\ge2$: $\mathbf{\left(0,\frac12\right]}$.

**Step 2 (medium).** Find the range of $\frac{x^2-x+1}{x^2+x+1}$.

*Answer:* $(y-1)x^2+(y+1)x+(y-1)=0$: $(y+1)^2-4(y-1)^2\ge0$: $(3y-1)(3-y)\ge0$: $\mathbf{\left[\frac13,3\right]}$.

**Step 3 (hard).** Show that $\frac{(x-1)(x-3)}{x-2}$ takes every real value.

*Answer:* $x^2-(4+y)x+3+2y=0$: $D=(4+y)^2-12-8y=y^2+4\gt0$ for every $y$. And $x=2$ is never a solution ($4-8-2y+3+2y=-1$). **All** $\mathbb R$.

</details>

🎯 **More of this kind:** [A4](./02-solved-numericals.md#a4--range-of-a-quotient) · [P33](./03-practice.md#p33--range)

---

<a id="l13"></a>
## 13. Cubics, and sums of high powers

![13. Cubics, and sums of high powers](./assets/learn/l13.webp)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

Three roots? The same trick as with two: multiply $(x-\alpha)(x-\beta)(x-\gamma)$ out and compare. And $\alpha^{10}+\beta^{10}$ needs no tenth powers: go down a staircase.


**🤔 Think**

1. $ax^3+bx^2+cx+d$: signs change: $-$, $+$, $-$.
2. $\sum\alpha^2=\left(\sum\alpha\right)^2-2\sum\alpha\beta$.
3. A root is given or easy to guess (divisors of $d$)? Divide it out: a quadratic remains.
4. **Newton's staircase:** $\alpha$ is a root: $a\alpha^2+b\alpha+c=0$. Times $\alpha^{n-2}$; the same for $\beta$; add: $aS_n+bS_{n-1}+cS_{n-2}=0$ with $S_n=\alpha^n+\beta^n$, $S_0=2$.

**⭐ Result**

$$\boxed{\sum\alpha=-\frac ba\quad\sum\alpha\beta=\frac ca\quad\alpha\beta\gamma=-\frac da\qquad aS_n+bS_{n-1}+cS_{n-2}=0}$$

**🔍 Test it**

$x^3-6x^2+11x-6$: roots $1,2,3$: $6$, $2+3+6=11$, $6$. Correct.

**⚠️ A common wrong idea**

The product of the roots of a cubic with $+$: for degree $3$ it is $-\frac da$, for degree $2$ $+\frac ca$. The signs alternate from the left.

</details>

### ✏️ Now you

![Now you: lesson 13](./assets/learn/l13-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 13](./assets/learn/l13-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Roots in AP: $\alpha-d$, $\alpha$, $\alpha+d$. What do you know at once?

*Answer:* The middle one: sum $=3\alpha=-\frac ba$.

**Step 1 (easy).** Roots of $x^3-4x^2+x+6=0$: one is $2$. Find the others.

*Answer:* Sum of the others $2$, product $\frac{-6}2=-3$: $\mathbf{3,-1}$.

**Step 2 (medium).** $\alpha,\beta,\gamma$ are the roots of $x^3-3x^2+4x-1=0$. Find $\alpha^2+\beta^2+\gamma^2$ and $\frac1\alpha+\frac1\beta+\frac1\gamma$.

*Answer:* $9-8=\mathbf1$. $\frac41=\mathbf4$.

**Step 3 (hard).** $\alpha$, $\beta$ are the roots of $x^2-6x-2=0$, $S_n=\alpha^n-\beta^n$. Find $\frac{S_{10}-2S_8}{2S_9}$.

*Answer:* The staircase holds for differences, too: $S_{10}-6S_9-2S_8=0$: $S_{10}-2S_8=6S_9$: $\mathbf3$.

</details>

🎯 **More of this kind:** [M15](./02-solved-numericals.md#m15--three-relations) · [P27](./03-practice.md#p27--cubic-relations) · [P34](./03-practice.md#p34--recursion) · [A5](./02-solved-numericals.md#a5--newtons-trick)

---

**Next:** [Concepts for revision →](./01-concepts.md) · [Solved Numericals →](./02-solved-numericals.md)
