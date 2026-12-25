# Kinetic Theory of Gases — Deep Dive

> Where the formulas come from, and the habits that keep you safe in the exam. Read after the [Concepts](./01-concepts.md).

> 🖨️ **Print it in colour:** [deep-dive.pdf](./assets/deep-dive.pdf)

## 📑 Index

1. [The pressure formula in five lines](#1-pressure-derivation)
2. [What depends only on temperature?](#2-only-temperature)
3. [One number f gives everything](#3-one-number)
4. [Average, rms and the graph](#4-averages)
5. [Which quantity is constant?](#5-what-is-constant)
6. [Mean free path: where the √2 comes from](#6-mean-free-path)
7. [Heat capacity of any path](#7-any-path)
8. [Why the heat capacity climbs in steps](#8-steps)
9. [Why the Moon has no air](#9-astronomy)
10. [Exam traps checklist](#10-exam-traps)

Related: [Concepts](./01-concepts.md) · [Solved Numericals](./02-solved-numericals.md) · [Formula Sheet](./05-formula-recap.md)

---

<a id="1-pressure-derivation"></a>
## 1. The pressure formula in five lines

![1. The pressure formula in five lines](./assets/cards/d1.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Take a cube of side $L$ with $N$ molecules, each of mass $m$.

1. One molecule hits the right wall with $v_x$ and leaves with $-v_x$. The wall gets momentum $2mv_x$.
2. It returns to the same wall after the time $\dfrac{2L}{v_x}$.
3. So its average force on the wall is $\dfrac{2mv_x}{2L/v_x} = \dfrac{mv_x^2}{L}$.
4. All molecules together: $F = \dfrac{Nm\overline{v_x^2}}{L}$, and $P = \dfrac{F}{L^2} = \dfrac{Nm\overline{v_x^2}}{V}$.
5. No direction is special: $\overline{v_x^2} = \tfrac13\overline{v^2}$.

$$\boxed{PV = \tfrac13Nm\overline{v^2}}$$

> [!NOTE]
> Molecules collide with each other on the way. This does not matter: when equal molecules collide elastically, momentum is only passed on, and the average flow of momentum to the wall stays the same.

> [!IMPORTANT]
> $v_x$ appears **twice**: a faster molecule hits harder **and** more often. This is why pressure goes with the **square** of the speed.

</details>

---

<a id="2-only-temperature"></a>
## 2. What depends only on temperature?

![2. What depends only on temperature?](./assets/cards/d2.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

| Depends on $T$ only | Depends on $T$ and the gas | Depends on crowding too |
|---|---|---|
| $\overline K_{trans}$ of a molecule $= \tfrac32k_BT$ | $v_{rms}$, $v_{avg}$, $v_{mp}$ (through $M$) | pressure $\dfrac NVk_BT$ |
| $\tfrac32RT$ per mole | total energy of a molecule $\tfrac f2k_BT$ | collision frequency |
| | $U$ per mole | density |

The mean free path is special: it depends on crowding and size, and **not** on $T$ by itself.

> [!TIP]
> Statement questions become easy with this table. Ask: does the quantity know the mass? Does it know $f$? Does it know how crowded the gas is?

> [!WARNING]
> $\tfrac32k_BT$ is the **translational** energy of every molecule. The **total** energy of an oxygen molecule is $\tfrac52k_BT$. Read the question twice.

</details>

---

<a id="3-one-number"></a>
## 3. One number f gives everything

![3. One number f gives everything](./assets/cards/d3.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$$f\ \to\ C_V = \tfrac f2R\ \to\ C_P = C_V+R\ \to\ \gamma = 1+\frac2f$$

It also runs backwards: $f = \dfrac{2}{\gamma-1}$.

**How heat is shared at constant pressure** (per mole and kelvin: $R$ for work, $\tfrac f2R$ for $U$):

| Gas | Raises $U$ | Does work |
|---|---|---|
| Any | $\dfrac1\gamma = \dfrac{f}{f+2}$ | $1-\dfrac1\gamma = \dfrac{2}{f+2}$ |
| Monatomic | $60\%$ | $40\%$ |
| Diatomic | $71.4\%$ | $28.6\%$ |

> [!TIP]
> For $\gamma = 1.4$ the split is $Q : \Delta U : W = 7 : 5 : 2$. For $\gamma = \tfrac53$ it is $5 : 3 : 2$. Learn both.

> [!NOTE]
> A gas with large $\gamma$ has few ways to store energy. The same work changes its temperature **more**. In an adiabatic change $TV^{\gamma-1}$ is constant, so helium cools more than air for the same expansion.

</details>

---

<a id="4-averages"></a>
## 4. Average, rms and the graph

![4. Average, rms and the graph](./assets/cards/d4.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

For any set of speeds $v_{rms}\ge v_{avg}$. They are equal only if all speeds are the same. Squaring gives extra weight to the fast ones.

**Three kinds of question:**

1. **A few particles:** add the speeds, or add their squares, then divide by the number.
2. **A graph of $\dfrac{dN}{dv}$ against $v$:** the area is $N$. Average $= \dfrac{\int v\ dN}{N}$.
3. **A Maxwell gas:** use the three formulas. Do not integrate.

**Worked idea.** Speeds spread evenly from $0$ to $v_0$: $v_{avg} = \tfrac12v_0$, but $v_{rms} = \dfrac{v_0}{\sqrt3} = 0.58v_0$.

> [!WARNING]
> The formulas with $3$, $\dfrac8\pi$ and $2$ belong **only** to the Maxwell distribution. If the question gives its own graph or list, start from the definition.

> [!NOTE]
> The average of the velocity **vectors** is zero in a gas at rest. If the whole gas moves with velocity $\vec u$, its mean square speed is $u^2+\dfrac{3RT}{M}$.

</details>

---

<a id="5-what-is-constant"></a>
## 5. Which quantity is constant?

![5. Which quantity is constant?](./assets/cards/d5.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Before any calculation, find the walls. They tell you everything.

| The wall | What it decides |
|---|---|
| rigid | $V$ constant, work $= 0$ |
| free to move | pressures on both sides balance |
| conducting | temperatures become equal |
| insulating | $Q = 0$ |
| open or joined | gas can leave: count **moles** |

**Three processes that look alike:**

| Process | Work done on the gas | Temperature |
|---|---|---|
| Gas expands into a vacuum (insulated) | $0$ | stays $T$ |
| Air rushes into an empty insulated bottle | $+nRT_0$ by the outside air | becomes $\gamma T_0$ |
| Gas pushes a piston out (insulated) | negative | falls |

> [!TIP]
> In the first case nothing is pushed. In the second case the outside air pushes. In the third case the gas pushes. Ask "**who pushes whom?**"

</details>

---

<a id="6-mean-free-path"></a>
## 6. Mean free path: where the √2 comes from

![6. Mean free path: where the √2 comes from](./assets/cards/d6.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Two molecules touch when their centres are a distance $d$ apart. So a moving molecule sweeps a tube of radius $d$ and area $\pi d^2$.

In a time $t$ it sweeps the volume $\pi d^2\bar vt$ and hits $\pi d^2\bar vt\cdot\dfrac NV$ molecules. If the others stood still:
$$\lambda = \frac{\bar vt}{\pi d^2\bar vt(N/V)} = \frac{1}{\pi d^2(N/V)}$$

But the others move too. Two molecules usually meet at an angle, on average as if at $90°$. Their relative speed is then $\sqrt{\bar v^2+\bar v^2} = \sqrt2\thinspace \bar v$. Collisions are $\sqrt2$ times as frequent:
$$\boxed{\lambda = \frac{1}{\sqrt2\thinspace \pi d^2(N/V)}}$$

> [!NOTE]
> The "$90°$" is a picture that helps the memory. The exact calculation with Maxwell's speeds gives the same $\sqrt2$.

> [!WARNING]
> The tube has radius $d$ (the **diameter** of a molecule), not $\dfrac d2$.

</details>

---

<a id="7-any-path"></a>
## 7. Heat capacity of any path

![7. Heat capacity of any path](./assets/cards/d7.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

For a process $PV^x$ = constant (a **polytropic** process) the molar heat capacity is constant:
$$\boxed{C = C_V+\frac{R}{1-x}}$$

The work done by the gas is $W = \dfrac{nR\Delta T}{1-x}$ (for $x\ne1$).

| $x$ | Process | $C$ |
|---|---|---|
| $0$ | constant pressure | $C_V+R$ |
| $1$ | isothermal | infinite |
| $\gamma$ | adiabatic | $0$ |
| very large | constant volume | $C_V$ |
| $-1$ | $P\propto V$ | $C_V+\tfrac R2$ |

**Other forms:** use $PV = nRT$ to turn any given law into $PV^x$. If $T\propto V^2$, then $PV\propto V^2$, so $PV^{-1}$ is constant and $x = -1$.

> [!IMPORTANT]
> For $1<x<\gamma$ the heat capacity is **negative**. The gas takes in heat and still cools, because it does more work than the heat it receives.

> [!TIP]
> On a **straight line** $P = P_0-aV$ the heat capacity changes from point to point. The temperature is highest at $V = \dfrac{P_0}{2a}$, the middle of the line between the axes.

</details>

---

<a id="8-steps"></a>
## 8. Why the heat capacity climbs in steps

![8. Why the heat capacity climbs in steps](./assets/cards/d8.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Hydrogen has $C_V = \tfrac32R$ below about $80$ K, $\tfrac52R$ at room temperature, and approaches $\tfrac72R$ only at some thousands of kelvin.

Classical physics cannot explain this. Quantum theory can: rotation and vibration take energy only in fixed **packets**.

- If $k_BT$ is much smaller than the packet, collisions cannot start that motion. It is **frozen**.
- Rotation has small packets. It wakes up at low temperature.
- Vibration has large packets. It wakes up at high temperature.

This also explains why a single atom has no rotation in our count, and why a straight molecule has only $2$: the packet for spinning about its own line is far too large.

> [!NOTE]
> The steps are smooth, not sharp. Between two steps $C_V$ has values in between.

> [!TIP]
> Exam rule: use the value of $f$ that the question tells you. "Rigid diatomic" is $5$, "with vibration" is $7$.

</details>

---

<a id="9-astronomy"></a>
## 9. Why the Moon has no air

![9. Why the Moon has no air](./assets/cards/d9.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

A planet loses a gas if too many of its molecules are faster than the **escape speed**. Not all must be fast. The tail of Maxwell's curve is enough, over billions of years.

**Rule of thumb:** a planet keeps a gas for billions of years if $v_{esc}$ is more than about $6\thinspace v_{rms}$ in its upper atmosphere.

| Body | $v_{esc}$ | Gas | $v_{rms}$ | $v_{esc}/v_{rms}$ | Kept? |
|---|---|---|---|---|---|
| Earth (upper air about $1000$ K) | $11.2$ km/s | $\mathrm{H_2}$ | $3.5$ km/s | $3.2$ | no |
| Earth | $11.2$ km/s | $\mathrm{O_2}$ | $0.88$ km/s | $13$ | yes |
| Moon (day side about $390$ K) | $2.4$ km/s | $\mathrm{O_2}$ | $0.55$ km/s | $4.4$ | no |

Jupiter is cold and heavy, with an escape speed near $60$ km/s. It has kept even hydrogen, and is made mostly of it.

**Stars are gas balls too.** In the centre of the Sun the matter is denser than any metal, but so hot that it still behaves like an ideal gas. Its pressure $\dfrac NVk_BT$ carries the weight of the layers above.

> [!NOTE]
> Astronomers measure the temperature of gas clouds from the speeds of their atoms. Faster atoms make the lines in the light **wider** (Doppler effect).

> [!TIP]
> Try [A14](./02-solved-numericals.md#a14--why-is-there-no-hydrogen-in-our-air), [A8](./02-solved-numericals.md#a8--how-high-for-half-the-pressure) and [P44](./03-practice.md#p44--pressure-inside-the-sun).

</details>

---

<a id="10-exam-traps"></a>
## 10. Exam traps checklist

![10. Exam traps checklist](./assets/cards/d10.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

- [ ] Temperature in **kelvin**, molar mass in **kg/mol**.
- [ ] $R$ with $M$ and moles. $k_B$ with $m$ and molecules.
- [ ] $v_{rms}$ for energy and pressure, $v_{avg}$ for collisions and leaks.
- [ ] "Translational" energy is always $\tfrac32k_BT$. "Total" needs $f$.
- [ ] $\mathrm{CO_2}$ is straight: $f = 5$.
- [ ] Vibration adds **two**, not one.
- [ ] Mixture: average $C_V$ over moles, never $\gamma$.
- [ ] $\lambda$ at constant **volume** does not depend on $T$.
- [ ] Molecules split or combine: count the moles again.
- [ ] Free piston: equal **pressures**, not equal volumes.
- [ ] Depth under water: add the atmospheric pressure.
- [ ] Expansion into a vacuum: no work, so $T$ does not change (ideal gas).

</details>

