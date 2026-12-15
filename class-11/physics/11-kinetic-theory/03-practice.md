# Kinetic Theory of Gases — Practice Range

> **35 practice problems**, graded **Basic (10) · Medium (15) · Advanced (10)**. Each has an **approach hint**
> (open after a real attempt) and a **collapsible full solution**. Topics: ideal-gas equation, pressure &
> temperature, molecular speeds, equipartition, specific heats, mean free path, Maxwell distribution, Graham's law.

<!-- RENDERING: inside math use \cdot, \to, \sqrt, \frac, \overline{v^2}, \gamma, subscripts. -->

> **Constants:** $R = 8.314\ \mathrm{J\,mol^{-1}K^{-1}}$, $k_B = 1.38\times10^{-23}\ \mathrm{J\,K^{-1}}$.
> **Key formulas:** $PV=nRT$; $P=\tfrac13\rho\overline{v^2}$; $\tfrac12 m\overline{v^2}=\tfrac32 k_BT$; $v_{rms}=\sqrt{3RT/M}$; $\gamma=1+\tfrac2f$; $\lambda=\tfrac{1}{\sqrt2\pi d^2 n}$.

---

## 📑 Index

- [Basic (P1–P10)](#basic)
- [Medium (P11–P25)](#medium)
- [Advanced (P26–P35)](#advanced)

Related: [Concepts](./01-concepts.md) · [Solved Numericals](./02-solved-numericals.md) · [Formula Recap](./05-formula-recap.md)

---

<a id="basic"></a>
## 🟢 Basic (P1–P10)

### P1
> How many molecules are in $2\ \mathrm{mol}$ of a gas?

<details><summary>🧭 Approach</summary>

$N = nN_A$.
</details>

<details><summary>✅ Solution</summary>

$2 \times 6.022\times10^{23} = 1.2\times10^{24}$.
</details>

---

### P2
> Give $\gamma$ for a monatomic gas.

<details><summary>🧭 Approach</summary>

$\gamma = 1 + 2/f$, $f = 3$.
</details>

<details><summary>✅ Solution</summary>

$\gamma = 5/3 \approx 1.67$.
</details>

---

### P3
> The average KE per molecule at temperature $T$ is $\tfrac32 k_B T$. Does it depend on the gas? 

<details><summary>🧭 Approach</summary>

Kinetic interpretation of temperature.
</details>

<details><summary>✅ Solution</summary>

No — it depends only on $T$, not on molecular mass or type.
</details>

---

### P4
> Write $C_V$ for a diatomic gas.

<details><summary>🧭 Approach</summary>

$C_V = \tfrac f2 R$, $f = 5$.
</details>

<details><summary>✅ Solution</summary>

$C_V = \tfrac52 R$.
</details>

---

### P5
> How does $v_{rms}$ depend on molar mass at fixed $T$?

<details><summary>🧭 Approach</summary>

$v_{rms} = \sqrt{3RT/M}$.
</details>

<details><summary>✅ Solution</summary>

$v_{rms} \propto 1/\sqrt M$ (heavier = slower).
</details>

---

### P6
> State Mayer's relation.

<details><summary>🧭 Approach</summary>

Relation between $C_P$ and $C_V$.
</details>

<details><summary>✅ Solution</summary>

$C_P - C_V = R$.
</details>

---

### P7
> At constant volume, if $T$ doubles, what happens to pressure?

<details><summary>🧭 Approach</summary>

Gay-Lussac: $P \propto T$.
</details>

<details><summary>✅ Solution</summary>

Pressure doubles.
</details>

---

### P8
> What is the value of $k_B$ in terms of $R$ and $N_A$?

<details><summary>🧭 Approach</summary>

Definition of Boltzmann constant.
</details>

<details><summary>✅ Solution</summary>

$k_B = R/N_A \approx 1.38\times10^{-23}\ \mathrm{J/K}$.
</details>

---

### P9
> Which is largest: $v_{rms}$, $v_{avg}$, or $v_{mp}$?

<details><summary>🧭 Approach</summary>

Order of the three speeds.
</details>

<details><summary>✅ Solution</summary>

$v_{rms}$ is largest.
</details>

---

### P10
> What provides direct visible evidence for molecular motion?

<details><summary>🧭 Approach</summary>

Random motion of suspended particles.
</details>

<details><summary>✅ Solution</summary>

Brownian motion.
</details>

---

<a id="medium"></a>
## 🟡 Medium (P11–P25)

### P11
> Find $v_{rms}$ of hydrogen ($M = 2\ \mathrm{g/mol}$) at $300\ \mathrm{K}$.

<details><summary>🧭 Approach</summary>

$v_{rms} = \sqrt{3RT/M}$, $M$ in kg/mol.
</details>

<details><summary>✅ Solution</summary>

$\sqrt{\dfrac{3(8.314)(300)}{0.002}} = \sqrt{3.74\times10^6} \approx 1934\ \mathrm{m/s}$.
</details>

---

### P12
> A gas has $C_P = \tfrac72 R$. Identify its atomicity and $\gamma$.

<details><summary>🧭 Approach</summary>

$C_P = \tfrac{f+2}{2}R$.
</details>

<details><summary>✅ Solution</summary>

$f = 5$ (diatomic); $\gamma = 7/5 = 1.4$.
</details>

---

### P13
> At $27°\mathrm{C}$ a gas has rms speed $v$. Find the temperature for rms speed $v/2$.

<details><summary>🧭 Approach</summary>

$T \propto v^2$.
</details>

<details><summary>✅ Solution</summary>

$T_2 = 300(1/2)^2 = 75\ \mathrm{K}$.
</details>

---

### P14
> Find the number density of an ideal gas at $P = 10^5\ \mathrm{Pa}$, $T = 300\ \mathrm{K}$.

<details><summary>🧭 Approach</summary>

$P = nk_B T \Rightarrow n = P/k_B T$.
</details>

<details><summary>✅ Solution</summary>

$n = \dfrac{10^5}{(1.38\times10^{-23})(300)} \approx 2.42\times10^{25}\ \mathrm{m^{-3}}$.
</details>

---

### P15
> Heat $1\ \mathrm{mol}$ of diatomic gas by $50\ \mathrm{K}$ at constant volume. Find $Q$.

<details><summary>🧭 Approach</summary>

$Q = nC_V\Delta T$, $C_V = \tfrac52 R$.
</details>

<details><summary>✅ Solution</summary>

$Q = 1\cdot\tfrac52(8.314)(50) = 1039\ \mathrm{J}$.
</details>

---

### P16
> Find the ratio of $v_{avg}$ to $v_{rms}$ for any gas.

<details><summary>🧭 Approach</summary>

$v_{avg}/v_{rms} = \sqrt{8/\pi}/\sqrt3 = \sqrt{8/3\pi}$.
</details>

<details><summary>✅ Solution</summary>

$\sqrt{8/(3\pi)} \approx 0.921$.
</details>

---

### P17
> $4\ \mathrm{g}$ of helium and $32\ \mathrm{g}$ of oxygen are at the same temperature. Which has greater total translational KE?

<details><summary>🧭 Approach</summary>

Both are $1\ \mathrm{mol}$; $E_{trans} = \tfrac32 nRT$.
</details>

<details><summary>✅ Solution</summary>

Equal — both are 1 mol, so same translational KE at the same $T$.
</details>

---

### P18
> A gas mixture: $1\ \mathrm{mol}$ He + $1\ \mathrm{mol}$ O₂. Find total internal energy at $T$.

<details><summary>🧭 Approach</summary>

$U = \tfrac32 R T + \tfrac52 RT$.
</details>

<details><summary>✅ Solution</summary>

$U = \tfrac32 RT + \tfrac52 RT = 4RT$.
</details>

---

### P19
> The rms speed at $300\ \mathrm{K}$ is $500\ \mathrm{m/s}$. Find $v_{avg}$.

<details><summary>🧭 Approach</summary>

$v_{avg} = v_{rms}\sqrt{8/(3\pi)}$.
</details>

<details><summary>✅ Solution</summary>

$v_{avg} = 500(0.921) \approx 461\ \mathrm{m/s}$.
</details>

---

### P20
> Find $\gamma$ of a gas with $f = 6$.

<details><summary>🧭 Approach</summary>

$\gamma = 1 + 2/f$.
</details>

<details><summary>✅ Solution</summary>

$\gamma = 1 + 2/6 = 4/3 \approx 1.33$.
</details>

---

### P21
> A gas at $300\ \mathrm{K}$, $1\ \mathrm{atm}$ is heated to $600\ \mathrm{K}$ at constant volume. Find the new pressure.

<details><summary>🧭 Approach</summary>

$P \propto T$ at constant $V$.
</details>

<details><summary>✅ Solution</summary>

$P_2 = 1 \times (600/300) = 2\ \mathrm{atm}$.
</details>

---

### P22
> Find the temperature at which $v_{rms}$ of oxygen ($M=32$) equals $v_{rms}$ of nitrogen ($M=28$) at $300\ \mathrm{K}$.

<details><summary>🧭 Approach</summary>

$T_{O}/M_O = T_N/M_N$.
</details>

<details><summary>✅ Solution</summary>

$T_O = 300(32/28) \approx 343\ \mathrm{K}$.
</details>

---

### P23
> How much does internal energy of $2\ \mathrm{mol}$ monatomic gas change when heated from $300$ to $400\ \mathrm{K}$?

<details><summary>🧭 Approach</summary>

$\Delta U = nC_V\Delta T = \tfrac32 nR\Delta T$.
</details>

<details><summary>✅ Solution</summary>

$\tfrac32(2)(8.314)(100) = 2494\ \mathrm{J}$.
</details>

---

### P24
> Two gases at the same $T$ have molar masses in ratio $1:4$. Find the ratio of their rms speeds.

<details><summary>🧭 Approach</summary>

$v \propto 1/\sqrt M$.
</details>

<details><summary>✅ Solution</summary>

$v_1 : v_2 = \sqrt{M_2} : \sqrt{M_1} = \sqrt4 : \sqrt1 = 2 : 1$.
</details>

---

### P25
> A diatomic gas does work only via expansion. Find the fraction of heat (at constant $P$) that becomes internal energy.

<details><summary>🧭 Approach</summary>

Fraction $= C_V/C_P = 1/\gamma$.
</details>

<details><summary>✅ Solution</summary>

$1/\gamma = 5/7 \approx 0.71$ (71% to internal energy, 29% to work).
</details>

---

<a id="advanced"></a>
## 🔴 Advanced (P26–P35)

### P26
> Mean free path of a gas is $\lambda$ at $300\ \mathrm{K}$, $1\ \mathrm{atm}$. Find it at $600\ \mathrm{K}$, $1\ \mathrm{atm}$.

<details><summary>🧭 Approach</summary>

$\lambda = k_B T/(\sqrt2\pi d^2 P)$, so at fixed $P$, $\lambda \propto T$.
</details>

<details><summary>✅ Solution</summary>

$\lambda' = 2\lambda$ (doubles).
</details>

---

### P27
> $\mathrm{CH_4}$ and $\mathrm{SO_2}$ effuse through a hole. Find the ratio of effusion rates ($M = 16$ and $64$).

<details><summary>🧭 Approach</summary>

Graham's law.
</details>

<details><summary>✅ Solution</summary>

$\dfrac{r_{CH_4}}{r_{SO_2}} = \sqrt{64/16} = 2$.
</details>

---

### P28
> A gas has $C_V = \tfrac52 R$ at low $T$ but $\tfrac72 R$ at high $T$. Explain.

<details><summary>🧭 Approach</summary>

Think about which modes are active.
</details>

<details><summary>✅ Solution</summary>

At low $T$ only translation + rotation (diatomic $f=5$, $C_V = \tfrac52 R$); at high $T$ the **vibrational** mode switches on ($f=7$, $C_V = \tfrac72 R$).
</details>

---

### P29
> Find the collision frequency if $v_{avg} = 500\ \mathrm{m/s}$ and $\lambda = 10^{-7}\ \mathrm{m}$.

<details><summary>🧭 Approach</summary>

$Z = v_{avg}/\lambda$.
</details>

<details><summary>✅ Solution</summary>

$Z = 500/10^{-7} = 5\times10^9\ \mathrm{s^{-1}}$.
</details>

---

### P30
> On the Maxwell curve, what does the area under the whole curve represent? And the area between two speeds?

<details><summary>🧭 Approach</summary>

Interpret $f(v)\,dv$.
</details>

<details><summary>✅ Solution</summary>

Total area = total number of molecules $N$; area between $v_1$ and $v_2$ = number of molecules with speeds in that range.
</details>

---

### P31
> A vessel holds a gas with $v_{rms} = 400\ \mathrm{m/s}$. Half the molecules are removed at constant $T$. Find the new $v_{rms}$.

<details><summary>🧭 Approach</summary>

$v_{rms}$ depends only on $T$ and $M$, not on number.
</details>

<details><summary>✅ Solution</summary>

Still $400\ \mathrm{m/s}$ (unchanged — temperature is unchanged).
</details>

---

### P32
> For a monatomic gas, find the ratio of translational KE to total internal energy.

<details><summary>🧭 Approach</summary>

Monatomic has only translational modes.
</details>

<details><summary>✅ Solution</summary>

$1$ (all internal energy is translational for a monatomic gas).
</details>

---

### P33
> A diatomic gas: find the fraction of total internal energy that is rotational.

<details><summary>🧭 Approach</summary>

$f = 5$: 3 translational + 2 rotational, each $\tfrac12 k_B T$.
</details>

<details><summary>✅ Solution</summary>

Rotational fraction $= 2/5 = 0.4$ (40%).
</details>

---

### P34
> Why does a real gas's $PV/nRT$ dip below 1 at moderate pressure before rising above 1 at high pressure?

<details><summary>🧭 Approach</summary>

Compare the $a$ (attraction) and $b$ (volume) corrections.
</details>

<details><summary>✅ Solution</summary>

At moderate pressure, intermolecular **attraction** ($a$) dominates, reducing pressure → $PV/nRT < 1$. At high pressure, finite molecular **volume** ($b$) dominates, making the gas less compressible → $PV/nRT > 1$.
</details>

---

### P35
> Estimate $v_{rms}$ of a gas whose molecules have mass $5\times10^{-26}\ \mathrm{kg}$ at $300\ \mathrm{K}$.

<details><summary>🧭 Approach</summary>

$v_{rms} = \sqrt{3k_B T/m}$.
</details>

<details><summary>✅ Solution</summary>

$v_{rms} = \sqrt{\dfrac{3(1.38\times10^{-23})(300)}{5\times10^{-26}}} = \sqrt{2.48\times10^5} \approx 498\ \mathrm{m/s}$.
</details>

---

**Next:** [Deep Dive →](./04-deep-dive.md) · [Formula Recap →](./05-formula-recap.md)
