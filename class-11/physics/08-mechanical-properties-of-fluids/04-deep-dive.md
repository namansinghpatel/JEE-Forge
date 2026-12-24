# Mechanical Properties of Fluids — Deep Dive

> The methods behind the questions. Read after the [Concepts](./01-concepts.md).

> 🖨️ **Print it in colour:** [deep-dive.pdf](./assets/deep-dive.pdf)

## 📑 Index

1. [Which law for which question?](#1-which-law-for-which-question)
2. [Where does Bernoulli come from?](#2-where-does-bernoulli-come-fr)
3. [Lift of a wing](#3-lift-of-a-wing)
4. [Terminal speed, step by step](#4-terminal-speed-step-by-step)
5. [Why r to the fourth power?](#5-why-r-to-the-fourth-power)
6. [Two ways to the height in a thin tube](#6-two-ways-to-the-height-in-a)
7. [Energy questions about surfaces](#7-energy-questions-about-surfa)
8. [Floating and stable](#8-floating-and-stable)
9. [How astronomers use fluids](#9-how-astronomers-use-fluids)
10. [Exam traps checklist](#10-exam-traps-checklist)

Related: [Concepts](./01-concepts.md) · [Solved Numericals](./02-solved-numericals.md) · [Formula Sheet](./05-formula-recap.md)

---

<a id="1-which-law-for-which-question"></a>
## 1. Which law for which question?

![1. Which law for which question?](./assets/cards/d1.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

| The question speaks of | Use |
|---|---|
| liquid at rest, levels | same level, same pressure |
| floats, sinks, string | forces with upthrust |
| pipe gets narrower, hole, siphon | continuity and Bernoulli |
| honey, oil, falling ball, long thin tube | viscosity |
| drop, bubble, film, thin tube | surface tension |
| jet hits something | momentum per second |

> [!IMPORTANT]
> Bernoulli is energy without friction. With viscosity it does not hold.

</details>

---

<a id="2-where-does-bernoulli-come-fr"></a>
## 2. Where does Bernoulli come from?

![2. Where does Bernoulli come from?](./assets/cards/d2.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Push a small volume $V$ through a pipe:

- work of the pressure: $p_1V-p_2V$
- gain of kinetic energy: $\dfrac12\rho V(v_2^2-v_1^2)$
- gain of height energy: $\rho Vg(h_2-h_1)$

Divide by $V$ and sort: $p+\dfrac12\rho v^2+\rho gh$ is constant.

**Why is the pressure low where it is fast?** The liquid had to be accelerated into the narrow part. So the pressure behind was larger than in front.

> [!WARNING]
> "Fast means low pressure" compares points of **one** streamline. Two different flows cannot be compared like this.

</details>

---

<a id="3-lift-of-a-wing"></a>
## 3. Lift of a wing

![3. Lift of a wing](./assets/cards/d3.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

The air above a wing is faster, its pressure is lower. That gives lift: $\Delta p\cdot A$.

Often you read: "the air above has the longer way and must arrive at the same time". This is **wrong**. The air above even arrives earlier.

**Second view, just as true:** the wing pushes air downwards. The air pushes the wing upwards (Newton 3).

**Spinning ball:** it drags air along. On one side the air is faster. The ball curves to this side (Magnus effect).

> [!TIP]
> In exam questions the two speeds are given. Then simply use Bernoulli.

</details>

---

<a id="4-terminal-speed-step-by-step"></a>
## 4. Terminal speed, step by step

![4. Terminal speed, step by step](./assets/cards/d4.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$$m\frac{dv}{dt}=(m-m_f)g-6\pi\eta rv$$

- at the start ($v=0$): $a_0=g\left(1-\dfrac{\rho_f}{\rho_s}\right)$
- later: $v=v_t(1-e^{-t/\tau})$ with $\tau=\dfrac m{6\pi\eta r}$
- after $3\tau$ to $5\tau$ it is practically constant

Then the lost potential energy becomes only heat: power $6\pi\eta rv_t^2\propto r^5$.

> [!NOTE]
> If the speed at the start is greater than $v_t$, the ball gets **slower** until it reaches $v_t$.

</details>

---

<a id="5-why-r-to-the-fourth-power"></a>
## 5. Why r to the fourth power?

![5. Why r to the fourth power?](./assets/cards/d5.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

In a tube the layers move at different speeds: zero at the wall, greatest in the middle.
$$v(x)=\frac{\Delta p}{4\eta l}(r^2-x^2)$$

- a wider tube has more area: $r^2$
- and its middle is faster: another $r^2$

Together $r^4$. The mean speed is half of the speed in the middle.

**In the body:** a vessel that is $16\thinspace \%$ narrower lets through only half of the blood ($0.84^4\approx0.5$).

> [!WARNING]
> Bernoulli would say: same width, same height, no pressure needed. With friction a pressure difference is needed all along the tube.

</details>

---

<a id="6-two-ways-to-the-height-in-a"></a>
## 6. Two ways to the height in a thin tube

![6. Two ways to the height in a thin tube](./assets/cards/d6.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

**1. Forces:** the edge pulls upwards with $2\pi rT\cos\theta$. It carries $\pi r^2h\rho g$.

**2. Pressure:** below the curved surface it is lower by $\dfrac{2T\cos\theta}r$. The outer air pushes the water up by $\rho gh$.

Both give $h=\dfrac{2T\cos\theta}{\rho gr}$.

**Other shapes:**

| Shape | Height for $\theta=0$ |
|---|---|
| two plates, distance $d$ | $\dfrac{2T}{\rho gd}$ |
| ring gap, radii $r_1\lt r_2$ | $\dfrac{2T}{\rho g(r_2-r_1)}$ |

> [!TIP]
> The force method (edge length times $T$ against weight) works for every shape with upright walls.

</details>

---

<a id="7-energy-questions-about-surfa"></a>
## 7. Energy questions about surfaces

![7. Energy questions about surfaces](./assets/cards/d7.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

1. New area? Count both sides of a soap film.
2. $W=T\thinspace\Delta A$.
3. Drops join: energy is set free as heat (or motion).

**Warming when drops join:** $n$ drops $r$ to one drop $R$:
$$\Delta\theta=\frac{3T}{\rho s}\left(\frac1r-\frac1R\right)$$

($s$ = specific heat in J/(kg K).) For usual drops this is a tiny part of a degree.

> [!NOTE]
> A round drop has the least surface for its volume. That is why small drops are balls. Large ones are flattened by their weight.

</details>

---

<a id="8-floating-and-stable"></a>
## 8. Floating and stable

![8. Floating and stable](./assets/cards/d8.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

A body floats upright only if a small tilt creates a torque that turns it back.

- **Fully under water** (submarine, balloon): the centre of mass must lie **below** the centre of the upthrust.
- **At the surface** (ship): the centre of the upthrust moves to the lower side when it tilts. So a ship can be stable even if its centre of mass lies higher.

> [!NOTE]
> That is why ships carry heavy load at the bottom.

**Up and down motion** of a body with upright sides: $T=2\pi\sqrt{\dfrac dg}$ with the depth $d$ that is under water.

</details>

---

<a id="9-how-astronomers-use-fluids"></a>
## 9. How astronomers use fluids

![9. How astronomers use fluids](./assets/cards/d9.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

**A star is a ball of fluid in balance.** Every layer carries the weight of the layers above it: $\dfrac{dp}{dr}=-\rho g(r)$. It is our $\rho gh$, only that $\rho$ and $g$ change on the way. For the Sun this gives a centre pressure of about $2\times10^{16}$ Pa.

**Spinning mirrors.** A spinning liquid has the shape of a paraboloid, exactly the shape a telescope mirror needs. There are telescopes with a slowly spinning dish of mercury. The focal length is $\dfrac g{2\omega^2}$. Large glass mirrors are also cast in spinning ovens.

**Winds and lakes elsewhere.** On Titan it rains methane. Because $g$ is small and the air is thick, the drops fall slowly, with only about $1.6$ m/s.

> [!TIP]
> The focal length follows from $y=\dfrac{\omega^2r^2}{2g}$ and the parabola $r^2=4fy$ (Maths, Chapter 7).

</details>

---

<a id="10-exam-traps-checklist"></a>
## 10. Exam traps checklist

![10. Exam traps checklist](./assets/cards/d10.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

- [ ] Pressure of the water alone, or with air?
- [ ] Upthrust: density of the liquid, volume **in** the liquid.
- [ ] Diameter or radius: square it.
- [ ] $h$ of the hole from the **surface**.
- [ ] $v_t$: subtract the density of the liquid.
- [ ] $Q\propto r^4$, $v_t\propto r^2$.
- [ ] Soap bubble $4T/r$, bubble in water $2T/r$.
- [ ] Soap film: two sides.
- [ ] Drops: volume stays. Bubbles: amount of gas stays.
- [ ] $1$ poise $=0.1$ Pa s, $1$ dyn/cm $=10^{-3}$ N/m.

</details>

---

