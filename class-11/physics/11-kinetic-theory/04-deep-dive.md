# Kinetic Theory of Gases — Deep Dive

> Beyond the textbook: the **derivations and reasoning patterns** behind the formulas. The thread throughout —
> **macroscopic quantities are averages over microscopic motion.**

<!-- RENDERING: inside math use \cdot, \to, \sqrt, \frac, \overline{v^2}, \gamma, subscripts. -->

---

## 📑 Index

1. [Deriving the pressure formula from first principles](#1-pressure)
2. [From pressure to temperature — the key identification](#2-temperature)
3. [Why the three speeds differ (and how to get the ratios)](#3-speeds)
4. [Equipartition → specific heats → $\gamma$ in one chain](#4-chain)
5. [Mean free path: where the $\sqrt{2}$ comes from](#5-mfp)
6. [Reading the Maxwell distribution](#6-maxwell)
7. [The ideal-gas laws as consequences of kinetic theory](#7-gas-laws)

Related: [Concepts](./01-concepts.md) · [Solved Numericals](./02-solved-numericals.md) · [Practice](./03-practice.md) · [Formula Recap](./05-formula-recap.md)

---

<a id="1-pressure"></a>
## 1. Deriving the pressure formula from first principles

Consider one molecule of mass $m$, velocity component $v_x$, in a cube of side $L$. It hits a wall, reverses
$v_x$, and the momentum change per collision is $2mv_x$. It returns to the same wall every $\Delta t = 2L/v_x$, so
the **force** it exerts is $\dfrac{2mv_x}{2L/v_x} = \dfrac{mv_x^2}{L}$.

Summing over $N$ molecules and dividing by wall area $L^2$ gives pressure
$P = \dfrac{m}{L^3}\sum v_x^2 = \dfrac{Nm}{V}\overline{v_x^2}$. Since motion is isotropic,
$\overline{v_x^2} = \overline{v_y^2} = \overline{v_z^2} = \tfrac13\overline{v^2}$, so

$$P = \frac{1}{3}\frac{Nm}{V}\overline{v^2} = \frac{1}{3}\rho\,\overline{v^2}.$$

> [!IMPORTANT]
> Three ideas do all the work: **momentum change per bounce** ($2mv_x$), **collision rate** ($v_x/2L$), and
> **isotropy** ($\overline{v_x^2} = \tfrac13\overline{v^2}$). The $\tfrac13$ is not arbitrary — it is the price of
> three equivalent directions. This derivation is itself a common JEE Advanced question.

---

<a id="2-temperature"></a>
## 2. From pressure to temperature — the key identification

Set the kinetic pressure equal to the ideal-gas pressure:
$$\underbrace{\frac{1}{3}Nm\overline{v^2}}_{PV\ \text{(kinetic)}} = \underbrace{Nk_B T}_{PV\ \text{(ideal gas)}} \;\Rightarrow\; \frac{1}{2}m\overline{v^2} = \frac{3}{2}k_B T.$$

This single step **defines temperature microscopically**: it is proportional to the average translational KE.
Nothing about the chemistry of the gas enters — only the motion.

> [!IMPORTANT]
> This identification is the conceptual heart of the chapter. It immediately explains the **zeroth law**
> intuition (bodies at the same temperature have the same average molecular KE and so no net energy flows) and
> absolute zero (where $\overline{v^2} \to 0$). Everything about speeds and energies flows from this one line.

---

<a id="3-speeds"></a>
## 3. Why the three speeds differ (and how to get the ratios)

The molecules have a *spread* of speeds, so "average speed" is ambiguous — hence three measures:

- $v_{rms} = \sqrt{\overline{v^2}} = \sqrt{3k_BT/m}$ — from the mean of $v^2$ (what appears in energy/pressure).
- $v_{avg} = \overline{v} = \sqrt{8k_BT/\pi m}$ — the plain arithmetic mean (from integrating $v\,f(v)$).
- $v_{mp} = \sqrt{2k_BT/m}$ — the speed at the **peak** of $f(v)$ (set $df/dv = 0$).

Dividing out the common $\sqrt{k_BT/m}$ gives the fixed ratio $\sqrt3 : \sqrt{8/\pi} : \sqrt2$.

> [!TIP]
> Because $v_{rms}$ weights **fast** molecules more heavily (it averages $v^2$), it always exceeds $v_{avg}$,
> which exceeds the **peak** $v_{mp}$. You only need to remember the three constants under the roots — $3$,
> $8/\pi$, $2$ — and that they all multiply the same $\sqrt{k_BT/m}$.

---

<a id="4-chain"></a>
## 4. Equipartition → specific heats → $\gamma$ in one chain

The logic is a single chain, worth internalising:

$$f \text{ (degrees of freedom)} \xrightarrow{\ \times\frac12 k_BT\ } U = \frac{f}{2}nRT \xrightarrow{\ C_V = \frac{dU}{ndT}\ } C_V = \frac{f}{2}R \xrightarrow{\ +R\ } C_P = \frac{f+2}{2}R \xrightarrow{\ \div\ } \gamma = \frac{f+2}{f} = 1 + \frac{2}{f}.$$

So **everything thermal about a gas is set by $f$**. Count the degrees of freedom and you can write $U$, $C_V$,
$C_P$ and $\gamma$ without memorising a table.

> [!IMPORTANT]
> $C_P = C_V + R$ (**Mayer**) comes from the extra expansion work $P\,dV = R\,dT$ (per mole) done at constant
> pressure. The whole table of monatomic/diatomic/polyatomic values is just $f = 3, 5, 6$ fed through this
> chain — derive, don't memorise.

---

<a id="5-mfp"></a>
## 5. Mean free path: where the $\sqrt{2}$ comes from

A molecule of diameter $d$ sweeps a "collision cylinder" of radius $d$ (it hits any molecule whose centre lies
within $d$). In time $t$ it sweeps volume $\pi d^2 \langle v\rangle t$ and hits every molecule in it, so a naïve
mean free path is $\lambda = \dfrac{\langle v\rangle t}{\pi d^2 n \langle v\rangle t} = \dfrac{1}{\pi d^2 n}$.

But the **other molecules are also moving**, so the relevant speed is the *relative* speed, whose average is
$\sqrt2\,\langle v\rangle$. Replacing $\langle v\rangle$ by $\sqrt2\langle v\rangle$ in the collision rate gives

$$\lambda = \frac{1}{\sqrt{2}\,\pi d^2 n}.$$

> [!IMPORTANT]
> The $\sqrt2$ is the signature of **relative motion** — forgetting it is the classic error. Writing $n = P/k_BT$
> gives the alternative form $\lambda = \dfrac{k_BT}{\sqrt2\pi d^2 P}$, which shows $\lambda \propto T/P$: hotter
> or thinner gas ⟹ longer free flights.

---

<a id="6-maxwell"></a>
## 6. Reading the Maxwell distribution

$$f(v) = 4\pi N\left(\frac{m}{2\pi k_BT}\right)^{3/2} v^2 e^{-mv^2/2k_BT}.$$

Two competing factors shape it: the $v^2$ term **pushes the curve up** from zero as $v$ grows, while the
exponential $e^{-mv^2/2k_BT}$ **pulls it back down** at high $v$. Their product gives the characteristic
rise-peak-tail shape, peaking at $v_{mp}$.

- **Heating** (↑$T$): peak moves right and the curve flattens/broadens (more fast molecules, longer tail).
- **Heavier gas** (↑$M$): peak moves left and the curve sharpens (molecules cluster at lower speed).
- The **area is conserved** (total $N$); only the shape redistributes.

> [!TIP]
> To compare two temperatures or two gases, sketch both curves with the **same area**. The high-speed **tail**
> is what matters for evaporation, reaction rates and escape of light gases from the atmosphere — a small shift
> in $T$ changes the tail population a lot.

---

<a id="7-gas-laws"></a>
## 7. The ideal-gas laws as consequences of kinetic theory

Kinetic theory *derives* the empirical laws rather than assuming them:

| Law | Kinetic reasoning |
|---|---|
| **Boyle** ($P \propto 1/V$ at const $T$) | At fixed $T$, $\overline{v^2}$ is fixed; $P = \tfrac13 \tfrac{Nm}{V}\overline{v^2} \propto 1/V$. |
| **Charles** ($V \propto T$ at const $P$) | $P$ fixed and $\overline{v^2} \propto T$ force $V \propto T$. |
| **Avogadro** | Equal $P, V, T$ ⟹ equal $N$ (same $\tfrac13 Nm\overline{v^2}$ with same average KE). |
| **Dalton** | Each gas contributes its own wall collisions independently ⟹ pressures add. |
| **Graham** | Effusion rate $\propto v_{rms} \propto 1/\sqrt M$. |

> [!IMPORTANT]
> The power of kinetic theory is that **one molecular model reproduces every gas law**. When a problem mixes the
> macroscopic (a gas law) and the microscopic (speeds, KE), bridge them through $P = \tfrac13\rho\overline{v^2}$
> and $\tfrac12 m\overline{v^2} = \tfrac32 k_BT$ — those two equations connect the two worlds.

---

## ✅ Deep-dive takeaways

> - **Pressure** comes from momentum transfer: $P = \tfrac13\rho\overline{v^2}$ (the $\tfrac13$ = three directions).
> - **Temperature** *is* average translational KE: $\tfrac12 m\overline{v^2} = \tfrac32 k_BT$.
> - **Three speeds** share $\sqrt{k_BT/m}$ with constants $\sqrt3 > \sqrt{8/\pi} > \sqrt2$.
> - **One chain** $f \to U \to C_V \to C_P \to \gamma$ sets all thermal properties.
> - **Mean free path** $\lambda = 1/(\sqrt2\pi d^2 n)$; the $\sqrt2$ is relative motion.
> - **Maxwell curve**: $v^2$ up × exponential down; heating broadens, mass sharpens; area fixed.
> - Kinetic theory **derives** Boyle, Charles, Avogadro, Dalton and Graham.

**Next:** [Formula Recap →](./05-formula-recap.md)
