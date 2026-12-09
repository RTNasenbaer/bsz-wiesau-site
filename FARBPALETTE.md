# Farbpalette BSZ Wiesau · WIT10c

Vier Farbfamilien wie im WIT10c-Klassenbild (Rot, Grün, Gelb, Blau, in der Reihenfolge der Logo-Felder).
Hintergrund und Text bleiben neutrale Grautöne zwischen Weiß und Schwarz.

Verwendet in:

- `quartz.config.yaml` (Grundfarben der Website)
- `quartz/styles/custom.scss` (Akzente: Überschriften, Tags, Callouts, Farbstreifen)
- Vault: `.obsidian/snippets/bsz-wiesau.css` (dieselben Farben für AnuPpuccin)

## Akzentfarben

| Farbe         | Original (Klassenbild) | Hell      | Dunkel    | Einsatz                        |
| ------------- | ---------------------- | --------- | --------- | ------------------------------ |
| Rot           | `#c10a4a`              | `#c10a4a` | `#f2779c` | H2, Beispiel-/Gefahr-Callouts  |
| Grün          | `#098e4c`              | `#0a7d43` | `#52c98d` | H3, Tags, Hover, Tipp-Callouts |
| Gelb (Fläche) | `#f7a303`              | `#f7a303` | `#f2b84b` | Markierungen, Farbstreifen     |
| Gelb (Text)   | –                      | `#a15c00` | `#f2b84b` | H4, Frage-/Warnungs-Callouts   |
| Blau          | `#0a65b4`              | `#0a65b4` | `#72b2ef` | Links, Info-Callouts           |

## Neutrale Farben

| Rolle           | Quartz-Name | Hell      | Dunkel    |
| --------------- | ----------- | --------- | --------- |
| Hintergrund     | `light`     | `#fafafa` | `#262626` |
| Flächen, Rahmen | `lightgray` | `#e6e6e6` | `#3a3a3a` |
| Gedämpft        | `gray`      | `#8f8f8f` | `#8c8c8c` |
| Fließtext       | `darkgray`  | `#3d3d3d` | `#dcdcdc` |
| Überschriften   | `dark`      | `#1f1f1f` | `#f0f0f0` |

## Kontrast (WCAG, Text auf Hintergrund)

Mindestwert für Text ist 4.5:1.

|             | Hell (auf `#fafafa`) | Dunkel (auf `#262626`) |
| ----------- | -------------------- | ---------------------- |
| Fließtext   | 10.4                 | 11.0                   |
| Rot         | 5.9                  | 5.7                    |
| Grün        | 5.0                  | 7.3                    |
| Gelb (Text) | 5.0                  | 8.5                    |
| Blau        | 5.7                  | 6.7                    |

Gelb `#f7a303` hat auf Weiß nur 2.0:1, deshalb im hellen Modus nie als Schriftfarbe, sondern nur als Fläche.

## Warum der Dunkelmodus Anthrazit ist

Fast-Schwarz (`#141414`) mit sehr hellen, gesättigten Akzenten wirkt hart und "leuchtet".
`#262626` ist ruhiger. Die Akzente sind etwas entsättigt, damit sie auf dem dunklen Grund nicht flimmern.
