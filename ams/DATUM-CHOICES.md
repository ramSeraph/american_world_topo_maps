# AMS and GSGS horizontal datum choices

Working decisions as of 14 December 2026. Look up a series at its original scale. The entries describe how we interpret the source geographic coordinates and convert them to WGS 84. The final COG CRS is EPSG:3857. A spheroid printed beside a grid can differ from the one used for the corner coordinates.

**Unshifted angles** means the build carries the numerical longitude and latitude through to WGS 84. **Mainland India** means treating the angles as Kalianpur 1937 on Everest, carrying them unchanged into the Kalianpur 1975 realization and applying EPSG:1156. Both are working choices. Unless identified as a CRS, an EPSG number below refers to the **operation**. Three-component translations are geocentric X, Y, Z in metres. Empirical angular corrections below give longitude first and latitude second.

## 1:250,000 — Americas and North Atlantic

| Series | Working datum and WGS 84 conversion |
|---|---|
| C501 · Greenland | **Scoresbysund 1952**, geographic CRS EPSG:4195, operation EPSG:1799. All 90 sheets plus the Carey Øer inset, including both coasts and all 13 polar stereographic sheets. The geographic datum stays the same across the change of projection. The western and northern applications are extrapolations. [Greenland build notes](250k/library-import/berkeley-c501-greenland.md) |
| C561, C562 · Iceland | **Reykjavík 1900** on Danish 1876. Use Landmælingar Íslands’ seven-parameter conversion to ISN93, treated as WGS 84 at this scale. C562 uses International 1924 for its printed UTM grid. [C561 catalogue](250k/georeference/results/c561-datum-review/catalogue.json) · [C562 selection](250k/georeference/results/c562-datum-review/c562-reykjavik.json) |
| E501, E503 · Central America | **NAD27 / Clarke 1866**, Central America operation EPSG:1171. E501 includes the Bluefields inset correction. [E501 verification](250k/georeference/results/e501-nad27/verification.json) · [E503 verification](250k/georeference/results/e503-corner-tps/live-verified.json) |
| E541 · Colombia | **Provisional South American Datum 1956 / International 1924**, Colombia operation EPSG:1205, all four sheets. They print E504 and are held under E541 in this project. [Build verification](250k/georeference/results/e541-datum-review/verification.json) · [NLA imprint inventory](250k/library-import/nla-series-inventory.csv) |
| F541 · Mexico | **Unshifted angles**, all ten sheets. The builds use a WGS 84 UTM plane. The source horizontal datum remains unidentified. [Mexico verification](250k/georeference/results/f541-datum-review/verification.json) |
| V501, V502 · United States | **Provisional unshifted angles.** No later series datum decision located for Utica (V501) or Corpus Christi, Tucumcari and Clinton (V502). The older working inventory lists the last three under their sheet IDs with a blank series field. [Working inventory](250k/georeference/results/ams-native-tps-inventory.csv) |

## 1:250,000 — Europe

