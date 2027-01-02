# Chemical Equilibrium — Formula Sheet

> One page for the night before a test. **Print it:** [formula-sheet.pdf](./assets/formula-sheet.pdf)
> ⚡ **Flash sheet** (opens in the browser, on laptop and phone): [open](https://namansinghpatel.github.io/JEE-Forge/flash/c06-chemical-equilibrium.html)
> Not sure where a formula comes from? Go to [Concepts](./01-concepts.md).

![Chemical equilibrium formula sheet](./assets/formula-sheet.png)

---

# Same formulas as text (for copy and search)

## Equilibrium constant

$$K_c = \frac{[\mathrm C]^c[\mathrm D]^d}{[\mathrm A]^a[\mathrm B]^b}, \qquad K_p = K_c(RT)^{\Delta n_g}, \qquad K = \frac{k_f}{k_b}\ \text{(one step)}$$

- Reverse: $\dfrac1K$. Multiply by $n$: $K^n$. Add equations: $K_1K_2$.
- $Q<K$: forward. $Q>K$: backward.
- Solids and pure liquids are left out.

## Degree of dissociation (start with 1 mol, total pressure P)

| Type | $K_p$ |
|---|---|
| A ⇌ B + C | $\dfrac{\alpha^2P}{1-\alpha^2}$ |
| A ⇌ 2B | $\dfrac{4\alpha^2P}{1-\alpha^2}$ |
| 2A ⇌ B + C | $\dfrac{\alpha^2}{4(1-\alpha)^2}$ |

$$\alpha = \frac{D-d}{(n-1)d}, \qquad D = \frac M2$$

## Solids (vessel empty at the start, total pressure P)

- One gas: $K_p = P$. Two gases 1 : 1: $K_p = \dfrac{P^2}4$. Gases 2 : 1: $K_p = \dfrac{4P^3}{27}$.
- Two solids with a common gas: $P = 2\sqrt{K_1+K_2}$.

## Le Chatelier

| Disturbance | Shift |
|---|---|
| more reactant (constant volume) | forward |
| smaller volume | fewer gas moles |
| higher temperature | endothermic side, $K$ changes |
| catalyst | none |
| inert gas, constant volume | none |
| inert gas, constant pressure | more gas moles |

## Energy

$$\Delta G^\circ = -RT\ln K, \qquad \Delta G = RT\ln\frac QK, \qquad \ln\frac{K_2}{K_1} = \frac{\Delta H^\circ}R\left(\frac1{T_1}-\frac1{T_2}\right)$$
