# Thermodynamics — Exam Tips on One Page

> What 20 real exam questions of this chapter teach us: how they are asked, which ideas go beyond the school book, and one line to remember from each.
> **Print it:** [exam-tips.pdf](./assets/exam-tips.pdf) · The questions with strategy and solution: [IIT-JEE Zone](./06-iit-jee.md) · Formulas: [Formula Sheet](./05-formula-recap.md)

![Thermodynamics: exam tips on one page](./assets/exam-tips.webp)

<details><summary>📝 Text version (copy / search, with links to the questions)</summary>

**Golden rule.** First ask of every step: **does heat flow? does it work? does the temperature change?** These three answers fill the energy account.

## How the exam asks

- 🟦 **JEE Main:** One process, one formula: work of a step, efficiency, adiabatic ratio.
- 🟥 **JEE Advanced:** A cycle or a chamber with a piston. The answer comes from a small table with $Q$, $W$, $\Delta U$ for each step.

## Ideas beyond the school book

1. Look at the whole container: no work to the outside, so heat = sum of the energies gained. → [JA7](./06-iit-jee.md#ja7)
2. Carry $nRT=PV$ from corner to corner instead of single temperatures. → [JA6](./06-iit-jee.md#ja6)
3. Force that grows evenly from zero: work $=\frac12\times$ last force $\times$ way. → [JA8](./06-iit-jee.md#ja8)
4. Given path $V\propto T^k$: $W=k\thinspace nR\thinspace \Delta T$. → [JM7](./06-iit-jee.md#jm7)
5. Chain of equal engines: work with the part that remains. → [JA5](./06-iit-jee.md#ja5)

## Read the words, write the equations

| The question says | You write |
|---|---|
| isothermal | $\Delta U=0$ (ideal gas), $Q=W=nRT\ln\frac{V_2}{V_1}$ |
| adiabatic, insulated, suddenly | $Q=0$, $W=-\Delta U$, $PV^\gamma$ and $TV^{\gamma-1}$ constant |
| at constant pressure, free piston | $W:\Delta U:Q=R:C_V:C_P$ |
| at constant volume, rigid vessel | $W=0$, $Q=\Delta U=nC_V\thinspace \Delta T$ |
| cycle, back to the start | $\Delta U=0$, so net heat $=$ net work $=$ area |
| smooth insulating piston between two gases | equal pressures; the unheated gas is adiabatic |
| Carnot, reversible engine | $\frac{Q_2}{Q_1}=\frac{T_2}{T_1}$ in kelvin |
| refrigerator, heat pump | hot side $=$ cold side $+$ work |

## One line from each question

| | Question | Remember |
|---|---|---|
| [JM1](./06-iit-jee.md#jm1) | Two ways to squeeze | Adiabatic is always steeper than isothermal. The extra factor is $\left(\dfrac{V_1}{V_2}\right)^{\gamma-1}$. |
| [JM2](./06-iit-jee.md#jm2) | Water becomes steam | Change of state: $\Delta U=mL-P\thinspace \Delta V$. |
| [JM3](./06-iit-jee.md#jm3) | More from the same sink | Always write the thrown away part first: $\dfrac{T_2}{T_1}=1-\eta$. |
| [JM4](./06-iit-jee.md#jm4) | A quarter becomes work | If the part $k$ of the heat becomes work: $C=\dfrac{C_V}{1-k}$. |
| [JM5](./06-iit-jee.md#jm5) | The same work, twice | Adiabatic: work done $=$ energy lost $=nC_V(T_1-T_2)$. |
| [JM6](./06-iit-jee.md#jm6) | One side is heated | Two gases with one piston: equal **pressures**. An insulating piston: the unheated side is adiabatic. |
| [JM7](./06-iit-jee.md#jm7) | A strange law between V and T | For $V\propto T^k$: $\ W=k\thinspace nR\thinspace \Delta T$. |
| [JM8](./06-iit-jee.md#jm8) | Three steps and back | In a cycle make a small table: work, heat and $\Delta U$ of every step. All $\Delta U$ together give $0$. |
| [JM9](./06-iit-jee.md#jm9) | The hottest moment | The largest $T$ is where $pv$ is largest: $\ \dfrac{dp}{dv}=-\dfrac pv$. |
| [JM10](./06-iit-jee.md#jm10) | An engine runs backwards | Cooling number $=\dfrac{Q_2}W=\dfrac{1-\eta}\eta$. Here $\dfrac{0.9}{0.1}=9$. |
| [JA1](./06-iit-jee.md#ja1) | First slowly, then alone | In a chain of steps always ask: where does **this** step start? |
| [JA2](./06-iit-jee.md#ja2) | Two ways to the same point | Two paths with a common point: express everything with this point. |
| [JA3](./06-iit-jee.md#ja3) | What a mixture keeps | At constant pressure: $W:\Delta U:Q=R:C_V:C_P$ (for mixtures with the mean values). |
| [JA4](./06-iit-jee.md#ja4) | Engine drives a heat pump | Draw one arrow picture per machine: hot, cold, work. Hot $=$ cold $+$ work. |
| [JA5](./06-iit-jee.md#ja5) | Five engines in a row | Chains of equal losses: work with the part that **remains**. It is multiplied each time. |
| [JA6](./06-iit-jee.md#ja6) | Four steps in a V-T picture | In many cycles it is enough to carry $nRT$ $(=PV)$ from point to point. |
| [JA7](./06-iit-jee.md#ja7) | Heater on the left side | If work only goes from one part to the other, take **both parts together** as one system. |
| [JA8](./06-iit-jee.md#ja8) | The bubble that rings | If a force starts at zero and grows evenly, its mean value is one half of the last value. |
| [JA9](./06-iit-jee.md#ja9) | Isothermal, isochoric, adiabatic | Before you calculate a cycle, write behind each step: heat in, heat out or no heat. |
| [JA10](./06-iit-jee.md#ja10) | Four systems, four answers | In matching questions start with the surest line. II alone removes one option, III another one. |

## Where students slip

| | The slip |
|---|---|
| [JM1](./06-iit-jee.md#jm1) | Taking $8^{5/3}=32$ as the answer. It is $P_B:P$, not $P_B:P_A$. |
| [JM2](./06-iit-jee.md#jm2) | "$T$ is constant, so $\Delta U=0$." This is true only for an **ideal gas**. |
| [JM3](./06-iit-jee.md#jm3) | Putting in $27$ instead of $300$. Ratios need kelvin. |
| [JM4](./06-iit-jee.md#jm4) | Using $C_P=\frac52R$, because "work is done". Constant pressure is not mentioned. |
| [JM5](./06-iit-jee.md#jm5) | Using $TV^{\gamma-1}$ with $2V$. The question fixes the **work**, not the final volume. |
| [JM6](./06-iit-jee.md#jm6) | Answering $14$ litres. Read once more which side is asked. |
| [JM7](./06-iit-jee.md#jm7) | Taking $W=P\thinspace \Delta V$ with a constant $P$. The pressure changes on this path. |
| [JM8](./06-iit-jee.md#jm8) | Giving option (C) $RT\ln2$: the way back was forgotten. |
| [JM9](./06-iit-jee.md#jm9) | Option (B) $\frac{ap_0}{eR}$: here the units do not fit. A quick check of units removes it. |
| [JM10](./06-iit-jee.md#jm10) | Answering $100$ J: this is the heat that goes to the **hot** side. |
| [JA1](./06-iit-jee.md#ja1) | Using the factor $32$ in the second part. It starts at $4V_1$. |
| [JA2](./06-iit-jee.md#ja2) | Using $PV^\gamma$ and writing $5^\gamma$. This is the ratio of pressures, not of temperatures. |
| [JA3](./06-iit-jee.md#ja3) | Giving the heat $187$ J ($121+66$). Asked is only $\Delta U$. |
| [JA4](./06-iit-jee.md#ja4) | Mixing up refrigerator and heat pump. For a refrigerator the number belongs to the cold side, for a heat pump to the hot side. |
| [JA5](./06-iit-jee.md#ja5) | Writing $5\eta=\frac{211}{243}$. Each engine gets less heat than the one before. |
| [JA6](./06-iit-jee.md#ja6) | Looking for the pressure or for $n$. Both are not needed. |
| [JA7](./06-iit-jee.md#ja7) | In (ii) counting only the left gas, or adding its work a second time. |
| [JA8](./06-iit-jee.md#ja8) | Taking $W=p_0\thinspace \Delta V$. This goes with $a$, but the question says $a^2$: the water already pushes with $p_0$. |
| [JA9](./06-iit-jee.md#ja9) | In (D) using the factor $4$ of the temperature for the pressure too. $a$ and $b$ lie on the **isothermal**. |
| [JA10](./06-iit-jee.md#ja10) | In IV taking $\frac57$ (rigid molecule): $6.4$ kJ is not in the list. The words "can vibrate" change $f$. |

</details>

---

**Back:** [IIT-JEE Zone](./06-iit-jee.md) · **Next:** [Formula Sheet →](./05-formula-recap.md)
