# Current Electricity — Deep Dive

> The methods behind the questions. Read after the [Concepts](./01-concepts.md).

> 🖨️ **Print it in colour:** [deep-dive.pdf](./assets/deep-dive.pdf)

## 📑 Index

1. [A plan for every circuit](#1-a-plan-for-every-circuit)
2. [Water and electricity](#2-water-and-electricity)
3. [Where does Ohm's law come from?](#3-where-does-ohm-s-law-come-fr)
4. [Symmetry in networks](#4-symmetry-in-networks)
5. [Greatest power](#5-greatest-power)
6. [RC circuits without solving equations](#6-rc-circuits-without-solving)
7. [Power for a village](#7-power-for-a-village)
8. [Safety: what is dangerous?](#8-safety-what-is-dangerous)
9. [Currents in the sky](#9-currents-in-the-sky)
10. [Exam traps checklist](#10-exam-traps-checklist)

Related: [Concepts](./01-concepts.md) · [Solved Numericals](./02-solved-numericals.md) · [Formula Sheet](./05-formula-recap.md)

---

<a id="1-a-plan-for-every-circuit"></a>
## 1. A plan for every circuit

![1. A plan for every circuit](./assets/cards/d1.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

1. Mark all points of one wire with **one letter**.
2. Throw out: resistors with both ends on one letter, branches with a full capacitor, the middle of a balanced bridge.
3. Simplify series and parallel as far as possible.
4. Rest: potential method with as few unknown points as possible.
5. Check: power of the cells = power of the resistors.

> [!IMPORTANT]
> Do not trust the drawing, trust the **connections**. Two circuits that look different can be the same.

</details>

---

<a id="2-water-and-electricity"></a>
## 2. Water and electricity

![2. Water and electricity](./assets/cards/d2.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

| Water in pipes | Electric circuit |
|---|---|
| height | potential |
| pump | cell |
| amount per second | current |
| narrow pipe | large resistance |
| water is not used up | charge is not used up |

**Limits of the picture:** a cut pipe lets water run out, a cut wire stops everything. And electrons do not need to be "filled in", the wire is always full.

> [!WARNING]
> "The first lamp uses up some of the current." Wrong. Behind the lamp the same current flows. What was used is **potential**.

</details>

---

<a id="3-where-does-ohm-s-law-come-fr"></a>
## 3. Where does Ohm's law come from?

![3. Where does Ohm's law come from?](./assets/cards/d3.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

An electron is accelerated for the mean time $\tau$, then it hits an ion and forgets its direction.
$$v_d=\frac{eE}m\tau,\qquad J=nev_d=\frac{ne^2\tau}mE$$

So $J\propto E$, if $\tau$ does not depend on $E$. This holds because the drift ($10^{-4}$ m/s) is tiny compared with the own speed ($10^6$ m/s).

For copper $\tau\approx2.5\times10^{-14}$ s. In this time the electron flies about $40$ nm, more than $100$ atoms far.

> [!NOTE]
> In a perfect, cold crystal the electrons would hardly be scattered at all. That is why pure metals conduct so well at low temperatures.

</details>

---

<a id="4-symmetry-in-networks"></a>
## 4. Symmetry in networks

![4. Symmetry in networks](./assets/cards/d4.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

**Example: hexagon with six spokes**, all $R$, between two opposite corners A and B.

1. The mirror line AB: upper and lower corners are equal. Fold the picture.
2. The mirror that exchanges A and B: the centre lies at $\dfrac V2$.
3. No current is exchanged in the centre between the way A–centre–B and the other spokes. Separate them.

Three ways side by side: straight $2R$, above $R+\dfrac{2R\cdot R}{3R}+R=\dfrac83R$, below the same.
$$\frac1{R_{AB}}=\frac1{2R}+\frac3{8R}+\frac3{8R}=\frac5{4R}\quad\Rightarrow\quad R_{AB}=\frac45R$$

> [!TIP]
> Points of equal potential may be joined **or** separated. Choose what makes it simpler.

</details>

---

<a id="5-greatest-power"></a>
## 5. Greatest power

![5. Greatest power](./assets/cards/d5.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Outside power: $P=\dfrac{\varepsilon^2R}{(R+r)^2}$.

| $R$ | $P$ in $\dfrac{\varepsilon^2}{4r}$ | Useful part $\dfrac R{R+r}$ |
|---|---|---|
| $\dfrac r4$ | $0.64$ | $20\thinspace \%$ |
| $r$ | $1$ | $50\thinspace \%$ |
| $4r$ | $0.64$ | $80\thinspace \%$ |

Two different $R$ with the same power: $R_1R_2=r^2$.

> [!NOTE]
> A power station never works at $R=r$: half of the coal would only heat the generator. A loudspeaker does: there the greatest power counts.

</details>

---

<a id="6-rc-circuits-without-solving"></a>
## 6. RC circuits without solving equations

![6. RC circuits without solving equations](./assets/cards/d6.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Every charge and every current in a circuit with **one** capacitor follows
$$x(t)=x_\infty+(x_0-x_\infty)e^{-t/\tau}$$

You need only three numbers:

1. $x_0$: directly after switching. The charge of the capacitor cannot jump
2. $x_\infty$: very long after. The capacitor branch is cut
3. $\tau=r'C$

**Example:** $\varepsilon=12$ V, $R_1=3$ kΩ in series, $R_2=6$ kΩ parallel to $C=5$ μF. $V_0=0$, $V_\infty=8$ V, $r'=3\parallel6=2$ kΩ, $\tau=10$ ms.
$$V(t)=8\left(1-e^{-t/10\text{ ms}}\right)\text{ V}$$

</details>

---

<a id="7-power-for-a-village"></a>
## 7. Power for a village

![7. Power for a village](./assets/cards/d7.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$P=100$ kW is sent over a line of $R=5$ Ω.

| Voltage of the line | Current | Loss |
|---|---|---|
| $1000$ V | $100$ A | $50$ kW: half |
| $11\thinspace 000$ V | $9.1$ A | $0.41$ kW |

That is why power lines carry so many volts. At home the voltage is lowered again (Chapter 7).

> [!WARNING]
> In $\dfrac{V^2}R$ the $V$ is the voltage **across the line**, not the voltage of the station. With $I^2R$ you cannot go wrong.

</details>

---

<a id="8-safety-what-is-dangerous"></a>
## 8. Safety: what is dangerous?

![8. Safety: what is dangerous?](./assets/cards/d8.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Not the voltage alone, but the **current through the body**.

| Current ($50$ Hz) | Effect |
|---|---|
| $1$ mA | just felt |
| $10$ mA | muscles cramp, cannot let go |
| from about $50$ mA | danger for the heart |

Dry skin: some $10$ to $100$ kΩ. Wet skin: about $1$ kΩ. With $230$ V that is $230$ mA.

**Fuse:** protects the wires from fire. **Residual current switch:** compares the current in both wires and cuts at a difference of $30$ mA. It protects people.

> [!TIP]
> Never touch switches with wet hands. This is Ohm's law.

</details>

---

<a id="9-currents-in-the-sky"></a>
## 9. Currents in the sky

![9. Currents in the sky](./assets/cards/d9.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

**Jupiter and Io.** The moon Io moves through the strong magnetic field of Jupiter. A circuit arises: about $3$ million ampere at about $400\thinspace 000$ volts. That is a power of a million million watts. It makes glowing spots in the aurora of Jupiter.

**Aurora on Earth** is a giant gas lamp. Currents of up to a million ampere flow about $100$ km above our heads.

**Lightning:** about $30\thinspace 000$ A, but only for less than a thousandth of a second.

**Voyager** has no solar cells: far from the Sun they would be useless. Radioactive plutonium keeps thermocouples warm. They gave $470$ W in $1977$, and today less than half of it. One instrument after the other must be switched off.

**Space station:** its panels work at $160$ V and not at $12$ V. The current is smaller, so the cables can be thin and light.

</details>

---

<a id="10-exam-traps-checklist"></a>
## 10. Exam traps checklist

![10. Exam traps checklist](./assets/cards/d10.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

- [ ] $I$ is the same along one branch, also through thick and thin parts.
- [ ] Stretched: $R\propto L^2$. Cut: $R\propto L$.
- [ ] Bulb: $R=\dfrac{V^2}P$. In series the **weaker** bulb is brighter.
- [ ] Charging a cell: $V=\varepsilon+Ir$.
- [ ] $R=r$ gives the greatest power, not the greatest current.
- [ ] Shunt parallel, voltmeter resistor in series.
- [ ] Steady state: no current through a capacitor, but there is a voltage across it.
- [ ] Metals: $\alpha\gt0$. Semiconductors: $\alpha\lt0$.
- [ ] Kirchhoff: walk around once, keep the signs.
- [ ] $\rho$ does not change when you stretch the wire.

</details>

---

