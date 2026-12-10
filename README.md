# Travel and Umrah (toolvanta-tripkit.netlify.app)

Travel and Umrah is a travel planning site for people travelling from Pakistan, with a strong focus on Umrah and Hajj pilgrims: cost estimates, packing lists, itineraries, visa and stay rules, baggage, budgets and trips inside Pakistan. It reads like a calm travel magazine with working tools inside it, and every rule, fine and fare is shown with its official source and a "last checked" date. This README is the build prompt: an AI agent handed only this file must be able to build the site to a high standard.

## 1. Project at a glance

| Item | Value |
|---|---|
| Folder | `.` (repo root) |
| Live URL | https://toolvanta-tripkit.netlify.app |
| Category | F. Everyday, Student & Urdu |
| Sister projects | Everyday Calculators (toolvanta-dailycalc.netlify.app), Student Tools (toolvanta-studentkit.netlify.app), Urdu Tools (urdukit.netlify.app) |
| Local dev port | 4194 (`npm run dev`, http://localhost:4194) |
| Tools ready | 0 of 18 finished, 18 coming soon (the live site shows a coming-soon page) |
| Audience 1: Umrah and Hajj pilgrims | Families from Pakistan, often with elderly parents, planning a first Umrah or a Hajj under the government or private scheme: what it will cost in total, what to pack, how to split days between Makkah and Madinah. Many read Urdu first and plan on a phone with a travel agent's quote in hand. |
| Audience 2: overseas workers and visitors | Pakistanis going to the UAE, Saudi Arabia, the UK or Schengen countries for work, visits or study, who need document checklists, the Schengen 90/180 count, the overstay rules and baggage limits before they book. |
| Audience 3: domestic travellers | Families and friends planning a trip to Hunza, Skardu or Swat, comparing train fares between Karachi and Lahore, or working out motorway tolls and fuel for Lahore to Islamabad. |
| Audience 4: budget-minded groups | Groups sharing hotel rooms and costs, students on a first trip abroad, and anyone who wants a cash-per-day plan and a SIM choice before landing. |
| One-line promise | Plan the whole trip from Pakistan, Umrah included, with numbers you can trust because every rule shows where it came from. |

## 2. Prompt for the AI agent

You are building Travel and Umrah, a static Next.js site at toolvanta-tripkit.netlify.app with 18 travel tools for people travelling from Pakistan: Hajj and Umrah cost, packing and itinerary tools; visa, Schengen, overstay and insurance-day tools; baggage and flight-time tools; budgets, currency, hotel splits and SIM plans; and Pakistan Railways, motorway and northern-areas planners. None is built yet. Build all 18, give the site its own magazine identity, ship it in eleven languages and make every page rank.

Your users are planning something important and often costly, and many are anxious. A son in Rawalpindi planning his parents' first Umrah. A driver in Dubai who must not overstay. A student flying to Germany who must count Schengen days. A family of six going to Skardu by road. They need clear answers, printable lists and honest limits. Many read Urdu first and use a phone.

The standard to beat is travel agent leaflets, forum threads, copied WhatsApp forwards and generic global travel sites. Forwards repeat old fines and visa rules; global sites ignore Pakistani passports, PKR budgets, Umrah logistics and domestic routes. Beat them with clear tools, Urdu and English side by side where it helps, printable output, and a visible source and date on every rule.

Hard constraints:

- Browser only. No server, no uploads, no database, no paid API, no live price or visa API. Data that changes (visa rules, fines, fares, tolls, baggage, Hajj package prices, SIM plans) lives in dated data files inside the repo, each entry with `source`, `sourceType` and `lastChecked`.
- Next.js App Router with `output: "export"` on Netlify; content at build time; tools as client islands.
- English at the root plus 10 locales (es, pt, fr, de, ru, ar, ur, hi, id, zh), with RTL for `ar` and `ur`; `ur` and `ar` come first.
- The identity in section 5: Marcellus headings, Commissioner body, ocean blue #0369A1 with desert sand, the `magazine` layout.
- SEO from sections 7 and 8; quality from section 9.
- Every visa rule, fine, fare, toll, baggage allowance and fee is "to verify before launch" against the official source named for it. Never invent a number. If a figure cannot be verified, the tool asks the user to type it and links to the official source.
- Never present a result as legal or immigration advice. Show the rule, the source and the date, and tell the user to confirm with the authority or airline.

Order of work:

1. Identity, tokens, fonts, set `site.theme.accent` to `#0369A1` (it is `#7beae5` today), the magazine home and the boarding-pass result component.
2. Shared `lib/` modules: date ranges (inclusive day counts, time zones), money in minor units, the dated rules loader.
3. Tools in the build order at the end of section 3, verifying each data file first.
4. `ur` and `ar`, then the other locales.
5. SEO, guides, blog, legal pages, Lighthouse and bundle checks.

## 3. Tools and features

| Tool | Route | Status | Priority |
|---|---|---|---|
| Hajj/Umrah cost estimator | `/` (home) | Coming soon | P1 |
| Umrah packing checklist | `/umrah-packing-checklist/` | Coming soon | P1 |
| Visa requirement checker (Pakistani passport) | `/visa-requirement-checker-pakistani-passport/` | Coming soon | P2 |
| Travel document checklist | `/travel-document-checklist/` | Coming soon | P2 |
| Airline baggage allowance lookup | `/airline-baggage-allowance-lookup/` | Coming soon | P2 |
| Flight time and timezone calculator | `/flight-time-and-timezone-calculator/` | Coming soon | P1 |
| Trip budget planner | `/trip-budget-planner/` | Coming soon | P2 |
| Packing list generator | `/packing-list-generator/` | Coming soon | P2 |
| Umrah itinerary planner | `/umrah-itinerary-planner/` | Coming soon | P1 |
| Pakistan Railways fare estimator | `/pakistan-railways-fare-estimator/` | Coming soon | P3 |
| Motorway toll and distance calculator | `/motorway-toll-and-distance-calculator/` | Coming soon | P2 |
| UAE overstay fine calculator | `/uae-overstay-fine-calculator/` | Coming soon | P2 |
| Hotel night split calculator | `/hotel-night-split-calculator/` | Coming soon | P1 |
| SIM/data plan comparison | `/sim-data-plan-comparison/` | Coming soon | P3 |
| Northern areas trip planner | `/northern-areas-trip-planner/` | Coming soon | P2 |
| Schengen 90/180 calculator | `/schengen-90-180-calculator/` | Coming soon | P1 |
| Travel insurance days calculator | `/travel-insurance-days-calculator/` | Coming soon | P1 |
| Currency cash per day planner | `/currency-cash-per-day-planner/` | Coming soon | P2 |

All rules data lives in `lib/data/*.ts`, one file per topic, typed, with `lastChecked` dates displayed on the page ("Rule last checked: 12 January 2027. Confirm with the source before you travel.").

### Hajj/Umrah cost estimator (`/`, coming soon)

**Default flow.** Opens on Umrah for 2 adults, 15 nights (7 Makkah, 8 Madinah), from Lahore, with every cost line empty except clearly labelled example placeholders, and a running total that fills as the user types figures from their agent's quote. One switch changes Umrah to Hajj.

**Inputs and controls.**
- Trip type: Umrah or Hajj (Government scheme or Private scheme).
- Travellers: adults, children (2 to 11), infants (under 2), each 0 to 20.
- Departure city: Karachi, Lahore, Islamabad, Peshawar, Multan, Quetta, Faisalabad, Sialkot, other.
- Nights: Makkah and Madinah separately (0 to 45 each).
- Package or itemised mode. Package: package price per person in PKR, room sharing (double, triple, quad, sharing). Itemised: air fare, visa and insurance fees, hotel per night per room in SAR for each city, transport (bus, private car, train between Makkah and Madinah), ziyarat tours, meals per day, qurbani (Hajj), laundry, gifts and shopping, mobile data, local transport in Pakistan.
- Exchange rate: SAR to PKR typed by the user (with the date), never fetched.
- Contingency: 0 to 20%, default 10%.

**Outputs.** Total per family and per person in PKR, breakdown by category (table and a bar chart, LTR, with a table fallback), SAR amounts converted at the typed rate, "cash to carry" versus "paid before travel", and a comparison column for two agent quotes side by side. Print as an A4 sheet, CSV, share link (amounts only on request).

**Advanced options.** Compare two quotes line by line and highlight missing items ("Quote B does not include ziyarat"); savings plan: months until departure and amount to save per month.

**Validation and edge cases.** Nights of 0 in a city are allowed (Makkah only trips); infants excluded from hotel cost when the user says so; negative amounts rejected; a missing exchange rate blocks SAR lines with a clear message; very large totals formatted with lakh and crore grouping in PKR.

**Presets and examples.** Example quotes are clearly fictional placeholders ("Example quote A") with no real agent names and no figures presented as market prices. Government Hajj scheme amounts, if shown, come only from the Ministry of Religious Affairs Hajj Policy for that year, to verify before launch and every season. Saudi visa and fee amounts come only from official Saudi government channels (for example the Ministry of Hajj and Umrah or the Nusuk platform), to verify before launch.

**Formula or method.** Sum of itemised lines in minor units; SAR lines x typed rate; contingency on the subtotal. Tested with worked examples.

**Privacy note.** Figures stay on the device; the plan is saved under `tripkit:umrah-cost:plan` with "Clear saved data".

### Umrah packing checklist (`/umrah-packing-checklist/`, coming soon)

**Default flow.** A ready checklist for a man and a woman travelling for 14 days in the current season, grouped by bag (hand carry, checked bag, ihram bag, documents pouch), with tick boxes and a print button.

**Inputs and controls.** Travellers (men, women, children, elderly, wheelchair user), trip length (3 to 45 days), season (summer or winter, selected by month), extra needs (medicines, CPAP, baby items, diabetic supplies), and "already packed" ticks.

**Outputs.** Checklist with quantities scaled by days and travellers, a "do not pack" list with reasons, printable A4 in English, Urdu or both side by side, and a share link to the list template (not the ticks).

**Advanced options.** Add custom items; split items between family members' bags; weight estimate per bag against a typed allowance.

**Validation and edge cases.** Ihram items appear only for men; items for women in ihram follow general guidance phrased neutrally; medicines line reminds the user to carry prescriptions; rules on liquids, power banks and Zamzam in luggage are shown as "check your airline" with a link, because they differ by airline and change.

**Presets and examples.** First Umrah with parents in summer; Ramadan Umrah; winter family Umrah with an infant.

**Formula or method.** Item list data with per-day and per-person quantity rules; religious guidance on ihram reviewed by a qualified person before launch, with no rulings given by the tool.

**Privacy note.** Ticks and custom items saved under `tripkit:umrah-packing:list`.

### Visa requirement checker (Pakistani passport) (`/visa-requirement-checker-pakistani-passport/`, coming soon)

**Default flow.** A destination search box with a reference list of countries and filter chips (Visa required, eVisa, Visa on arrival, Visa free, Not yet verified). Picking a country opens a detail panel with the requirement type, maximum stay, official source link and last-checked date.

**Inputs and controls.** Destination (search by name in any locale); purpose (tourism, visit family, business, transit, study, work); other valid visas or residence permits held (for example a valid US, UK or Schengen visa, or GCC residence), because some countries grant access based on them.

**Outputs.** Requirement type, stated maximum stay, conditions, official links (embassy, eVisa portal), "last checked", and a "Get a document checklist" link.

**Advanced options.** Compare up to 4 destinations; transit check for a two-leg journey.

**Validation and edge cases.** Countries not yet verified show "not yet verified, check the official source" and nothing else; rules depending on other visas are shown as conditions, never as a guaranteed yes; the page states that airlines and border officers make the final decision.

**Presets and examples.** Popular destinations for Pakistani travellers (Saudi Arabia, UAE, Turkey, Malaysia, Thailand, Azerbaijan, UK, Schengen area) listed first.

**Formula or method.** Data only. Each country entry is taken from that country's official government immigration or foreign affairs website, or its embassy in Pakistan, to verify before launch and re-checked at least every 3 months; entries older than that are flagged on the page. No third-party visa list is copied.

**Privacy note.** Nothing is saved except the last destination under `tripkit:visa:last`.

### Travel document checklist (`/travel-document-checklist/`, coming soon)

**Default flow.** Pick a destination and purpose (preselected: UAE visit) and get a document checklist grouped by before you apply, at the airport in Pakistan, and on arrival.

**Inputs and controls.** Destination; purpose; traveller type (adult, minor travelling with one parent, minor alone, employee, student, retiree); passport expiry date (to check the remaining validity rule); travelling with medicines; carrying currency above a threshold (threshold from official source).

**Outputs.** Checklist with tick boxes, notes per item with the source, a passport validity check against the destination's stated rule, print and PDF via the browser.

**Advanced options.** Family mode (one checklist per traveller); custom items.

**Validation and edge cases.** Passport expiring before the rule threshold shows a clear warning; minors' consent letters and outbound requirements in Pakistan shown only from the FIA or relevant official source, to verify before launch; currency carrying limits from the State Bank of Pakistan's published rules, to verify before launch.

**Presets and examples.** UAE visit visa, Saudi Umrah, UK visitor, Schengen visitor, Malaysia tourist.

**Formula or method.** Rule data per destination with sources; date maths for passport validity.

**Privacy note.** Passport expiry date is used on the device only; saved only with "Remember" under `tripkit:docs:checklist`.

### Airline baggage allowance lookup (`/airline-baggage-allowance-lookup/`, coming soon)

**Default flow.** Pick an airline and route type (preselected: an airline flying Lahore to Jeddah, economy) and see checked and cabin allowance as listed on the airline's page, with the source and date, plus a weight helper.

**Inputs and controls.** Airline (carriers serving Pakistan, added only after their baggage pages are checked); route (Pakistan to Gulf, Pakistan to Europe, Pakistan to North America, domestic); cabin; fare type or brand where the airline publishes it; passengers including infants; bag weights typed by the user.

**Outputs.** Allowance per passenger (pieces or weight concept), cabin bag size and weight, infant allowance, Zamzam carriage note if the airline publishes one, and a check of the user's bag weights against it with the difference in kg.

**Advanced options.** Family pooling note (only if the airline states pooling rules); compare two airlines.

**Validation and edge cases.** Allowances vary by fare brand, date of booking and status; the tool shows "your ticket's allowance is printed on your e-ticket, and that is what applies". Unknown combinations show "check with the airline" rather than a guess.

**Presets and examples.** Common Hajj and Umrah routes, Gulf worker routes, student routes to the UK.

**Formula or method.** Data only, from each airline's official baggage page or conditions of carriage, to verify before launch and re-checked monthly; kg and lb conversion with the exact factor 0.45359237.

**Privacy note.** Nothing saved except last airline under `tripkit:baggage:last`.

### Flight time and timezone calculator (`/flight-time-and-timezone-calculator/`, coming soon)

**Default flow.** Opens with Lahore (Asia/Karachi) departure at 03:40, flight duration 4 h 20 m, arrival in Jeddah (Asia/Riyadh), showing local arrival time, day change and time difference.

**Inputs and controls.** Departure city or time zone (searchable, with Pakistani airports first); departure date and local time; either flight duration or arrival local time (solve for the other); layovers (up to 3, each with city, arrival and departure local times).

**Outputs.** Arrival local time and date, "+1 day" marker, time difference between home and destination, total journey time, time in the air versus on the ground, a timeline strip, and "what time is it at home when you land". Copy and .ics for the flight.

**Advanced options.** Jet lag helper: hours shifted and direction (general guidance only); prayer time note links to an official or established timetable source rather than computing rulings.

**Validation and edge cases.** Daylight saving changes for Europe and North America handled by the browser's time-zone data; arrival before departure in local time explained; layovers that overlap rejected.

**Presets and examples.** Karachi to Dubai, Islamabad to London via Doha, Lahore to Toronto, Peshawar to Riyadh.

**Formula or method.** Instants in UTC with `Intl.DateTimeFormat` and IANA zones; durations in minutes; tested across DST boundaries.

**Privacy note.** Last trip under `tripkit:flight:last`.

### Trip budget planner (`/trip-budget-planner/`, coming soon)

**Default flow.** A 7-day trip for 2 people with category rows (stay, food, local transport, activities, shopping, SIM, misc), each with per-day or per-trip amounts, and a total in the destination currency and PKR at a typed rate.

**Inputs and controls.** Trip length (1 to 90 days); travellers; home currency (PKR default) and destination currency; exchange rate typed with date; category rows per day or per trip; buffer 0 to 25%.

**Outputs.** Total, per person, per day; category breakdown table and bar chart; daily spend target; print, CSV, share link.

**Advanced options.** Several cities with different daily costs; track actual spending per day against the plan.

**Validation and edge cases.** Zero travellers impossible; no rate means only one currency is shown; minor units for each currency from `Intl` (for example 0 decimals for JPY).

**Presets and examples.** Istanbul 6 days, Baku 5 days, Kuala Lumpur 7 days, Hunza 8 days in PKR only. Figures are left empty or marked as examples; no claimed average prices.

**Formula or method.** Sum of rows in minor units, conversion at the typed rate.

**Privacy note.** Saved under `tripkit:budget:plan`.

### Packing list generator (`/packing-list-generator/`, coming soon)

**Default flow.** Pick a trip type (preselected: city break, 5 days, warm) and get a categorised packing list with quantities.

**Inputs and controls.** Trip type (city, beach, mountains and northern areas, business, family visit, Umrah links to its own checklist); days; climate (hot, mild, cold, snow) or month and destination; travellers and ages; laundry available; carry-on only toggle.

**Outputs.** List by category (clothes, toiletries, electronics, documents, health, kids), quantities, a carry-on liquid note to check with the airline, print in one or two columns, share template.

**Advanced options.** Save personal templates; split by traveller.

**Validation and edge cases.** Long trips cap clothing quantities when laundry is on; snow trips add layers; carry-on only reduces quantities and warns about liquids.

**Presets and examples.** Skardu in October, Dubai in July, London in December, a wedding trip to Karachi.

**Formula or method.** Item rules data with per-day and per-person quantities, tested.

**Privacy note.** Templates under `tripkit:packing:templates`.

### Umrah itinerary planner (`/umrah-itinerary-planner/`, coming soon)

**Default flow.** Enter arrival and departure flights (preset: arrive Jeddah, 14 nights) and get a day-by-day plan: arrival and Umrah day, Makkah days, transfer to Madinah, Madinah days, departure, with rest days for elderly travellers.

**Inputs and controls.** Arrival airport (Jeddah or Madinah) and date and time; departure airport and date and time; nights in Makkah and Madinah (or auto split); transfer mode (bus, car, train); travellers including elderly or wheelchair users; ziyarat days on or off; Ramadan toggle.

**Outputs.** Day cards with date, Hijri date (computed with the same Umm al-Qura method as dailycalc), city, plan notes, check-in and check-out days, and a printable A4 itinerary in English and Urdu; .ics export.

**Advanced options.** Add custom activities; extra Umrah from a miqat noted as a choice, with no rulings; group mode with room assignments.

**Validation and edge cases.** Late-night arrivals push the first Umrah to a rest-first option for elderly travellers; flights arriving into Madinah reverse the order; permit requirements for visiting certain places (for example through the Nusuk app) shown only as "check the Nusuk app for current permits", to verify before launch.

**Presets and examples.** 10-day Umrah from Karachi, 21-day Ramadan Umrah, 7-day Madinah-first trip.

**Formula or method.** Date sequencing with check-in and check-out at hotel times (user editable, default 16:00 and 12:00); religious content reviewed by a qualified person; no rulings.

**Privacy note.** Saved under `tripkit:umrah-itinerary:plan`.

### Pakistan Railways fare estimator (`/pakistan-railways-fare-estimator/`, coming soon)

**Default flow.** Pick from and to stations (preselected Karachi Cantt to Lahore Junction), class and passengers, and see the fare from the dated fare table, or "fare not in our table, type it from the booking app" when missing.

**Inputs and controls.** From and to stations (searchable in English and Urdu); train (where fares differ by train); class (economy, AC standard, AC business, AC sleeper, parlour where the train has it); passengers (adults, children, senior citizens, students where concessions exist).

**Outputs.** Fare per person and total, travel time from the timetable where available, concession lines, and a "last checked" date; print.

**Advanced options.** Compare classes side by side; round trip total.

**Validation and edge cases.** Same station rejected; classes not offered on a train disabled; concession rules shown only when sourced; fares that change often prompt the user to confirm in the official booking app.

**Presets and examples.** Karachi to Lahore, Lahore to Rawalpindi, Karachi to Peshawar, Multan to Quetta.

**Formula or method.** Data only, from Pakistan Railways' official fare and timetable publications or its official booking channel, to verify before launch and after each fare revision. No fare is estimated by distance unless Pakistan Railways publishes a per-km basis.

**Privacy note.** Last route under `tripkit:railways:last`.

### Motorway toll and distance calculator (`/motorway-toll-and-distance-calculator/`, coming soon)

**Default flow.** Lahore (Ravi toll plaza) to Islamabad on M-2 by car is preselected; the page shows distance, toll from the dated table, fuel used at a typed fuel economy and price, and drive time at a typed average speed.

**Inputs and controls.** Motorway (M-1, M-2, M-3, M-4, M-5, M-9 and others as verified); entry and exit interchange; vehicle class (car, van, bus, truck by axles as published); M-Tag or cash where the rate differs; fuel economy (km/L or L/100km); fuel price per litre typed by the user; average speed.

**Outputs.** Distance, toll, fuel litres and cost, drive time, total trip cost, per person split, and a route strip of interchanges; print.

**Advanced options.** Multi-motorway routes (for example Lahore to Peshawar via M-2 and M-1); round trip.

**Validation and edge cases.** Same interchange rejected; vehicle classes without a published rate show "not published"; speed above the posted limit shows a note that limits are set by the authority and must be obeyed.

**Presets and examples.** Lahore to Islamabad, Islamabad to Peshawar, Multan to Sukkur, Karachi to Hyderabad.

**Formula or method.** Toll rates and interchange distances from the National Highway Authority's published toll notifications and route data (and M-Tag information from the official operator), to verify before launch and after each revision. Fuel = distance / economy; cost = litres x typed price.

**Privacy note.** Last route under `tripkit:motorway:last`.

### UAE overstay fine calculator (`/uae-overstay-fine-calculator/`, coming soon)

**Default flow.** Enter the visa or permit expiry date and today's date (preselected), choose the visa type, and see days overstayed and the fine computed from the dated rule table, or "rate not verified, check the official source" if the table is empty.

**Inputs and controls.** Visa type (visit visa, tourist visa, residence visa, other categories as published); emirate where the authority differs (ICP for most emirates, GDRFA for Dubai); expiry date; exit or calculation date; grace period, if the official rule gives one.

**Outputs.** Days overstayed (with the counting rule shown), fine per day and total from the table, any fixed fees listed separately, source link and last-checked date, and a plain line: "Confirm the exact amount with ICP or GDRFA before you pay or exit."

**Advanced options.** Family members with different expiry dates in one table.

**Validation and edge cases.** Exit date before expiry means no overstay; grace periods applied only if published; amnesty periods shown only from an official announcement and with its end date; rule changes create a new dated version, and the tool uses the version in force on the calculation date.

**Presets and examples.** Visit visa expired 12 days ago; residence visa cancelled with a grace period.

**Formula or method.** Days = calculation date - expiry date (- grace) per the stated counting rule; fine = days x daily rate + fixed fees. All rates, fees and counting rules are taken from the UAE Federal Authority for Identity, Citizenship, Customs and Port Security (ICP) or GDRFA Dubai official channels, to verify before launch and re-checked monthly. No rate is shipped from memory or forwards.

**Privacy note.** Dates stay on the device; nothing saved unless "Remember" is on (`tripkit:uae-overstay:last`).

### Hotel night split calculator (`/hotel-night-split-calculator/`, coming soon)

**Default flow.** Three friends, two rooms, four nights with one friend leaving a night early: the page shows who owes what, already filled as an example.

**Inputs and controls.** Rooms with nightly rates (or a total bill); nights list; people with check-in and check-out nights; room assignment per night; extras (breakfast, taxes, parking) split per person, per room or per night; currency; who paid.

**Outputs.** Cost per person, per night breakdown table, settle-up list ("Hamza pays Bilal 6,450"), copy, print, share link.

**Advanced options.** Unequal shares (a couple counts as one share or two); children counted at a fraction the user sets.

**Validation and edge cases.** Nights with nobody in a room still cost money and are split as the user chooses; rounding in minor units with the leftover assigned and stated; mismatched totals flagged.

**Presets and examples.** Murree weekend for 6 in 2 rooms; Makkah hotel for a family of 5 with one parent arriving later; Istanbul trip for 3.

**Formula or method.** Per-night cost allocated to occupants by share weight, summed per person; settle-up by minimising transfers; tested.

**Privacy note.** Names stay on the device; saved under `tripkit:hotel-split:trip`.

### SIM/data plan comparison (`/sim-data-plan-comparison/`, coming soon)

**Default flow.** Pick a destination (preselected Saudi Arabia) and trip length; see a table of plans from the dated data file (Pakistani roaming bundles and local SIMs at the destination) with cost per GB and per day, or an empty table inviting the user to add plans they found.

**Inputs and controls.** Destination; days; data needed (GB per day slider with examples: maps and messaging, video calls); calls needed; eSIM capable phone toggle.

**Outputs.** Plans that cover the need, sorted by total cost; cost per GB; validity warnings ("plan lasts 7 days, trip is 14"); source and last-checked date per plan.

**Advanced options.** Add your own plans; compare roaming versus local SIM versus eSIM.

**Validation and edge cases.** Plans past their last-checked date by more than 30 days are greyed with "check the operator's site"; currency conversion at a typed rate; registration requirements for local SIMs shown only from official sources.

**Presets and examples.** Umrah 14 days, Dubai visit 30 days, UK student first week.

**Formula or method.** Data only, from the operators' official websites (Pakistani operators' roaming pages and destination operators' prepaid pages), to verify before launch and re-checked monthly; comparison maths tested.

**Privacy note.** Custom plans under `tripkit:sim:custom`.

### Northern areas trip planner (`/northern-areas-trip-planner/`, coming soon)

**Default flow.** Islamabad to Hunza and Skardu in 8 days by car is preselected, showing a route with overnight stops, driving hours per day, and rest days, as an editable plan.

**Inputs and controls.** Start city; destinations (Naran, Kaghan, Babusar, Gilgit, Hunza, Skardu, Swat, Kalam, Fairy Meadows trailhead, Neelum and others); days; vehicle (car, 4x4, coaster, public transport); maximum driving hours per day (4 to 10); travelling month; group size.

**Outputs.** Day-by-day plan with distances and approximate drive times from the dated route table, overnight stops, a packing link with the right climate, cost estimate using the budget tool, print, share.

**Advanced options.** Altitude note per stop (from published sources) with general acclimatisation guidance; flight option to Gilgit or Skardu as a variant.

**Validation and edge cases.** Seasonal closures (for example passes closed in winter) shown only from official announcements by NHA or the relevant provincial or GB authority, to verify before launch and per season; landslide and weather warnings link to the official sources (NDMA, PMD) instead of guessing; drive time is shown as a range, not a promise.

**Presets and examples.** 5-day Naran and Babusar, 8-day Hunza and Skardu, 4-day Swat and Kalam.

**Formula or method.** Route distances from published road data, to verify before launch; time = distance / typed or default average speed per road type, shown as a range.

**Privacy note.** Plan under `tripkit:north:plan`.

### Schengen 90/180 calculator (`/schengen-90-180-calculator/`, coming soon)

**Default flow.** Two past trips and one planned trip are loaded as an example; the page shows days used in the 180-day window, days remaining on the planned entry date, and the last day you can stay.

**Inputs and controls.** Trips as rows of entry and exit dates (both days count); a control date (planned entry or today); visa validity dates and the number of days granted on the visa (from the visa sticker).

**Outputs.** Days used in any rolling 180-day window ending on each day of the planned stay, maximum stay from the planned entry date, the date when days free up, a timeline chart (LTR) with a table fallback, and a warning if the visa's own duration or validity is shorter than the 90/180 result.

**Advanced options.** Import and export trips as CSV; per-trip notes.

**Validation and edge cases.** Overlapping trips merged with a notice; exit before entry rejected; trips far in the past ignored but kept; single-day trips count as 1 day; long-stay national visas and residence permits excluded with an explanation.

**Presets and examples.** Student summer visit, family visit to Germany with two entries, business trips to France and Italy.

**Formula or method.** For each day d of the planned stay, count days present in the window [d - 179, d] inclusive; stay must not exceed 90. The rule is defined in the Schengen Borders Code (Regulation (EU) 2016/399, Article 6) as published by the European Union, to verify the current text before launch; results are tested against the European Commission's official short-stay calculator with the same inputs.

**Privacy note.** Travel dates stay on the device; saved under `tripkit:schengen:trips` with "Clear".

### Travel insurance days calculator (`/travel-insurance-days-calculator/`, coming soon)

**Default flow.** Enter departure and return dates; see the number of days to insure (inclusive), with optional buffer days, and the policy start and end dates to ask for.

**Inputs and controls.** Departure date and time zone; return date and time zone; buffer days before and after (0 to 7, default 0); purpose (Schengen visa, Umrah, general); multi-trip toggle.

**Outputs.** Days to cover, policy start and end dates, a note on minimum coverage requirements for the selected purpose with the source, and a copyable line for the insurer.

**Advanced options.** Date of arrival in a later time zone (for example landing after midnight) to avoid a one-day gap.

**Validation and edge cases.** Return before departure rejected; overnight flights crossing midnight add a day if needed; Schengen visa insurance requirements (such as minimum coverage amount and validity across all Schengen states) shown only from the EU Visa Code and embassy guidance, to verify before launch; Saudi visa insurance shown only from official Saudi sources, to verify before launch.

**Presets and examples.** 21-day Schengen visit; 14-day Umrah; 6-month UK visit.

**Formula or method.** Inclusive day count between local dates of departure and return plus buffers; tested across time zones.

**Privacy note.** Dates under `tripkit:insurance:last`.

### Currency cash per day planner (`/currency-cash-per-day-planner/`, coming soon)

**Default flow.** 14 days in Saudi Arabia, a daily cash need of 150 SAR typed as an example, a SAR to PKR rate typed by the user with its date, and a plan showing how much SAR to carry, in which notes, and how much to keep in reserve.

**Inputs and controls.** Destination currency; days; daily cash need; days with no spending (travel days); reserve percent (0 to 30); exchange rate and date typed by the user; card share (percent paid by card).

**Outputs.** Total cash in destination currency and PKR; suggested note mix from the currency's denominations (from the issuing central bank); per-day envelope plan; a reminder of declaration thresholds with the source.

**Advanced options.** Two currencies (for example SAR and AED for a stopover); track spending per day.

**Validation and edge cases.** Declaration and carrying limits when leaving Pakistan shown only from the State Bank of Pakistan or Pakistan Customs official notices, and entry limits only from the destination's customs authority, to verify before launch; no live rates; rate older than 7 days shows a reminder.

**Presets and examples.** Umrah 14 days in SAR, Dubai 10 days in AED, Istanbul 6 days in TRY.

**Formula or method.** cash = (days - no-spend days) x daily need x (1 - card share) x (1 + reserve); note mix by a greedy split over published denominations; tested.

**Privacy note.** Plan under `tripkit:cash:plan`.

### Build order

1. Schengen 90/180 calculator: high demand, rule is stable and testable, no fares.
2. Travel insurance days calculator: simple date maths, pairs with Schengen.
3. Flight time and timezone calculator: high demand, no data to verify.
4. Hotel night split calculator: no data, useful for every trip.
5. Umrah packing checklist and Umrah itinerary planner: core audience; needs a religious content review.
6. Hajj/Umrah cost estimator (home): core audience; ship with user-typed figures, add government scheme figures when verified.
7. Trip budget planner, currency cash per day planner, packing list generator.
8. Motorway toll and distance, UAE overstay fine, travel document checklist (data verification heavy).
9. Visa requirement checker, airline baggage lookup, SIM plans, Pakistan Railways fares, northern areas planner (largest data upkeep).

## 4. UI and UX

**Home page (magazine).** A content-led front page:

1. Masthead with the logo and a featured guide ("Your first Umrah from Pakistan: a planning guide") as a large story card with an original illustration in the brand style.
2. The Hajj/Umrah cost estimator embedded below the featured story once ready.
3. Tool sections as magazine departments, each with a heading, a one-line standfirst and 2 to 4 tool cards:
   - Hajj and Umrah: cost estimator, Umrah packing checklist, Umrah itinerary planner.
   - Visas and stay rules: visa requirement checker, Schengen 90/180, UAE overstay fine, travel insurance days.
   - Flights: airline baggage lookup, flight time and timezone.
   - Packing and documents: packing list generator, travel document checklist.
   - Money on the road: trip budget, currency cash per day, hotel night split, SIM/data plans.
   - Travel in Pakistan: Pakistan Railways fares, motorway toll and distance, northern areas trip planner.
4. "Rules last checked" box listing each data file and its date.
5. Latest guides and blog posts, FAQ, sponsor list.

**Tool page anatomy (stacked inside the magazine frame).**
1. Department label (for example "Visas and stay rules"), H1, a standfirst of two sentences stating the result.
2. Input card, with the example preloaded.
3. Result "boarding pass": the main answer on the left part of the pass, details on the stub, separated by the perforation (section 5).
4. Source box: rule source, official link, last checked date, "confirm before you travel" line.
5. Sponsor list: right rail at 1024 px and up; on mobile below the result and source box, above "How to use".
6. How to use, explainer, FAQ, related tools, and a "Read the guide" link to the matching article.

**States.**
- Empty state: every tool opens with a realistic example; "Start my own" clears it, then each empty field says what to enter ("Enter the expiry date shown on your visa").
- Loading: data files load on demand per tool with a reserved-height skeleton; large CSV imports (Schengen trips) parse in a Web Worker with progress.
- Errors in plain words with the fix: "Your return date is before your departure date. Swap them?" with a Swap button.
- Unverified data state: "We have not verified this yet. Check the official source:" plus the link, never a blank or a guess.
- Success with a next action: from the Schengen result, "Work out insurance days"; from the itinerary, "Build your packing list"; from the cost estimate, "Plan cash per day".

**Mobile at 360 px.** Single column; the boarding pass stacks with the stub below a horizontal perforation; date inputs use native pickers; tables scroll inside their container with a sticky first column; checklists use 44 px tap rows; print buttons stay reachable in the result card.

**Keyboard and screen readers (WCAG 2.2 AA).** Every control labelled; date ranges announced in words ("12 days used, 78 remaining"); checklists are real checkboxes in fieldsets with legends; charts have table equivalents; focus ring 3 px in `--tk-accent-2`; the perforation and plane motifs are decorative (`aria-hidden`).

**Autosave and reset.** Plans autosave per tool under `tripkit:<tool>:*`; each tool has "Clear saved data". A banner on shared devices is not needed, but the privacy line under each tool says what is saved.

**Undo.** Deleting a trip row, a traveller, a checklist item or a plan shows a 6-second Undo.

**Sharable URLs.** Schengen trips, budgets, hotel splits and itineraries can be shared as links on request; passport dates and names are never placed in URLs automatically.

**Print.** Checklists (one or two columns, English, Urdu or both), itineraries (A4 with Hijri dates), cost estimates, hotel split settle-up and Schengen timeline print cleanly without navigation or sponsors, with the source and date of every rule.

**Performance budget.** Under 150 KB gzip JS per tool route, LCP under 2.5 s on 4G, CLS under 0.1, INP under 200 ms. Featured illustrations are SVG or AVIF with fixed dimensions; data files are split per tool.

## 5. Visual identity

**Theme name: "Blue Hour Over Sand".** Ocean blue #0369A1 with desert sand, like a departure board at dawn over a desert airport: calm, trustworthy and a little editorial. The registry tone is "Ocean blue with desert sand".

**Fonts (exactly 2 families).**
- Marcellus: headings, department labels and the masthead. Weight 400 (the only weight). Its carved, classical letterforms give the magazine feel.
- Commissioner: body, labels, tables and inputs. Weights 400 and 600, with `tabular-nums` for dates, times and money.

```ts
import { Marcellus, Commissioner } from "next/font/google";

const heading = Marcellus({
  subsets: ["latin", "latin-ext"],
  weight: "400",
  variable: "--font-display",
  display: "swap",
});
const body = Commissioner({
  subsets: ["latin", "latin-ext", "cyrillic", "cyrillic-ext"],
  weight: ["400", "600"],
  variable: "--font-body",
  display: "swap",
});
```

Subsets checked in font-data.json: Marcellus has latin and latin-ext only; Commissioner has cyrillic, cyrillic-ext, greek, latin, latin-ext and vietnamese. Russian headings fall back to Commissioner.

**Colour tokens.**

| Token | Light | Dark | Use |
|---|---|---|---|
| `--tk-brand` | #0369A1 | #0369A1 | Buttons, masthead rule, boarding pass header (fills) |
| `--tk-brand-ink` | #FFFFFF | #FFFFFF | Text on brand fills |
| `--tk-accent-2` | #9A5B1E | #E3B979 | Dune: links, focus ring, department labels |
| `--tk-bg` | #FBF5EA | #0D1B26 | Sand page / night sky |
| `--tk-surface` | #FFFFFF | #142735 | Cards, boarding pass |
| `--tk-ink` | #1B2733 | #F1ECE2 | Body text |
| `--tk-muted` | #5A6470 | #AEB8C0 | Secondary text |
| `--tk-border` | #E6D8BF | #2A3F50 | Rules, perforation |
| `--tk-success` | #17703F | #6FD19A | Within limits |
| `--tk-warning` | #8F5600 | #F1C15A | Close to limit, data getting old |
| `--tk-danger` | #B42318 | #FF8C82 | Over limit, error |

Measured with `node scripts/contrast.mjs`:

| Pair | Light | Dark |
|---|---|---|
| ink on bg | 13.98:1 | 14.84:1 |
| muted on bg | 5.54:1 | 8.67:1 |
| accent-2 on bg | 4.98:1 | 9.55:1 |
| accent-2 on surface | 5.40:1 | 8.37:1 |
| brand-ink on brand | 5.93:1 | 5.93:1 |
| success on bg | 5.65:1 | 9.37:1 |
| warning on bg | 5.53:1 | 10.41:1 |
| danger on bg | 6.06:1 | 7.76:1 |

Ocean blue on sand measures 5.47:1, so it can also be used for headings in light mode. On the dark background it measures 2.94:1, so in dark mode it stays a fill colour with white text, and links use `--tk-accent-2`. Set `site.theme.accent` to `#0369A1`.

**Layout: `magazine`.**
- Header: centred masthead with the logo mark and "Travel and Umrah" in Marcellus, a thin brand-blue rule under it, department links in a row below (wrapping into a menu button on mobile), and the language switcher at the inline end of the masthead showing the current language name.
- Home: featured story card, embedded cost estimator, departments with tool cards, rules box, guides, as in section 4. Tool pages: a single stacked column of 720 px inside the magazine frame, with the sponsor rail at 1024 px and up.
- Cards: 12 px radius, 1 px border, no shadow; story cards with a sand inner border inset 6 px like a printed page. Icons: line icons with 1.75 px stroke and square ends, in a travel-poster style, drawn in-house.
- Signature detail: the boarding pass. Every main result is a card split into a main part and a stub by a vertical perforation (a dotted line with half-circle notches cut at the top and bottom edges). The stub holds the key figure in Marcellus (for example "78 days left"). On mobile, the perforation turns horizontal.
- Motion: on a new result, the stub slides 8 px from the inline end over 200 ms; department cards lift 2 px on hover; the logo's paper plane does not animate. Under `prefers-reduced-motion: reduce`, results appear without movement.

**How this differs from its sisters.** Everyday Calculators (dailycalc) is a warm coral `stacked` site with Baloo 2 and no editorial content; Student Tools (studentkit) is a sky blue `wizard` with handwritten Patrick Hand and notebook panels; Urdu Tools (urdukit) is a deep green, RTL-first `reference` library with Amiri and Nastaliq. Travel and Umrah is the only editorial, magazine-led site in the category, in ocean blue and sand with a classical Marcellus masthead and boarding-pass results.

**Logo prompt.**

> A flat vector logo mark: a small folded paper plane in ocean blue #0369A1 flying in a circular path around a slim crescent moon in desert sand #E3B979, the plane's dotted flight trail (three short dashes) curving around the crescent. Simple geometric shapes, 2 px equivalent stroke at 64 px for the trail, solid fills for the plane and crescent, no gradients, no text, no letters, no Kaaba or other sacred building. Transparent background, readable at 16 px.

Negative prompt: text, letters, Kaaba, mosque, flags, globe, suitcase, realistic aircraft, gradients, 3D, glossy, photorealistic, stars, clouds, busy background, thin hairlines.

Variants:
- Favicon: plane and crescent only, trail removed, on a sand #FBF5EA rounded square.
- Horizontal lockup: mark plus "Travel and Umrah" in Marcellus, ink #1B2733, mark height 48 px, 12 px gap.
- Dark mode: plane in #F1ECE2, crescent in #E3B979, on #0D1B26.

Deliverables in `public/brand/`: `mark.svg`, `lockup.svg`, `lockup-dark.svg`, `favicon.ico`, `apple-touch-icon.png` (180), `og-default.png` (1200 x 630); `icon.png` (512) and `apple-icon.png` in `app/`.

## 6. Languages

English at the root. Ten locales with prefixes: `es` Spanish, `pt` Portuguese, `fr` French, `de` German, `ru` Russian, `ar` Arabic, `ur` Urdu, `hi` Hindi, `id` Indonesian, `zh` Chinese (Simplified).

**Routing.** `app/[locale]/...` with `generateStaticParams`; English slugs everywhere (`/ur/umrah-packing-checklist/`); no automatic redirects; a dismissible suggestion bar stored in `tripkit:locale`.

**Messages.** Typed JSON per locale in `messages/<locale>.json`; missing keys fall back to English and fail CI; a page is published in a locale only when complete. Rule data stays in one language-neutral data file with translated labels, so a rule change is made once.

**Formatting.** `Intl.NumberFormat` for money (PKR, SAR, AED, EUR, GBP, TRY and others with correct minor units) and `Intl.DateTimeFormat` for dates and times with the IANA zone shown. `ar` offers Arabic-Indic or Latin digits as a user setting. `ur` uses lakh and crore grouping for PKR totals in the cost estimator, budget and cash planner. `hi` uses `en-IN` lakh grouping. Hijri dates in the itinerary use the locale's Islamic calendar formatting where supported.

**RTL for `ar` and `ur`.** `dir="rtl"`, logical properties, mirrored arrows and the boarding-pass stub moves to the inline end automatically; the perforation notches follow. Flight times, dates, timelines, number inputs and the Schengen chart stay LTR inside `<bdi>`.

**Fonts per script.**
- Arabic: Noto Naskh Arabic for headings and body.
- Urdu: Noto Nastaliq Urdu for headings and short labels with extra line height (2.0 or more); Noto Naskh Arabic for checklists, tables and long text so printed lists stay compact.
- Hindi: Noto Sans Devanagari for body and headings (Marcellus has no Devanagari).
- Chinese: system stack, no web font.
- Russian: headings fall back to Commissioner.

**Localised content beyond words.**

| Tool | What changes |
|---|---|
| Hajj/Umrah cost estimator | PKR default with lakh grouping in `ur`; `id` and `hi` users get their own currency as home currency, with Pakistan-specific scheme fields hidden |
| Umrah packing checklist and itinerary | Bilingual print (local language plus Arabic phrases) in `ur`, `ar`, `id`; religious notes reviewed per language |
| Visa requirement checker | Built for Pakistani passports; other locales say so clearly in the intro and link the generic document checklist |
| Travel document checklist | Departure-country rules (FIA, SBP) only for Pakistan; other locales show destination rules only |
| Pakistan Railways, motorway, northern areas | Pakistan only; translated pages explain they are for travel inside Pakistan |
| UAE overstay fine | Same rules for all; `ar` uses official Arabic terms from ICP and GDRFA |
| Schengen 90/180 and insurance days | Same rule; examples localised (Brazilian, Indonesian, Indian travellers) |
| Baggage, SIM plans | Airlines and operators relevant to each locale's departure country added only when verified |
| Currency cash planner | Home currency from locale; declaration rules only where sourced |

**Rollout order.**

| Order | Locale | Reason |
|---|---|---|
| 1 | `ur` | Core audience of pilgrims and travellers from Pakistan |
| 2 | `ar` | Destination language for Umrah and Gulf travel; official terms |
| 3 | `id` | One of the largest Umrah audiences |
| 4 | `hi` | Large audience for Gulf travel and Schengen planning |
| 5 | `fr` | Francophone pilgrims and Schengen travellers |
| 6 | `es` | Schengen and budget tools |
| 7 | `pt` | Brazilian travellers to Europe |
| 8 | `de` | Inbound Schengen interest and German-speaking pilgrims |
| 9 | `ru` | Central Asian pilgrims and travellers |
| 10 | `zh` | Smallest fit for Pakistan-specific tools; last |

**SEO per locale.** Native titles, descriptions, H1s, intros and FAQs (Urdu pages use phrases like "عمرہ کا خرچہ" and "عمرہ پیکنگ لسٹ"); hreflang for all 11 plus `x-default`; locale sitemaps; Pakistan-only tools in non-Pakistani locales are published only if they are genuinely useful there, otherwise left English and Urdu only, with hreflang reflecting what exists.

## 7. Technical SEO

- **Rendering.** Static export. Guides, H1, standfirst, steps, rules explanation with source and date, FAQ and related links render at build time; tools are client islands. With JavaScript off, each rule page still shows the rule table and its source.
- **URLs.** `trailingSlash: true`, lowercase, one canonical per page per locale; shared state links canonicalise to the clean URL.
- **Robots and sitemap.** `robots.txt` allows all and points to the sitemap; `sitemap.xml` lists ready tools, guides and site pages with hreflang alternates and real `lastModified` dates (a rule data update bumps the page date). Coming-soon tools stay `noindex` and out of the sitemap; until one tool is ready, the coming-soon page is served.
- **Metadata.** Open Graph and Twitter large cards; per-tool OG images with the tool name in Marcellus on a sand background with the boarding-pass shape and a sample result ("78 Schengen days left").
- **JSON-LD.** Home: `WebSite`, `Organization` with founder Person, `ItemList`. Tools: `WebApplication` with `applicationCategory: "TravelApplication"`, `operatingSystem: "Any"`, `offers` price 0; `BreadcrumbList`; `FAQPage` only where the FAQ is visible; `HowTo` where the steps are shown (packing checklist, itinerary). Guides: `Article` with author Person and dates.
- **Error pages.** Custom 404 with a tool search across all 18 tools and the six departments.
- **Performance.** `display: "swap"`; preload only Marcellus; images in AVIF or WebP with width and height; data files, chart code and the CSV worker load on demand; no third-party maps (route strips are SVG drawn from data).
- **Headers.** `netlify.toml`: immutable cache for hashed assets and fonts, short HTML cache so rule updates show quickly; CSP for a static site with GA4, `frame-ancestors 'none'`, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy` (geolocation off; the site never needs location).
- **Internal links.** Every tool links to 3 to 6 related tools across departments (Schengen to insurance days, itinerary to packing), its department on home, its guide, and sister sites through the catalog (dailycalc Hijri converter and days between dates, urdukit for Arabic name spellings, studentkit IELTS for students going abroad).
- **Monitoring.** Search Console and Bing verification files; Lighthouse CI 95+ in all categories; link checker in CI including outbound official source links (a broken official link fails the build and prompts re-verification); a CI check that warns when any rule entry's `lastChecked` is older than its allowed age (1 month for fines, baggage and SIM plans, 3 months for visas, each fare revision for railways and tolls).

## 8. On-page SEO

Lengths counted in characters, shown in brackets.

### Hajj/Umrah cost estimator (`/`)
- Intent: what will Umrah or Hajj cost from Pakistan. Keywords: umrah cost from pakistan, umrah package cost calculator, hajj cost estimate, umrah expenses breakdown, عمرہ کا خرچہ.
- Title: "Umrah and Hajj Cost Estimator from Pakistan" (43)
- Description: "Add up your Umrah or Hajj cost from Pakistan: package or itemised, hotels in SAR, transport, food and gifts, with a PKR total per person. Free and private." (155)
- H1: Umrah and Hajj Cost Estimator. Intro: "Enter your agent's quote or each cost item to see the full trip cost in PKR per person and per family."
- How to use: choose Umrah or Hajj; add travellers and nights; enter costs and the SAR rate; compare quotes.
- FAQ: What costs do Umrah packages usually leave out? How do I compare two agent quotes? Where do government Hajj figures come from? Why must I type the exchange rate?
- Related: Umrah packing checklist, Umrah itinerary planner, currency cash per day.

### Umrah packing checklist (`/umrah-packing-checklist/`)
- Intent: what to pack for Umrah. Keywords: umrah packing list, umrah checklist pdf, what to take for umrah, ihram packing list, عمرہ پیکنگ لسٹ.
- Title: "Umrah Packing Checklist You Can Print" (37)
- Description: "A printable Umrah packing checklist for men, women, children and elderly travellers, scaled to your trip length and season, in English and Urdu. Free." (150)
- H1: Umrah Packing Checklist. Intro: "Tell us who is travelling and for how long, and get a checklist by bag that you can tick and print."
- How to use: add travellers; set days and season; tick items; print in English or Urdu.
- FAQ: What should men pack for ihram? Can I carry Zamzam in my luggage? What medicines should I take? What should not go in hand carry?
- Related: packing list generator, Umrah itinerary, airline baggage.

### Visa requirement checker (Pakistani passport) (`/visa-requirement-checker-pakistani-passport/`)
- Intent: does a Pakistani passport need a visa for X. Keywords: visa free countries for pakistani passport, pakistani passport visa on arrival, evisa for pakistanis, visa requirements pakistan passport.
- Title: "Visa Checker for Pakistani Passport Holders" (43)
- Description: "Check whether Pakistani passport holders need a visa, an eVisa or a visa on arrival for a country, with the official source and the date it was checked. Free." (158)
- H1: Visa Requirements for Pakistani Passport. Intro: "Pick a country to see the visa type for Pakistani passports, the stay allowed and the official link to confirm."
- How to use: search a country; choose purpose; add visas you hold; open the official link.
- FAQ: Which countries give Pakistanis visa on arrival? Does a valid UK or US visa help? How often is this checked? Who makes the final decision?
- Related: travel document checklist, travel insurance days, flight time.

### Travel document checklist (`/travel-document-checklist/`)
- Intent: documents needed to travel. Keywords: travel documents checklist, documents required for travel from pakistan, uae visit visa documents, passport validity for travel.
- Title: "Travel Document Checklist by Country" (36)
- Description: "Get a checklist of documents to apply, fly out of Pakistan and enter your destination, with a passport validity check and a source for every item. Free." (152)
- H1: Travel Document Checklist. Intro: "Choose where you are going and why, and get a printable list of the documents to carry."
- How to use: pick destination and purpose; enter passport expiry; tick items; print.
- FAQ: How much passport validity do I need? What do children travelling with one parent need? How much cash can I carry out of Pakistan? Do I need my CNIC at the airport?
- Related: visa checker, packing list, currency cash per day.

### Airline baggage allowance lookup (`/airline-baggage-allowance-lookup/`)
- Intent: baggage limit for my flight. Keywords: baggage allowance pia, baggage allowance to saudi arabia, emirates baggage allowance economy, hand carry weight limit, zamzam baggage rule.
- Title: "Airline Baggage Allowance Lookup by Route" (41)
- Description: "Look up checked and cabin baggage allowances by airline, route and cabin, with the airline's own page linked and a check of your bag weights. Free, private." (156)
- H1: Airline Baggage Allowance Lookup. Intro: "Pick your airline, route and cabin to see the listed allowance and check your bags against it."
- How to use: choose airline; choose route and cabin; enter bag weights; read the result.
- FAQ: Why does my ticket show a different allowance? Can families pool baggage? How much Zamzam can I carry? What is the cabin bag size?
- Related: packing list, Umrah packing, flight time.

### Flight time and timezone calculator (`/flight-time-and-timezone-calculator/`)
- Intent: what time will I land. Keywords: flight arrival time calculator, time zone converter flight, pakistan to dubai time difference, flight duration calculator.
- Title: "Flight Arrival Time and Time Zone Calculator" (44)
- Description: "Find your local arrival time from departure time and flight length, with layovers, day changes and the time at home when you land. Free and private." (148)
- H1: Flight Time and Time Zone Calculator. Intro: "Enter departure, duration and cities to see when you land in local time."
- How to use: pick departure city and time; enter duration or arrival; add layovers; read the timeline.
- FAQ: Why do I land before I took off? How do layovers change total time? Does it handle daylight saving? What time is it in Pakistan when I land?
- Related: travel insurance days, itinerary planner, dailycalc hours and minutes (sister).

### Trip budget planner (`/trip-budget-planner/`)
- Intent: plan a trip budget. Keywords: trip budget planner, travel budget calculator, daily travel budget, holiday cost calculator.
- Title: "Trip Budget Planner with Daily Spend" (36)
- Description: "Plan your trip budget by category and day, in PKR and your destination's currency at a rate you enter, with a daily spending target. Free, nothing uploaded." (156)
- H1: Trip Budget Planner. Intro: "Add your trip length and costs to see the total, the cost per person and a daily target."
- How to use: set days and travellers; enter rate; add costs; track spending.
- FAQ: How much buffer should I add? Can I plan several cities? Why is there no live exchange rate? Can I track what I spend?
- Related: currency cash per day, hotel split, SIM plans.

### Packing list generator (`/packing-list-generator/`)
- Intent: packing list for a trip type. Keywords: packing list generator, travel packing list, packing list for northern areas, winter trip packing list.
- Title: "Packing List Generator by Trip and Weather" (42)
- Description: "Make a packing list for your trip type, days and weather, with quantities for each traveller and a printable layout. Save your own templates. Free, private." (156)
- H1: Packing List Generator. Intro: "Pick the trip type, days and weather to get a list with quantities you can print."
- How to use: choose trip type; set days and weather; add travellers; print.
- FAQ: What should I pack for Skardu in October? How do I pack carry-on only? Can I save my list? Can I split it by person?
- Related: Umrah packing, northern areas planner, baggage lookup.

### Umrah itinerary planner (`/umrah-itinerary-planner/`)
- Intent: day-by-day Umrah plan. Keywords: umrah itinerary, umrah day by day plan, makkah madinah days split, umrah plan for elderly parents.
- Title: "Umrah Itinerary Planner: Day by Day Plan" (40)
- Description: "Build a day-by-day Umrah plan from your flights, with Makkah and Madinah days, transfers, rest days and Hijri dates. Print it in English and Urdu. Free." (152)
- H1: Umrah Itinerary Planner. Intro: "Enter your flights and nights in each city to get a day-by-day plan you can print."
- How to use: enter arrival and departure; split nights; add travellers; print the plan.
- FAQ: How many days in Makkah and Madinah? What if we land in Madinah first? How do I plan for elderly parents? Do I need a permit to visit the Rawdah?
- Related: Umrah cost, Umrah packing, flight time.

### Pakistan Railways fare estimator (`/pakistan-railways-fare-estimator/`)
- Intent: train fare between cities. Keywords: pakistan railways fare, karachi to lahore train fare, train ticket price pakistan, green line fare, business class train fare.
- Title: "Pakistan Railways Fare Estimator by Class" (41)
- Description: "Check Pakistan Railways fares by route, train and class from the latest published table, with the date it was checked and a reminder to confirm. Free." (150)
- H1: Pakistan Railways Fare Estimator. Intro: "Pick stations, train and class to see the published fare for your group."
- How to use: choose stations; pick train and class; add passengers; compare classes.
- FAQ: Which class is best for night trains? Are there student or senior discounts? Why is my fare different in the app? How often are fares updated?
- Related: motorway toll, trip budget, northern areas planner.

### Motorway toll and distance calculator (`/motorway-toll-and-distance-calculator/`)
- Intent: motorway toll and trip cost. Keywords: motorway toll tax, m2 toll lahore to islamabad, motorway toll calculator, m tag rates, lahore to islamabad distance.
- Title: "Motorway Toll and Distance Calculator Pakistan" (46)
- Description: "Work out motorway toll, distance, fuel cost and drive time between interchanges in Pakistan by vehicle class, from the published toll table. Free, private." (155)
- H1: Motorway Toll and Distance Calculator. Intro: "Choose the motorway, entry and exit and your vehicle to see the toll, fuel and total trip cost."
- How to use: pick motorway; choose interchanges; pick vehicle; enter fuel price.
- FAQ: Is M-Tag cheaper than cash? How is toll charged for vans? What is the speed limit? How much fuel for Lahore to Islamabad?
- Related: northern areas planner, railways fares, trip budget.

### UAE overstay fine calculator (`/uae-overstay-fine-calculator/`)
- Intent: UAE overstay fine amount. Keywords: uae overstay fine, dubai visit visa overstay fine, overstay fine calculator uae, gdrfa overstay, icp fines.
- Title: "UAE Overstay Fine Calculator by Visa Type" (41)
- Description: "Count days overstayed in the UAE and see the fine from the official rule table for your visa type, with the source and date. Confirm with ICP or GDRFA. Free." (157)
- H1: UAE Overstay Fine Calculator. Intro: "Enter your visa expiry and exit date to see days overstayed and the fine from the published rules."
- How to use: pick visa type; enter expiry; enter exit date; check the source.
- FAQ: Is there a grace period after a visa expires? Is the fine the same in Dubai and Abu Dhabi? How do I pay an overstay fine? Is there an amnesty now?
- Related: travel document checklist, flight time, visa checker.

### Hotel night split calculator (`/hotel-night-split-calculator/`)
- Intent: split hotel costs fairly. Keywords: split hotel cost calculator, hotel bill split, room sharing cost split, split nights between friends.
- Title: "Hotel Night Split Calculator for Groups" (39)
- Description: "Split hotel costs fairly when people stay different nights or share different rooms, then see who owes whom. Works for any currency. Free and private." (150)
- H1: Hotel Night Split Calculator. Intro: "Add rooms, nights and who stayed when, and see a fair split and a settle-up list."
- How to use: add rooms and rates; add people and nights; add extras; settle up.
- FAQ: How do I split when someone leaves early? How are taxes split? Can a couple count as one share? Why does one person pay a little more?
- Related: trip budget, currency cash per day, dailycalc tip calculator (sister).

### SIM/data plan comparison (`/sim-data-plan-comparison/`)
- Intent: cheapest data abroad. Keywords: best sim for umrah, roaming packages pakistan, saudi sim for pilgrims, esim for travel, dubai tourist sim.
- Title: "SIM and Data Plan Comparison for Travel" (39)
- Description: "Compare roaming bundles from Pakistan and local SIM or eSIM plans at your destination by cost per GB and per day, each with a source and check date. Free." (154)
- H1: SIM and Data Plan Comparison. Intro: "Pick a destination and how much data you need to compare plans that cover your trip."
- How to use: choose destination and days; set data need; compare; add your own plans.
- FAQ: Is roaming or a local SIM cheaper? Can I use eSIM on my phone? What do I need to buy a SIM in Saudi Arabia? How old are these prices?
- Related: trip budget, Umrah packing, currency cash per day.

### Northern areas trip planner (`/northern-areas-trip-planner/`)
- Intent: plan a trip to Hunza, Skardu, Naran. Keywords: northern areas trip plan, hunza trip plan, skardu itinerary, naran kaghan trip, islamabad to hunza by road.
- Title: "Northern Areas Trip Planner: Hunza, Skardu, Naran" (49)
- Description: "Plan a road trip to Hunza, Skardu, Naran or Swat with daily driving hours, overnight stops and rest days, plus links to official weather and road alerts. Free." (159)
- H1: Northern Areas Trip Planner. Intro: "Pick your destinations, days and vehicle to get a day-by-day route with stops."
- How to use: choose start and destinations; set days and vehicle; review the plan; print.
- FAQ: How many days for Hunza and Skardu? Is Babusar open in my month? Should I take a 4x4? Where do I check road closures?
- Related: packing list, motorway toll, trip budget.

### Schengen 90/180 calculator (`/schengen-90-180-calculator/`)
- Intent: Schengen days left. Keywords: schengen 90/180 calculator, schengen days calculator, how many days left schengen, 90 days in 180 rule.
- Title: "Schengen 90/180 Calculator: Days Left" (37)
- Description: "Count the days you have used in any 180-day window and how long you can stay on your next Schengen trip, with a timeline and your visa's limits. Free." (150)
- H1: Schengen 90/180 Calculator. Intro: "Enter your past and planned trips to see days used, days left and your last allowed day."
- How to use: add trips; set the planned entry; check the visa's days; read the result.
- FAQ: Do entry and exit days both count? Does the UK or Ireland count? What if my visa allows fewer days? How do I check against the EU calculator?
- Related: travel insurance days, visa checker, document checklist.

### Travel insurance days calculator (`/travel-insurance-days-calculator/`)
- Intent: how many days of insurance to buy. Keywords: travel insurance days calculator, schengen insurance days, insurance start and end date, travel insurance duration.
- Title: "Travel Insurance Days Calculator for Visas" (42)
- Description: "Work out how many days of travel insurance to buy and the exact start and end dates, with buffer days and time zones, plus visa cover notes. Free, private." (155)
- H1: Travel Insurance Days Calculator. Intro: "Enter your travel dates to see how many days to insure and the dates to give the insurer."
- How to use: enter departure and return; add buffer; choose purpose; copy the dates.
- FAQ: Do I count the day I return? What cover does a Schengen visa need? Should I add buffer days? What about night flights?
- Related: Schengen 90/180, flight time, document checklist.

### Currency cash per day planner (`/currency-cash-per-day-planner/`)
- Intent: how much cash to carry. Keywords: how much cash for umrah, how much riyal to take for umrah, travel cash calculator, daily spending money.
- Title: "Currency Cash per Day Planner for Travel" (40)
- Description: "Plan how much cash to carry for your trip, per day and in which notes, with a reserve and the card share, at an exchange rate you enter. Free and private." (154)
- H1: Currency Cash per Day Planner. Intro: "Enter days and daily spending to see how much foreign cash to carry and in what notes."
- How to use: choose currency; set days and daily need; enter rate; read the plan.
- FAQ: How many riyals should I take for 14 days? How much cash can I take out of Pakistan? Should I use a card or cash? Which notes are best?
- Related: trip budget, Umrah cost, SIM plans.

### Site pages
- Home: "Travel and Umrah Planner from Pakistan" (38); "Free travel tools for Umrah, Hajj and trips from Pakistan: costs, packing, itineraries, Schengen days, baggage and budgets, each rule with its source." (150)
- About: "About Travel and Umrah" (22); "Who builds Travel and Umrah, how visa rules, fines and fares are checked against official sources, and why the tools run only in your browser." (142)
- Contact: "Contact Travel and Umrah" (24); "Report an outdated rule, fare or fine with its official source, suggest a route, or ask about sponsoring. Email and profile links, no forms to fill." (148)
- Privacy: "Privacy Policy - Travel and Umrah" (33); "How Travel and Umrah handles your trip data: dates and plans stay in your browser, settings sit in localStorage, and analytics load only with consent." (150)
- Cookies: "Cookie Policy - Travel and Umrah" (32); "The cookies and localStorage keys Travel and Umrah uses for consent and saved trip plans, what each does, how long it lasts and how you can clear it." (149)
- Sponsors: "Sponsor Travel and Umrah" (24); "Place your travel brand beside free planning tools for Umrah pilgrims and travellers from Pakistan. See the five sponsor slots and how to ask for one." (150)

### Blog outlines

1. Slug `first-umrah-with-parents-plan`. Angle: a son in Rawalpindi planning his parents' first Umrah, with a wheelchair for his father and two agent quotes that did not match. Sections: comparing quotes line by line; splitting nights between Makkah and Madinah for elderly travellers; a numbered walk-through with the cost estimator and itinerary planner; packing for medicines and heat; common mistakes (forgetting ziyarat and transport costs, booking a hotel far from the Haram without checking walking distance); FAQ. Links: Umrah cost estimator, Umrah itinerary planner, Umrah packing checklist, sister dailycalc Hijri converter. Verify first: current Saudi visa and Nusuk permit requirements from official Saudi sources, and a religious review of all guidance.
2. Slug `schengen-90-180-rule-worked-example`. Angle: a student in Lahore with a multiple-entry visa who nearly overstayed after a summer visit and a December trip. Sections: what the 90/180 rule says (with the regulation cited); counting entry and exit days; a walk-through with the Schengen calculator; when the visa's own days are fewer; insurance dates for the visa; common mistakes (counting from the visa issue date, forgetting transit days); FAQ. Links: Schengen 90/180, travel insurance days, travel document checklist, sister studentkit IELTS calculator. Verify first: the current text of the Schengen Borders Code article and results matched against the European Commission's official calculator.

## 9. Quality bar: not vibe coded

**Writing.**
- No em or en dashes anywhere, including rule data and guides.
- None of the banned phrases from `docs/PROJECT_RULES.md` ("embark on a journey", "unlock", "seamless", "elevate", "delve", "robust" and the rest); no "wanderlust" travel clichés.
- No fake reviews, traveller counts, "best price guaranteed" lines or agent endorsements.
- Real situations and places: a son in Rawalpindi, a driver in Dubai, a student in Lahore, Karachi Cantt to Lahore Junction, Babusar in October. Every number in an example is produced by the tool or is clearly a typed example.
- Every rule shown has a source name, a link and a "last checked" date in the same box; anything unverified is labelled as such.
- Religious guidance is quoted from cited sources and reviewed; the site gives no rulings.

**Design.**
- No gradient hero, no stock beach or Kaaba photos, no emoji, no lorem ipsum.
- No default component look: boarding-pass results, magazine departments and sand story cards from section 5.
- 8 px spacing scale (8, 16, 24, 32, 48, 64), with editorial headings on a 4 px baseline adjustment.
- Real empty states and a real "not yet verified" state.

**Code.**
- TypeScript strict; rules as typed data with `source`, `sourceType`, `lastChecked` and `validFrom`; logic in pure functions in `lib/` (dates, money, schengen, split, routes).
- Tests with worked examples: Schengen windows across month and year ends, single-day trips, overlapping trips; overstay counts on the expiry day; insurance days across time zones; hotel splits with early leavers and leftover paisa; cash note mixes; toll lookups at both ends of a motorway.
- No dead code; the bundle check passes.

**Accuracy.**
- Each formula has a test and a source comment (Schengen Borders Code, ICP or GDRFA notices, NHA toll notifications, Pakistan Railways fare tables, airline baggage pages, SBP rules, Ministry of Religious Affairs Hajj Policy).
- Data that changes lives in one dated file per topic, shown on the page with its "last checked" date, with CI warnings when it gets old.

## 10. Definition of done

- [ ] All 18 tools built, tested and set `ready: true` with h1, intro, keywords, related and lastModified.
- [ ] Every rule, fine, fare, toll, baggage allowance, fee and plan verified against its official source, dated and shown on the page; unverified items shown as "check the official source", never guessed.
- [ ] Religious content (packing, itinerary, cost guidance) reviewed by a qualified person.
- [ ] `site.theme.accent` set to #0369A1; Marcellus and Commissioner loaded via `next/font`; tokens in `theme.css`; boarding-pass result and magazine home in place.
- [ ] Logo files in `public/brand/` and icons in `app/`.
- [ ] English plus `ur`, `ar`, `id`, `hi`, `fr`, `es`, `pt`, `de`, `ru`, `zh` published with 0 missing keys and native review; RTL checked on `ar` and `ur`.
- [ ] Titles, descriptions, H1s, intros, steps, FAQs and related links for all tools and site pages; JSON-LD validated; hreflang and sitemaps correct; coming-soon pages noindex.
- [ ] Keyboard-only and screen reader pass on every tool and checklist; contrast as measured in section 5.
- [ ] `npm test`, typecheck, build and the bundle check pass; rule-age CI check in place.
- [ ] Lighthouse 95+ in all categories on home and three tool routes.
- [ ] About, contact, privacy, cookie policy, terms, disclaimer (travel and immigration information is not legal advice) and sponsors pages live; sponsor list on every tool page.
- [ ] Two blog posts and the featured Umrah guide published with verified facts.
- [ ] Deployed to https://toolvanta-tripkit.netlify.app and checked by hand on a phone.