| Series | Working datum and WGS 84 conversion |
|---|---|
| M501 · Western Europe | **ED50 / International 1924**. European mean EPSG:1133 for 99 sheets. Coimbra, NK29-11, uses the Portugal operation EPSG:1989. [Sheet decisions](250k/georeference/results/n501-m501-datum-review/m501-ed50.json) |
| M503 · Northwest Europe | **French ATF to RGF93**, using the reconstituted Du Plessis spheroid and geocentric translation (+1127, +22, +57). The sheets print the British Nord de Guerre grid. [Decisions](250k/georeference/results/m503-datum-review/decisions.csv) |
| M506 · Balkans | **ED50**, EPSG:1133, for Bulgaria and Romanian UTM sheets (20). **Greek**, EPSG:8643, for Greece, Yugoslavia and Romanian Danube-grid sheets (56). [Per-sheet decisions](250k/georeference/results/m506-corner-tps/decisions.csv) |
| M508 · Central Europe | **ED50**, EPSG:1133 throughout. [Decisions](250k/georeference/results/m508-corner-tps/decisions.csv) |
| M514 · Denmark | Sheets **1 and 2** and the inset on 1 use **ED50**, Denmark operation EPSG:1627. **Sheet 3, Copenhagen, and its inset** retain unshifted printed angles provisionally. [Sheet and inset decisions](250k/georeference/results/m514-datum-review/live-verified.json) |
| M515 · Northern Europe | **ED50**, European mean EPSG:1133 across the series, including Gotland. [Datum catalogue](250k/georeference/results/m515-datum-review/datum-catalogue.csv) |
| M523 · Great Britain and Northern Ireland | **OSGB36 / Airy 1830**, EPSG:1314, for the British National Grid sheets and their insets. **Sheet 18** uses **OSNI 1952**, EPSG:1955, with the Irish National Grid. [Sheet and inset audit](250k/georeference/results/m523-datum-review/datum-audit.json) |
| M561 · France | **ATF (Paris) / Plessis 1817**, geocentric translation (+1127, +22, +57), all 31 sheets. [Four-corner decisions](250k/georeference/results/m561-corner-tps/corner-decisions.csv) |
| M562 · France | **ED50**, European mean EPSG:1133. [Selection](250k/georeference/results/m562-datum-review/m562-ed50.json) |
| M581 · Iberian Peninsula | **International 1924, unshifted Greenwich angles** across all 80 sheets, including those cropped at the zone boundary. [Decisions](250k/georeference/results/m581-corner-tps/decisions.csv) |
| M591 · Italy and adjoining coasts | **Genova 1902** (+516, +127, +528) for the northern mainland and Alps. **Castanea 1910** (+535, +106, +534) for the southern mainland. **Guardia Vecchia** (+593, +48, +473) for Sardinia. **ED50**, EPSG:1133, for the central mainland, Tuscan islands, Corsica and eastern Adriatic. Inset assignments are recorded individually. [Sheet and inset decisions](250k/georeference/results/m591-corner-tps/decisions.csv) |
| N501 · Eastern Europe | **ED50**, European mean EPSG:1133, all 318 sheets. [Selection](250k/georeference/results/n501-m501-datum-review/n501-ed50.json) |

## 1:250,000 — South, Central and East Asia

