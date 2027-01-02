# Laws of Motion — Formula Sheet

> One page for the night before a test. **Print it:** [formula-sheet.pdf](./assets/formula-sheet.pdf)
> ⚡ **Flash sheet** (opens in the browser, on laptop and phone): [open](https://namansinghpatel.github.io/JEE-Forge/flash/p03-laws-of-motion.html)
> Not sure where a formula comes from? Go to [Concepts](./01-concepts.md).

![Laws of Motion formula sheet](./assets/formula-sheet.png)

---

# Same formulas as text (for copy and search)

## Newton's laws, momentum, impulse

$$\vec F_{net} = \frac{d\vec p}{dt} = m\vec a, \qquad \vec F_{AB} = -\vec F_{BA}, \qquad \vec J = \int\vec F\,dt = \Delta\vec p$$

- No net external force: total momentum is constant.
- Variable mass: $m\dfrac{d\vec v}{dt} = \vec F_{ext}+\vec v_{rel}\dfrac{dm}{dt}$. Rocket thrust $= u\left|\dfrac{dm}{dt}\right|$.

## Friction

$$f_s \le \mu_sN, \qquad f_k = \mu_kN, \qquad \tan(\text{angle of repose}) = \mu_s$$

| Situation | Result |
|---|---|
| Slides down an incline | $a = g(\sin\theta-\mu_k\cos\theta)$ |
| Moving up an incline (no push) | slows at $g(\sin\theta+\mu_k\cos\theta)$ |
| Least force to start on a level floor | $\dfrac{\mu_smg}{\sqrt{1+\mu_s^2}}$ at $\tan\theta = \mu_s$ |
| $m$ on $M$, smooth floor, pull $m$ | together up to $\mu_smg(m+M)/M$ |
| $m$ on $M$, smooth floor, pull $M$ | together up to $\mu_s(m+M)g$ |
| Held by the front of a moving cart | $a \ge g/\mu_s$ |

## Connected bodies

| Situation | Result |
|---|---|
| Atwood machine | $a = \dfrac{(m_2-m_1)g}{m_1+m_2}$, $T = \dfrac{2m_1m_2g}{m_1+m_2}$ |
| Table block $m_1$ + hanging $m_2$ (smooth) | $a = \dfrac{m_2g}{m_1+m_2}$, $T = \dfrac{m_1m_2g}{m_1+m_2}$ |
| Movable pulley | $a_{free} = 2a_{load}$, pull on load $2T$ |
| Pair on a light hanging pulley | acts like $\dfrac{4m_1m_2}{m_1+m_2}$ |

## Accelerating frames

- Add $-m\vec a_0$. Lift: $N = m(g\pm a)$, $+$ if the acceleration is up.
- Bob in a car: $\tan\theta = a_0/g$, $T = m\sqrt{g^2+a_0^2}$.
- Block at rest on a smooth wedge: $a_0 = g\tan\theta$, $N = mg/\cos\theta$.
- Free smooth wedge $M$: $A = \dfrac{mg\sin\theta\cos\theta}{M+m\sin^2\theta}$.

## Circular motion

| Situation | Result |
|---|---|
| Centripetal acceleration | $v^2/r = \omega^2r$ |
| Flat curve | $v_{max} = \sqrt{\mu_sgr}$ |
| Banked, no friction needed | $v_0 = \sqrt{rg\tan\theta}$ |
| Banked, limits | $v^2 = rg\,\dfrac{\tan\theta\pm\mu_s}{1\mp\mu_s\tan\theta}$ |
| Conical pendulum | $\omega = \sqrt{g/(L\cos\theta)}$, $T = mg/\cos\theta$ |
| Rotor | $\omega_{min} = \sqrt{g/(\mu_sr)}$ |
| Vertical circle (string), just complete | $v_{top} = \sqrt{g\ell}$, $v_{bottom} = \sqrt{5g\ell}$ |
| Any complete vertical circle | $T_{bottom}-T_{top} = 6mg$ |
| Bridge / dip | $N = mg\mp mv^2/r$ |

---

📎 Original coaching notes, and a list of mistakes found in them: see [notes/README.md](./notes/README.md).

**Back to:** [Concepts](./01-concepts.md) · [Solved Numericals](./02-solved-numericals.md) · [Practice](./03-practice.md) · [Deep Dive](./04-deep-dive.md)
