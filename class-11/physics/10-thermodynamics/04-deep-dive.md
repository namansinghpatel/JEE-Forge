# Thermodynamics — Deep Dive

> The methods behind the questions. Read after the [Concepts](./01-concepts.md).

> 🖨️ **Print it in colour:** [deep-dive.pdf](./assets/deep-dive.pdf)

## 📑 Index

1. [A table solves every cycle](#1-a-table-solves-every-cycle)
2. [Where does the adiabatic equation come from?](#2-where-does-the-adiabatic-equ)
3. [Why can no engine beat Carnot?](#3-why-can-no-engine-beat-carno)
4. [Other diagrams](#4-other-diagrams)
5. [Entropy and order](#5-entropy-and-order)
6. [Real engines](#6-real-engines)
7. [Constant pressure or constant volume: which needs more?](#7-constant-pressure-or-constan)
8. [Clouds, wind and mountains](#8-clouds-wind-and-mountains)
9. [How astronomers use thermodynamics](#9-how-astronomers-use-thermody)
10. [Exam traps checklist](#10-exam-traps-checklist)

Related: [Concepts](./01-concepts.md) · [Solved Numericals](./02-solved-numericals.md) · [Formula Sheet](./05-formula-recap.md)

---

<a id="1-a-table-solves-every-cycle"></a>
## 1. A table solves every cycle

![1. A table solves every cycle](./assets/cards/d1.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

**Example:** monatomic, $1(p_0,V_0)\to2(2p_0,V_0)\to3(2p_0,2V_0)\to4(p_0,2V_0)\to1$. All in $p_0V_0$:

| Part | $\Delta U$ | $W$ | $Q$ |
|---|---|---|---|
| $1\to2$ | $1.5$ | $0$ | $+1.5$ |
| $2\to3$ | $3$ | $2$ | $+5$ |
| $3\to4$ | $-3$ | $0$ | $-3$ |
| $4\to1$ | $-1.5$ | $-1$ | $-2.5$ |
| sum | $0$ | $1$ | $1$ |

$\eta=\dfrac1{1.5+5}=15\thinspace \%$.

> [!TIP]
> $\Delta U=\dfrac{C_V}R\Delta(pV)$. So you never need $T$ or $n$.

</details>

---

<a id="2-where-does-the-adiabatic-equ"></a>
## 2. Where does the adiabatic equation come from?

![2. Where does the adiabatic equation come from?](./assets/cards/d2.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$dQ=0$: $\quad nC_VdT=-p\thinspace dV=-\dfrac{nRT}VdV$

Divide by $T$ and use $\dfrac R{C_V}=\gamma-1$:
$$\frac{dT}T=-(\gamma-1)\frac{dV}V\quad\Rightarrow\quad TV^{\gamma-1}=\text{const.}$$

With $T\propto pV$ follows $pV^\gamma=$ const.

**Used here:** ideal gas, and $p$ of the gas = outer pressure (reversible).

> [!NOTE]
> The compression in a diesel engine is so fast that heat has no time to leave, but slow compared with the molecules. So the reversible equation is a good model.

</details>

---

<a id="3-why-can-no-engine-beat-carno"></a>
## 3. Why can no engine beat Carnot?

![3. Why can no engine beat Carnot?](./assets/cards/d3.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Suppose engine X is better than a Carnot engine C between the same temperatures.

- Let X drive C backwards as a refrigerator.
- X needs less heat from the hot side than C brings back there.
- Together: heat flows from cold to hot, and nothing else happens.

This contradicts Clausius. So X cannot exist.

**It follows:** all reversible engines between $T_1$ and $T_2$ are equally good, whatever the gas.

> [!IMPORTANT]
> Two ways to a better engine: hotter source or colder sink. The same number of kelvin helps **more** at the cold side.

</details>

---

<a id="4-other-diagrams"></a>
## 4. Other diagrams

![4. Other diagrams](./assets/cards/d4.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Always translate into $p$–$V$.

| | $p$–$V$ | $V$–$T$ | $p$–$T$ |
|---|---|---|---|
| constant $p$ | horizontal | line through $0$ | horizontal |
| constant $V$ | vertical | horizontal | line through $0$ |
| constant $T$ | hyperbola | vertical | vertical |

- In the $V$–$T$ diagram: steeper line through $0$ = **lower** pressure.
- In the $p$–$T$ diagram: steeper line through $0$ = **smaller** volume.

> [!WARNING]
> The sense of rotation can change. Clockwise in $V$–$T$ or $p$–$T$ does not have to mean positive work. Redraw it in $p$–$V$.

</details>

---

<a id="5-entropy-and-order"></a>
## 5. Entropy and order

![5. Entropy and order](./assets/cards/d5.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Why does a gas never go back into one half of its box?

Each molecule is on the left with the probability $\dfrac12$. For $N$ molecules: $\left(\dfrac12\right)^N$. For $N=100$ this is about $10^{-30}$, and a real gas has about $10^{23}$.

**Boltzmann:** $S=k\ln\Omega$, where $\Omega$ counts the ways to arrange the molecules. Double volume: $\Omega$ grows $2^N$ times.
$$\Delta S=k\ln2^N=nR\ln2$$

The same as from $\dfrac QT$.

> [!NOTE]
> Entropy in one place can fall (a refrigerator, a growing plant). Somewhere else it then grows by more.

</details>

---

<a id="6-real-engines"></a>
## 6. Real engines

![6. Real engines](./assets/cards/d6.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

| Engine | Efficiency |
|---|---|
| petrol engine | about $25$ to $35\thinspace \%$ |
| diesel engine | about $35$ to $45\thinspace \%$ |
| coal power plant | about $35$ to $45\thinspace \%$ |
| gas and steam plant together | about $60\thinspace \%$ |

**Petrol engine:** $\eta=1-r^{1-\gamma}$ with the ratio of volumes $r$. A larger $r$ is better, but the fuel would explode too early.

**Why two plants together?** The waste heat of the gas turbine is still hot enough for a steam engine. $T_1$ is high **and** $T_2$ is low.

</details>

---

<a id="7-constant-pressure-or-constan"></a>
## 7. Constant pressure or constant volume: which needs more?

![7. Constant pressure or constant volume: which needs more?](./assets/cards/d7.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

At constant pressure part of the heat goes into work. So $C_p\gt C_V$.

- $\dfrac{\Delta U}Q=\dfrac1\gamma$, $\dfrac WQ=1-\dfrac1\gamma$
- monatomic: $60\thinspace \%$ and $40\thinspace \%$, diatomic: $71\thinspace \%$ and $29\thinspace \%$

**Liquids and solids** hardly expand, so $C_p\approx C_V$.

**Per kilogram:** $c_p-c_V=\dfrac RM$. Do not forget $M$.

> [!TIP]
> An unknown gas: measure $Q$ and $W$ at constant pressure. $\dfrac WQ=\dfrac R{C_p}$ gives $\gamma$.

</details>

---

<a id="8-clouds-wind-and-mountains"></a>
## 8. Clouds, wind and mountains

![8. Clouds, wind and mountains](./assets/cards/d8.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Rising air expands because the pressure falls. Nobody heats it, so it cools: $9.8$ K per km (dry).

- it cools until water vapour condenses: a cloud with a flat bottom
- condensing sets heat free, so moist air cools more slowly (about $6$ K per km)
- behind a mountain the now dry air sinks and warms by $9.8$ K per km: a hot, dry wind

> [!NOTE]
> The same happens when you open a bottle of soda: a sudden expansion, cold, and a small cloud at the neck.

</details>

---

<a id="9-how-astronomers-use-thermody"></a>
## 9. How astronomers use thermodynamics

![9. How astronomers use thermodynamics](./assets/cards/d9.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

**Stars get hotter when they lose energy.** A ball of gas held together by gravity has $E=-K$ (like a satellite, Chapter 6). It loses energy by radiation, shrinks, and its inside gets **hotter**. It has a negative heat capacity! So a cloud can become a star.

**Stable or not?** A star is stable only if $\gamma$ of its gas is larger than $\dfrac43$. In very massive old stars $\gamma$ falls to this value. The core falls in on itself: a supernova.

**The cooling universe.** The radiation that fills space expands adiabatically with $\gamma=\dfrac43$: $T\propto\dfrac1{\text{size}}$. When the universe was $1000$ times smaller it had about $2700$ to $3000$ K. At this time it became transparent.

**Space probes** far from the Sun use the heat of radioactive plutonium. Their simple generators reach only about $6\thinspace \%$, but they have no moving parts and run for decades.

</details>

---

<a id="10-exam-traps-checklist"></a>
## 10. Exam traps checklist

![10. Exam traps checklist](./assets/cards/d10.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

- [ ] Sign: work **by** the gas is positive.
- [ ] $\Delta U=nC_V\Delta T$ on **every** way.
- [ ] Kelvin in all formulas.
- [ ] $\eta=W$ over the heat **taken in**, not over the total heat.
- [ ] Falling straight line: hidden turning point.
- [ ] Carnot formula only for Carnot engines.
- [ ] Isothermal is not $Q=0$.
- [ ] Sudden change: do not use $pV^\gamma$.
- [ ] Clockwise in $p$–$V$ only.
- [ ] Refrigerator: $Q_1=Q_2+W$.

</details>

---

