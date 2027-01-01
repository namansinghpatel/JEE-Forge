# Ray Optics — Concepts

> **Class 12 · Physics · Chapter 9** — mirrors, bending of light, apparent depth, total reflection, curved surfaces, lenses, prisms and colours, eye, microscope and telescope, then silvered and cut lenses, two media, moving images and layers
> **Prerequisites:** sine and small angles, similar triangles, speed of light in matter (Chapter 8)
> **JEE weightage:** Very high: two questions in many JEE Main papers (lens and mirror formula, total reflection, prism, instruments). In Advanced one of the favourite chapters: combined systems, silvered lenses, prisms at the limit.

> 🌱 **New to this chapter? Start with [Learn It Step by Step](./00-learn.md).** This page is the bridge from learning to solving: open **🧭 Use it** in every section.

> 🖨️ **Print it in colour:** [concepts.pdf](./assets/concepts.pdf)

## 📑 Index

**Stuck on a question? Start here:** [🧭 Which idea do I need?](#which-idea)

1. [Mirrors](#1-mirrors)
2. [Bending of light](#2-bending-of-light)
3. [Slab and depth](#3-slab-and-depth)
4. [Total reflection](#4-total-reflection)
5. [One curved surface](#5-one-curved-surface)
6. [Lenses](#6-lenses)
7. [Power and several lenses](#7-power-and-several-lenses)
8. [Prism](#8-prism)
9. [Colours](#9-colours)
10. [Eye and magnifier](#10-eye-and-magnifier)
11. [Compound microscope](#11-compound-microscope)
12. [Telescope](#12-telescope)

**Advanced (JEE Main & Advanced depth):**

13. [Changed lenses](#13-changed-lenses)
14. [Two media at a lens](#14-two-media-at-a-lens)
15. [Moving object](#15-moving-object)
16. [The lens stands sharp twice](#16-the-lens-stands-sharp-twice)
17. [Layers](#17-layers)
18. [Prism at the limit](#18-prism-at-the-limit)
19. [Two prisms, two lenses](#19-two-prisms-two-lenses)
20. [🔭 Go deeper: which problem trains which idea](#20-go-deeper-which-problem-trai)

Related: [Solved Numericals](./02-solved-numericals.md) · [Practice Range](./03-practice.md) · [Deep Dive](./04-deep-dive.md) · [Formula Sheet](./05-formula-recap.md) · [🎓 IIT-JEE Zone](./06-iit-jee.md)

---

## 🗺️ Concept map

![Ray Optics concept map](./assets/cards/c0.webp)

---

<a id="which-idea"></a>
## 🧭 Which idea do I need?

![Which idea do I need?](./assets/cards/which-idea.webp)

<details><summary>📝 Text version (with links)</summary>

| The question says | Think of | Section |
|---|---|---|
| a mirror, plane or curved | $\frac1v+\frac1u=\frac1f$, $m=-\frac vu$ | [1](#1-mirrors) |
| a ray goes into another medium | $n_1\sin i=n_2\sin r$ | [2](#2-bending-of-light) |
| "how deep does it seem", a slab | $\frac hn$; shift $t\left(1-\frac1n\right)$ | [3](#3-slab-and-depth) |
| "no light comes out", fibre, circle of light | critical angle $\sin C=\frac{n_2}{n_1}$ | [4](#4-total-reflection) |
| one round surface, ball, bubble | $\frac{n_2}v-\frac{n_1}u=\frac{n_2-n_1}R$ | [5](#5-one-curved-surface) |
| thin lens | $\frac1v-\frac1u=\frac1f$, $m=\frac vu$; lens maker | [6](#6-lenses) |
| dioptre, lenses in a row | powers add; image of one = object of the next | [7](#7-power-and-several-lenses) |
| prism, smallest deviation | $r_1+r_2=A$; $n=\frac{\sin\frac{A+\delta}2}{\sin\frac A2}$ | [8](#8-prism) |
| "colours", "dispersion" | $(n_v-n_r)A$, dispersive power | [9](#9-colours) |
| eye, glasses, magnifier | near point, far point, $\frac Df$ | [10](#10-eye-and-magnifier) |
| two lenses for something small | backwards from the eyepiece | [11](#11-compound-microscope) |
| telescope | $\frac{f_o}{f_e}$, $f_o+f_e$ | [12](#12-telescope) |
| silvered, cut, or in water | which surfaces are left? powers add | [13](#13-changed-lenses) |
| different media on both sides of a lens | surface after surface | [14](#14-two-media-at-a-lens) |
| the object moves | $v_i=-m^2v_o$ (mirror) | [15](#15-moving-object) |
| two sharp pictures, same distance to the screen | $f=\frac{D_0^2-d^2}{4D_0}$ | [16](#16-the-lens-stands-sharp-twice) |
| $n$ changes layer by layer | $n\sin\theta$ stays | [17](#17-layers) |
| "a ray just comes out of the prism" | $r_2=C$, go backwards | [18](#18-prism-at-the-limit) |
| prisms or lenses against colour errors | dispersion cancels, bending stays | [19](#19-two-prisms-two-lenses) |

</details>

---

<a id="1-mirrors"></a>
## 1. Mirrors

![1. Mirrors](./assets/cards/c1.webp)

🎬 **Moving picture.** The object walks towards a concave mirror. The image runs away, and jumps behind the mirror at F.

![Moving picture: mirror](./assets/anim/mirror.svg)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$$\boxed{\frac1v+\frac1u=\frac1f=\frac2R,\qquad m=-\frac vu}$$

- concave: $f\lt0$. Convex: $f\gt0$: always upright, small, behind the mirror
- plane: image as far behind as the object in front; mirror turned by $\theta$: ray turns by $2\theta$
- two mirrors at $\theta$: $\frac{360^\circ}\theta-1$ images (if $\frac{360^\circ}\theta$ is even)

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![1. How to use it](./assets/cards/c1-use.webp)

**When do I use it?**

- Mirrors of any shape.

**When does it fail?** Put in numbers **with** signs, real object $u\lt0$.

**Do not mix it up with.** Concave: $f\lt0$. Convex: $f\gt0$.

**Small example.** Concave, $f=10$ cm, object at $20$ cm?

Image at $20$ cm, $m=-1$.

**30-second question.** Negative $m$ means?

<details><summary>Answer</summary>

Upside down (real).

</details>

</details>

📖 [Lesson 1: Mirrors and signs](./00-learn.md#l1) · ✏️ [B1](./02-solved-numericals.md#b1) [B2](./02-solved-numericals.md#b2) [B3](./02-solved-numericals.md#b3) [M1](./02-solved-numericals.md#m1) [A12](./02-solved-numericals.md#a12) · 🎓 [JM1](./06-iit-jee.md#jm1) [JM2](./06-iit-jee.md#jm2) [JM8](./06-iit-jee.md#jm8)

---

<a id="2-bending-of-light"></a>
## 2. Bending of light

![2. Bending of light](./assets/cards/c2.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$$\boxed{n_1\sin i=n_2\sin r,\qquad n=\frac cv}$$

Into the denser medium: towards the normal. $f$ stays, $\lambda\to\frac\lambda n$.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![2. How to use it](./assets/cards/c2-use.webp)

**When do I use it?**

- Light crosses a surface.

**When does it fail?** Angles belong to the **normal**.

**Do not mix it up with.** Into the denser medium: to the normal.

**Small example.** $i=0°$?

No bending.

**30-second question.** What stays the same?

<details><summary>Answer</summary>

The frequency.

</details>

</details>

📖 [Lesson 2: Bending](./00-learn.md#l2) · ✏️ [B4](./02-solved-numericals.md#b4) [M2](./02-solved-numericals.md#m2) · 🎓 [JA4](./06-iit-jee.md#ja4) [JA5](./06-iit-jee.md#ja5) [JA7](./06-iit-jee.md#ja7)

---

<a id="3-slab-and-depth"></a>
## 3. Slab and depth

![3. Slab and depth](./assets/cards/c3.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

| What | Formula |
|---|---|
| sideways shift | $d=\frac{t\sin(i-r)}{\cos r}$ |
| seen from above | $h'=\frac hn$ |
| lifted by | $t\left(1-\frac1n\right)$ |
| several layers | $h'=\frac{h_1}{n_1}+\frac{h_2}{n_2}+\ldots$ |

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![3. How to use it](./assets/cards/c3-use.webp)

**When do I use it?**

- Looking into water or through glass.

**When does it fail?** $\dfrac hn$ holds only when looking straight down.

**Do not mix it up with.** From outside: less deep. From inside water: **higher**.

**Small example.** $n=1.5$, $3$ cm glass?

Shift $1$ cm.

**30-second question.** Does the shift depend on the place of the slab?

<details><summary>Answer</summary>

No.

</details>

</details>

📖 [Lesson 3: Not as deep as it looks](./00-learn.md#l3) · ✏️ [B5](./02-solved-numericals.md#b5) [M2](./02-solved-numericals.md#m2) [M15](./02-solved-numericals.md#m15) [A13](./02-solved-numericals.md#a13) · 🎓 [JM4](./06-iit-jee.md#jm4) [JA9](./06-iit-jee.md#ja9)

---

<a id="4-total-reflection"></a>
## 4. Total reflection

![4. Total reflection](./assets/cards/c4.webp)

🎬 **Moving picture.** The ray in water leans more and more. Beyond the critical angle nothing comes out.

![Moving picture: tir](./assets/anim/tir.svg)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

From dense to thin **and** $i\gt C$:
$$\boxed{\sin C=\frac{n_2}{n_1}\quad\left(=\frac1n\text{ against air}\right)}$$

Fibre: enters if $\sin i_{max}=\sqrt{n_1^2-n_2^2}$. Also: diamond, mirage, prism in binoculars.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![4. How to use it](./assets/cards/c4-use.webp)

**When do I use it?**

- Light comes from the denser side.

**When does it fail?** Never from air into glass.

**Do not mix it up with.** $i\lt C$: part comes out. $i\gt C$: all goes back.

**Small example.** $n=2$ against air?

$C=30°$.

**30-second question.** Larger $n$: $C$?

<details><summary>Answer</summary>

Smaller.

</details>

</details>

📖 [Lesson 4: The perfect mirror](./00-learn.md#l4) · ✏️ [B6](./02-solved-numericals.md#b6) [M3](./02-solved-numericals.md#m3) [M4](./02-solved-numericals.md#m4) [M13](./02-solved-numericals.md#m13)

---

<a id="5-one-curved-surface"></a>
## 5. One curved surface

![5. One curved surface](./assets/cards/c5.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$$\boxed{\frac{n_2}v-\frac{n_1}u=\frac{n_2-n_1}R,\qquad m=\frac{n_1v}{n_2u}}$$

$R$ plus if the centre lies behind the surface (along the light).

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![5. How to use it](./assets/cards/c5-use.webp)

**When do I use it?**

- Only one curved surface at a time.

**When does it fail?** The lens formula does not hold here.

**Do not mix it up with.** $n_1$: where the light comes from.

**Small example.** Flat surface: $R$?

$\infty$: $v=\dfrac{n_2}{n_1}u$.

**30-second question.** Two surfaces?

<details><summary>Answer</summary>

Image of the first is object of the second.

</details>

</details>

📖 [Lesson 5: One round surface](./00-learn.md#l5) · ✏️ [B7](./02-solved-numericals.md#b7) [M11](./02-solved-numericals.md#m11) [M12](./02-solved-numericals.md#m12)

---

<a id="6-lenses"></a>
## 6. Lenses

![6. Lenses](./assets/cards/c6.webp)

🎬 **Moving picture.** The object walks through 2F and F. Watch the size of the image.

![Moving picture: lens](./assets/anim/lens.svg)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$$\boxed{\frac1v-\frac1u=\frac1f,\qquad\frac1f=(n-1)\left(\frac1{R_1}-\frac1{R_2}\right),\qquad m=\frac vu}$$

| Object (convex lens) | Image |
|---|---|
| beyond $2F$ | real, small, between $F$ and $2F$ |
| at $2F$ | real, equal, at $2F$ |
| between $F$ and $2F$ | real, **large**, beyond $2F$ |
| inside $F$ | virtual, upright, large |

Concave lens: always virtual, upright, small.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![6. How to use it](./assets/cards/c6-use.webp)

**When do I use it?**

- A thin lens in one medium.

**When does it fail?** Mirror $m=-\dfrac vu$, lens $m=+\dfrac vu$.

**Do not mix it up with.** $R_1$, $R_2$ have signs, too.

**Small example.** $f=10$, object at $20$ cm?

$20$ cm behind, $m=-1$.

**30-second question.** Object inside $f$?

<details><summary>Answer</summary>

Virtual, upright, larger.

</details>

</details>

📖 [Lesson 6: Lenses](./00-learn.md#l6) · ✏️ [B8](./02-solved-numericals.md#b8) [B9](./02-solved-numericals.md#b9) [B11](./02-solved-numericals.md#b11) [M5](./02-solved-numericals.md#m5) [M14](./02-solved-numericals.md#m14) [A6](./02-solved-numericals.md#a6) · 🎓 [JM2](./06-iit-jee.md#jm2) [JM5](./06-iit-jee.md#jm5) [JM6](./06-iit-jee.md#jm6)

---

<a id="7-power-and-several-lenses"></a>
## 7. Power and several lenses

![7. Power and several lenses](./assets/cards/c7.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$$\boxed{P=\frac1{f\text{ (m)}},\quad P=P_1+P_2,\quad\frac1F=\frac1{f_1}+\frac1{f_2}-\frac d{f_1f_2}}$$

Not in contact: image of lens 1 is the object of lens 2. $m=m_1m_2$.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![7. How to use it](./assets/cards/c7-use.webp)

**When do I use it?**

- More than one lens.

**When does it fail?** Powers add simply only in **contact**.

**Do not mix it up with.** $P$ in dioptre needs $f$ in metre.

**Small example.** $f=50$ cm?

$+2$ D.

**30-second question.** Light comes together behind the next lens: $u$?

<details><summary>Answer</summary>

Positive.

</details>

</details>

📖 [Lesson 7: Powers and chains](./00-learn.md#l7) · ✏️ [B10](./02-solved-numericals.md#b10) [M6](./02-solved-numericals.md#m6) · 🎓 [JM3](./06-iit-jee.md#jm3) [JM5](./06-iit-jee.md#jm5) [JA1](./06-iit-jee.md#ja1)

---

<a id="8-prism"></a>
## 8. Prism

![8. Prism](./assets/cards/c8.webp)

🎬 **Moving picture.** The angle of incidence changes. The deviation has a smallest value when the ray goes through symmetrically.

![Moving picture: prism](./assets/anim/prism.svg)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$$r_1+r_2=A,\qquad\delta=i+e-A$$
$$\boxed{n=\frac{\sin\frac{A+\delta_m}2}{\sin\frac A2}}$$

Smallest deviation: $i=e$, $r_1=r_2=\frac A2$. Thin prism: $\delta=(n-1)A$.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![8. How to use it](./assets/cards/c8-use.webp)

**When do I use it?**

- A prism bends a ray.

**When does it fail?** $(n-1)A$ is only for small $A$.

**Do not mix it up with.** $r_1+r_2=A$, $\delta=i+e-A$.

**Small example.** Smallest deviation: $r$?

$\dfrac A2$.

**30-second question.** And $i$, $e$?

<details><summary>Answer</summary>

Equal.

</details>

</details>

📖 [Lesson 8: The prism](./00-learn.md#l8) · ✏️ [B12](./02-solved-numericals.md#b12) [B13](./02-solved-numericals.md#b13) [M7](./02-solved-numericals.md#m7) [A11](./02-solved-numericals.md#a11) · 🎓 [JM9](./06-iit-jee.md#jm9) [JA2](./06-iit-jee.md#ja2) [JA5](./06-iit-jee.md#ja5)

---

<a id="9-colours"></a>
## 9. Colours

![9. Colours](./assets/cards/c9.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$n_{violet}\gt n_{red}$: violet bends more.

- angular dispersion $(n_v-n_r)A$
- **dispersive power** $\omega=\frac{n_v-n_r}{n_y-1}$

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![9. How to use it](./assets/cards/c9-use.webp)

**When do I use it?**

- White light spreads.

**When does it fail?** Deviation is not dispersion.

**Do not mix it up with.** Violet is bent most.

**Small example.** $A=6°$, $n_v-n_r=0.02$?

$0.12°$ between the colours.

**30-second question.** Dispersive power?

<details><summary>Answer</summary>

$\dfrac{n_v-n_r}{n_y-1}$.

</details>

</details>

📖 [Lesson 9: Colours](./00-learn.md#l9) · ✏️ [A7](./02-solved-numericals.md#a7) [A8](./02-solved-numericals.md#a8) · 🎓 [JA2](./06-iit-jee.md#ja2) [JA6](./06-iit-jee.md#ja6) [JA7](./06-iit-jee.md#ja7)

---

<a id="10-eye-and-magnifier"></a>
## 10. Eye and magnifier

![10. Eye and magnifier](./assets/cards/c10.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

| Eye | Lens |
|---|---|
| short-sighted (far point $x$) | concave, $f=-x$ |
| long-sighted (near point $x$) | convex, $\frac1f=\frac1D-\frac1x$ |

Magnifier: $M=\frac Df$ (relaxed eye), $1+\frac Df$ (image at $D$).

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![10. How to use it](./assets/cards/c10-use.webp)

**When do I use it?**

- Glasses or one lens as a magnifier.

**When does it fail?** For reading $u=-25$ cm, not $v$.

**Do not mix it up with.** Short-sighted: concave. Long-sighted: convex.

**Small example.** Far point $2$ m?

$-0.5$ D.

**30-second question.** Magnifier, image at $25$ cm?

<details><summary>Answer</summary>

$1+\dfrac Df$.

</details>

</details>

📖 [Lesson 10: Eye, magnifier, microscope](./00-learn.md#l10) · ✏️ [B14](./02-solved-numericals.md#b14) [M10](./02-solved-numericals.md#m10)

---

<a id="11-compound-microscope"></a>
## 11. Compound microscope

![11. Compound microscope](./assets/cards/c11.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$$\boxed{M=\frac{v_o}{\lvert u_o\rvert}\left(1+\frac D{f_e}\right)\approx\frac L{f_o}\cdot\frac D{f_e}}$$

Both focal lengths small. Relaxed eye: $\frac D{f_e}$ in the bracket.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![11. How to use it](./assets/cards/c11-use.webp)

**When do I use it?**

- A very small near object, two lenses.

**When does it fail?** The tube length is not $v_o$.

**Do not mix it up with.** Objective: **small** $f$. Telescope: large.

**Small example.** Objective $10$ times, eyepiece $5$ times?

$50$.

**30-second question.** First picture (objective) is?

<details><summary>Answer</summary>

Real and upside down.

</details>

</details>

📖 [Lesson 10: Eye, magnifier, microscope](./00-learn.md#l10) · ✏️ [M8](./02-solved-numericals.md#m8)

---

<a id="12-telescope"></a>
## 12. Telescope

![12. Telescope](./assets/cards/c12.webp)

🎬 **Moving picture.** Light from a star under a small angle leaves the eyepiece under a large one.

![Moving picture: scope](./assets/anim/scope.svg)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

| | $M$ | Length |
|---|---|---|
| relaxed eye | $-\frac{f_o}{f_e}$ | $f_o+f_e$ |
| image at $D$ | $-\frac{f_o}{f_e}\left(1+\frac{f_e}D\right)$ | $f_o+\frac{f_eD}{f_e+D}$ |

Large objective: more light, finer detail. Big ones have mirrors: no colour error.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![12. How to use it](./assets/cards/c12-use.webp)

**When do I use it?**

- Far object.

**When does it fail?** The telescope does not make things larger, it makes the **angle** larger.

**Do not mix it up with.** Relaxed: length $f_o+f_e$. Near point: a little shorter.

**Small example.** $f_o=1$ m, $f_e=2$ cm?

$50$.

**30-second question.** Why a wide objective?

<details><summary>Answer</summary>

More light, finer details.

</details>

</details>

📖 [Lesson 11: The telescope](./00-learn.md#l11) · ✏️ [B15](./02-solved-numericals.md#b15) [M9](./02-solved-numericals.md#m9) · 🎓 [JM7](./06-iit-jee.md#jm7)

---

<a id="13-changed-lenses"></a>
## 13. Changed lenses

![13. Changed lenses](./assets/cards/c13.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

| Change | Result |
|---|---|
| in a medium $n_m$ | $\frac1f\propto\frac n{n_m}-1$; $n_m\gt n$: turns its kind |
| cut **along** the axis | each half: same $f$, half the light |
| cut **across** the axis | each half: $2f$ |
| silvered on one side | mirror with $\frac1F=\frac2{f_l}+\frac1{f_m}$ (sizes), sign of a mirror |

Plano-convex, $R$: plane side silvered: $F=\frac R{2(n-1)}$; curved side: $F=\frac R{2n}$.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![13. How to use it](./assets/cards/c13-use.webp)

**When do I use it?**

- A lens is changed.

**When does it fail?** Half a lens (cut along the axis) has the **same** $f$.

**Do not mix it up with.** Silvered: lens, mirror, lens.

**Small example.** $f=10$ cm lens, flat back silvered?

Mirror with $5$ cm.

**30-second question.** In water: power?

<details><summary>Answer</summary>

Smaller.

</details>

</details>

📖 [Lesson 12: Silvered, cut, wet](./00-learn.md#l12) · ✏️ [A1](./02-solved-numericals.md#a1) [A3](./02-solved-numericals.md#a3) [A15](./02-solved-numericals.md#a15) · 🎓 [JA8](./06-iit-jee.md#ja8)

---

<a id="14-two-media-at-a-lens"></a>
## 14. Two media at a lens

![14. Two media at a lens](./assets/cards/c14.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Left $n_1$, right $n_3$: $\frac{n_3}v-\frac{n_1}u=\frac{n-n_1}{R_1}+\frac{n_3-n}{R_2}$.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![14. How to use it](./assets/cards/c14-use.webp)

**When do I use it?**

- Left and right of the lens are different.

**When does it fail?** Then there are two different focal lengths.

**Do not mix it up with.** Add the surface equations: the middle $v$ drops out.

**Small example.** Same medium both sides?

Back to the normal lens formula.

**30-second question.** On the right counts?

<details><summary>Answer</summary>

$\dfrac{n_3}v$.

</details>

</details>

📖 [Lesson 12: Silvered, cut, wet](./00-learn.md#l12) · ✏️ [M5](./02-solved-numericals.md#m5) [A10](./02-solved-numericals.md#a10) · 🎓 [JA8](./06-iit-jee.md#ja8)

---

<a id="15-moving-object"></a>
## 15. Moving object

![15. Moving object](./assets/cards/c15.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Along the axis: mirror $v_i=-m^2v_o$, lens $v_i=m^2v_o$. Across the axis: $m\thinspace v_o$. All relative to mirror or lens.

**Newton:** $xy=f^2$ ($x,y$ from the focal points).

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![15. How to use it](./assets/cards/c15-use.webp)

**When do I use it?**

- Object or mirror moves along the axis.

**When does it fail?** $m$ alone is not the ratio of speeds: $m^2$.

**Do not mix it up with.** Mirror: opposite directions. Lens: same direction.

**Small example.** $m=-3$, $1$ cm/s?

$9$ cm/s.

**30-second question.** Plane mirror?

<details><summary>Answer</summary>

Same speed.

</details>

</details>

📖 [Lesson 13: Moving, twice sharp, layers](./00-learn.md#l13) · ✏️ [A5](./02-solved-numericals.md#a5) [A13](./02-solved-numericals.md#a13) · 🎓 [JM10](./06-iit-jee.md#jm10) [JA4](./06-iit-jee.md#ja4) [JA6](./06-iit-jee.md#ja6)

---

<a id="16-the-lens-stands-sharp-twice"></a>
## 16. The lens stands sharp twice

![16. The lens stands sharp twice](./assets/cards/c16.webp)

🎬 **Moving picture.** The lens slides between candle and screen. In two places the image is sharp.

![Moving picture: twice](./assets/anim/twice.svg)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Object and screen at distance $D_0\gt4f$; two places with distance $d$:
$$\boxed{f=\frac{D_0^2-d^2}{4D_0},\qquad h=\sqrt{h_1h_2}}$$

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![16. How to use it](./assets/cards/c16-use.webp)

**When do I use it?**

- Object and screen stay, the lens moves.

**When does it fail?** Works only for $D_0\gt4f$.

**Do not mix it up with.** The two magnifications are $m$ and $\dfrac1m$.

**Small example.** $D_0=100$, $d=0$?

$f=25$ cm.

**30-second question.** Object height?

<details><summary>Answer</summary>

$\sqrt{h_1h_2}$.

</details>

</details>

📖 [Lesson 13: Moving, twice sharp, layers](./00-learn.md#l13) · ✏️ [A2](./02-solved-numericals.md#a2) · 🎓 [JM10](./06-iit-jee.md#jm10) [JA4](./06-iit-jee.md#ja4) [JA6](./06-iit-jee.md#ja6)

---

<a id="17-layers"></a>
## 17. Layers

![17. Layers](./assets/cards/c17.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Flat layers: $n\sin\theta$ is the same everywhere. The ray turns back where $n=n_0\sin\theta_0$.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![17. How to use it](./assets/cards/c17-use.webp)

**When do I use it?**

- Many parallel layers.

**When does it fail?** Only first and last layer count for the angle.

**Do not mix it up with.** $\theta$ from the normal of the layers.

**Small example.** $n=1.5$, $30°$: in air?

$\sin\theta=0.75$.

**30-second question.** The ray turns back where?

<details><summary>Answer</summary>

At $\theta=90°$.

</details>

</details>

📖 [Lesson 13: Moving, twice sharp, layers](./00-learn.md#l13) · ✏️ [A9](./02-solved-numericals.md#a9) · 🎓 [JM10](./06-iit-jee.md#jm10) [JA4](./06-iit-jee.md#ja4) [JA6](./06-iit-jee.md#ja6)

---

<a id="18-prism-at-the-limit"></a>
## 18. Prism at the limit

![18. Prism at the limit](./assets/cards/c18.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

- comes out only if $r_2\lt C$. $A\gt2C$: **no** ray comes out
- smallest $i$: $r_2=C$, $r_1=A-C$

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![18. How to use it](./assets/cards/c18-use.webp)

**When do I use it?**

- "No ray comes out", "just comes out".

**When does it fail?** The limit is at the **second** face.

**Do not mix it up with.** $r_2=C$, $r_1=A-C$, then Snell outside.

**Small example.** $C=42°$, $A=60°$: $r_1$?

$18°$.

**30-second question.** No way out for any ray?

<details><summary>Answer</summary>

$A\gt2C$.

</details>

</details>

📖 [Lesson 8: The prism](./00-learn.md#l8) · ✏️ [A4](./02-solved-numericals.md#a4) · 🎓 [JM9](./06-iit-jee.md#jm9) [JA2](./06-iit-jee.md#ja2) [JA5](./06-iit-jee.md#ja5)

---

<a id="19-two-prisms-two-lenses"></a>
## 19. Two prisms, two lenses

![19. Two prisms, two lenses](./assets/cards/c19.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

| Wanted | Condition |
|---|---|
| bending without colours | $(n_v-n_r)A=(n'_v-n'_r)A'$ |
| colours without bending | $(n_y-1)A=(n'_y-1)A'$ |
| lens pair without colours | $\frac{\omega_1}{f_1}+\frac{\omega_2}{f_2}=0$ |

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![19. How to use it](./assets/cards/c19-use.webp)

**When do I use it?**

- Two glasses against the colours.

**When does it fail?** They cancel the **spread**, not the bending.

**Do not mix it up with.** Without colours: $\dfrac{\omega_1}{f_1}+\dfrac{\omega_2}{f_2}=0$.

**Small example.** $\omega_2=2\omega_1$?

$f_2=-2f_1$.

**30-second question.** Which one is the convex lens?

<details><summary>Answer</summary>

The one with the small $\omega$.

</details>

</details>

📖 [Lesson 9: Colours](./00-learn.md#l9) · ✏️ [A7](./02-solved-numericals.md#a7) [A8](./02-solved-numericals.md#a8) · 🎓 [JA2](./06-iit-jee.md#ja2) [JA6](./06-iit-jee.md#ja6) [JA7](./06-iit-jee.md#ja7)

---

<a id="20-go-deeper-which-problem-trai"></a>
## 20. 🔭 Go deeper: which problem trains which idea

| Idea | Start here | Then this | Go deeper |
|---|---|---|---|
| Mirrors | [B1](./02-solved-numericals.md#b1--two-plane-mirrors), [B2](./02-solved-numericals.md#b2--concave-mirror), [B3](./02-solved-numericals.md#b3--convex-mirror), [P1](./03-practice.md#p1--turn-the-mirror), [P2](./03-practice.md#p2--your-mirror), [P3](./03-practice.md#p3--at-c) | [M1](./02-solved-numericals.md#m1--three-times-as-large), [P16](./03-practice.md#p16--size-of-the-image), [P17](./03-practice.md#p17--driving-mirror) |  |
| Bending | [B4](./02-solved-numericals.md#b4--bend), [P4](./03-practice.md#p4--speed) | [P18](./03-practice.md#p18--total-bending) |  |
| Slab, depth | [B5](./02-solved-numericals.md#b5--coin-in-water), [P5](./03-practice.md#p5--two-liquids) | [M2](./02-solved-numericals.md#m2--through-a-slab), [M15](./02-solved-numericals.md#m15--lifted), [P19](./03-practice.md#p19--rate) | [A13](./02-solved-numericals.md#a13--bird-and-fish) |
| Total reflection | [B6](./02-solved-numericals.md#b6--critical-angle), [P6](./03-practice.md#p6--diamond) | [M3](./02-solved-numericals.md#m3--circle-of-light), [M4](./02-solved-numericals.md#m4--fibre), [M13](./02-solved-numericals.md#m13--prism-as-mirror), [P20](./03-practice.md#p20--from-the-bottom), [P21](./03-practice.md#p21--critical-and-speed) |  |
| Curved surface | [B7](./02-solved-numericals.md#b7--one-surface) | [M11](./02-solved-numericals.md#m11--crystal-ball), [M12](./02-solved-numericals.md#m12--bubble), [P22](./03-practice.md#p22--flat-and-curved) | [A14](./02-solved-numericals.md#a14--straight-back) |
| Lenses | [B8](./02-solved-numericals.md#b8--lens-maker), [B9](./02-solved-numericals.md#b9--convex-lens), [B11](./02-solved-numericals.md#b11--concave-lens), [P7](./03-practice.md#p7--equal-size), [P8](./03-practice.md#p8--covered), [P9](./03-practice.md#p9--plano-convex) | [M14](./02-solved-numericals.md#m14--picture-of-the-sun), [P23](./03-practice.md#p23--virtual-object), [P24](./03-practice.md#p24--half-as-large) |  |
| Power, several | [B10](./02-solved-numericals.md#b10--powers), [P10](./03-practice.md#p10--opticians) | [M6](./02-solved-numericals.md#m6--three-lenses), [P25](./03-practice.md#p25--apart) |  |
| Prism | [B12](./02-solved-numericals.md#b12--prism), [P11](./03-practice.md#p11--sum) | [M7](./02-solved-numericals.md#m7--smallest-deviation), [P26](./03-practice.md#p26--e-from-i) | [A11](./02-solved-numericals.md#a11--at-the-smallest-deviation) |
| Colours | [B13](./02-solved-numericals.md#b13--thin-prism), [P12](./03-practice.md#p12--which-colour), [P13](./03-practice.md#p13--blue-sky) | [P27](./03-practice.md#p27--dispersive-power) |  |
| Eye, magnifier | [B14](./02-solved-numericals.md#b14--magnifier), [P14](./03-practice.md#p14--jeweller) | [M10](./02-solved-numericals.md#m10--glasses), [P28](./03-practice.md#p28--reading-glasses) |  |
| Microscope |  | [M8](./02-solved-numericals.md#m8--microscope), [P29](./03-practice.md#p29--rough-formula) |  |
| Telescope | [B15](./02-solved-numericals.md#b15--telescope), [P15](./03-practice.md#p15--large-objective) | [M9](./02-solved-numericals.md#m9--telescope-at-the-near-point), [P30](./03-practice.md#p30--moon) |  |
| Changed lenses |  | [M5](./02-solved-numericals.md#m5--under-water) | [A1](./02-solved-numericals.md#a1--silvered), [A3](./02-solved-numericals.md#a3--saw), [A12](./02-solved-numericals.md#a12--back-to-itself), [A15](./02-solved-numericals.md#a15--water-in-the-mirror), [P31](./03-practice.md#p31--same-as-liquid), [P32](./03-practice.md#p32--mirror-in-water), [P33](./03-practice.md#p33--silver-behind) |
| Two media |  |  | [A10](./02-solved-numericals.md#a10--air-here-water-there), [P34](./03-practice.md#p34--drop) |
| Moving |  |  | [A5](./02-solved-numericals.md#a5--fast-image), [A6](./02-solved-numericals.md#a6--from-the-focal-points), [P35](./03-practice.md#p35--moving-lens), [P36](./03-practice.md#p36--up-and-down) |
| Twice sharp |  |  | [A2](./02-solved-numericals.md#a2--two-sharp-pictures), [P37](./03-practice.md#p37--smallest-distance), [P38](./03-practice.md#p38--once-only) |
| Layers |  |  | [A9](./02-solved-numericals.md#a9--turning-back), [P39](./03-practice.md#p39--star-at-the-horizon), [P40](./03-practice.md#p40--mirage) |
| Prism limit |  |  | [A4](./02-solved-numericals.md#a4--no-way-out), [P41](./03-practice.md#p41--grazing), [P42](./03-practice.md#p42--right-angled-prism) |
| Pairs |  |  | [A7](./02-solved-numericals.md#a7--no-colour-error), [A8](./02-solved-numericals.md#a8--bent-but-white), [P43](./03-practice.md#p43--colours-only), [P44](./03-practice.md#p44--colour-error), [P45](./03-practice.md#p45--two-lenses-of-one-glass) |

---

## ✅ One-line summary

![The whole chapter in one box](./assets/cards/c21.webp)

> Along the light plus. Mirror $\frac1v+\frac1u=\frac1f$, $m=-\frac vu$. Lens $\frac1v-\frac1u=\frac1f$, $m=\frac vu$. $n_1\sin i=n_2\sin r$; depth $\frac hn$; $\sin C=\frac{n_2}{n_1}$. Surface $\frac{n_2}v-\frac{n_1}u=\frac{n_2-n_1}R$. Prism $r_1+r_2=A$, $\delta=i+e-A$, smallest at $i=e$. $\omega=\frac{n_v-n_r}{n_y-1}$. Magnifier $1+\frac Df$, telescope $\frac{f_o}{f_e}$. Powers add.

**Next:** [Solved Numericals →](./02-solved-numericals.md)
