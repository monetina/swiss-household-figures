---
license: cc-by-4.0
language:
- en
- de
pretty_name: Swiss household figures 2027 (Monetina)
size_categories:
- n<1K
tags:
- switzerland
- personal-finance
- cost-of-living
- health-insurance
- pillar-3a
- tax
- open-data
- csv
configs:
- config_name: health_insurance_premiums_2027_by_canton
  data_files: data/health-insurance-premiums-2027-by-canton.csv
  default: true
- config_name: pillar_3a_tax_saving_2026_by_canton
  data_files: data/pillar-3a-tax-saving-2026-by-canton.csv
- config_name: example_budgets_2027
  data_files: data/example-budgets-2027.csv
- config_name: deductible_break_even_2027
  data_files: data/deductible-break-even-2027.csv
- config_name: tax_return_deadlines_2026_by_canton
  data_files: data/tax-return-deadlines-2026-by-canton.csv
- config_name: premium_reduction_2027_by_canton
  data_files: data/premium-reduction-2027-by-canton.csv
- config_name: swiss_figures_2027
  data_files: data/swiss-figures-2027.csv
---
# Swiss household figures 2027

Open data from [Monetina](https://monetina.ch), a free Swiss website with calculators for budget, health insurance, pillar 3a, rent and taxes in German, French, Italian and English. Every figure here is the one the site shows, generated from the site’s own code, with the official source it rests on.

Edition 2027, version 2027.4, generated 2026-12-24. Licence [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), credit «Monetina (monetina.ch)». DOI [10.5281/zenodo.24828638](https://doi.org/10.5281/zenodo.24828638).

Also on GitHub: [monetina/swiss-household-figures](https://github.com/monetina/swiss-household-figures), archived on Zenodo: [10.5281/zenodo.24828638](https://doi.org/10.5281/zenodo.24828638).

A calculation aid, not financial, tax or insurance advice.

## Main figures

| Name | Figure | File |
|---|---|---|
| Example household budgets 2027 | One person needs CHF 4,736 a month, a couple CHF 7,756, a family with two children CHF 9,506, including taxes and pillar 3a. Without rent: CHF 3,136, CHF 5,656 and CHF 7,006. | `data/example-budgets-2027.csv` |
| Deductible break-even 2027 | From CHF 2,010 of health costs a year, the CHF 300 deductible is cheaper than CHF 2,500 (adults, maximum premium discount). | `data/deductible-break-even-2027.csv` |
| Pillar 3a tax saving by canton 2026 | A full pillar 3a payment of CHF 7,373 at a gross salary of CHF 100,000 (single) saves from CHF 1,025 in Zug to CHF 2,399 in Basel-Landschaft, across all 26 cantons. | `data/pillar-3a-tax-saving-2026-by-canton.csv` |

In German: Beispielbudgets 2027, Franchise 300 oder 2'500: Grenze 2027, Steuerersparnis Säule 3a nach Kanton 2026. In French: Budgets types 2027, Franchise 300 ou 2'500 : seuil 2027, Économie d’impôt pilier 3a par canton 2026. In Italian: Budget tipo 2027, Franchigia 300 o 2'500: soglia 2027, Risparmio fiscale pilastro 3a per Cantone 2026.

Method of each figure: [Example household budgets 2027](https://monetina.ch/so-rechnen-wir#budget), [Deductible break-even 2027](https://monetina.ch/so-rechnen-wir#franchise), [Pillar 3a tax saving by canton 2026](https://monetina.ch/so-rechnen-wir#p3a) on the method page [https://monetina.ch/so-rechnen-wir](https://monetina.ch/so-rechnen-wir) (English: [https://monetina.ch/en/method](https://monetina.ch/en/method)).

## Files

| File | Rows | What | On the site |
|---|---|---|---|
| `data/health-insurance-premiums-2027-by-canton.csv` | 27 | Health insurance premiums 2027 by canton | [monetina.ch/en/health-insurance/premiums-2027-by-canton](https://monetina.ch/en/health-insurance/premiums-2027-by-canton) |
| `data/pillar-3a-tax-saving-2026-by-canton.csv` | 312 | Pillar 3a tax saving 2026 by canton | [monetina.ch/en/pillar-3a-tax-cantons](https://monetina.ch/en/pillar-3a-tax-cantons) |
| `data/example-budgets-2027.csv` | 5 | Example household budgets 2027 | [monetina.ch/en/guide/cost-of-living-switzerland](https://monetina.ch/en/guide/cost-of-living-switzerland) |
| `data/deductible-break-even-2027.csv` | 5 | Deductible break-even 2027 | [monetina.ch/en/guide/changing-deductible](https://monetina.ch/en/guide/changing-deductible) |
| `data/tax-return-deadlines-2026-by-canton.csv` | 26 | Tax return deadlines 2026 by canton | [monetina.ch/en/guide/tax-return-deadlines-cantons](https://monetina.ch/en/guide/tax-return-deadlines-cantons) |
| `data/premium-reduction-2027-by-canton.csv` | 26 | Health insurance premium reduction 2027 by canton | [monetina.ch/en/guide/premium-reduction-deadlines-cantons](https://monetina.ch/en/guide/premium-reduction-deadlines-cantons) |
| `data/swiss-figures-2027.csv` | 313 | Swiss figures 2027 | [monetina.ch/en/method](https://monetina.ch/en/method) |
| `json/*.json` | | The same rows as JSON: one object per row, numbers as numbers, empty cells as null | |
| `datapackage.json` | | Frictionless Data Package: every file’s fields with type, unit, provenance and description, period, check date, the licence and the sources | |
| `examples/` | | Reading the files in Python (standard library only) and JavaScript (Node 18 or later, no packages) | |
| `CHANGELOG.md` | | Every version with what changed | |
| `CITATION.cff`, `.zenodo.json` | | Citation and archive metadata (GitHub «Cite this repository», Zenodo DOI) | |

Format: UTF-8, comma as separator, point as decimal mark, one header row, no thousands separators. Amounts in Swiss francs (CHF), dates in ISO 8601 (YYYY-MM-DD). Units are in each field’s description in `datapackage.json`. The site also offers Excel-friendly versions of two tables (semicolon as separator): [premiums](https://monetina.ch/en/data/premiums-2027.csv) and [pillar 3a](https://monetina.ch/en/data/pillar-3a-tax-saving-2026.csv).

## Provenance

Each field in `datapackage.json` names where its values come from (`provenance`), and each row of the figures file in its column «Provenance»:

- **official**: As published by a public authority (federal office, canton, conciliation authority) or set by law; the source is named.
- **published**: As published by another named organisation that is not an authority.
- **derived**: Calculated by Monetina from official figures; the field description gives the formula.
- **estimate**: Monetina’s own example amounts (the example budgets), not a statistical survey.
- **illustrative**: Example inputs chosen by Monetina to show a calculation (the gross salaries and household types of the pillar 3a table).

| File | Period | Provenance | Checked |
|---|---|---|---|
| `data/health-insurance-premiums-2027-by-canton.csv` | 2026 and 2027 | official, derived | 2026-11-26 |
| `data/pillar-3a-tax-saving-2026-by-canton.csv` | tax year 2026 | official, derived, illustrative | 2026-11-27 |
| `data/example-budgets-2027.csv` | 2027, per month | derived, estimate | 2026-11-26 |
| `data/deductible-break-even-2027.csv` | 2027, per year | official, derived | 2026-11-26 |
| `data/tax-return-deadlines-2026-by-canton.csv` | tax year 2026, filed in 2027 | official, derived | 2026-12-23 (newest row; each row has its own) |
| `data/premium-reduction-2027-by-canton.csv` | premium reduction 2027 | official | 2026-12-23 (newest row; each row has its own) |
| `data/swiss-figures-2027.csv` | 2027 edition (each row names its year) | official, published | 2026-12-14 (newest row; each row has its own) |

## Examples

In this folder (or with a web address as the first argument: the copy on monetina.ch, https://monetina.ch/daten/swiss-household-figures, or the raw files on GitHub, https://raw.githubusercontent.com/monetina/swiss-household-figures/main):

```
python3 examples/python/read_figures.py
node examples/js/read-figures.mjs
```

Both print the same lines, among them the lowest and highest adult premium, the pillar 3a saving in Zurich and the maximum co-payment. With pandas: `pandas.read_csv("data/<file>.csv")`.

## Method

**Health insurance premiums 2027 by canton.** Mean monthly premiums 2027 and 2026 for compulsory basic health insurance (adults from 26, young adults 19–25, children 0–18) in the 26 cantons and Switzerland, the change, and the yearly cost for a family of two adults and two children. Figures of the Federal Office of Public Health (FOPH/BAG), compiled by Monetina. Ranked by the adult premium.

**Pillar 3a tax saving 2026 by canton.** Tax saving of a full pillar 3a payment of CHF 7,373 in all 26 cantonal capitals, for 6 gross salaries, single and married (one income). Federal, cantonal and municipal income tax without church tax, calculated with the official tax calculator of the Federal Tax Administration (ESTV), tax year 2026 (the newest tariffs available), retrieved 2026-11-27. The payment is the maximum from 2027; for payments made by 31 December 2026, which count for tax year 2026, the maximum is lower and the saving slightly smaller. Basis of the Pillar 3a tax saving by canton 2026 (Steuerersparnis Säule 3a nach Kanton 2026).

**Example household budgets 2027.** The Example household budgets 2027 (Beispielbudgets 2027): what example households in the Swiss Plateau (Mittelland) need per month in 2027, by category, with and without rent. The amounts are Monetina’s example budgets, not a statistical survey; health insurance uses the FOPH mean premium 2027, the radio and TV fee the legal amount, and the pillar 3a line stays below the legal maximum. Taxes depend heavily on canton and commune.

**Deductible break-even 2027.** The Deductible break-even 2027 (Franchise 300 oder 2'500: Grenze 2027): health costs per year above which the ordinary CHF 300 deductible is cheaper than a higher one, for adults, with the legal maximum premium discount and the co-payment of 10 % up to CHF 700 a year. Same formula as the Monetina deductible calculator: 12 × premium + deductible paid + co-payment.

**Tax return deadlines 2026 by canton.** Deadline for the 2026 tax return (filed in 2027) in each canton, a different date for the self-employed where stated, and how to extend it, each from the canton’s own tax administration page. Fixed calendar dates only. Re-read every year when the cantons publish the new dates (usually January–February).

**Health insurance premium reduction 2027 by canton.** How to get the individual premium reduction (IPV) for 2027 in each canton (automatic, form sent by the canton, or own application) and by when, from the canton’s own official page.

**Swiss figures 2027.** Every legal amount and rate the Monetina calculators, guides and templates use in the 2027 edition (health insurance, radio and TV fee, pillar 3a, AHV for the self-employed, consumer credit, tenancy, rent reduction, direct federal tax), each with its official sources.

How the calculators work, with every formula: [https://monetina.ch/en/method](https://monetina.ch/en/method).

## Sources

- FOPH: health insurance premiums 2027 (press release of 29.09.2026 with annex of average premiums by canton; German): <https://www.bag.admin.ch/de/newnsb/BfuGvedj0OOX>
- FOPH: average cantonal premiums 2026/2027 by age group (PDF, DE/FR/IT): <https://cms.news.admin.ch/fileservice/sdweb-docs-prod-nsbcch-files/files/2026/09/29/f21880a8-516b-414a-8044-15f6e1c84c18.pdf>
- FTA: income and wealth tax calculator (federal, cantonal, communal, church; choose the language in the app): <https://swisstaxcalculator.estv.admin.ch/#/calculator/income-wealth-tax>
- FTA: maximum pillar 3a deductions (direct federal tax) (German): <https://www.estv.admin.ch/de/zinssaetze-hoechstabzuege-saeule-3a-direkte-bundessteuer>
- FSIO: maximum pillar 3a deductions for tax year 2027 (German): <https://www.bsv.admin.ch/de/newnsb/6ck3kzVxBNQ4>
- Radio and Television Ordinance, Art. 57: household fee (German): <https://www.fedlex.admin.ch/eli/cc/2007/151/de#art_57>
- FOPH: co-payment for persons resident in Switzerland: <https://www.bag.admin.ch/en/health-insurance-co-payment-for-persons-resident-in-switzerland>
- FOPH: optional deductibles: <https://www.bag.admin.ch/en/health-insurance-optional-deductibles>
- Health Insurance Ordinance, SR 832.102, Art. 93–104 (KVV, German): <https://www.fedlex.admin.ch/eli/cc/1995/3867_3867_3867/de#art_93>
- Federal Act on Direct Federal Taxation (DBG), SR 642.11, Art. 105, 124 and 130 (German): <https://www.fedlex.admin.ch/eli/cc/1991/1184_1184_1184/de#art_124>
- FOPH: premium subsidies (with the cantonal offices): <https://www.bag.admin.ch/en/health-insurance-premium-subsidies>
- Federal Council: household fee falls step by step to CHF 300 by 2029 (19.06.2024): <https://www.admin.ch/en/nsb?id=101502>
- FSIO: AHV/IV/EO adjustments from 1 January 2027 (press release, German): <https://www.bsv.admin.ch/de/newnsb/BqB41FVYi5FB>
- FSIO: contribution tables for the self-employed and non-employed persons, valid from 1.1.2027 (PDF, DE/FR/IT): <https://sozialversicherungen.admin.ch/de/d/6139/download>
- AHV Ordinance (AHVV), SR 831.101, Art. 6quater and 18–21 (German): <https://www.fedlex.admin.ch/eli/cc/63/1185_1183_1185/de#art_21>
- FSIO: directives on the contributions of the self-employed and non-employed persons (WSN), as at 1.1.2027, para. 1154–1155, 1170 and 1180–1181 (PDF, German): <https://sozialversicherungen.admin.ch/de/d/6954/download>
- FDJP ordinance on the maximum interest rate for consumer credit, SR 221.214.111 (German): <https://www.fedlex.admin.ch/eli/cc/2021/791/de#art_1>
- Code of Obligations, SR 220, Art. 79 and tenancy Art. 257e, 264, 266a, 266c, 266l–266o, 270 (unofficial English translation): <https://www.fedlex.admin.ch/eli/cc/27/317_321_377/en#art_266_c>
- Register Harmonisation Act, SR 431.02, Art. 11: registration within 14 days: <https://www.fedlex.admin.ch/eli/cc/2006/619/en#art_11>
- ch.ch: notification of departure and registration: <https://www.ch.ch/en/housing/moving/notification-of-departure-and-registration/>
- Road Traffic Licensing Ordinance (VZV), SR 741.51, Art. 26 and 74: report a new address within 14 days (German): <https://www.fedlex.admin.ch/eli/cc/1976/2423_2423_2423/de#art_74>
- Tax Harmonisation Act (StHG), SR 642.14, Art. 4b: change of tax liability (German): <https://www.fedlex.admin.ch/eli/cc/1991/1256_1256_1256/de#art_4_b>
- Ordinance on the Lease and Usufructuary Lease of Residential and Commercial Property (VMWG), SR 221.213.11, Art. 4–8, 12a, 13, 16 (German): <https://www.fedlex.admin.ch/eli/cc/1990/835_835_835/de#art_13>
- Code of Obligations, SR 220, Art. 257a–257b (service charges), 269–270a (abusive rents, request for a reduction) (unofficial English translation): <https://www.fedlex.admin.ch/eli/cc/27/317_321_377/en#art_270_a>
- FOH: mortgage reference interest rate (German): <https://www.bwo.admin.ch/de/referenzzinssatz>
- FSO: consumer price index in November 2026 (press release of 02.12.2026): <https://statistik.admin.ch/en/news/2026-0060>
- FSO: CPI, total index on all bases (indexation table): <https://statistik.admin.ch/de/asset/cc-d-05.02.08>
- Courts of the Canton of Zurich: cost increases and rents (flat rates used by the conciliation authorities; German): <https://www.gerichte-zh.ch/de/themen/miete/mietzinsgestaltung/missbrauchskriterien/kostensteigerungen>
- Swiss tenants’ association: leaflet on checking a rent reduction (German): <https://www.mieterverband.ch/site/assets/files/11219/2503_merkblatt_mietzinssenkung.pdf>
- FTA: circular no. 220 of 22.09.2026, cold progression adjustment and interest rates, direct federal tax 2027 (German): <https://www.estv.admin.ch/dam/de/sd-web/sqbIsYvx0tZg/2-220-D-2026-de.pdf>
- FDF ordinance on the due date and interest for the direct federal tax, SR 642.124, Art. 1 and 3 (German): <https://www.fedlex.admin.ch/eli/cc/1993/717_717_717/de#art_1>
- Federal Act on Direct Federal Taxation (DBG), SR 642.11, Art. 26, 33, 33a, 35, 163, 164, 166 (German): <https://www.fedlex.admin.ch/eli/cc/1991/1184_1184_1184/de#art_33>
- FTA, Tax information: collection of direct taxes (November 2026), sections 3.1.2, 4.1.2, 4.4.2, 4.5.3 (German): <https://www.estv2.admin.ch/stp/ds/e-bezugsverfahren-bei-direkten-steuern-de.pdf>
- Schuldenberatung Schweiz (Debt Advice Switzerland): statistics of its member organisations 2025 (September 2026; German): <https://schulden.ch/statistik/>
- FSIO: amounts valid from 1 January 2027 (overview of 02.10.2026, PDF, German): <https://cms.news.admin.ch/fileservice/sdweb-docs-prod-nsbcch-files/files/2026/10/01/d5ae6485-584b-4504-88f3-1c97761a8cb3.pdf>
- FSIO: monthly full pensions, scale 44, valid from 1 January 2027 (PDF, German): <https://sozialversicherungen.admin.ch/de/d/6462/download>
- Federal Act on Old-Age and Survivors’ Insurance (AHVG), SR 831.10, Art. 21, 29bis–29ter, 34, 35, 38–40 (German): <https://www.fedlex.admin.ch/eli/cc/63/837_843_843/de#art_35>
- AHV Ordinance (AHVV), SR 831.101, Art. 53quater, 55ter–55quater, 56bis: AHV 21 supplement, deferral and early drawing (German): <https://www.fedlex.admin.ch/eli/cc/63/1185_1183_1185/de#art_56_bis>
- AHVG, SR 831.10, Art. 34bis and 40c, transitional provisions of the amendment of 17.12.2021 (AHV 21): women of the transition generation (German): <https://www.fedlex.admin.ch/eli/cc/63/837_843_843/de#art_34_bis>
- FSIO: circular on the transitional law of AHV 21 (KS-R AHV 21), as at 1.1.2027, annex 3 (PDF, German): <https://sozialversicherungen.admin.ch/de/d/20135/download>
- AHV Ordinance (AHVV), SR 831.101, Art. 28, 28bis and 118: contributions of non-employed persons (German): <https://www.fedlex.admin.ch/eli/cc/63/1185_1183_1185/de#art_28>
- Federal Act on Old-Age and Survivors’ Insurance (AHVG), SR 831.10, Art. 3 para. 3, 10 and 16: non-employed spouses, non-employed persons, five years for back payments (German): <https://www.fedlex.admin.ch/eli/cc/63/837_843_843/de#art_16>
- FSIO: insurance and contribution gaps in the AHV (German): <https://www.bsv.admin.ch/de/versicherungs-und-beitragsluecken-in-der-ahv>
- Leaflet 3.04: flexible pension (as of 1 January 2026, PDF): <https://www.ahv-iv.ch/p/3.04.e>
- Occupational Pensions Ordinance (BVV 2), SR 831.441.1, Art. 1i, 5, 12, 13, 60a, 60b and 60d (German): <https://www.fedlex.admin.ch/eli/cc/1984/543_543_543/de#art_12>
- Federal Council: minimum interest rate in occupational pensions raised to 2 % (04.11.2026, German): <https://www.admin.ch/de/newnsb/8DF8zxcfvu7l>
- Occupational Pensions Act (BVG), SR 831.40, Art. 13–15, 37, 37a, 79b, 79c and 86b (German): <https://www.fedlex.admin.ch/eli/cc/1983/797_797_797/de#art_79_b>
- FSIO: key figures of occupational pensions 2026 and 2027 (PDF, German): <https://www.bsv.admin.ch/dam/de/sd-web/GZplHByBJoFc/Internet_Masszahlenarticles_26_27_d.pdf>
- Occupational Pensions Act (BVG), SR 831.40, Art. 2, 7, 8, 16, 33a, 46 and 66 (German): <https://www.fedlex.admin.ch/eli/cc/1983/797_797_797/de#art_16>
- `data/tax-return-deadlines-2026-by-canton.csv` and `data/premium-reduction-2027-by-canton.csv`: the canton’s own official page, in the columns «Source URL» and «Further source URLs» of each row, with the day it was read («Checked»).

The figures in `data/swiss-figures-2027.csv` name their sources per row («Source keys», «Source URLs»).

## Updates

- One edition a year, named after the year it is for (this is the 2027 edition). Legal amounts change on 1 January; the edition is prepared in the autumn before, as the federal offices publish them.
- Health insurance premiums: every autumn, after the Federal Office of Public Health publishes the next year’s premiums (late September).
- Pillar 3a: when the Federal Tax Administration’s tax calculator has the new tariffs.
- Tax return and premium reduction deadlines: re-read every year when the cantons publish the new dates (most in January and February).
- Corrections between editions get a new release with a version such as 2027.1. Found a mistake? Write to hallo@monetina.ch.
- Every version and what changed: `CHANGELOG.md`. The same files, always built from the site's current figures: https://monetina.ch/daten/swiss-household-figures (described on https://monetina.ch/en/open-data).

## How to cite

Kacper Bloch, Monetina (2026). *Swiss household figures 2027* (version 2027.4) [Data set]. https://monetina.ch. https://doi.org/10.5281/zenodo.24828638. Licence CC BY 4.0.

For a single figure, a line like «Source: Example household budgets 2027, monetina.ch (CC BY 4.0)» or «Quelle: Beispielbudgets 2027, monetina.ch (CC BY 4.0)» is enough. Please name the official source as well (for the premiums the Federal Office of Public Health, for the 3a figures the Federal Tax Administration).

## Licence

The compilation (the CSV files, `datapackage.json` and this documentation) is licensed under the [Creative Commons Attribution 4.0 International licence](https://creativecommons.org/licenses/by/4.0/) (CC BY 4.0): you may share and adapt it for any purpose, also commercially and in the media, if you credit «Monetina (monetina.ch)» with a link and indicate changes. The underlying figures come from the official sources listed above. See `LICENSE`.

## Deutsch

Offene Daten von Monetina (monetina.ch), einer kostenlosen Schweizer Website mit Rechnern zu Budget, Krankenkasse, Säule 3a, Miete und Steuern. Jede Zahl ist dieselbe wie auf der Website, direkt aus deren Code erzeugt, mit der amtlichen Quelle.

- **Beispielbudgets 2027:** Eine Einzelperson braucht CHF 4'736 pro Monat, ein Paar CHF 7'756 und eine Familie mit zwei Kindern CHF 9'506, jeweils inklusive Steuern und Säule 3a; ohne Miete CHF 3'136, CHF 5'656 und CHF 7'006. Es sind Beispielbudgets für das Mittelland, keine statistische Erhebung.
- **Franchise 300 oder 2'500: Grenze 2027:** Ab CHF 2'010 Gesundheitskosten im Jahr ist die Franchise 300 günstiger als die Franchise 2500 (Erwachsene, gesetzlicher Höchstrabatt).
- **Steuerersparnis Säule 3a nach Kanton 2026:** Eine volle Einzahlung von CHF 7'373 in die Säule 3a spart bei CHF 100'000 Bruttolohn (ledig) zwischen CHF 1'025 in Zug und CHF 2'399 in Basel-Landschaft (ESTV-Steuerrechner, Steuerjahr 2026).
- Dazu die mittleren Krankenkassenprämien 2027 nach Kanton (BAG), die Fristen für die Steuererklärung 2026 und die Prämienverbilligung 2027 in allen Kantonen (amtliche Seiten der Kantone) und alle gesetzlichen Beträge der Ausgabe 2027 mit Quelle.

Methode: [https://monetina.ch/so-rechnen-wir](https://monetina.ch/so-rechnen-wir) (Abschnitte [Beispielbudgets 2027](https://monetina.ch/so-rechnen-wir#budget), [Franchise 300 oder 2'500: Grenze 2027](https://monetina.ch/so-rechnen-wir#franchise), [Steuerersparnis Säule 3a nach Kanton 2026](https://monetina.ch/so-rechnen-wir#p3a)). Aktualisierung: eine Ausgabe pro Jahr, die Prämien jeden Herbst. Lizenz: CC BY 4.0, Quellenangabe «Monetina (monetina.ch)», zum Beispiel «Quelle: Beispielbudgets 2027, monetina.ch (CC BY 4.0)». Rechenhilfe, keine Finanz-, Steuer- oder Versicherungsberatung. Kontakt: hallo@monetina.ch.
