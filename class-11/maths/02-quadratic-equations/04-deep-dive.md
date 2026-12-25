# Quadratic Equations — Deep Dive

> The methods behind the questions. Read after the [Concepts](./01-concepts.md).

> 🖨️ **Print it in colour:** [deep-dive.pdf](./assets/deep-dive.pdf)

## 📑 Index

1. [Where the formula comes from](#1-where-the-formula-comes-from)
2. [Six signs from one graph](#2-six-signs-from-one-graph)
3. [Newton's trick for high powers](#3-newton-s-trick-for-high-powe)
4. [Position of roots: draw, then write](#4-position-of-roots-draw-then)
5. [Separate the parameter](#5-separate-the-parameter)
6. [Integer roots](#6-integer-roots)
7. [When is a second-degree expression a product of lines?](#7-when-is-a-second-degree-expr)
8. [Quadratics in physics](#8-quadratics-in-physics)
9. [How astronomers use quadratics](#9-how-astronomers-use-quadrati)
10. [Exam traps checklist](#10-exam-traps-checklist)

Related: [Concepts](./01-concepts.md) · [Solved Numericals](./02-solved-numericals.md) · [Formula Sheet](./05-formula-recap.md)

---

<a id="1-where-the-formula-comes-from"></a>
## 1. Where the formula comes from

![1. Where the formula comes from](./assets/cards/d1.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Multiply $ax^2+bx+c=0$ by $4a$ and complete the square:
$$4a^2x^2+4abx+b^2=b^2-4ac\quad\Rightarrow\quad(2ax+b)^2=D$$

Now everything is visible: a square on the left can only equal a number $D\ge0$ for real $x$. $D=0$ gives one value, $D>0$ two.

> [!NOTE]
> The method of multiplying by $4a$ was described by the Indian mathematician Sridhara more than a thousand years ago. In India the formula carries his name.

</details>

---

<a id="2-six-signs-from-one-graph"></a>
## 2. Six signs from one graph

![2. Six signs from one graph](./assets/cards/d2.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

| Look at | Tells |
|---|---|
| opening | sign of $a$ |
| height at $x=0$ | sign of $c$ |
| side of the vertex | sign of $b$ (with $a$) |
| number of meeting points | sign of $D$ |
| height at $x=1$ | sign of $a+b+c$ |
| height at $x=-1$ | sign of $a-b+c$ |

> [!TIP]
> $4a+2b+c$ is the height at $x=2$. Expressions like this are always heights.

</details>

---

<a id="3-newton-s-trick-for-high-powe"></a>
## 3. Newton's trick for high powers

![3. Newton's trick for high powers](./assets/cards/d3.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$\alpha$ is a root of $ax^2+bx+c=0$. Multiply by $\alpha^{n-2}$, do the same for $\beta$, and add:
$$a\thinspace S_n+b\thinspace S_{n-1}+c\thinspace S_{n-2}=0,\qquad S_n=\alpha^n+\beta^n$$

It also holds for $S_n=\alpha^n-\beta^n$ and for every $S_n=p\alpha^n+q\beta^n$.

**Example:** $x^2-x-1=0$: $S_n=S_{n-1}+S_{n-2}$ with $S_0=2$, $S_1=1$: $2,1,3,4,7,11,18$.

> [!IMPORTANT]
> If a question shows powers like $\alpha^{10}$, nobody expects you to calculate them. Look for this relation.

</details>

---

<a id="4-position-of-roots-draw-then"></a>
## 4. Position of roots: draw, then write

![4. Position of roots: draw, then write](./assets/cards/d4.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Do not learn the table. Ask three questions about the picture:

1. Does the parabola reach the axis? → $D$
2. On which side is the vertex? → $-\dfrac b{2a}$
3. Is it above or below the axis at the border? → $f(k)$

**Example:** both roots of $x^2-2x+k=0$ real and less than $2$: $D\ge0$ gives $k\le1$, vertex $1<2$ is fine, $f(2)=k>0$. So $0<k\le1$.

**Why all three?** Without the vertex condition both roots could be on the wrong side. Without $f(k)>0$ the border could lie between the roots.

> [!TIP]
> Is $D$ a perfect square in the parameter? Then write down the roots directly. It is faster. See [A1](./02-solved-numericals.md#a1--between-two-numbers).

</details>

---

<a id="5-separate-the-parameter"></a>
## 5. Separate the parameter

![5. Separate the parameter](./assets/cards/d5.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Sometimes a parameter can be isolated: $x^2-4x+3=k$. Then draw $y=x^2-4x+3$ **once** and move the horizontal line $y=k$.

Number of real solutions of $|x^2-4x+3|=k$:

| $k$ | Solutions |
|---|---|
| $k<0$ | $0$ |
| $k=0$ | $2$ |
| $0<k<1$ | $4$ |
| $k=1$ | $3$ |
| $k>1$ | $2$ |

> [!TIP]
> "How many solutions for which $k$?" → graph and horizontal line.

</details>

---

<a id="6-integer-roots"></a>
## 6. Integer roots

![6. Integer roots](./assets/cards/d6.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Remove the parameter from sum and product, then factorise.

**Example:** $\alpha+\beta=k$, $\alpha\beta=k+3$.
$$\alpha\beta-\alpha-\beta=3\quad\Rightarrow\quad(\alpha-1)(\beta-1)=4$$

Now list the divisors of $4$, **also the negative ones**.

> [!NOTE]
> Second way: for integer roots of $x^2+bx+c=0$ with integers $b$, $c$ the discriminant must be a perfect square: $D=m^2$, again a product.

</details>

---

<a id="7-when-is-a-second-degree-expr"></a>
## 7. When is a second-degree expression a product of lines?

![7. When is a second-degree expression a product of lines?](./assets/cards/d7.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$ax^2+2hxy+by^2+2gx+2fy+c$ splits into two linear factors (over the complex numbers) if
$$abc+2fgh-af^2-bg^2-ch^2=0$$

**Why?** Read it as a quadratic in $x$. It splits if its discriminant is a perfect square in $y$, so the discriminant **of the discriminant** is $0$.

You will meet this again in the chapter on straight lines.

</details>

---

<a id="8-quadratics-in-physics"></a>
## 8. Quadratics in physics

![8. Quadratics in physics](./assets/cards/d8.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

| Problem | Quadratic |
|---|---|
| height of a ball | $h=ut-\frac12gt^2$: vertex = highest point, roots = start and landing |
| two times for one height | sum of the times $=\dfrac{2u}g$, by sum of roots |
| largest range on level ground | $\sin2\theta$ greatest: $45^\circ$ |
| can the ball reach a point? | quadratic in $\tan\theta$: $D\ge0$ |

> [!TIP]
> In projectile questions $D=0$ means "just reaches": the border of the region that can be hit.

</details>

---

<a id="9-how-astronomers-use-quadrati"></a>
## 9. How astronomers use quadratics

![9. How astronomers use quadratics](./assets/cards/d9.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

**Mirrors.** The main mirror of most large telescopes has the shape of a parabola turned about its axis, or a shape very close to it. All rays parallel to the axis meet in one point, the focus.

**A liquid mirror.** Turn a bowl of mercury slowly at constant speed. Its surface becomes a paraboloid by itself: $y=\dfrac{\omega^2x^2}{2g}$. In 2022 the International Liquid Mirror Telescope at Devasthal in Uttarakhand started observing with such a mirror, $4$ m wide.

**Transit of a planet.** The moments when a planet starts and ends its passage across the disc of a star are the two roots of a quadratic. $D<0$ means: seen from the Earth it misses the disc.

> [!NOTE]
> For a planet moving on a straight path past the star's disc: distance from the centre squared $=b^2+v^2t^2$. Set it equal to $R^2$.

</details>

---

<a id="10-exam-traps-checklist"></a>
## 10. Exam traps checklist

![10. Exam traps checklist](./assets/cards/d10.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

- [ ] Coefficient of $x^2$ may be $0$.
- [ ] Never divide by $x$.
- [ ] $x^2>9$ means $x<-3$ or $x>3$.
- [ ] Always positive: $a>0$ **and** $D<0$.
- [ ] Check after squaring.
- [ ] New roots: use the inverse replacement.
- [ ] Do not multiply an inequality by something with unknown sign.
- [ ] $|x|$ can give four roots.
- [ ] Both roots positive: $D\ge0$ too.
- [ ] Irrational pairs need rational coefficients, complex pairs real ones.

</details>

---

