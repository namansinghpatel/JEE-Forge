# Mechanical Properties of Solids — Deep Dive

> The methods behind the questions. Read after the [Concepts](./01-concepts.md).

> 🖨️ **Print it in colour:** [deep-dive.pdf](./assets/deep-dive.pdf)

## 📑 Index

1. [What happens inside?](#1-what-happens-inside)
2. [Which modulus do I need?](#2-which-modulus-do-i-need)
3. [Where do the links between the constants come from?](#3-where-do-the-links-between-t)
4. [Where does the other half of the energy go?](#4-where-does-the-other-half-of)
5. [Tapered bodies](#5-tapered-bodies)
6. [Beams: why an I?](#6-beams-why-an-i)
7. [Heat stress in daily life](#7-heat-stress-in-daily-life)
8. [Gases have a modulus too](#8-gases-have-a-modulus-too)
9. [How astronomers use elasticity](#9-how-astronomers-use-elastici)
10. [Exam traps checklist](#10-exam-traps-checklist)

Related: [Concepts](./01-concepts.md) · [Solved Numericals](./02-solved-numericals.md) · [Formula Sheet](./05-formula-recap.md)

---

<a id="1-what-happens-inside"></a>
## 1. What happens inside?

![1. What happens inside?](./assets/cards/d1.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Atoms in a solid sit where attraction and repulsion are in balance, like balls joined by tiny springs.

- pull: the distance grows, attraction wins, the body pulls back
- press: repulsion wins
- let go: the atoms return

Near the balance point **every** smooth force curve looks like a straight line. That is why Hooke's law holds for nearly all solids, but only for small strains.

**After the elastic limit** whole layers slip over each other. They do not come back.

> [!NOTE]
> For metals the elastic range ends already at strains of about $0.1$ to $0.5\thinspace \%$.

</details>

---

<a id="2-which-modulus-do-i-need"></a>
## 2. Which modulus do I need?

![2. Which modulus do I need?](./assets/cards/d2.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

| The question says | Modulus |
|---|---|
| wire, rope, rod, column | $Y$ |
| under water, from all sides, gas in a cylinder | $K$ |
| force along a face, twisting, cutting | $G$ |
| thickness, volume of a stretched wire | $\nu$ |

> [!IMPORTANT]
> First sketch: where does the force act, and which area carries it?

</details>

---

<a id="3-where-do-the-links-between-t"></a>
## 3. Where do the links between the constants come from?

![3. Where do the links between the constants come from?](./assets/cards/d3.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Press a cube from all sides with $p$. Along one edge:

- the pressure on this direction: $-\dfrac pY$
- the two side pressures push it longer: $+2\nu\dfrac pY$

Together $\dfrac{\Delta L}L=-\dfrac pY(1-2\nu)$. The volume changes three times as much:
$$\frac{\Delta V}V=-\frac{3p}Y(1-2\nu)=-\frac pK\quad\Rightarrow\quad Y=3K(1-2\nu)$$

$K$ must be positive, so $\nu\le0.5$.

> [!TIP]
> Learn this one derivation. It uses only Hooke's law and Poisson's ratio.

</details>

---

<a id="4-where-does-the-other-half-of"></a>
## 4. Where does the other half of the energy go?

![4. Where does the other half of the energy go?](./assets/cards/d4.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Hang a mass $m$ on a wire and let it down slowly with the hand.

- lost by gravity: $mg\thinspace\Delta L$
- stored in the wire: $\dfrac12mg\thinspace\Delta L$
- taken up by the hand: the other half

**Let it go suddenly:** nothing is taken away. It swings down to $2\Delta L$, back up, and so on. After a while it rests at $\Delta L$. The missing half has become heat.

> [!NOTE]
> You will meet the same factor $\dfrac12$ when a capacitor is charged (Class 12).

</details>

---

<a id="5-tapered-bodies"></a>
## 5. Tapered bodies

![5. Tapered bodies](./assets/cards/d5.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Add thin discs. For a cone-like rod with a force $F$ at both ends:
$$\Delta L=\int_0^L\frac{F\thinspace dx}{\pi r(x)^2Y}=\frac{FL}{\pi r_1r_2Y}$$

So it behaves like a rod with the radius $\sqrt{r_1r_2}$.

**Check:** $r_1=r_2$ gives the normal formula.

> [!TIP]
> The rod of equal stress: if the area grows upwards like $e^{\rho gx/\sigma}$, a hanging rope has the same stress everywhere.

</details>

---

<a id="6-beams-why-an-i"></a>
## 6. Beams: why an I?

![6. Beams: why an I?](./assets/cards/d6.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

A beam bends. The top is pressed, the bottom pulled, the middle layer keeps its length.

- The middle carries almost no stress. Material there is wasted.
- So steel beams have the shape of an I: much material above and below, little in the middle.

For a beam (length $L$, width $b$, height $d$) with a load $W$ in the middle:
$$\delta=\frac{WL^3}{4bd^3Y}$$

Twice the height: $8$ times stiffer. Twice the width: only $2$ times.

> [!NOTE]
> A ruler bends easily when it lies flat, and hardly when it stands on its edge.

</details>

---

<a id="7-heat-stress-in-daily-life"></a>
## 7. Heat stress in daily life

![7. Heat stress in daily life](./assets/cards/d7.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

- railway rails and bridges: gaps or special joints
- hot tea in a thick glass: the inside expands first, the outside is pulled, the glass breaks
- steel in concrete works because both have nearly the same $\alpha$

**Size:** steel held fixed and heated by $50$ K: $1.2\times10^8$ Pa. On $1$ cm² that is the weight of more than a tonne.

> [!TIP]
> A long rail does not need a larger force than a short one. The stress depends only on $\Delta T$.

</details>

---

<a id="8-gases-have-a-modulus-too"></a>
## 8. Gases have a modulus too

![8. Gases have a modulus too](./assets/cards/d8.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$K=-V\dfrac{dp}{dV}$ gives for an ideal gas:

| Change | $K$ |
|---|---|
| constant temperature | $p$ |
| no heat exchange | $\gamma p$ |

**Sound:** its speed is $\sqrt{\dfrac K\rho}$. In sound waves the changes are so fast that no heat is exchanged, so $K=\gamma p$. More in the chapter on waves.

> [!NOTE]
> For a solid rod the speed of sound is $\sqrt{\dfrac Y\rho}$: in steel about $5000$ m/s.

</details>

---

<a id="9-how-astronomers-use-elastici"></a>
## 9. How astronomers use elasticity

![9. How astronomers use elasticity](./assets/cards/d9.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

**How high can a mountain be?** The rock at its foot must carry it: $\rho gh\le\sigma$. On the Earth this gives about $10$ km. On Mars $g$ is smaller, so mountains can be higher: Olympus Mons is about $22$ km high.

**Why are planets round and small moons not?** In a body with radius $R$ gravity makes a pressure of about $\rho^2GR^2$. If this is larger than the strength of the material, everything flows into a ball. This happens at a radius of a few hundred kilometres. Small asteroids look like potatoes.

**Listening inside.** Earthquake waves need stiffness: shear waves do not go through a liquid ($G=0$). They do not pass through the outer core of the Earth. That is how we know that it is liquid.

> [!NOTE]
> The Mars probe InSight used the same trick on Mars.

</details>

---

<a id="10-exam-traps-checklist"></a>
## 10. Exam traps checklist

![10. Exam traps checklist](./assets/cards/d10.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

- [ ] mm² into m²: $10^{-6}$.
- [ ] Diameter or radius?
- [ ] $Y$ and breaking stress do not depend on the size.
- [ ] Own weight: factor $\dfrac12$.
- [ ] Energy: factor $\dfrac12$.
- [ ] In a row: same force. Side by side: same extension.
- [ ] Punching: side area.
- [ ] Hooke's law up to the proportional limit.
- [ ] Sudden load: energy, not balance.
- [ ] $\Delta V/V=3\thinspace\Delta R/R$ for a sphere.

</details>

---

