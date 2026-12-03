# Saudi technology founders · 2 December 2026

The [founder directory catalog](../../backend/resources/data/founder-directory-expansion-2026-12-02.json) and [frontend source mirror](../../frontend/src/data/founder-spotlight-expansion-2026-12-02.json) add 16 people from nine companies operating in Saudi Arabia. Country describes the business location. The bilingual entries identify each founder’s role, company website and public sources. Funding is identified by round and date when available.

| Company | People added | Evidence for the founding relationship |
| --- | --- | --- |
| Sadeem | Mustafa Mousa, Ahmad Dehwah, Christian Claudel, Esteban Sánchez-Canepa | [Company, founder interview or institutional profile](https://sadeemwss.com/our-story/) |
| Uvera | Asrar Damdam | [Company, founder interview or institutional profile](https://alj.com/en/our-stories/asrar-damdam/) |
| Terraxy | Himanshu Mishra, Adair Gallo | [Company, founder interview or institutional profile](https://terraxy.com/about/) |
| Polymeron | Rodrigo Jiménez Sandoval, Martin Ibarra | [Company, founder interview or institutional profile](https://www.kaust.edu.sa/en/news/turning-date-waste-into--green--plastic--kaust-startup-polymeron-champions-circular-economy) |
| FalconViz | Mohamed Shalaby | [Company, founder interview or institutional profile](https://falconviz.com/team.html) |
| iyris | Derya Baran, Ryan Lefers | [Company, founder interview or institutional profile](https://www.kaust.edu.sa/en/news/kaust-startup-iyris-poised-to-scale-its-technology-with-latest-16-million-series-a-funding) |
| Wayakit | Luisa Javier, Sandra Medina | [Company, founder interview or institutional profile](https://sa.wayakit.com/about-us1722618835552) |
| Mirai Solar | Michael Salvador | [Company, founder interview or institutional profile](https://miraisolar.com/) |
| SARsatX | Ahmed Alzubairi | [Company, founder interview or institutional profile](https://www.dah.edu.sa/en/research/conferences/Documents/CCTS%202025%20Booklet.pdf#page=20) |

## Additional founders in Saudi Arabia and the UAE

The second batch adds 11 founders at eight companies across financial technology, logistics, enterprise software, healthcare, e-commerce, startup acceleration and recycling. Omniful operates from Saudi Arabia and the UAE. Its single Saudi catalog record references both locations. The Mumzworld addition is co-founder Leena Khalil. Her Mumzworld co-founder Mona Ataya already has a directory profile for Bayt.com.

| Company | People added | Source |
| --- | --- | --- |
| Blossom Accelerator | Emon Shakoor | [Founding role](https://blossom.sa/people/) |
| Edama Organic Solutions | Sabrina Vettori | [Founding role](https://www.kaust.edu.sa/en/news/edama-opens-new-waste-recycling-facility) |
| Mumzworld | Leena Khalil | [Founding role](https://www.wamda.com/wamda-investments/mumzworld) |
| Takalam | Khawla Hammad | [Founding role](https://amchamabudhabi.org/khawla-hammad-bio/) |
| Tameed | Mohamed Alomayyer, Mohamad Alshaikh | [Founding role](https://www.ta3meed.com/en/about) |
| Nqoodlet | Mohamed Milyani, Yara Ghouth | [Founding role](https://nqoodlet.com/en/about/) |
| Aymakan | Abdullah Aladdad | [Founding role](https://www.waed.com/en/newsletter/Wa_ed-Newsletter-Q1-2021.pdf#page=34) |
| Omniful | Mostafa Abolnasr, Alankrit Nishad | [Founding role](https://docs.omniful.ai/partners/omniful-company-profile.pdf#page=22) |

## Identity and release

All 17 company marks are served locally. [Artwork sources and contrast settings](../COMPANY-LOGO-AUDIT-2026-11-12.json) accompany the files.

The existing catalog importer creates researched, unclaimed profiles. Account activation, administrator verification, existing editorial changes and deletion records follow the established directory workflow. The catalog contains no personal email addresses or phone numbers. Company websites and the cited founder sources are public.

The production backend release uses `php artisan wosool:import-founders`. Its counts show new and preserved records. After import, check the exact published founder slugs on the API and browse their Arabic and English cards. The [directory guide](../PUBLIC-FOUNDER-DIRECTORY.md) describes publication controls.

Before import, the public proxy and API each returned HTTP 200 with an empty list for `mustafa-mousa-sadeem`. The live proxy returned unrelated listings for a multi-company query, so that query cannot verify the imported pool. Production database execution and serving revision require separate verification.

### Local checks

- `node --test scripts/content-review.test.mjs` passed 12 tests. The registered catalog contains 476 distinct founders and 257 distinct companies.
- `cd frontend && node --import tsx --test src/lib/founder-spotlight.test.ts` passed 28 tests, including bilingual unclaimed profiles, exact mirrors and uniqueness.
- `cd frontend && npm run type-check` passed.
- The PHP test environment was unavailable locally. The existing importer regression includes the updated source totals and checks repeated imports and editor preservation.
