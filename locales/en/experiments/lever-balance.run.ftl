## What the experiment says as it runs: its steps, board and answer. These texts come with the experiment when it opens; its card is in lever-balance.ftl.

lever-balance-command-apply = What to weigh?
lever-balance-text-name = the empty vessel
lever-balance-text-name-2 = the vessel with the liquid
lever-balance-text-name-3 = the body
lever-balance-text-say = Put { $name } on the left pan and balance it, adding weights with tweezers on the right — from larger to smaller.
lever-balance-text-button = ⚖ Weigh: { $name }
lever-balance-text-plan = weigh { $name }
lever-balance-command-label = Aluminium cylinder
lever-balance-command-label-2 = Wooden block
lever-balance-command-label-3 = Empty glass
lever-balance-command-label-4 = Glass with water
lever-balance-answer-why = A lever balance is a lever with equal arms: the pans hang at equal distances from the axis. So the beam is level when the forces on both sides are equal, that is, the masses are — the Earth pulls each gram alike. The balance compares masses, not weights: on the Moon it would show the same, as the body and the weights would both get lighter alike.
lever-balance-answer-say = The glass holds { $water } of water!
lever-balance-answer-text = { $steps }. The water’s mass is the difference of two weighings: m = m₂ − m₁ = { $water }. The smallest weight of the set is 10 mg, so that is how precisely each body was weighed. The water’s mass is less precise: in a difference of two weighings the errors add up. Loads go on the left pan, weights on the right, with tweezers, from larger to smaller; nothing dirty or wet goes on the pans, and a liquid is weighed only in a vessel.
lever-balance-command-label-5 = Empty cylinder
lever-balance-answer-liquid-density-cmp = below water’s
lever-balance-answer-liquid-density-cmp-2 = above water’s
lever-balance-answer-liquid-density-cmp-3 = about the same as water’s
lever-balance-answer-liquid-density-why = Density is the mass per unit volume: ρ = m/V. Two weighings give each liquid’s mass — the cylinder’s own mass cancels (m = m₂ − m₁) — and the volume we know: we measured out the same for both. Different liquids pack a different mass into the same volume: the particles of oil or alcohol are lighter and packed more loosely than water’s, glycerol’s more tightly. A liquid lighter than water floats on it: oil gathers on top.
lever-balance-answer-liquid-density-text = Both volumes are what we poured: V = { $V } cm³. Water: m = { $filled } − { $empty } = { $mWater }, ρ = { $WATER } kg/m³. The liquid ({ $l }): m = { $full } − { $empty } = { $m }, ρ ≈ { $rho } g/cm³ = { $rho2 } kg/m³, { $l2 }. The table gives { $table } kg/m³. A liquid lighter than water that does not mix with it floats on it as a layer; a heavier one sinks.
lever-balance-busy = Picking the weights — from larger to smaller…
lever-balance-say = The set of weights is not enough — the load is too heavy for this balance (up to 211 g).
lever-balance-say-2 = The balance is level: { $set } = { $value }.
lever-balance-board-title = lever balance: { $label }
lever-balance-board-title-2 = the mass of the liquid — the difference of two weighings

## $name — the liquid's name; $gen — in the genitive.
lever-balance-water-label = Cylinder with water
lever-balance-board-rho-water = density of water
lever-balance-cylinder-label = Cylinder with { $gen }
lever-balance-aside-grand-k = For 130 years the kilogram was the mass of one object: a cylinder of 90 % platinum and 10 % iridium, the size of a golf ball, kept in a vault at Sèvres near Paris. Its copies drifted from it by tiny amounts over time, and there was nothing to check the original against. Since 20 May 2019 the kilogram has been defined through the Planck constant, not an object.
lever-balance-aside-hypatia = The oldest description of an instrument for the density of liquids is in a letter of 402. Synesius of Cyrene asks Hypatia of Alexandria to have a “hydroscope” made for him: a cylindrical tube the size of a flute, with notches. It was put into the liquid and the notches were counted. Today such an instrument is called a hydrometer.
lever-balance-board-weight = the weight on the pan: the beam compares weights, so equal weights are equal masses
