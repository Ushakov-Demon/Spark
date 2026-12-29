## Глосарій: хто відкрив закон.

glossary-and = і
glossary-associated = Пов’язують з { $count ->
        [1] ім’ям
       *[other] іменами
    }: { $list }{ $when }.
glossary-discovered = { $count ->
        [1] { $gender ->
            [f] Відкрила
           *[m] Відкрив
        }
       *[other] Відкрили
    } { $list }{ $when }.
