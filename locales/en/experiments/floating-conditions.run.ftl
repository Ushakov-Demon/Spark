## What the experiment says while it runs: steps, board, answer. These come with the experiment when it is opened; its card is in floating-conditions.ftl.

floating-conditions-answer-say = Sinking or floating — the density decides!
floating-conditions-answer-text = The tube’s volume is from run 1, when it lay on the bottom: V = { $vol }. Pouring sand out changed the mass, the volume stayed: { $runs }. A body sinks when its density is greater than the liquid’s, floats inside when equal, comes up when less: then the buoyant force on the whole body under the surface is greater than gravity.{ $up ->
    [yes] {" "}The tube that came up is only partly under the surface — just enough to push aside its own mass of liquid. So in run 3 the cylinder would not give the volume of the whole tube.
   *[no] {" "}Even the nearly empty tube is denser than { $of } here, so it could not come up.
}
floating-conditions-answer-why = Two forces act on a body in a liquid: gravity m·g = ρ_body·V·g pulls down, the buoyant force ρ_liquid·V·g pushes up. Both are proportional to the same volume V, so only the densities are compared. A denser body — gravity wins, and it sinks. Equal densities — the forces balance, and it stays where it was let go. Less dense — the buoyant force wins, and the body comes up until so much is above the surface that the part below pushes aside just its own mass of liquid. That is why a heavy steel ship floats: it is hollow, and its mean density is less than water’s.
floating-conditions-answer-runs = { $k }) m = { $masses }, ρ = m / V ≈ { $rho } { $cmp } ρ of { $of }, so P = m·g ≈ { $P } { $cmp } F_A = ρ_l·g·V ≈ { $FA } (all under the surface) — the tube { $word }
floating-conditions-word-inside = floated inside { $of }
floating-conditions-word-sinks = sank
floating-conditions-word-up = came up
