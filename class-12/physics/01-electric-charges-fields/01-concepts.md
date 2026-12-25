# Electric Charges and Fields — Concepts

> **Class 12 · Physics · Chapter 1** — charge, Coulomb's law, electric field, dipole, flux and Gauss's law
> **Prerequisites:** vectors, Newton's laws (Class 11, Ch 3), gravitation (Class 11, Ch 6), simple integrals
> **JEE weightage:** High: one or two questions in every JEE Main paper, together with Chapter 2 one of the biggest parts of physics. In Advanced: Gauss's law, cavities, and mixtures with mechanics.

> 🌱 **New to this chapter? Start with [Learn It Step by Step](./00-learn.md).** This page is for revision.

> 🖨️ **Print it in colour:** [concepts.pdf](./assets/concepts.pdf)

## 📑 Index

1. [Electric charge](#1-electric-charge)
2. [Conductors, insulators, charging](#2-conductors-insulators-chargi)
3. [Coulomb's law](#3-coulomb-s-law)
4. [Several charges](#4-several-charges)
5. [Electric field](#5-electric-field)
6. [Field lines](#6-field-lines)
7. [Dipole and its field](#7-dipole-and-its-field)
8. [Dipole in an even field](#8-dipole-in-an-even-field)
9. [Charge that is spread out](#9-charge-that-is-spread-out)
10. [Electric flux](#10-electric-flux)
11. [Gauss's law](#11-gauss-s-law)
12. [Fields from Gauss's law](#12-fields-from-gauss-s-law)

**Advanced (JEE Main & Advanced depth):**

13. [Arcs, wires and discs](#13-arcs-wires-and-discs)
14. [Flux puzzles](#14-flux-puzzles)
15. [Balls with layers and holes](#15-balls-with-layers-and-holes)
16. [Balance, stability, swinging](#16-balance-stability-swinging)
17. [More about dipoles and surfaces](#17-more-about-dipoles-and-surfa)
18. [🔭 Go deeper: which problem trains which idea](#18-go-deeper-which-problem-trai)

Related: [Solved Numericals](./02-solved-numericals.md) · [Practice Range](./03-practice.md) · [Deep Dive](./04-deep-dive.md) · [Formula Sheet](./05-formula-recap.md)

---

## 🗺️ Concept map

![Electric Charges and Fields concept map](./assets/cards/c0.webp)

---

<a id="1-electric-charge"></a>
## 1. Electric charge

![1. Electric charge](./assets/cards/c1.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Two kinds: $+$ (proton) and $-$ (electron). Equal signs repel, opposite signs attract.

| Property | Meaning |
|---|---|
| quantised | $q=ne$, $n$ whole, $e=1.6\times10^{-19}$ C |
| conserved | the total charge of an isolated system never changes |
| additive | add with signs, like numbers |
| invariant | does not depend on the speed of the body |

Only **electrons** move from body to body. Positive means: electrons are missing.

> [!NOTE]
> $1$ C is huge: $6.25\times10^{18}$ electrons. In the laboratory we have nC and μC.

</details>

---

<a id="2-conductors-insulators-chargi"></a>
## 2. Conductors, insulators, charging

![2. Conductors, insulators, charging](./assets/cards/c2.webp)

🎬 **Moving picture.** A negative rod comes near. Electrons flee into the ground. The wire is cut, the rod leaves, and the ball stays positive.

![Moving picture: induce](./assets/anim/induce.svg)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

**Conductor** (metal): free electrons, extra charge moves to the outer surface. **Insulator** (glass, plastic): charge stays where it was put.

| Way | What happens | Sign of the body |
|---|---|---|
| rubbing | electrons change over | the two bodies get opposite signs |
| touching | charge is shared | same sign as the charger |
| induction | charge is only shifted, then earthed | **opposite** sign to the charger |

**Two equal metal balls** that touch share evenly: each gets $\dfrac{q_1+q_2}2$.

> [!WARNING]
> Induction: remove the **earth wire first**, then the rod. The other way round everything flows back.

</details>

---

<a id="3-coulomb-s-law"></a>
## 3. Coulomb's law

![3. Coulomb's law](./assets/cards/c3.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$$\boxed{F=\frac1{4\pi\varepsilon_0}\frac{|q_1q_2|}{r^2}}$$

- along the joining line, both forces equal and opposite
- for **point charges** at rest (or balls with even charge: $r$ from the centres)
- in a medium that fills all space: $F=\dfrac{F_0}K$ (water $K=80$)

**As a vector:** force on charge 1 by charge 2:
$$\vec F_{12}=\frac{kq_1q_2}{|\vec r_1-\vec r_2|^3}(\vec r_1-\vec r_2)$$

Put the signs in here. The formula then gives the direction by itself.

> [!TIP]
> For the size use the values without signs. Find the direction from "repel or attract".

</details>

---

<a id="4-several-charges"></a>
## 4. Several charges

![4. Several charges](./assets/cards/c4.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

**Superposition:** every pair acts as if the others were not there. Add the forces as **vectors**.

Two equal forces $F$ with the angle $\theta$ between them: $2F\cos\dfrac\theta2$.

| Case | Result |
|---|---|
| $60^\circ$ (triangle) | $\sqrt3F$ |
| $90^\circ$ (square) | $\sqrt2F$ |
| $120^\circ$ | $F$ |

**Where is the force zero?** (charges $q_1$, $q_2$, distance $d$)

- same signs: **between** them, nearer to the smaller one
- opposite signs: **outside**, on the side of the smaller one

$$\frac{r_1}{r_2}=\sqrt{\left|\frac{q_1}{q_2}\right|}$$

</details>

---

<a id="5-electric-field"></a>
## 5. Electric field

![5. Electric field](./assets/cards/c5.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

The charge changes the space around it. Another charge feels the field **at its own place**.
$$\boxed{\vec E=\frac{\vec F}{q_0}\qquad\vec F=q\vec E}$$

$$\text{point charge: }E=\frac{kq}{r^2}$$

Unit N/C (the same as V/m). Away from $+$, towards $-$. Several charges: add the vectors.

**Motion in an even field:** constant acceleration $a=\dfrac{qE}m$: along the field like free fall, across it a parabola:
$$y=\frac{qE}{2m}\frac{x^2}{v^2}$$

> [!WARNING]
> A negative charge is pushed **against** the field.

</details>

---

<a id="6-field-lines"></a>
## 6. Field lines

![6. Field lines](./assets/cards/c6.webp)

🎬 **Moving picture.** Test charges run along the field lines, from plus to minus. Where the lines are dense they are fast.

![Moving picture: lines](./assets/anim/lines.svg)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

- from $+$ to $-$ (or to infinity), never closed loops
- tangent = direction of $\vec E$, dense lines = strong field
- they never cross: the field has one direction at each point
- number of lines $\propto$ charge
- they meet a conductor at $90^\circ$, none inside

> [!NOTE]
> A line is **not** the path of a charge. A free charge follows it only if the line is straight and it starts from rest.

</details>

---

<a id="7-dipole-and-its-field"></a>
## 7. Dipole and its field

![7. Dipole and its field](./assets/cards/c7.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Charges $+q$ and $-q$ at the distance $2a$. Dipole moment $p=q\cdot2a$, from $-$ to $+$.

| Place ($r\gg a$) | Field | Direction |
|---|---|---|
| on the axis | $\dfrac{2kp}{r^3}$ | along $\vec p$ |
| on the middle plane | $\dfrac{kp}{r^3}$ | against $\vec p$ |
| angle $\theta$ to the axis | $\dfrac{kp}{r^3}\sqrt{1+3\cos^2\theta}$ | see section 17 |

**Exact:** axis $\dfrac{2kpr}{(r^2-a^2)^2}$, middle plane $\dfrac{kp}{(r^2+a^2)^{3/2}}$.

> [!TIP]
> The dipole field falls with $\dfrac1{r^3}$: from far away both charges nearly cancel.

</details>

---

<a id="8-dipole-in-an-even-field"></a>
## 8. Dipole in an even field

![8. Dipole in an even field](./assets/cards/c8.webp)

🎬 **Moving picture.** The two forces turn the dipole into the field. It swings past the middle and comes back.

![Moving picture: dipole](./assets/anim/dipole.svg)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

The total force is zero, but the two forces turn it:
$$\boxed{\vec\tau=\vec p\times\vec E\qquad\tau=pE\sin\theta}$$

- $\theta=0^\circ$: stable. $\theta=180^\circ$: balance, but unstable. $90^\circ$: greatest torque
- small swings: $T=2\pi\sqrt{\dfrac I{pE}}$
- work to turn it: $W=pE(\cos\theta_1-\cos\theta_2)$

**Uneven field:** also a force. Along the $x$-axis: $F=p\dfrac{dE}{dx}$. A dipole that has turned into the field is pulled to the **stronger** field. That is why a comb attracts neutral paper.

</details>

---

<a id="9-charge-that-is-spread-out"></a>
## 9. Charge that is spread out

![9. Charge that is spread out](./assets/cards/c9.webp)

🎬 **Moving picture.** The point moves along the axis of the ring. In the centre all arrows cancel. The field is greatest at R divided by root 2.

![Moving picture: ring](./assets/anim/ring.svg)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$$\lambda=\frac{dq}{dl}\qquad\sigma=\frac{dq}{dA}\qquad\rho=\frac{dq}{dV}$$

Cut into small pieces $dq$, each gives $\dfrac{k\thinspace dq}{r^2}$, add the vectors. Look for the parts that cancel.

**Ring** (charge $Q$, radius $R$), on the axis at $x$:
$$\boxed{E=\frac{kQx}{(R^2+x^2)^{3/2}}}$$

- in the centre $0$, far away $\dfrac{kQ}{x^2}$
- greatest at $x=\dfrac R{\sqrt2}$

</details>

---

<a id="10-electric-flux"></a>
## 10. Electric flux

![10. Electric flux](./assets/cards/c10.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Flux counts the field lines through an area:
$$\Phi=\vec E\cdot\vec A=EA\cos\theta$$

$\theta$ is the angle between the field and the **normal** of the area.

- unit N m²/C
- closed surface: the normal points **outwards**. Out counts $+$, in counts $-$
- uneven field: $\Phi=\displaystyle\int\vec E\cdot d\vec A$

> [!WARNING]
> "The field makes $30^\circ$ with the **plane**" means $\theta=60^\circ$.

</details>

---

<a id="11-gauss-s-law"></a>
## 11. Gauss's law

![11. Gauss's law](./assets/cards/c11.webp)

🎬 **Moving picture.** The surface changes its form, the charge moves around: the number of lines that come out stays the same. Outside the surface: as many go in as come out.

![Moving picture: gauss](./assets/anim/gauss.svg)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$$\boxed{\oint\vec E\cdot d\vec A=\frac{q_{in}}{\varepsilon_0}}$$

- $q_{in}$: only the charge **inside** the closed surface
- $\vec E$: from **all** charges, inside and outside
- the form of the surface and the place of the charge inside do not matter

**Charge in a cube** (total flux):

| Place of $q$ | Part inside | Flux of the cube |
|---|---|---|
| centre | $1$ | $\dfrac q{\varepsilon_0}$, each face $\dfrac16$ of it |
| centre of a face | $\dfrac12$ | $\dfrac q{2\varepsilon_0}$ |
| middle of an edge | $\dfrac14$ | $\dfrac q{4\varepsilon_0}$ |
| corner | $\dfrac18$ | $\dfrac q{8\varepsilon_0}$ |

> [!NOTE]
> Zero flux does not mean zero field. Zero charge inside does not mean zero field.

</details>

---

<a id="12-fields-from-gauss-s-law"></a>
## 12. Fields from Gauss's law

![12. Fields from Gauss's law](./assets/cards/c12.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Choose a surface on which $E$ is constant or parallel to the surface.

| Body | Outside | Inside |
|---|---|---|
| long wire | $\dfrac\lambda{2\pi\varepsilon_0r}=\dfrac{2k\lambda}r$ | |
| large sheet | $\dfrac\sigma{2\varepsilon_0}$ | |
| surface of a conductor | $\dfrac\sigma{\varepsilon_0}$ | $0$ |
| hollow ball | $\dfrac{kQ}{r^2}$ | $0$ |
| solid insulating ball | $\dfrac{kQ}{r^2}$ | $\dfrac{kQr}{R^3}=\dfrac{\rho r}{3\varepsilon_0}$ |

**Two parallel sheets** $+\sigma$ and $-\sigma$: between them $\dfrac\sigma{\varepsilon_0}$, outside $0$.

</details>

---

<a id="13-arcs-wires-and-discs"></a>
## 13. Arcs, wires and discs

![13. Arcs, wires and discs](./assets/cards/c13.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

**Arc** with $\lambda$, radius $R$, opening angle $\varphi$, field in the centre:
$$\boxed{E=\frac{2k\lambda}R\sin\frac\varphi2}$$

Half ring: $\dfrac{2k\lambda}R$. Quarter ring: $\dfrac{\sqrt2k\lambda}R$. Full ring: $0$.

**Straight wire**, point at the distance $d$. The ends are seen under the angles $\alpha$ and $\beta$ from the perpendicular:

$$E_\perp=\frac{k\lambda}d(\sin\alpha+\sin\beta),\qquad E_\parallel=\frac{k\lambda}d|\cos\alpha-\cos\beta|$$

- endless on both sides: $\dfrac{2k\lambda}d$
- endless on one side, point opposite the end: both parts $\dfrac{k\lambda}d$, total $\dfrac{\sqrt2k\lambda}d$ under $45^\circ$

**On the line of the wire** (length $L$, distance $d$ from the near end): $\dfrac{kQ}{d(d+L)}$

**Disc**, on the axis: $E=\dfrac\sigma{2\varepsilon_0}\left(1-\dfrac x{\sqrt{x^2+R^2}}\right)$

</details>

---

<a id="14-flux-puzzles"></a>
## 14. Flux puzzles

![14. Flux puzzles](./assets/cards/c14.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

**Trick 1, complete the surface.** Charge in the corner of a cube: eight cubes surround it. The three faces that touch it get nothing, each of the other three $\dfrac q{24\varepsilon_0}$.

**Trick 2, cone.** A point charge sends equal flux into equal solid angles. A cone with the half angle $\alpha$ gets the part
$$\frac{1-\cos\alpha}2$$

So a disc on the axis gets $\Phi=\dfrac q{2\varepsilon_0}(1-\cos\alpha)$.

**Trick 3, shadow.** In an **even** field the flux through any open surface depends only on its rim: hemisphere $\pi R^2E$, the same as the flat disc. What goes in comes out.

**Trick 4, charge from the field.** $E_x=\alpha x$: a cube $a^3$ holds $q=\varepsilon_0\alpha a^3$.

</details>

---

<a id="15-balls-with-layers-and-holes"></a>
## 15. Balls with layers and holes

![15. Balls with layers and holes](./assets/cards/c15.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

**Any ball-shaped charge:** only the charge **inside** the radius $r$ counts, as if it were in the centre:
$$E(r)=\frac{kq_{in}(r)}{r^2},\qquad q_{in}=\int_0^r\rho(r')\cdot4\pi r'^2dr'$$

**Hole in a solid ball.** Full ball $+\rho$ and small ball $-\rho$:

$$\boxed{\vec E=\frac{\rho\thinspace \vec a}{3\varepsilon_0}}$$

$\vec a$ from the centre of the ball to the centre of the hole. In the whole hole the field is **even**.

**Conductor with a cavity**, charge $q$ in the cavity, own charge $Q$:

- wall of the cavity: $-q$. Outer surface: $Q+q$
- for a ball the outer charge is spread evenly, wherever $q$ is inside. Outside nobody notices when $q$ moves

</details>

---

<a id="16-balance-stability-swinging"></a>
## 16. Balance, stability, swinging

![16. Balance, stability, swinging](./assets/cards/c16.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

**Three charges on a line**, all free and in balance: $q$ and $4q$ at the distance $d$ need $-\dfrac49q$ at $\dfrac d3$ from $q$.

**Stable?** Push it a little. Does it come back?

| Test charge between two fixed $+Q$ | Along the line | Across |
|---|---|---|
| $+q$ | stable | unstable |
| $-q$ | unstable | stable |

No charge can rest **fully stable** in a field of fixed charges alone (Earnshaw).

**Small swings:** write the force for a small shift, $F=-Kx$.

- $-q$ on the axis of a ring $+Q$: $\omega=\sqrt{\dfrac{kQq}{mR^3}}$
- $+q$ on the line between two $+Q$ at the distances $a$: $\omega=\sqrt{\dfrac{4kQq}{ma^3}}$
- $-q$ in a tunnel through a solid ball $+Q$: $\omega=\sqrt{\dfrac{kQq}{mR^3}}$

**Two balls on strings:** $\tan\theta=\dfrac{F}{mg}$. In a liquid the angle stays if $K=\dfrac{\rho_b}{\rho_b-\rho_l}$.

</details>

---

<a id="17-more-about-dipoles-and-surfa"></a>
## 17. More about dipoles and surfaces

![17. More about dipoles and surfaces](./assets/cards/c17.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

**Field at any angle** (short dipole): along $\vec r$ and across it
$$E_r=\frac{2kp\cos\theta}{r^3},\qquad E_\theta=\frac{kp\sin\theta}{r^3}$$

The field makes the angle $\alpha$ with $\vec r$: $\tan\alpha=\dfrac12\tan\theta$.

**Two dipoles** in one line, same direction: they attract with $\dfrac{6kp_1p_2}{r^4}$.

**Push on a charged surface.** At the surface of a conductor the field is $\dfrac\sigma{\varepsilon_0}$, but half of it comes from the piece itself. The piece feels only the other half:
$$\boxed{\text{force per area}=\frac{\sigma^2}{2\varepsilon_0}}$$

always outwards. In a small hole in the shell the field is $\dfrac\sigma{2\varepsilon_0}$.

</details>

---

<a id="18-go-deeper-which-problem-trai"></a>
## 18. 🔭 Go deeper: which problem trains which idea

| Idea | Start here | Then this | Go deeper |
|---|---|---|---|
| Charge, charging | [B1](./02-solved-numericals.md#b1), [P1](./03-practice.md#p1), [P2](./03-practice.md#p2), [P6](./03-practice.md#p6) | [B4](./02-solved-numericals.md#b4), [P19](./03-practice.md#p19) | [P36](./03-practice.md#p36), [P45](./03-practice.md#p45) |
| Coulomb's law | [B2](./02-solved-numericals.md#b2), [B3](./02-solved-numericals.md#b3), [B5](./02-solved-numericals.md#b5), [P3](./03-practice.md#p3), [P4](./03-practice.md#p4), [P5](./03-practice.md#p5) | [M2](./02-solved-numericals.md#m2), [M3](./02-solved-numericals.md#m3), [P17](./03-practice.md#p17) | [A8](./02-solved-numericals.md#a8), [A15](./02-solved-numericals.md#a15) |
| Zero places | [P16](./03-practice.md#p16) | [M1](./02-solved-numericals.md#m1), [M2](./02-solved-numericals.md#m2), [P18](./03-practice.md#p18) | [A10](./02-solved-numericals.md#a10) |
| Field | [B6](./02-solved-numericals.md#b6), [B7](./02-solved-numericals.md#b7), [P7](./03-practice.md#p7), [P9](./03-practice.md#p9) | [M6](./02-solved-numericals.md#m6), [P20](./03-practice.md#p20) | [A11](./02-solved-numericals.md#a11), [P33](./03-practice.md#p33) |
| Motion in a field | [B15](./02-solved-numericals.md#b15) | [M9](./02-solved-numericals.md#m9), [M10](./02-solved-numericals.md#m10), [P24](./03-practice.md#p24), [P25](./03-practice.md#p25) | [A9](./02-solved-numericals.md#a9), [A12](./02-solved-numericals.md#a12), [P41](./03-practice.md#p41), [P44](./03-practice.md#p44) |
| Field lines | [P8](./03-practice.md#p8) | [P10](./03-practice.md#p10) | [P32](./03-practice.md#p32) |
| Dipole | [B8](./02-solved-numericals.md#b8), [B9](./02-solved-numericals.md#b9), [P11](./03-practice.md#p11), [P12](./03-practice.md#p12) | [M15](./02-solved-numericals.md#m15), [P22](./03-practice.md#p22) | [A7](./02-solved-numericals.md#a7), [A8](./02-solved-numericals.md#a8), [P38](./03-practice.md#p38), [P40](./03-practice.md#p40) |
| Spread charge | [P13](./03-practice.md#p13), [P14](./03-practice.md#p14) | [M7](./02-solved-numericals.md#m7), [M8](./02-solved-numericals.md#m8), [P21](./03-practice.md#p21), [P23](./03-practice.md#p23) | [A1](./02-solved-numericals.md#a1), [P31](./03-practice.md#p31), [P34](./03-practice.md#p34) |
| Flux | [B10](./02-solved-numericals.md#b10), [B11](./02-solved-numericals.md#b11), [P10](./03-practice.md#p10) | [M11](./02-solved-numericals.md#m11), [M12](./02-solved-numericals.md#m12), [P26](./03-practice.md#p26), [P27](./03-practice.md#p27) | [A5](./02-solved-numericals.md#a5), [A13](./02-solved-numericals.md#a13), [P43](./03-practice.md#p43) |
| Gauss's law | [B12](./02-solved-numericals.md#b12), [B13](./02-solved-numericals.md#b13), [B14](./02-solved-numericals.md#b14), [P15](./03-practice.md#p15) | [M13](./02-solved-numericals.md#m13), [M14](./02-solved-numericals.md#m14), [P28](./03-practice.md#p28), [P29](./03-practice.md#p29), [P30](./03-practice.md#p30) | [A2](./02-solved-numericals.md#a2), [A3](./02-solved-numericals.md#a3), [A12](./02-solved-numericals.md#a12), [P32](./03-practice.md#p32), [P35](./03-practice.md#p35), [P39](./03-practice.md#p39) |
| Balls, holes, conductors | [B14](./02-solved-numericals.md#b14), [P15](./03-practice.md#p15) | [M14](./02-solved-numericals.md#m14), [P30](./03-practice.md#p30) | [A2](./02-solved-numericals.md#a2), [A3](./02-solved-numericals.md#a3), [A6](./02-solved-numericals.md#a6), [A14](./02-solved-numericals.md#a14), [P37](./03-practice.md#p37), [P42](./03-practice.md#p42) |
| Balance, swinging | [B7](./02-solved-numericals.md#b7) | [M4](./02-solved-numericals.md#m4), [M5](./02-solved-numericals.md#m5), [P18](./03-practice.md#p18) | [A4](./02-solved-numericals.md#a4), [A10](./02-solved-numericals.md#a10), [P33](./03-practice.md#p33), [P41](./03-practice.md#p41) |

---

## ✅ One-line summary

![The whole chapter in one box](./assets/cards/c19.webp)

> Force $F=\frac{k|q_1q_2|}{r^2}$, field $\vec E=\frac{\vec F}q$. Add forces and fields as vectors. Dipole $p=2aq$: axis $\frac{2kp}{r^3}$, middle $\frac{kp}{r^3}$, torque $pE\sin\theta$. Flux $EA\cos\theta$. Gauss: $\oint\vec E\cdot d\vec A=\frac{q_{in}}{\varepsilon_0}$. Wire $\frac{2k\lambda}r$, sheet $\frac\sigma{2\varepsilon_0}$, conductor $\frac\sigma{\varepsilon_0}$, hollow ball inside $0$, solid ball inside $\frac{\rho r}{3\varepsilon_0}$.

**Next:** [Solved Numericals →](./02-solved-numericals.md)