| Series | Working datum and WGS 84 conversion |
|---|---|
| U502 · India and Pakistan | **Mainland India**, EPSG:1156, including the replacement Cuddalore scan. The selected Cox’s Bazar original prints U542 and is filed there. [India build records](250k/georeference/results/u502-kalianpur/) · [Cox’s Bazar correction](250k/georeference/results/cox-bazar-u542/) |
| U542 · Burma | **Mainland India**, EPSG:1156, across the series, including Cox’s Bazar and Kyaukpyu. Myanmar Datum 2000 was a comparison. [Burma selection](250k/georeference/results/u542-india/) |
| L509 · Indochina | **Mainland India**, EPSG:1156, for all 89 sheets and their extracted panels. This extends the original Zone 47 decision to the other zones and collar layouts, including NC48-01 and ND47-15. [Series decision](250k/georeference/results/l509-all-sheets/) |
| K502 · Middle East | **Nahrwan 1934**, EPSG:7033, for 77 sheets (51 explicitly marked Nahrwan, 4 assigned to Oman, 22 assigned to Iran). **ED50 / International 1924**, EPSG:1133, for the other 41. Nineteen Iran assignments retain an International-spheroid grid plane while using the Nahrwan geographic conversion. The Iran-specific ED50 trial did not supersede this selection. [Per-sheet decisions and grid spheroids](250k/georeference/results/k502-datum-review/selected-datums.csv) |
| N502 · Western Siberia | **ED50**, EPSG:1133, for 94 sheets. **Nahrwan 1934**, EPSG:7033, for Kizyl-Su NJ39-04 and NJ40-05, 06, 07, 08, 09, 12. **Mainland India**, EPSG:1156, for Garm-Chashma NJ43-09. **Everest with unshifted angles** for NI41-02 and NI41-03. NJ40-01 through NJ40-04 retain ED50. [Final selection with all ten exceptions](250k/georeference/results/n502-datum-review/n502-ed50-selected.json) |
| N503 · Central Siberia | **Svobodny 1935** for all 24 sheets. Apply the Table 41-II correction for the sheet’s grid cell to reach SK-42, then EPSG:5044 to WGS 84. This includes disconnected sheets and those with an International-spheroid grid. [Sheet-to-cell assignments](250k/georeference/results/l522-n503-datum-review/selected-datums.json) |
| L522 · Mongolia | **Svobodny 1935** by the same route on NM48-04, NM48-05, NM48-06, NM49-07, NM49-09 and NM50-07. **Manchurian 1933 / Hsin-ching** through Tokyo 1918 and EPSG:1305 on Biruuta NL50-04 and Saniin Dalay Nuur NL50-05. **International 1924, unshifted** on Suuji Hiid NK49-04. [All nine decisions](250k/georeference/results/l522-n503-datum-review/selected-datums.json) |
| L500 · China | **International 1924, unshifted** on 220 parent sheets, including mixed-spheroid NJ50-03. **Mainland India**, EPSG:1156, on the 11 Everest UTM and four India Zone IIB sheets. **Bessel 1841, unshifted** on eight sheets. Su-tun NH47-09 and Li-ma NH47-13 had an Everest join trial. Their selected controls retain International unshifted. [International selection](250k/georeference/results/l500-international/selection.json) · [Everest and mixed-grid batch](250k/georeference/results/l500-everest-utm/selection.json) · [Eight Bessel IDs](250k/georeference/results/l500-bessel/selection.json) |
| L531, L541, L551 · China, Manchuria and Korea | **Bessel 1841 / Tokyo**, using the three-translation operation (−148, +507, +685), equivalent to EPSG:1230. Selected respectively after review at Ch’in-Huang-Tao, Dairen and Pusan. |
| L532, L581 · China | **International 1924, unshifted angles** on both series. P’ing-Yang was the L581 comparison sheet. [L581 decisions](250k/georeference/results/l581-corner-tps/decisions.csv) |
| L582 · China | **Nanking via Tokyo**, using Omori’s p. 97 tie (+4.5″ longitude, −6.6″ latitude), then Tokyo (−148, +507, +685). The TPS plane uses International 1924. Additional empirical shift is zero on all 118 sheets, including Wen-Ch’ang. [Series selection and pipeline](250k/georeference/results/l582-corner-tps/datum-selection.json) |
| L542, L552, N504 · Manchuria, Korea and Eastern Siberia | **Tokyo / Bessel 1841**, Korea operation EPSG:1305. Apply to all sheets in each series, including N504’s International-grid sheets. The Manchurian and Siberian applications extrapolate the Korea operation. [L542](250k/georeference/results/l542-tokyo/) · [L552](250k/georeference/results/l552-tokyo/) · [N504](250k/georeference/results/n504-tokyo/) |
| L506 · Japan | **Tokyo / Bessel 1841**, Japan operation EPSG:15484 on all 75. The seven sheets with an International grid use the same Tokyo conversion after the Amami-Ō-shima comparison. [Japan island decision](250k/georeference/results/l506-islands-tokyo/) |
| L571, L591 · Central and southern Japan | **Bessel 1841 / Tokyo**, three translations (−148, +507, +685), equivalent to EPSG:1230. |
| L592, L594 · Formosa and Taiwan | **Hu Tzu Shan 1950**, EPSG:1152, for every sheet, including the outlying L592 islands. Twelve scans currently filed as L592 belong to L593 in NLA’s catalogue and use the same conversion. [L594 decision](250k/georeference/results/l594-hu-tzu-shan/) · [L592/L593 sheet numbers](250k/library-import/nla-mongolia-formosa.csv) |
| S501 · Philippines | **Luzon 1911 / Clarke 1866** throughout. EPSG:1162 on 11 Mindanao sheets and EPSG:1161 on the other 43. The four southwestern Bessel-grid sheets NB50-03, NB50-04, NB50-08 and NB50-16 use EPSG:1161. [Final selection and operation counts](250k/georeference/results/s501-southwest-luzon/inventory-update.json) |

## 1:250,000 — Indonesia and the Pacific

