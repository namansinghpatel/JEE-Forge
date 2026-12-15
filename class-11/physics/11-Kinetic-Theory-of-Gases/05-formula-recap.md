# Kinetic Theory of Gases — Formula Recap

> One-page revision sheet. Everything from [Concepts](./01-concepts.md) condensed to formulas and the cue for
> each. Pair with the flash sheet ([`flash.html`](./flash.html)) the night before a test.

<!-- RENDERING: inside math use \cdot, \to, \sqrt, \frac, \overline{v^2}, \gamma, subscripts. -->

**Constants:** $R = 8.314\ \mathrm{J\,mol^{-1}K^{-1}}$, $k_B = 1.38\times10^{-23}\ \mathrm{J\,K^{-1}}$, $N_A = 6.022\times10^{23}\ \mathrm{mol^{-1}}$, $k_B = R/N_A$.

---

## 🔵 Ideal gas & pressure

| Quantity | Formula |
|---|---|
| Ideal-gas equation | $PV = nRT = Nk_B T$ |
| Kinetic pressure | $P = \tfrac13\dfrac{Nm\overline{v^2}}{V} = \tfrac13\rho\overline{v^2} = \tfrac13 nm\overline{v^2}$ |
| Pressure ↔ KE | $PV = \tfrac23 E_{\text{trans}}$ |
| Number density | $n = N/V = P/k_BT$ |

---

## 🟢 Temperature & energy

$$\frac{1}{2}m\overline{v^2} = \frac{3}{2}k_B T \quad\text{(avg translational KE per molecule)}$$

| Quantity | Formula |
|---|---|
| Translational KE (total) | $E_{\text{trans}} = \tfrac32 Nk_BT = \tfrac32 nRT$ |
| Internal energy | $U = \tfrac{f}{2}Nk_BT = \tfrac{f}{2}nRT$ |

---

## 🟡 Molecular speeds

| Speed | Formula |
|---|---|
| rms | $v_{rms} = \sqrt{\dfrac{3k_BT}{m}} = \sqrt{\dfrac{3RT}{M}} = \sqrt{\dfrac{3P}{\rho}}$ |
| average | $v_{avg} = \sqrt{\dfrac{8k_BT}{\pi m}} = \sqrt{\dfrac{8RT}{\pi M}}$ |
| most probable | $v_{mp} = \sqrt{\dfrac{2k_BT}{m}} = \sqrt{\dfrac{2RT}{M}}$ |

$$v_{rms} : v_{avg} : v_{mp} = \sqrt3 : \sqrt{\tfrac8\pi} : \sqrt2 \approx 1.73 : 1.60 : 1.41$$

All $\propto \sqrt{T/M}$. ($M$ = molar mass in kg/mol.)

---

## 🟣 Degrees of freedom & specific heats

**Equipartition:** each degree of freedom carries $\tfrac12 k_BT$ per molecule ($\tfrac12 RT$ per mole).

$$C_V = \frac{f}{2}R, \qquad C_P = C_V + R = \frac{f+2}{2}R, \qquad \gamma = \frac{C_P}{C_V} = 1 + \frac{2}{f}$$

| Type | $f$ | $C_V$ | $C_P$ | $\gamma$ |
|---|---|---|---|---|
| Monatomic | 3 | $\tfrac32 R$ | $\tfrac52 R$ | $5/3 \approx 1.67$ |
| Diatomic | 5 | $\tfrac52 R$ | $\tfrac72 R$ | $7/5 = 1.40$ |
| Polyatomic | 6 | $3R$ | $4R$ | $4/3 \approx 1.33$ |

Mayer's relation: $C_P - C_V = R$. Mixture: $C_{V,\text{mix}} = \dfrac{\sum n_i C_{Vi}}{\sum n_i}$.

---

## ⚫ Advanced

| Quantity | Formula |
|---|---|
| Mean free path | $\lambda = \dfrac{1}{\sqrt2\,\pi d^2 n} = \dfrac{k_BT}{\sqrt2\,\pi d^2 P}$ |
| Collision frequency | $Z = \dfrac{v_{avg}}{\lambda} = \sqrt2\,\pi d^2 n\, v_{avg}$ |
| Mean time between collisions | $\tau = 1/Z$ |
| Maxwell distribution | $f(v) = 4\pi N\left(\dfrac{m}{2\pi k_BT}\right)^{3/2} v^2 e^{-mv^2/2k_BT}$ |
| Graham's law | $\dfrac{r_1}{r_2} = \sqrt{\dfrac{M_2}{M_1}}$ |
| Dalton's law | $P = P_1 + P_2 + \dots$ |
| van der Waals | $\left(P + \dfrac{an^2}{V^2}\right)(V - nb) = nRT$ |

---

## 🎯 Exam cues

> [!TIP]
> - **"Find rms/avg/mp speed"** → $\sqrt{3RT/M}$, $\sqrt{8RT/\pi M}$, $\sqrt{2RT/M}$; or use the ratio $\sqrt3:\sqrt{8/\pi}:\sqrt2$.
> - **"Equal rms speeds"** → set $T/M$ equal for the two gases.
> - **"Find $\gamma$ or atomicity"** → $\gamma = 1 + 2/f$, so $f = 2/(\gamma-1)$.
> - **"Internal energy / heat"** → $U = \tfrac f2 nRT$, $Q = nC\Delta T$ (use $C_V$ or $C_P$).
> - **"Mixture $\gamma$"** → average $C_V$ by moles, then $\gamma = (C_V+R)/C_V$.
> - **"Mean free path with $P$"** → $\lambda \propto T/P$.
> - **"Diffusion/effusion"** → Graham: rate $\propto 1/\sqrt M$.

---

📄 **Google Drive source:** [`notes/scans/Kinetic_Theory_Of_Gases.jpg`](./notes/scans/Kinetic_Theory_Of_Gases.jpg) — the 50-point KTG
formula/revision sheet. Additional scanned notes (31 pages) are in
[`notes/scans/additional-notes/`](./notes/scans/additional-notes/). The full chapter **notes PDF** is on Google
Drive (see [`notes/notes.md`](./notes.md)).

**Back to:** [Concepts](./01-concepts.md) · [Flash sheet](./flash.html)
