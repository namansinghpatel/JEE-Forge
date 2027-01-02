# Thermodynamics — Formula Sheet

> One page for the night before a test. **Print it:** [formula-sheet.pdf](./assets/formula-sheet.pdf)
> ⚡ **Flash sheet** (opens in the browser, on laptop and phone): [open](https://namansinghpatel.github.io/JEE-Forge/flash/c05-thermodynamics.html)
> Not sure where a formula comes from? Go to [Concepts](./01-concepts.md).

![Thermodynamics formula sheet](./assets/formula-sheet.png)

---

# Same formulas as text (for copy and search)

## First law (chemistry signs)

$$\Delta U = q+w, \qquad w = -P_{ext}\Delta V, \qquad 1\ \text{L atm} = 101.3\ \text{J}$$

| Ideal gas | $w$ | $q$ | $\Delta U$ |
|---|---|---|---|
| Isothermal reversible | $-nRT\ln\dfrac{V_2}{V_1}$ | $-w$ | $0$ |
| Isothermal, constant $P_{ext}$ | $-P_{ext}\Delta V$ | $-w$ | $0$ |
| Adiabatic | $nC_V\Delta T$ | $0$ | $nC_V\Delta T$ |
| Constant volume | $0$ | $nC_V\Delta T$ | $nC_V\Delta T$ |
| Constant pressure | $-nR\Delta T$ | $nC_P\Delta T$ | $nC_V\Delta T$ |
| Free expansion | $0$ | $0$ | $0$ |

- Reversible adiabatic: $TV^{\gamma-1}$ and $PV^\gamma$ constant.

## Enthalpy

$$\Delta H = q_P = \Delta U+\Delta n_gRT, \qquad \Delta U = q_V$$

$$\Delta_rH = \sum\Delta_fH(\text{prod})-\sum\Delta_fH(\text{react}) = \sum\Delta_cH(\text{react})-\sum\Delta_cH(\text{prod})$$

$$\Delta_rH = \sum(\text{bonds broken})-\sum(\text{bonds formed}), \qquad \Delta H_2 = \Delta H_1+\Delta C_P(T_2-T_1)$$

$$\Delta_{sol}H = \Delta_{lattice}H+\Delta_{hyd}H, \qquad \Delta_fH = \Delta_{sub}H+IE+\tfrac12\Delta_{bond}H+\Delta_{eg}H-\Delta_{lattice}H$$

## Entropy

$$\Delta S = \frac{q_{rev}}T, \qquad \Delta S_{total} = \Delta S_{sys}+\Delta S_{surr}, \qquad \Delta S_{surr} = -\frac{\Delta H}T$$

$$\Delta S_{gas} = nC_V\ln\frac{T_2}{T_1}+nR\ln\frac{V_2}{V_1}$$

## Gibbs energy

$$\Delta G = \Delta H-T\Delta S, \qquad \Delta G^\circ = -2.303\,RT\log K, \qquad \Delta G = \Delta G^\circ+RT\ln Q$$

- At $298$ K: $\Delta G^\circ = -5.71\log K$ kJ. Change-over: $T = \dfrac{\Delta H}{\Delta S}$.
