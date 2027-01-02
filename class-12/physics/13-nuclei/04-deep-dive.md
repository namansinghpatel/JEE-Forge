# Nuclei — Deep Dive

> **Start at the surface and go down, one step at a time.** Every depth answers a question that the depth above left open. Nothing falls from the sky.
> At each depth: look at the picture, follow the steps, then do **✋ Your turn** on paper. Did it work? Go deeper. Did it not? Go up one depth.
> $1$ u $=931.5$ MeV, $m_H=1.007825$ u, $m_n=1.008665$ u, $1$ year $=3.16\times10^7$ s, $N_A=6.02\times10^{23}$, $\ln2=0.693$.

> 🎮 **Play the chapter:** [The power station on Europa](https://namansinghpatel.github.io/JEE-Forge/play/nuclei.html) joins the ideas in one story, with points and a boss. It opens in the browser, on the laptop and on the phone.

> 🖨️ **Print it in colour:** [deep-dive.pdf](./assets/deep-dive.pdf)

## 📑 The way down

<img src="./assets/deep/map.webp" width="600" alt="Map of the dive">

1. [Drops of one liquid](#size)
2. [The missing mass](#1-which-masses)
3. [The most important curve](#3-why-does-the-curve-have-a-to)
4. [Alpha, beta, gamma](#5-why-does-have-all-energies)
5. [A clock made of chance](#4-decay-of-one-nucleus)
6. [Listen to the decays](#activity-and-age)
7. [Two holes, one tap](#chains)
8. [Splitting](#fission)
9. [Melting](#fusion)
10. [The bottom: everything together](#bottom)
11. [Check your answer in ten seconds](#8-checks)
12. [Exam traps checklist](#9-exam-traps)

New here? Begin with [Learn](./00-learn.md). Related: [Concepts](./01-concepts.md) · [Solved Numericals](./02-solved-numericals.md) · [Formula Sheet](./05-formula-recap.md)

---

<a id="size"></a>
## 🤿 1. Drops of one liquid

🟦⬜⬜⬜⬜⬜⬜⬜⬜

**You know:** a nucleus is $10^{-15}$ to $10^{-14}$ m wide.<br>
**The next question:** does a heavy nucleus have a higher density?

🎬 Three nuclei, same balls, same distance between them. Only the number grows.

<img src="./assets/deep/depth1.svg" width="600" alt="Moving picture: All nuclei have the same density">

<img src="./assets/deep/depth1.webp" width="600" alt="1. Nuclear size">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** A nucleus $^A_Z X$: $Z$ protons, $N=A-Z$ neutrons.

**Step 2.** Measured: $R=R_0A^{1/3}$ with $R_0=1.2$ fm.

**Step 3.** So the volume goes with $A$, like the mass: the **density is the same for all**: $2.3\times10^{17}\ \mathrm{kg/m^3}$.

**Step 4.** A teaspoon of it: a thousand million tons. Neutron stars are made of it.

**Step 5.** The **strong force** holds: very strong, same for p and n, but only for neighbours (about $2$ fm).

**⭐ Result.** $R=1.2\thinspace A^{1/3}$ fm

**📎 Also useful.**

- Isotopes: same $Z$. Isobars: same $A$. Isotones: same $N$.
- Surface $\propto A^{2/3}$.
- Electric energy of a ball: $\dfrac35\dfrac{Z(Z-1)\cdot1.44}R$ MeV. Two mirror nuclei ($Z$ and $N$ exchanged) differ only by this: it gives $R$.

</details>

> 🟡 **Key idea:** Eight times the nucleons: only twice the radius.

> 🟢 **Tip:** $125^{1/3}=5$, $64^{1/3}=4$, $27^{1/3}=3$, $216^{1/3}=6$: examiners use them.

> 🔴 **Careful:** Radius $\propto A^{1/3}$, density $\propto A^0$.



### ✋ Your turn

$^{27}$Al has $3.6$ fm. Radius of $^{125}$Te?

<details><summary>💡 Hint</summary>

$\dfrac53$.

</details>

<details><summary>✅ Answer</summary>

$\mathbf{6.0}$ **fm**.

</details>

### 🎓 Exam level

A star of $2\times10^{30}$ kg becomes pure neutron matter. Radius?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Density.

</details>

<details><summary>✅ <b>Solution</b></summary>

$V=\dfrac{2\times10^{30}}{2.3\times10^{17}}=8.7\times10^{12}\ \mathrm{m^3}$: $R=\mathbf{12.8}$ **km**.

**🔍 Test.** With $A=\dfrac{2\times10^{30}}{1.67\times10^{-27}}=1.2\times10^{57}$: $1.2\cdot1.06\times10^{19}$ fm $=12.8$ km. Right.

</details>

🎯 **More of this kind:** [B1](./02-solved-numericals.md#b1) · [B2](./02-solved-numericals.md#b2) · [M12](./02-solved-numericals.md#m12) · [A6](./02-solved-numericals.md#a6) · [P1](./03-practice.md#p1) · [P2](./03-practice.md#p2) · [P3](./03-practice.md#p3) · [P29](./03-practice.md#p29) · [P38](./03-practice.md#p38) · [P41](./03-practice.md#p41) · [JA10](./06-iit-jee.md#ja10)

⬇️ **Why go deeper?** Protons push each other. So what does it cost to keep them together?

---

<a id="1-which-masses"></a>
## 🤿 2. The missing mass

🟦🟦⬜⬜⬜⬜⬜⬜⬜

**You know:** $E=mc^2$.<br>
**The next question:** why is helium lighter than its four parts?

🎬 Four nucleons fall together. Energy flies away, and with it a little mass.

<img src="./assets/deep/depth2.svg" width="600" alt="Moving picture: Together they weigh less">

<img src="./assets/deep/depth2.webp" width="600" alt="2. Mass defect">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** When nucleons come together, they set energy free. This energy has mass: the nucleus is **lighter** than its parts.

**Step 2.** Mass defect $\Delta m=Zm_H+Nm_n-M_{\text{atom}}$.

**Step 3.** Binding energy $B=\Delta m\cdot931.5$ MeV.

**Step 4.** Helium: $0.0304$ u: $28.3$ MeV, $7.1$ MeV per nucleon.

**Step 5.** Chemistry: a few eV. Here: millions of eV.

**⭐ Result.** $B=(Zm_H+Nm_n-M)\cdot931.5$ MeV

**📎 Also useful.**

Tables give **atomic** masses. In $Zm_H+Nm_n-M$ the $Z$ electrons sit in the $m_H$ and in $M$: they cancel. If you take the bare proton ($1.00728$ u), you must also take the bare nucleus ($M-Zm_e$). Mixing both costs $0.51$ MeV per proton: the deuteron then gets $1.7$ instead of $2.22$ MeV.

<a id="2-binding-energy-is-not-inside"></a>

**Binding energy is not inside.** "$28$ MeV binding energy" does not mean that helium contains $28$ MeV. This energy is already **gone**. To take helium apart, you must pay it back.

- Take out **one** neutron: $M(A-1)+m_n-M(A)$.
- Electron and positron meet: two photons of $0.511$ MeV.

</details>

> 🟡 **Key idea:** Large binding energy = deep in the hole = stable.

> 🟢 **Tip:** Keep six decimals until the subtraction. Then three digits are enough.

> 🔴 **Careful:** Atomic masses with $m_H$, never with the bare proton.



### ✋ Your turn

Deuterium: $M=2.014102$ u. Binding energy?

<details><summary>💡 Hint</summary>

$1.007825+1.008665$.

</details>

<details><summary>✅ Answer</summary>

$0.002388$ u: $\mathbf{2.22}$ **MeV**.

</details>

### 🎓 Exam level

$^{56}$Fe has $M=55.934939$ u, $Z=26$. Binding energy, and per nucleon?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

$26$ and $30$.

</details>

<details><summary>✅ <b>Solution</b></summary>

Parts: $26.203450+30.259950=56.463400$ u. $\Delta m=0.528461$ u.

$B=\mathbf{492}$ **MeV**, $\mathbf{8.79}$ **MeV** per nucleon.

**🔍 Test.** The top of the curve. Right.

</details>

🎯 **More of this kind:** [B3](./02-solved-numericals.md#b3) · [B4](./02-solved-numericals.md#b4) · [B5](./02-solved-numericals.md#b5) · [B6](./02-solved-numericals.md#b6) · [M9](./02-solved-numericals.md#m9) · [M15](./02-solved-numericals.md#m15) · [P4](./03-practice.md#p4) · [P5](./03-practice.md#p5) · [P12](./03-practice.md#p12) · [P13](./03-practice.md#p13) · [P25](./03-practice.md#p25) · [P26](./03-practice.md#p26) · [JM6](./06-iit-jee.md#jm6)

⬇️ **Why go deeper?** Draw this for all nuclei. What does the curve tell?

---

<a id="3-why-does-the-curve-have-a-to"></a>
## 🤿 3. The most important curve

🟦🟦🟦⬜⬜⬜⬜⬜⬜

**You know:** binding energy per nucleon.<br>
**The next question:** why can you win energy by splitting **and** by melting?

🎬 Red: small nuclei melt. Green: large ones split. Both climb towards iron.

<img src="./assets/deep/depth3.svg" width="600" alt="Moving picture: The binding curve">

<img src="./assets/deep/depth3.webp" width="600" alt="3. Binding energy per nucleon">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** **Few nucleons:** most sit at the surface and have few neighbours: weakly bound.

**Step 2.** **Many nucleons:** the protons push each other over the whole nucleus, but the strong force only holds neighbours.

**Step 3.** In between, near **iron**, it is best: $8.8$ MeV. Plateau: about $8.5$.

**Step 4.** Every step **up** the curve sets energy free: $Q=B_{\text{after}}-B_{\text{before}}$.

**Step 5.** Light ones melt (fusion), heavy ones split (fission). Iron is the ash of the stars.

**⭐ Result.** $Q=\sum B_{\text{after}}-\sum B_{\text{before}}$

**📎 Also useful.**

- $^4$He stands out with $7.1$ MeV: that is why alpha particles are thrown out as a whole.
- From masses: $Q=(M_{\text{before}}-M_{\text{after}})\cdot931.5$.
- Per nucleon, fusion wins more than fission.

</details>

> 🟡 **Key idea:** Nature wants to climb to the top of the curve.

> 🟢 **Tip:** Multiply by $A$ first: the curve gives **per nucleon**.

> 🔴 **Careful:** With $B$: after minus before. With masses: before minus after.



### ✋ Your turn

A nucleus with $A=240$ ($7.6$ MeV) splits into two with $A=120$ ($8.5$ MeV). Energy?

<details><summary>💡 Hint</summary>

$240\cdot0.9$.

</details>

<details><summary>✅ Answer</summary>

$\mathbf{216}$ **MeV**.

</details>

### 🎓 Exam level

Two deuterons ($1.11$ MeV per nucleon) become one $^4$He ($7.07$ MeV per nucleon). Energy for each helium, and for $1$ kg of deuterium?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Totals.

</details>

<details><summary>✅ <b>Solution</b></summary>

$28.3-2\cdot2.22=\mathbf{23.8}$ **MeV**.

$1$ kg: $\dfrac{1000}{4}$ mol of helium: $250\cdot6.02\times10^{23}\cdot23.8\cdot1.6\times10^{-13}=\mathbf{5.7\times10^{14}}$ **J**.

**🔍 Test.** Seven times more than $1$ kg of uranium. Right.

</details>

🎯 **More of this kind:** [B14](./02-solved-numericals.md#b14) · [M1](./02-solved-numericals.md#m1) · [M14](./02-solved-numericals.md#m14) · [P11](./03-practice.md#p11) · [P21](./03-practice.md#p21) · [P39](./03-practice.md#p39) · [P43](./03-practice.md#p43) · [JM4](./06-iit-jee.md#jm4) · [JM5](./06-iit-jee.md#jm5)

⬇️ **Why go deeper?** Some nuclei do not wait for a push. They fall apart by themselves.

---

<a id="5-why-does-have-all-energies"></a>
## 🤿 4. Alpha, beta, gamma

🟦🟦🟦🟦⬜⬜⬜⬜⬜

**You know:** nucleus wants to climb the curve.<br>
**The next question:** what comes out, and what is left?

🎬 An alpha step, two beta steps, an alpha step: the purple nucleus walks over the map.

<img src="./assets/deep/depth4.svg" width="600" alt="Moving picture: Alpha and beta steps">

<img src="./assets/deep/depth4.webp" width="600" alt="4. Kinds of decay">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** $\alpha$: a helium nucleus leaves: $A-4$, $Z-2$.

**Step 2.** $\beta^-$: a neutron becomes a proton, electron and antineutrino leave: $Z+1$. $\beta^+$: the other way: $Z-1$.

**Step 3.** $\gamma$: a photon: the nucleus only falls to a lower step.

**Step 4.** Energies: $K_\alpha=\dfrac{A-4}AQ$: one sharp value, because **two** bodies share by momentum.

**Step 5.** $\beta$: **three** bodies share: all energies up to $Q$. The third one, the neutrino, was found by this missing energy.

**⭐ Result.** $Q=(M_{\text{mother}}-M_{\text{daughter}}-M_{\text{out}})\cdot931.5$

**📎 Also useful.**

- With atomic masses: $\beta^-$: $Q=M_X-M_Y$; $\beta^+$: $Q=M_X-M_Y-2m_e$ (that is $1.022$ MeV less); electron capture: $M_X-M_Y$.
- **Counting steps:** alphas from $\dfrac{\Delta A}4$, then betas from $Z$.
- In a magnetic field: $\alpha$ and $\beta$ bend to opposite sides, $\gamma$ goes straight.
- $\alpha$ is stopped by paper, $\beta$ by aluminium, $\gamma$ only weakened by lead.

</details>

> 🟡 **Key idea:** First $A$ (only alphas change it), then $Z$.

> 🟢 **Tip:** $^{238}_{92}$U to $^{206}_{82}$Pb: $32\div4=8$ alphas, $92-16+x=82$: $6$ betas.

> 🔴 **Careful:** The electron of $\beta^-$ did not sit in the nucleus. It is made in this moment.



### ✋ Your turn

$^{232}_{90}$Th becomes $^{208}_{82}$Pb. How many $\alpha$ and $\beta^-$?

<details><summary>💡 Hint</summary>

$24\div4$.

</details>

<details><summary>✅ Answer</summary>

$\mathbf6\ \alpha$, $\mathbf4\ \beta^-$.

</details>

### 🎓 Exam level

$^{238}$U ($238.05079$ u) sends an alpha ($4.00260$ u), left is $^{234}$Th ($234.04363$ u). $Q$ and $K_\alpha$?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Masses, then momentum.

</details>

<details><summary>✅ <b>Solution</b></summary>

$0.00456$ u: $Q=\mathbf{4.25}$ **MeV**. $K_\alpha=\dfrac{234}{238}Q=\mathbf{4.18}$ **MeV**.

**🔍 Test.** The heavy thorium gets only $0.07$ MeV. Right.

</details>

🎯 **More of this kind:** [B7](./02-solved-numericals.md#b7) · [B9](./02-solved-numericals.md#b9) · [B15](./02-solved-numericals.md#b15) · [M7](./02-solved-numericals.md#m7) · [M10](./02-solved-numericals.md#m10) · [A8](./02-solved-numericals.md#a8) · [P6](./03-practice.md#p6) · [P7](./03-practice.md#p7) · [P14](./03-practice.md#p14) · [P15](./03-practice.md#p15) · [P23](./03-practice.md#p23) · [P40](./03-practice.md#p40) · [P42](./03-practice.md#p42) · [JA2](./06-iit-jee.md#ja2) · [JA4](./06-iit-jee.md#ja4) · [JA6](./06-iit-jee.md#ja6)

⬇️ **Why go deeper?** When does it happen? Nobody knows for one nucleus. But for many …

---

<a id="4-decay-of-one-nucleus"></a>
## 🤿 5. A clock made of chance

🟦🟦🟦🟦🟦⬜⬜⬜⬜

**You know:** decay is chance.<br>
**The next question:** how can chance make the most exact clock?

🎬 Nobody knows which red one is next. But after each $T$ half of them are gone.

<img src="./assets/deep/depth5.svg" width="600" alt="Moving picture: Half, and half again">

<img src="./assets/deep/depth5.webp" width="600" alt="5. Decay law">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** Each nucleus has the same chance $\lambda$ per second. So $\dfrac{dN}{dt}=-\lambda N$.

**Step 2.** $N=N_0e^{-\lambda t}=\dfrac{N_0}{2^{t/T}}$.

**Step 3.** Half-life $T=\dfrac{0.693}\lambda$, mean life $\tau=\dfrac1\lambda=1.44\thinspace T$.

**Step 4.** After $1,2,3,4\ T$ are left: $\dfrac12,\dfrac14,\dfrac18,\dfrac1{16}$.

**Step 5.** After $\tau$: $37\ \%$ left, $63\ \%$ gone.

**⭐ Result.** $N=\dfrac{N_0}{2^{t/T}},\qquad\lambda T=0.693$

**📎 Also useful.**

"$T=5$ years" does not mean that a nucleus lives $5$ years. A nucleus that is $100$ years old has again exactly the chance $\frac12$ to survive the next $5$ years. It has no age.

- After **half** a half-life: $\dfrac1{\sqrt2}=71\ \%$ left.
- From $\dfrac13$ gone to $\dfrac23$ gone: exactly one $T$ (from $\frac23$ left to $\frac13$ left).
- Heat, pressure, chemistry do not change $\lambda$.

</details>

> 🟡 **Key idea:** Count half-lives first. Only if the number is not whole, use the logarithm.

> 🟢 **Tip:** $t=T\cdot\log_2\dfrac{N_0}N=\dfrac T{0.301}\lg\dfrac{N_0}N$.

> 🔴 **Careful:** **Decayed** or **left**? $87.5\ \%$ decayed = $\dfrac18$ left = $3T$.



### ✋ Your turn

$T=5$ days. Which part is left after $20$ days?

<details><summary>💡 Hint</summary>

Four times.

</details>

<details><summary>✅ Answer</summary>

$\mathbf{\dfrac1{16}}$.

</details>

### 🎓 Exam level

Two samples have $4N_0$ with $T=1$ min and $N_0$ with $T=2$ min. When do they have equally many nuclei, and which activity ratio is there then?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Powers of $2$.

</details>

<details><summary>✅ <b>Solution</b></summary>

$4\cdot2^{-t}=2^{-t/2}$: $2=\dfrac t2$: $t=\mathbf4$ **min**.

$A=\lambda N$: ratio $\mathbf{2:1}$.

**🔍 Test.** $\dfrac4{16}N_0=\dfrac14N_0$ and $\dfrac14N_0$. Right.

</details>

🎯 **More of this kind:** [B10](./02-solved-numericals.md#b10) · [B12](./02-solved-numericals.md#b12) · [M4](./02-solved-numericals.md#m4) · [M5](./02-solved-numericals.md#m5) · [M8](./02-solved-numericals.md#m8) · [A15](./02-solved-numericals.md#a15) · [P8](./03-practice.md#p8) · [P9](./03-practice.md#p9) · [P16](./03-practice.md#p16) · [P17](./03-practice.md#p17) · [P18](./03-practice.md#p18) · [P22](./03-practice.md#p22) · [P24](./03-practice.md#p24) · [P33](./03-practice.md#p33) · [P34](./03-practice.md#p34) · [P44](./03-practice.md#p44) · [JM1](./06-iit-jee.md#jm1) · [JM2](./06-iit-jee.md#jm2) · [JM3](./06-iit-jee.md#jm3) · [JM8](./06-iit-jee.md#jm8) · [JM9](./06-iit-jee.md#jm9) · [JM10](./06-iit-jee.md#jm10)

⬇️ **Why go deeper?** You cannot count nuclei. But you can hear them decay.

---

<a id="activity-and-age"></a>
## 🤿 6. Listen to the decays

🟦🟦🟦🟦🟦🟦⬜⬜⬜

**You know:** $N=N_0e^{-\lambda t}$.<br>
**The next question:** how old is a wooden boat from an old grave?

🎬 The counter tells the activity. The curve turns it into years.

<img src="./assets/deep/depth6.svg" width="600" alt="Moving picture: The clock in the wood">

<img src="./assets/deep/depth6.webp" width="600" alt="6. Activity and dating">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** **Activity** $A=\lambda N$: decays each second (becquerel). It falls with the same $T$.

**Step 2.** $N=\dfrac mM N_A$.

**Step 3.** $1$ g radium: $3.7\times10^{10}$ each second: this was the old unit curie.

**Step 4.** **Carbon-14** ($5730$ years): living things keep it constant by eating. After death the clock runs: $15$ decays per minute and gram at first.

**Step 5.** Age $t=T\thinspace\dfrac{\ln(A_0/A)}{0.693}$.

**⭐ Result.** $A=\lambda N=\dfrac{0.693}T\cdot\dfrac mMN_A$

**📎 Also useful.**

- **Blood volume:** inject a known activity, take $1$ cm³ later, compare: $V=\dfrac{A_0e^{-\lambda t}}{a}$.
- Power of a warm sample: $A\cdot$ (energy per decay).
- Counter with a small window: only the share $\dfrac{\text{area}}{4\pi r^2}$.

</details>

> 🟡 **Key idea:** Short half-life = high activity = soon over.

> 🟢 **Tip:** Everything in seconds for becquerel: $1$ year $=3.16\times10^7$ s.

> 🔴 **Careful:** Same number of **atoms** or same **mass**? Use moles.



### ✋ Your turn

Wood from a boat gives $3.8$ decays per minute and gram instead of $15.2$. Age?

<details><summary>💡 Hint</summary>

A quarter.

</details>

<details><summary>✅ Answer</summary>

$2T=\mathbf{11{,}460}$ **years**.

</details>

### 🎓 Exam level

A doctor injects $3.7\times10^4$ Bq of sodium-24 ($T=15$ h). After $5$ h, $1$ cm³ of blood shows $5$ Bq. Volume of the blood?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Decay, then share.

</details>

<details><summary>✅ <b>Solution</b></summary>

After $\dfrac T3$: $3.7\times10^4\cdot2^{-1/3}=2.94\times10^4$ Bq. $V=\dfrac{2.94\times10^4}5=5900\ \mathrm{cm^3}=\mathbf{5.9}$ **litres**.

**🔍 Test.** A grown-up has $5$ to $6$ litres. Right.

</details>

🎯 **More of this kind:** [B11](./02-solved-numericals.md#b11) · [B13](./02-solved-numericals.md#b13) · [M6](./02-solved-numericals.md#m6) · [M11](./02-solved-numericals.md#m11) · [A7](./02-solved-numericals.md#a7) · [A9](./02-solved-numericals.md#a9) · [A12](./02-solved-numericals.md#a12) · [P10](./03-practice.md#p10) · [P19](./03-practice.md#p19) · [P27](./03-practice.md#p27) · [P28](./03-practice.md#p28) · [P45](./03-practice.md#p45) · [JA1](./06-iit-jee.md#ja1) · [JA5](./06-iit-jee.md#ja5) · [JA7](./06-iit-jee.md#ja7)

⬇️ **Why go deeper?** What if there are two ways out, or if new nuclei are made all the time?

---

<a id="chains"></a>
## 🤿 7. Two holes, one tap

🟦🟦🟦🟦🟦🟦🟦⬜⬜

**You know:** $\dfrac{dN}{dt}=-\lambda N$.<br>
**The next question:** how do you count when nuclei come and go?

🎬 New ones fall in, old ones leak out. The level rises until both are equal.

<img src="./assets/deep/depth7.svg" width="600" alt="Moving picture: A bucket with holes">

<img src="./assets/deep/depth7.webp" width="600" alt="7. Branching, production, chains">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** **Two ways to decay:** chances add: $\lambda=\lambda_1+\lambda_2$, $\dfrac1T=\dfrac1{T_1}+\dfrac1{T_2}$. Share of way 1: $\dfrac{\lambda_1}\lambda$.

**Step 2.** **Factory** with $R$ per second: $N=\dfrac R\lambda(1-e^{-\lambda t})$. At the end made = decayed.

**Step 3.** **Chain** $A\to B\to C$ with a very long-lived $A$: after some time $\lambda_AN_A=\lambda_BN_B$.

**Step 4.** **Rock clock:** mother $N$, daughter $D=N_0-N$: $\dfrac DN=2^{t/T}-1$.

**Step 5.** Most $B$ is there when $\lambda_AN_A=\lambda_BN_B$.

**⭐ Result.** $\dfrac1T=\dfrac1{T_1}+\dfrac1{T_2},\qquad\dfrac DN=2^{t/T}-1$

**📎 Also useful.**

- Full maximum of $B$: $t=\dfrac{\ln(\lambda_A/\lambda_B)}{\lambda_A-\lambda_B}$.
- Like resistors side by side, like two taps.
- Age of the Earth from uranium and lead: $4.5\times10^9$ years.

</details>

> 🟡 **Key idea:** Write in minus out, and think of a bucket.

> 🟢 **Tip:** $\dfrac DN=1,3,7$: one, two, three half-lives.

> 🔴 **Careful:** $\dfrac DN=3$ is **two** half-lives, not three.



### ✋ Your turn

A nucleus can decay in two ways with $T_1=20$ and $T_2=5$ years. Real half-life?

<details><summary>💡 Hint</summary>

Side by side.

</details>

<details><summary>✅ Answer</summary>

$\mathbf4$ **years**.

</details>

### 🎓 Exam level

A rock has $7$ lead atoms for each uranium atom (at the start only uranium, $T=7\times10^8$ years). Age? In another rock the ratio is $0.5$.

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

$2^{t/T}=1+\dfrac DN$.

</details>

<details><summary>✅ <b>Solution</b></summary>

$2^{t/T}=8$: $3T=\mathbf{2.1\times10^9}$ **years**.

$1.5$: $\dfrac{\lg1.5}{\lg2}=0.585$: $\mathbf{4.1\times10^8}$ **years**.

**🔍 Test.** One of eight is left in the first rock: three halvings. Right.

</details>

🎯 **More of this kind:** [A1](./02-solved-numericals.md#a1) · [A2](./02-solved-numericals.md#a2) · [A3](./02-solved-numericals.md#a3) · [A4](./02-solved-numericals.md#a4) · [P20](./03-practice.md#p20) · [P31](./03-practice.md#p31) · [P32](./03-practice.md#p32) · [P35](./03-practice.md#p35) · [JM7](./06-iit-jee.md#jm7) · [JA3](./06-iit-jee.md#ja3) · [JA8](./06-iit-jee.md#ja8)

⬇️ **Why go deeper?** You can also help a nucleus to fall apart: with one neutron.

---

<a id="fission"></a>
## 🤿 8. Splitting

🟦🟦🟦🟦🟦🟦🟦🟦⬜

**You know:** the curve.<br>
**The next question:** how does a power station use the curve?

🎬 One neutron splits a nucleus, two or three new ones fly on.

<img src="./assets/deep/depth8.svg" width="600" alt="Moving picture: Chain reaction">

<img src="./assets/deep/depth8.webp" width="600" alt="8. Nuclear fission">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** A **slow** neutron makes $^{235}$U swing like a drop and break: two middle nuclei, $2$ to $3$ neutrons, about $200$ MeV.

**Step 2.** **Chain:** if on average exactly one neutron goes on ($k=1$), the reactor runs steadily.

**Step 3.** **Moderator** (water, graphite): slows neutrons down. **Control rods** (boron, cadmium): swallow them.

**Step 4.** Light atoms slow best: after a head-on hit the share $\left(\dfrac{A-1}{A+1}\right)^2$ is left.

**Step 5.** $1$ kg of $^{235}$U: $8.2\times10^{13}$ J, like $3000$ tons of coal.

**⭐ Result.** $1$ kg $^{235}$U $\to8.2\times10^{13}$ J

**📎 Also useful.**

- Power station: fuel per day $=\dfrac{\text{electric power}}{\text{efficiency}}\cdot\dfrac{86400}{8.2\times10^{13}}$ kg.
- Neutrons: fission needs **one** neutron, nature has $^{235}$U only in $0.7\ \%$ of uranium.

</details>

> 🟡 **Key idea:** One neutron in, more than one out: that is the whole secret.

> 🟢 **Tip:** $200$ MeV $=3.2\times10^{-11}$ J. $1$ W needs $3\times10^{10}$ fissions each second.

> 🔴 **Careful:** The efficiency: the reactor makes three times more heat than electricity.



### ✋ Your turn

How many nuclei split each second in a reactor with $3.2$ MW of heat?

<details><summary>💡 Hint</summary>

$\div3.2\times10^{-11}$.

</details>

<details><summary>✅ Answer</summary>

$\mathbf{10^{17}}$.

</details>

### 🎓 Exam level

A power station gives $1000$ MW of electricity with $33\ \%$ efficiency. How much $^{235}$U does it use up in one day?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Heat first.

</details>

<details><summary>✅ <b>Solution</b></summary>

Heat $3\times10^9\cdot86400=2.6\times10^{14}$ J.

$\dfrac{2.6\times10^{14}}{8.2\times10^{13}}=\mathbf{3.2}$ **kg**.

**🔍 Test.** A coal plant burns about $9000$ tons a day. Ratio three million, like MeV to eV. Right.

</details>

🎯 **More of this kind:** [M2](./02-solved-numericals.md#m2) · [M3](./02-solved-numericals.md#m3) · [A11](./02-solved-numericals.md#a11) · [P30](./03-practice.md#p30) · [JA9](./06-iit-jee.md#ja9)

⬇️ **Why go deeper?** And on the left side of the curve? There burns the Sun.

---

<a id="fusion"></a>
## 🤿 9. Melting

🟦🟦🟦🟦🟦🟦🟦🟦🟦

**You know:** left side of the curve, $Q$.<br>
**The next question:** why does the Sun burn, but not the sea?

🎬 Two nuclei of hydrogen melt into helium. The light neutron flies away fast.

<img src="./assets/deep/depth9.svg" width="600" alt="Moving picture: Fusion of D and T">

<img src="./assets/deep/depth9.webp" width="600" alt="9. Nuclear fusion">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** D + T $\to$ He + n: $17.6$ MeV. In the **Sun**: $4$ H $\to$ He, $26.7$ MeV.

**Step 2.** Both are plus: they must come within a few fm. Height of the wall about $0.4$ MeV: $10^8$ kelvin in a machine.

**Step 3.** In the Sun $1.5\times10^7$ K are enough: a few very fast ones, and the tunnel effect.

**Step 4.** Sharing: momentum equal, so the light one gets more: $\dfrac{K_1}{K_2}=\dfrac{m_2}{m_1}$.

**Step 5.** Reaction that **needs** energy ($Q\lt0$): a moving particle must bring $K_{\min}=|Q|\left(1+\dfrac mM\right)$.

**⭐ Result.** $K_{\min}=|Q|\left(1+\dfrac mM\right)$

**📎 Also useful.**

- The Sun loses $4.3$ million tons each second as light, and has burnt only a few percent of its hydrogen.
- Why more than $|Q|$? After the hit everything must still move: momentum.
- Masses for D + T: $2.014102+3.016049-4.002603-1.008665=0.018883$ u.

</details>

> 🟡 **Key idea:** Energy **and** momentum, every time.

> 🟢 **Tip:** $Q\gt0$: two products at rest before: $K$ in the opposite ratio of the masses.

> 🔴 **Careful:** $K_{\min}\gt|Q|$, always.



### ✋ Your turn

D + T: $17.6$ MeV. Energy of the neutron?

<details><summary>💡 Hint</summary>

$\dfrac45$.

</details>

<details><summary>✅ Answer</summary>

$\mathbf{14.1}$ **MeV**.

</details>

### 🎓 Exam level

$^{14}$N $+\ \alpha\to\ ^{17}$O $+$ p has $Q=-1.19$ MeV. (a) Smallest energy of the alpha particle on resting nitrogen? (b) Why not $1.19$ MeV?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

$1+\dfrac4{14}$.

</details>

<details><summary>✅ <b>Solution</b></summary>

**(a)** $1.19\cdot\dfrac{18}{14}=\mathbf{1.53}$ **MeV**.

**(b)** The centre of mass keeps moving: its energy cannot be used.

**🔍 Test.** Share of the centre of mass $\dfrac4{18}\cdot1.53=0.34$; $1.53-0.34=1.19$. Right.

</details>

🎯 **More of this kind:** [B8](./02-solved-numericals.md#b8) · [M13](./02-solved-numericals.md#m13) · [A5](./02-solved-numericals.md#a5) · [A10](./02-solved-numericals.md#a10) · [A13](./02-solved-numericals.md#a13) · [A14](./02-solved-numericals.md#a14) · [P36](./03-practice.md#p36) · [P37](./03-practice.md#p37)

⬇️ **Why go deeper?** You are at the bottom. One dive is left: everything together.

---

<a id="bottom"></a>
## 💎 10. The bottom: everything together

🟦🟦🟦🟦🟦🟦🟦🟦🟦 💎

Nine depths, but only **three ideas**:

| Idea | Depths | In one sentence |
|---|---|---|
| Missing mass is energy | 1, 2, 3 | The curve: iron is the top, both sides climb to it. |
| Chance makes a clock | 4, 5, 6, 7 | Halves after each half-life, whatever you do. |
| Climb the curve | 8, 9 | Split the large ones or melt the small ones. |

### 🏁 The last dive

Polonium-210 ($Z=84$, $T=138$ days) sends alpha particles of $5.3$ MeV and becomes lead. (a) Which lead nucleus? (b) $Q$? (c) Activity of $1$ mg? (d) Its heat power? (e) Which part is left after $414$ days, and what is the ratio lead to polonium then? (f) Radius of the lead nucleus? How close could this alpha particle come to another lead nucleus?

<details><summary>🧭 <b>Strategy: which depths do I need?</b></summary>

1. $A-4$, $Z-2$ (depth 4).
2. $Q=\dfrac A{A-4}K$ (depth 4).
3. $\lambda N$ (depth 6).
4. Activity $\times Q$.
5. Three half-lives (depths 5, 7).
6. $1.2A^{1/3}$ (depth 1), $\dfrac{2Z\cdot1.44}K$ (last chapter).

</details>

<details><summary>✅ <b>Solution</b></summary>

**(a)** $\mathbf{^{206}_{82}Pb}$.

**(b)** $5.3\cdot\dfrac{210}{206}=\mathbf{5.4}$ **MeV**.

**(c)** $N=\dfrac{10^{-3}}{210}\cdot6.02\times10^{23}=2.87\times10^{18}$, $\lambda=\dfrac{0.693}{1.19\times10^7}=5.8\times10^{-8}$: $\mathbf{1.7\times10^{11}}$ **Bq**.

**(d)** $1.7\times10^{11}\cdot5.4\cdot1.6\times10^{-13}=\mathbf{0.14}$ **W**.

**(e)** $\mathbf{\dfrac18}$, ratio $\mathbf7$.

**(f)** $1.2\cdot5.9=\mathbf{7.1}$ **fm**; $\dfrac{2\cdot82\cdot1.44}{5.3}=\mathbf{45}$ **fm**.

**🔍 Does it make sense?** (d) $140$ W per gram: real polonium heaters for Moon cars had just this ✓

</details>

🎮 **Solved it alone? Now play the boss:** [The power station on Europa](https://namansinghpatel.github.io/JEE-Forge/play/nuclei.html)

---

<a id="8-checks"></a>
## 🔍 11. Check your answer in ten seconds

<img src="./assets/deep/checks.webp" width="600" alt="Check your answer in ten seconds">

<details><summary>📝 Text version (copy / search)</summary>

- **Left or decayed?** Written down?
- **Units.** Years in seconds for becquerel?
- **Masses.** All atomic, and $2m_e$ for $\beta^+$?
- **Per nucleon** times $A$?
- **Size.** MeV for each nucleus, $10^{13}$ J for a kilogram.

</details>

> 🟢 **Tip:** Write powers of two: $2,4,8,16,32,64,128$. If the number in the question is one of them, you need no logarithm.

---

<a id="9-exam-traps"></a>
## ⚠️ 12. Exam traps checklist

<img src="./assets/deep/traps.webp" width="600" alt="Exam traps checklist">

<details><summary>📝 Text version (copy / search)</summary>

> 🔴 **Careful:**
>
> - [ ] Atomic masses with $m_H$.
> - [ ] $\beta^+$: minus $2m_e$ ($1.022$ MeV).
> - [ ] Binding energy **per** nucleon times $A$.
> - [ ] Decayed or left?
> - [ ] $T$ and $\tau$: after $\tau$ only $37\%$ are left.
> - [ ] $\frac1{16}$ left: **four** half-lives.
> - [ ] $A=\lambda N$: $\lambda$ in $\mathrm{s^{-1}}$, $N$ from moles.
> - [ ] $\frac DN=3$: two half-lives.
> - [ ] $K_{min}\gt\lvert Q\rvert$.

</details>

---

**Back to:** [Concepts](./01-concepts.md) · [Practice](./03-practice.md) · [IIT-JEE Zone](./06-iit-jee.md)
