## What the experiment says while it runs: steps, board, answer. These come with the experiment when it is opened; its card is in grand-chain.ftl.

grand-chain-answer-why = In a solution the current is carried by ions, and they have to push their way between water molecules. In hot water the molecules move faster, the water gets “thinner” (less viscous), and the ions move more easily — the solution conducts better. So at the same voltage the current in a hot solution is larger. Metals are the other way: warmed, they conduct worse.
grand-chain-answer-say = A hot solution conducts better!
grand-chain-answer-text = In the solution at ≈ { $initial } the current was { $i1 }, in the hotter one at ≈ { $initial2 } — { $i2 }{ $way ->
    [more] : { $pct } % more at the same voltage. The hotter the liquid, the easier its ions move — and the better it conducts.
    [limit] : both times as much as the source gives at all. There is so much salt that the solution would pass more, so heating makes no visible difference here.
    [less] : { $pct } % less. While the first current ran, the solution went on warming from the burner, and the second time it cooled a little: the second heating was too small to show a difference.
   *[same] : nearly the same. While the first current ran, the solution went on warming from the burner: the second heating was too small to show a difference.
}
grand-chain-answer-say-same = The current hardly changed: the solution was warmed only a little.
grand-chain-answer-say-limit = Both times the current hit the source’s limit!