| Series | Working datum and WGS 84 conversion |
|---|---|
| T503 · Indonesia | Choose by island group. **Batavia** EPSG:8452 on 128 parent sheets, **Makassar** EPSG:1837 on 18 Sulawesi-group sheets, **Kertau** EPSG:1158 on seven mixed Everest/Bessel sheets, **Timbalai 1948** EPSG:1228 on 11 northern Borneo sheets. The six remaining parents use the empirical offsets below. Sabang NA50-16 stays with Makassar. Kendari SA51-14 uses Makassar and its Pulau Manui inset uses Batavia. [Per-sheet decisions](250k/georeference/results/t503-collar-review/t503-final-review.json) · [Island-group notes](250k/georeference/results/t503-collar-review/STATUS.md) |
| T503 · Seram and southern islands | **Buria, Ambon, Bula and Geser** (SA52-10, 14, 15, 16) use (+0.011243815°, 0°). **Pulau Nila and Pulau Babar** (SB52-11, 15) use (+0.006866450°, +0.003401540°). These are measured imagery corrections. Their historical source datum remains unidentified. [Calibration and decisions](250k/georeference/results/t503-collar-review/t503-final-review.json) |
| T511, T521, T532, T551 · Indonesian regional series | **Batavia / Bessel 1841**, EPSG:8452, throughout each series, including southern T532 sheets and T521_20’s detached Sakala inset. |
| T561 · Halmahera and neighbouring islands | **Makassar / Bessel 1841**, EPSG:1837, throughout. |
| HIND 631 · Boeroe | The build uses the Netherlands East Indies Equatorial Zone on **Bessel 1841**. A geographic conversion to WGS 84 remains unresolved. [Boeroe frame model](250k/georeference/boeroe_grid.py) |
| T504 · New Guinea | **AGD66**, EPSG:6943, for 49 parent sheets, including Paga Hill, Maer, Komolom, Fergusson and the remaining outlying islands. Additional horizontal offset is zero. The native grid retains its printed spheroid. The seven island exceptions are listed below. [Mainland selection](250k/georeference/results/t504-collar-review/mainland-agd66.json) · [Outlying island decisions](250k/georeference/results/t504-collar-review/remaining-six-selected.json) |
| T504 · Matupi and Admiralty islands | **Matupi 1957**, EGM2008 gravity estimate (−0.005857371°, −0.000451774°) on SA56-09, SA56-10, SA56-14, SA56-15 and SB56-03, including their detached panels. **Hong Astro 1947**, EGM2008 estimate (−0.001523903°, −0.005201406°) on Admiralty West SA55-10 and East SA55-11, including the East inset. [Matupi parameters](250k/georeference/results/t504-collar-review/matupi-selected.json) · [Hong parameters](250k/georeference/results/t504-collar-review/island-selections.json) |
| W511 · South Japanese Islands | Sheets **1–3** use **Bessel / Tokyo** (−148, +507, +685) with zero empirical shift. Sheets **4** (Kita-Io-Jima) **and 5** (Io-Jima) use **Iwo Jima 1945**, EPSG:15796. The use on sheet 4 is an extrapolation. |
| W541, W543 · Marianas | **International 1924, unshifted angles** on both series. This supersedes the Guam 1963 trial on W543 and applies to all three W541 sheets. [W543 selection](250k/georeference/results/w543-international-unshifted/) |
| W532 · Hawaii | **Old Hawaiian / International 1924**, by island. Hawaiʻi NE05-01 and NE05-05 use ESRI:108331, Kauaʻi NF04-06 uses ESRI:108332, Maui NF04-16 uses ESRI:108333 and Oʻahu NF04-11 uses ESRI:108334. [Per-sheet operations](250k/georeference/results/w532-old-hawaiian-international/verification.json) |
| X551 · Fiji | **Viti Levu 1912**, EPSG:6895, on Yasawa (1), Nasea (3, both antimeridian halves), Lautoka (4), Suva (5), Koro (6) and Kandavu (7). **Nambouwalu (2)** uses **Vanua Levu 1915**, EPSG:15878. [Five-sheet selection and checks](250k/georeference/results/x551-remaining-viti/verified.json) · [Suva](250k/georeference/results/x551-suva-viti-levu-1912/verification.json) · [Nambouwalu](250k/georeference/results/x551-nambouwalu-vanua-levu-1915/verification.json) |

### X551 Fiji comparison, 14 December 2026

Viti Levu 1912 was selected as the common working conversion for the five sheets reviewed on 14 December. It moves the map roughly 390 m west and 140–165 m north. The Viti and Vanua operations differ by 0.8–2.2 m at the five review centres. The inspected collars identify the polyconic projection and leave the geographic datum unnamed. [Sheet legends](250k/georeference/results/w532-x551-datum-review/sheet-legends.csv)

