# Svět v souvislostech: Výprava

Výuková hra pro předmět **Svět v souvislostech** (6. ročník, ZŠ VIDA Chýně). Žáci otáčejí glóbusem, vydávají se na výpravy, odpovídají na otázky a z objevených pojmů skládají **mapu souvislostí**.

- Hra: https://gagaron7.github.io/svet-v-souvislostech/
- Statické HTML5/JS (bez build kroku), funguje offline (PWA).
- Glóbus: d3-geo (ortografická projekce) + world-atlas 110m, vše uložené lokálně v repozitáři.
- Obsah: `js/content.js` (kapitoly, mise, pojmy, souvislosti).
- Ukládání: `js/store.js` (localStorage + kód postupu; připraveno na pozdější Firebase).

Licence knihoven: d3-geo, d3-array, topojson-client (ISC), world-atlas (ISC, data Natural Earth – public domain), qrcode-generator (MIT).

## Designový kit „Světelný atlas“
- Ukázka: design.html · tokeny a komponenty: css/design.css, js/ui-kit.js, ikony js/icons.js, písma fonts/ (OFL).
- Popisky oceánů a moří: data/seas.js (ověření: node tools/check-seas.mjs).
- Varianty světa: bez parametru = A (svět viditelný), ?svet=tma = B (Rozsvěcení ze tmy). Popis: svv-team/vizual.md.
