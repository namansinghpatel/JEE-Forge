# Hydrocarbons — Deep Dive

> The methods behind the questions. Read after the [Concepts](./01-concepts.md).

> 🖨️ **Print it in colour:** [deep-dive.pdf](./assets/deep-dive.pdf)

## 📑 Index

1. [A plan for the exam](#1-a-plan-for-the-exam)
2. [The more stable way in between](#2-the-more-stable-way-in-betwe)
3. [Why does peroxide help only HBr?](#3-why-does-peroxide-help-only)
4. [Fast product or stable product?](#4-fast-product-or-stable-produ)
5. [How to draw meso and racemic](#5-how-to-draw-meso-and-racemic)
6. [Planning a synthesis](#6-planning-a-synthesis)
7. [Octane number and cracking](#7-octane-number-and-cracking)
8. [Common wrong ideas](#8-common-wrong-ideas)
9. [Hydrocarbons in space](#9-hydrocarbons-in-space)
10. [Exam traps checklist](#10-exam-traps-checklist)

Related: [Concepts](./01-concepts.md) · [Solved Numericals](./02-solved-numericals.md) · [Formula Sheet](./05-formula-recap.md)

---

<a id="1-a-plan-for-the-exam"></a>
## 1. A plan for the exam

![1. A plan for the exam](./assets/cards/d1.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

| You see | Think |
|---|---|
| light, heat, peroxide | radicals |
| $\mathrm{H^+}$, HX, Lewis acid | cation: can it rearrange? |
| alcoholic KOH | elimination, Saytzeff |
| aqueous KOH | substitution (Class 12) |
| $\mathrm{NaNH_2}$ | takes the H of a terminal alkyne |
| $\mathrm{O_3}$ | cut and count carbons |
| ring with a group | does it push or pull? |

> [!IMPORTANT]
> Three questions for each reaction: what attacks? what forms in between? which side?

</details>

---

<a id="2-the-more-stable-way-in-betwe"></a>
## 2. The more stable way in between

![2. The more stable way in between](./assets/cards/d2.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Nearly every "main product" of this chapter comes from one idea: the reaction goes through the most stable **middle stage**.

| Reaction | Middle stage | Order |
|---|---|---|
| HX to an alkene | cation | $3^\circ>2^\circ>1^\circ$ |
| HBr with peroxide | radical | $3^\circ>2^\circ>1^\circ$ |
| substitution at benzene | ring cation | with a pushing group: ortho, para |
| halogenation | radical | allylic, benzylic $>3^\circ>2^\circ>1^\circ$ |

> [!NOTE]
> Markovnikov's rule from 1870 only counts H atoms. "The more stable cation" explains it, and also the cases where counting fails: in $\mathrm{CF_3{-}CH{=}CH_2}$ the H goes to the **middle** carbon.

</details>

---

<a id="3-why-does-peroxide-help-only"></a>
## 3. Why does peroxide help only HBr?

![3. Why does peroxide help only HBr?](./assets/cards/d3.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

The chain needs two steps, and **both** must set free energy:

| | $\mathrm{X^\bullet}$ adds to C=C | radical takes H from HX |
|---|---|---|
| HCl | gives energy | **costs** energy (H–Cl is strong) |
| HBr | gives energy | gives energy |
| HI | **costs** energy (C–I is weak) | gives energy |

Only HBr passes both.

</details>

---

<a id="4-fast-product-or-stable-produ"></a>
## 4. Fast product or stable product?

![4. Fast product or stable product?](./assets/cards/d4.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Butadiene and HBr:

- the same cation $\mathrm{CH_3{-}CH{=}CH{-}CH_2^+}$ (charge at C2 and C4) leads to both products
- at $-80\ ^\circ\text{C}$ bromide takes the nearest place: about $80\%$ 1,2
- at $40\ ^\circ\text{C}$ the bromide can leave again and again. In the end the **more stable** alkene collects: about $80\%$ 1,4

These are called **kinetic** and **thermodynamic** control.

> [!TIP]
> "Low temperature" or "short time" in a question points to the fast product.

</details>

---

<a id="5-how-to-draw-meso-and-racemic"></a>
## 5. How to draw meso and racemic

![5. How to draw meso and racemic](./assets/cards/d5.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

1. Draw C–C with both groups that were **added** pointing up (syn) or one up, one down (anti).
2. Put the old groups where they were (cis or trans).
3. Turn one half until both added groups are eclipsed.
4. Mirror plane? Then meso.

**Short cut:** same signs multiply like numbers. cis $=+$, trans $=-$; syn $=+$, anti $=-$. Product $+$: meso. Product $-$: racemic.

> [!NOTE]
> Works only if both carbons carry the same groups, as in but-2-ene.

</details>

---

<a id="6-planning-a-synthesis"></a>
## 6. Planning a synthesis

![6. Planning a synthesis](./assets/cards/d6.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Go backwards from the target:

- **longer chain?** acetylide + RX, Wurtz, Friedel–Crafts
- **cis or trans?** alkyne + Lindlar or Na/$\mathrm{NH_3}$
- **group at the end?** $\mathrm{B_2H_6}$, or HBr with peroxide
- **meta product?** put the pulling group in first
- **straight chain at benzene?** acylate, then reduce

**Example:** cis-hex-3-ene from ethyne: twice ($\mathrm{NaNH_2}$, $\mathrm{C_2H_5Br}$), then $\mathrm{H_2}$ with Lindlar's catalyst.

</details>

---

<a id="7-octane-number-and-cracking"></a>
## 7. Octane number and cracking

![7. Octane number and cracking](./assets/cards/d7.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

In an engine petrol must not burn too early ("knocking"). Branched alkanes and arenes knock less.

- **octane number:** heptane is $0$, 2,2,4-trimethylpentane is $100$
- **cracking:** long alkanes break at high temperature into shorter alkanes **and alkenes**
- **reforming:** hexane becomes benzene over $\mathrm{Cr_2O_3}$ or Pt on $\mathrm{Al_2O_3}$ ($773$ K)

$$\mathrm{C_6H_{14}\to C_6H_6+4H_2}$$

> [!WARNING]
> Benzene and arenes with several joined rings (like benzpyrene in tobacco smoke) cause **cancer**. That is why petrol may contain only very little benzene.

</details>

---

<a id="8-common-wrong-ideas"></a>
## 8. Common wrong ideas

![8. Common wrong ideas](./assets/cards/d8.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

- **"Alkynes have more $\pi$ electrons, so they react faster with $\mathrm{Br_2}$."** No. The cation in between has its charge at an $sp$-type carbon, that is bad.
- **"Chlorobenzene directs to meta, because Cl pulls."** No. Ortho and para.
- **"Conjugated means aromatic."** No. Cyclooctatetraene is not flat and not aromatic.
- **"Ozone gives acids."** Only without Zn, with $\mathrm{H_2O_2}$.
- **"The largest group of H gives the main product."** Only after multiplying with the rate.

</details>

---

<a id="9-hydrocarbons-in-space"></a>
## 9. Hydrocarbons in space

![9. Hydrocarbons in space](./assets/cards/d9.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

**Titan,** the largest moon of Saturn, has lakes of liquid methane and ethane at about $-180\ ^\circ\text{C}$. It rains methane there. The probe Huygens landed in 2005 beside dried-up river beds.

**Sunlight as a chemist.** In the upper air of Titan and of the giant planets light breaks $\mathrm{CH_4}$ into $\mathrm{CH_3^\bullet}$. Two of them give ethane. Ethyne and benzene form, too. This is the radical chemistry of section 4.

**Rings between the stars.** Infrared light from dust clouds shows the bands of large molecules made of many benzene rings. A good part of all carbon in space may be bound in them.

**Methane on Mars:** a rover measured tiny, changing amounts. Whether it is real and where it comes from is still open.

</details>

---

<a id="10-exam-traps-checklist"></a>
## 10. Exam traps checklist

![10. Exam traps checklist](./assets/cards/d10.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

- [ ] Wurtz: no methane, no mixed alkanes.
- [ ] Alcoholic KOH eliminates.
- [ ] Peroxide only with HBr.
- [ ] Cation: look for a shift.
- [ ] $\mathrm{{=}CH_2}$ with hot $\mathrm{KMnO_4}$: $\mathrm{CO_2}$.
- [ ] Water and alkyne: ketone, only ethyne an aldehyde.
- [ ] Lindlar cis, sodium trans.
- [ ] Silver test: only terminal alkynes.
- [ ] Halogens: ortho, para, but slow.
- [ ] 1-Chloropropane with benzene gives cumene.

</details>

---