Soso Bay and Vio Island fit the imagery more closely after the shift. On Koro and Kandavu the selected conversion retains larger local discrepancies, including at Nairai and Ono. The comparison measurements record the exact operation tested at each landmark. All six selected COG masks match their cutlines, and both Nasea halves have mapped pixels at each of 97 sampled antimeridian positions. [Landmark picks](250k/georeference/results/w532-x551-datum-review/landmark-picks.csv) · [Trial joins](250k/georeference/results/w532-x551-datum-review/remaining-fiji-comparisons.json) · [Esri World Imagery](https://services.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer)

## 1:250,000 — Africa

| Series | Working datum and WGS 84 conversion |
|---|---|
| G504 · West Africa | **Yoff**, EPSG:6903, on the Kita column and every column west of it (46). **Accra**, EPSG:6896, on the intervening columns, including Dori, Aboso and Keta (60). **Minna**, EPSG:1168, on the Nigerian group and sheets farther east, including Cameroon and Chad (29). [Column and sheet assignments](250k/georeference/results/g504-datum-review/column-datums.json) |
| G541 · Sierra Leone | **Sierra Leone 1968**, EPSG:1614, for all 11. The operation is a working fit to an older map. |
| P502 · North Africa | **ED50 / International 1924** throughout, including Casablanca. Use the Tunisia-specific EPSG:1245 on 16 sheets centred in Tunisia or adjacent waters and the European mean EPSG:1133 on the other 227. [Sheet decisions](250k/georeference/results/p502-datum-review/p502-series-ed50.json) |
| Y501 · Hagar Waqif | **Unresolved historical datum**. The current working plane uses Clarke 1880 and a local modified polyconic reconstruction. [Sheet model](250k/georeference/hagar_waqif.py) |
| Y502 · East Africa | **ED50**, EPSG:1133, on 27 sheets, including Djibouti. The **18 Mozambique sheets** use regional **Arc 1950**, EPSG:1113. The Mozambique change is filed under Y502. [Final sheet assignments](250k/georeference/results/y502-datum-review/y502-mozambique-arc1950.json) |
| Y503 · East Africa | **Arc 1960**, geographic CRS EPSG:4210 and operation EPSG:1122, on all 27, including Uganda. [Series selection](250k/georeference/results/y503-datum-review/y503-arc1960.json) |
| Z501 · Southern Africa | **Cape**, EPSG:1128, for the 55 southern-group sheets. **Katanga 1955**, EPSG:4068, for the 13 DRC/Zambia sheets. **Arc 1950 (Zimbabwe)**, EPSG:6906, on the Zimbabwe/Mozambique sheet. [Sheet assignments](250k/georeference/results/z501-datum-review/z501-selected-datums.json) |
| Z523 · Katanga | **Katanga 1955**, geographic CRS EPSG:4695, operation EPSG:4068, all 14. The review conversation used the spelling “Katunga”. The selected build explicitly identifies Katanga 1955. [Selection](250k/georeference/results/z523-datum-review/z523-katanga-1955.json) |

## 1:200,000

| Series | Working datum and WGS 84 conversion |
|---|---|
| GSGS 4149 / G501 · French West Africa | **Abidjan 1948**, Mugnier translation (−124.76, +53, +466.70), all 57 including Ferlo. [Transform](250k/library-import/tools/gsgs4149_bingerville_trials.py) · [Ferlo record](250k/library-import/gsgs4149-ferlo.json) |
| GSGS 4227 · Tunisia | **Voirol 1875 / Clarke 1880 IGN**, using the IGN Algeria translation (−123, −206, +219), extrapolated to Tunisia. Selected at Cap Serrat. [Transform](250k/library-import/tools/tunisia_cap_serrat_datums.py) |
| GSGS 4418 · Albania | **Greek**, geographic CRS EPSG:4120. Apply the printed adjustments to the graticule (27″ west, 1.3″ south), then Greek to WGS 84 EPSG:8643 on both sheets. [Build](250k/library-import/albania_4418_build.py) |
| K511 · Turkey | **Nahrwan 1934 / Clarke 1880**, translation (−242.2, −144.9, +370.3), used with the reconstructed Ayasofya Bonne index across all 59. This is the working fit accepted after Adana and the subsequent Samsun checks. [Turkey notes](250k/library-import/k511-turkey.md) |
| K521 · Syria | **Deir ez Zor**, EPSG:15742, on all 12 after the Lattaquie–Hama comparison. [Series register](250k/library-import/1-200k-series.md) |
| M513 · Finland | **Helsinki VVJ approximated by KKJ**, using KKJ to WGS 84 (2), EPSG:10099. All four use the accepted shared index and the approximate Murdoch I plane. [Finland notes](250k/library-import/finland-albania-notes.md) |
| P531 · Morocco | **Merchich / Clarke 1880 IGN**, EPSG:1166, on all 134. Sheets 108–110 retain the same datum despite the source terrain discrepancies. [Morocco investigation](250k/library-import/p531-terrain-investigation.md) |
| P541 · Algeria | **Voirol 1875 / Clarke 1880 IGN**, IGN Algeria translation (−123, −206, +219) including the combined 004/013. The other Voirol transformation, EPSG:1294, was a trial. [Applied transform](250k/library-import/tools/p541_review_batch.py) |
| T531 · Borneo | **Batavia / Bessel 1841**, EPSG:8452, all 52. This was the final choice after Kuching and supersedes the earlier Timbalai selection. [Rebuild](250k/library-import/t531_batavia_build.py) |
| T541 · Celebes | **Batavia / Bessel 1841**, EPSG:8452, all eight. [Series register](250k/library-import/1-200k-series.md) |
| T552 · Lesser Sunda Islands | **Makassar / Bessel 1841**, EPSG:1837, for both sheets. The P. Dai inset remains deferred. [Series register](250k/library-import/1-200k-series.md) |
| Z521 · Belgian Congo, Z522 · Ruanda-Urundi | **Regional Arc 1950 / Clarke 1880**, translation (−143, −90, −294), for all 13 and six sheets respectively. [Build](250k/library-import/tools/z521_z522_build.py) |

## 1:253,440

| Series | Working datum and WGS 84 conversion |
|---|---|
| M521 · British Isles (Scottish sheets) | **OSGB36 / Airy 1830**, EPSG:1314, as a working conversion for the older survey. Applies to all eight sheets and four displaced island panels. [British Isles notes](250k/library-import/m521-british-isles.md) |
| GSGS 4142 · Ireland | **OSNI 1952 / Airy**, EPSG:1955, extrapolated across the island for all 16. The native sheet plane is Irish Bonne. [Ireland notes](250k/library-import/quarter-inch-ireland-caucasia.md) |
| N561 / GSGS 4213 · Caucasia | **Pulkovo 1942 / Krassowsky 1940**, EPSG:15865 on all 40 quarter-inch scans. The selected operation extends across offshore and Turkish portions. [Caucasia selection](250k/library-import/quarter-inch-ireland-caucasia.md) |
| GSGS 4253 · Malaya | **Kertau 1968 / Everest**, EPSG:1158, all four Pahang sheets and the Tioman inset. The printed grid is the older Malayan Northern Grid. [Malaya selection](250k/library-import/malaya-4253.md) |
| U511 / GSGS 3919 · Afghanistan and GSGS 4218 · Burma and Thailand | **Deferred.** Both are candidates for the Survey of India *India and Adjacent Countries* collection. No working datum selected here. K501 Iraq and Iran and U501 India are related quarter-inch source inventories awaiting a decision. [Inventory and sheet-ID evidence](250k/library-import/university-series-gaps.md) |

## Build records used

The 1:250,000 check covered all 64 series in the [main and alternate assignments](250k/georeference/tile-series-assignment.csv), plus the later Berkeley C501 addition. The X551 update uses revision 6cb56baeda9eb2c6. The preceding build-host reference was the selected main and alternate asset plans under `250k/georeference/series-publication/w511-datum-review/revision-0dc9db3416624861/layers/` and the control JSON beside each selected COG where available. This matters for L500, W511 and X551, where trial products coexist with the selected ones. Links to `250k/georeference/results/` open the evidence archived in the local workspace. The [1:200,000 register](250k/library-import/1-200k-series.md) covers all 13 included series.
