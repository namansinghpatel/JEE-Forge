# Structure of Atom — Deep Dive

> Where the formulas come from, and how to be fast and safe with them. Read after the [Concepts](./01-concepts.md).

> 🖨️ **Print it in colour:** [deep-dive.pdf](./assets/deep-dive.pdf)

## 📑 Index

1. [Bohr's formulas in four lines](#1-bohr-derivation)
2. [Scale from hydrogen, do not recalculate](#2-scaling)
3. [Counting lines without mistakes](#3-counting-lines)
4. [Photon or particle? Two different energy formulas](#4-photon-or-particle)
5. [Why colour beats brightness](#5-photoelectric)
6. [How uncertainty keeps the atom alive](#6-uncertainty)
7. [Finding n and l from a graph](#7-graphs)
8. [The 4s and 3d puzzle](#8-4s-3d)
9. [Reading starlight](#9-astronomy)
10. [Exam traps checklist](#10-exam-traps)

Related: [Concepts](./01-concepts.md) · [Solved Numericals](./02-solved-numericals.md) · [Formula Sheet](./05-formula-recap.md)

---

<a id="1-bohr-derivation"></a>
## 1. Bohr's formulas in four lines

![1. Bohr's formulas in four lines](./assets/cards/d1.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

One electron, nuclear charge $Ze$, and $k = 9\times10^9\ \mathrm{N\thinspace m^2/C^2}$.

1. The electric force keeps it on the circle: $\dfrac{kZe^2}{r^2} = \dfrac{mv^2}r$, so $mv^2 = \dfrac{kZe^2}r$.
2. Bohr's rule: $mvr = \dfrac{nh}{2\pi}$, so $v = \dfrac{nh}{2\pi mr}$.
3. Put line 2 into line 1: $r = \dfrac{n^2h^2}{4\pi^2mkZe^2}$. So $r\propto\dfrac{n^2}Z$.
4. $K = \tfrac12mv^2 = \dfrac{kZe^2}{2r}$ and $U = -\dfrac{kZe^2}r$. Add them:

$$\boxed{E = -\frac{kZe^2}{2r}\propto-\frac{Z^2}{n^2}}$$

> [!TIP]
> Line 4 shows at once that $U = -2K$ and $E = -K$. This needs only the circle and the electric force, not Bohr's rule.

> [!NOTE]
> The mass $m$ is in the formulas: $r\propto\dfrac1m$ and $E\propto m$. A muon, $207$ times heavier, circles $207$ times closer.

</details>

---

<a id="2-scaling"></a>
## 2. Scale from hydrogen, do not recalculate

![2. Scale from hydrogen, do not recalculate](./assets/cards/d2.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Learn **one** set of numbers: hydrogen, $n = 1$. Then multiply.

| Hydrogen, $n = 1$ | Multiply by |
|---|---|
| $E = -13.6$ eV | $\dfrac{Z^2}{n^2}$ |
| $r = 0.529$ Å | $\dfrac{n^2}Z$ |
| $v = 2.18\times10^6$ m/s | $\dfrac Zn$ |

**Example.** $\mathrm{Li^{2+}}$ with $n = 3$: energy $-13.6\times\dfrac99 = -13.6$ eV, the **same** as hydrogen in $n = 1$. The speed is the same too. But the radius is $3$ times as large.

**Other units:** $13.6$ eV $= 2.18\times10^{-18}$ J per atom $= 1312$ kJ per mole.

> [!IMPORTANT]
> If $\dfrac Zn$ is equal for two species, their energies and speeds are equal.

</details>

---

<a id="3-counting-lines"></a>
## 3. Counting lines without mistakes

![3. Counting lines without mistakes](./assets/cards/d3.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

| Question | Answer |
|---|---|
| many atoms, $n\to1$ | $\dfrac{n(n-1)}2$ |
| many atoms, $n_2\to n_1$ and all steps between | $\dfrac{(n_2-n_1)(n_2-n_1+1)}2$ |
| **one** atom, most photons | $n-1$ (one step at a time) |
| **one** atom, fewest photons | $1$ (straight down) |
| Lyman lines from $n$ | $n-1$ |
| Balmer lines from $n$ | $n-2$ |

**Longest and shortest.** The smallest jump gives the longest wavelength. From $n = 4$ the longest is $4\to3$, the shortest is $4\to1$.

> [!WARNING]
> "First line of the Balmer series" is $3\to2$, not $2\to1$. "Second line" is $4\to2$.

</details>

---

<a id="4-photon-or-particle"></a>
## 4. Photon or particle? Two different energy formulas

![4. Photon or particle? Two different energy formulas](./assets/cards/d4.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

| | Photon | Electron and other particles |
|---|---|---|
| Energy from $\lambda$ | $E = \dfrac{hc}\lambda$ | $K = \dfrac{h^2}{2m\lambda^2}$ |
| Momentum | $p = \dfrac h\lambda$ | $p = \dfrac h\lambda$ |
| Speed | always $c$ in vacuum | less than $c$ |
| Shortcut | $\dfrac{1240}{\lambda(\text{nm})}$ eV | $V = \left(\dfrac{12.27}{\lambda(\text{Å})}\right)^2$ volt |

**Only** $p = \dfrac h\lambda$ **is common to both.**

> [!WARNING]
> Never use $\dfrac{hc}\lambda$ for an electron. Never use $\dfrac h{mv}$ with a mass for a photon.

> [!NOTE]
> At equal wavelength the electron needs far less energy. At $1$ nm: photon $1240$ eV, electron $1.5$ eV. This is why electron microscopes see such small things.

</details>

---

<a id="5-photoelectric"></a>
## 5. Why colour beats brightness

![5. Why colour beats brightness](./assets/cards/d5.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Think of a machine that needs a **single** coin of at least ₹10. A thousand ₹5 coins do not start it. One ₹20 coin does, and gives change.

- Coin value = photon energy $h\nu$.
- Price = work function $W_0$.
- Change = kinetic energy.
- Number of coins = intensity.

**What waves could not explain:**

1. There is a threshold frequency.
2. Electrons come out **at once**, even in weak light.
3. Their energy does not depend on the brightness.

> [!TIP]
> Two wavelengths, one metal: write $\dfrac{1240}{\lambda_1}-W_0 = K_1$ and $\dfrac{1240}{\lambda_2}-W_0 = K_2$. Subtract, and $W_0$ disappears.

</details>

---

<a id="6-uncertainty"></a>
## 6. How uncertainty keeps the atom alive

![6. How uncertainty keeps the atom alive](./assets/cards/d6.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Why does the electron not fall into the nucleus? In the nucleus $\Delta x$ would be about $10^{-15}$ m. Then
$$\Delta p\ge\frac h{4\pi\Delta x}\approx5\times10^{-20}\ \mathrm{kg\thinspace m/s}$$

This corresponds to an energy of about $100$ million eV. No electric pull in an atom could hold such an electron.

So nature makes a deal: closer to the nucleus means lower potential energy, but **higher** kinetic energy. The best balance is reached near $0.5$ Å. That is the size of the hydrogen atom.

> [!NOTE]
> The same argument shows that electrons cannot live inside the nucleus. Those from $\beta$ decay are made at the moment of the decay.

</details>

---

<a id="7-graphs"></a>
## 7. Finding n and l from a graph

![7. Finding n and l from a graph](./assets/cards/d7.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

**Shell graph** $4\pi r^2\psi^2$:

1. Count the points between start and end where it touches zero: this is $n-l-1$.
2. Count the peaks: $n-l$.
3. You need one more fact ($l$ from the shape, or $n$ from the size).

**Graph of** $\psi$**:** each crossing of the axis is a radial node. Does it start at a high value? Then it is an s orbital. Does it start at zero? Then $l\ge1$.

| Graph shows | Could be |
|---|---|
| $1$ peak | $1s$, $2p$, $3d$, $4f$ |
| $2$ peaks | $2s$, $3p$, $4d$ |
| $3$ peaks | $3s$, $4p$, $5d$ |

> [!WARNING]
> $\psi^2$ is largest **at** the nucleus for $1s$. The most likely **distance** is $a_0$. Both are true, because a thin shell near $r = 0$ has almost no volume.

</details>

---

<a id="8-4s-3d"></a>
## 8. The 4s and 3d puzzle

![8. The 4s and 3d puzzle](./assets/cards/d8.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

**Question:** if $4s$ is filled first, why is it also emptied first?

- In K and Ca the $4s$ level lies below $3d$. The electrons go to $4s$.
- From Sc on, the growing nuclear charge pulls the $3d$ level down. In these atoms $3d$ lies **below** $4s$.
- Still, two electrons stay in $4s$, because the small $3d$ orbitals are crowded and electrons there repel each other strongly.
- When the atom is ionised, the electron that is easiest to remove is the outer, higher one: $4s$.

> [!IMPORTANT]
> For writing configurations of **atoms** use the $n+l$ rule. For **ions** take away the highest $n$ first. You never need to know more in the exam.

> [!NOTE]
> The rule works for all ions of the d block: $\mathrm{Ti^{2+}}$ is $\mathrm{3d^2}$, $\mathrm{Ni^{2+}}$ is $\mathrm{3d^8}$, $\mathrm{Zn^{2+}}$ is $\mathrm{3d^{10}}$.

</details>

---

<a id="9-astronomy"></a>
## 9. Reading starlight

![9. Reading starlight](./assets/cards/d9.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

All we know about what stars are made of comes from this chapter.

| We see | We learn |
|---|---|
| dark lines in the rainbow of a star | which atoms are in its outer layers |
| lines shifted to **longer** wavelength (red) | the source moves away |
| lines shifted to **shorter** wavelength (blue) | it comes nearer |
| strength of the hydrogen lines | the temperature |

- **Helium** was found in the light of the Sun ($1868$) before it was found on Earth. Its name comes from *helios*, the Sun.
- The dark lines arise because cooler gas in the outer layers absorbs exactly the wavelengths it could emit.
- Balmer lines are strongest in stars of about $10000$ K. In cooler stars too few atoms are in $n = 2$. In hotter stars most hydrogen is ionised.

> [!NOTE]
> Nearly all galaxies show red-shifted lines. This was the first sign that the universe is expanding. Try [A14](./02-solved-numericals.md#a14--a-galaxy-moving-away) and [P42](./03-practice.md#p42--the-balmer-jump-of-a-star).

</details>

---

<a id="10-exam-traps"></a>
## 10. Exam traps checklist

![10. Exam traps checklist](./assets/cards/d10.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

- [ ] Bohr's formulas: **one-electron** species only.
- [ ] $Z^2$ for energy, not $Z$.
- [ ] First line = longest wavelength. Limit = shortest.
- [ ] One atom or many atoms? It changes the number of lines.
- [ ] Work function in eV, speed in SI: change to joule before $\tfrac12mv^2$.
- [ ] $\dfrac{hc}\lambda$ only for photons.
- [ ] $\Delta x\thinspace \Delta p$: $4\pi$, not $2\pi$.
- [ ] Radial nodes $= n-l-1$. **Total** $= n-1$.
- [ ] Orbital: three quantum numbers. Electron: four.
- [ ] Angular momentum: $\dfrac{nh}{2\pi}$ in Bohr's orbit, $\sqrt{l(l+1)}\dfrac h{2\pi}$ in an orbital.
- [ ] Ions of d-block metals: $4s$ goes first.
- [ ] Cr, Cu: count unpaired electrons from the **real** configuration.

</details>

