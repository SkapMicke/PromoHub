# SDM PromoStudio v1.1.0

## Starta på Windows
Packa upp ZIP-filen. Du kan öppna index.html direkt som tidigare. För full funktionalitet med bildsynk och bildserver rekommenderas Node.js 20 eller senare.

Öppna terminalen i mappen och kör:
```bash
npm start
```
Öppna http://localhost:3000 i webbläsaren.

## Lokal AI-bildgenerering
PromoStudio använder Stable Diffusion XL (SDXL) på datorn. Generering kräver ingen moln-API-nyckel och bilder skickas inte till en extern AI-tjänst. Modellen laddas ner en gång (cirka 7 GB) och bildskaparen skickar promptar till den lokala processen.

### Installera på Windows
Kräver Python 3.13, en NVIDIA-grafikkortsdrivrutin med CUDA-stöd och ungefär 8–12 GB ledigt diskutrymme. Kör en gång:
```powershell
powershell.exe -NoProfile -ExecutionPolicy Bypass -File .\setup-local-image-ai.ps1
```
Installationen lägger Python-miljön och SDXL-modellen i `%LOCALAPPDATA%\SDM-PromoStudio\image-ai`, inte i projektmappen. När installationen är klar startar du om `npm start`; PromoStudio startar den lokala modellen automatiskt. Första bildgenereringen kan ta en stund när SDXL laddas upp i minnet. Ett referensfoto är valfritt och bearbetas bara lokalt. När modellen hittar ansikten i referensfotot återställs de från originalbilden efter redigeringen.

På datorer utan fungerande lokal AI-installation visas ett felmeddelande i stället för en falsk mallbaserad AI-bild. Vercel-hosting kan inte använda den lokala datorns GPU; bildgenerering med SDXL är tillgänglig när appen körs lokalt på Windows.

Loggor kan byggas i appen och exporteras som SVG eller transparent PNG. Tryck-PDF kan exporteras i A4 eller A3. Fler sociala format finns i formatväljaren.

## Publicera på Vercel
Lägg hela projektmappens innehåll (inklusive `api/`, `lib/`, `package.json` och alla frontendfiler) i ditt GitHub-repo. Vercel identifierar projektet via `vercel.json`; välj Framework Preset "Other", ingen build command och projektroten som root. Gittriggar automatiska deploymenter.

Galleri- och bildproxyfunktionerna fungerar utan konfiguration. För molnbaserad AI-bildgenerering lägger du till dessa environment variables i Vercel:

- `SDM_AI_GENERATE_URL`: HTTPS-slutpunkt som accepterar `POST` med JSON-fälten `prompt`, `theme`, `width`, `height` och `image`, och returnerar `{ "image": "data:image/png;base64,..." }`.
- `SDM_AI_API_KEY`: valfri bearer-token för slutpunkten.

Utifrån den lokala SDXL-instansen finns det ingen direkt GPU-åtkomst på Vercel. Utan `SDM_AI_GENERATE_URL` använder AI-funktionen lokalservicen på `127.0.0.1:8188` och kan därför inte generera bilder i molndeploymenten.

## Nyheter i 1.1
- Simons bilder: 24 album och 1 051 bildreferenser från den offentliga portfolion på https://www.simonsdansmedia.com/portfolio, kontrollerat 28 december 2026.
- Välj ett album, förhandsvisa en bild och använd den som bakgrund eller separat bildlager. Bara referenser sparas i indexet; bilderna hämtas från hemsidan när de används. Försök att använda 1600 px-versionen före eventuell 480 px-fallback.
- Avancerad bakgrundsredigering: zoom, direkt förflyttning med musen, X/Y-position, rotation, spegling, bildpassning, ljus, kontrast, mättnad, nyans, sepia, svartvitt, oskärpa, opacitet, färgöverlägg och vinjett.
- Alla gamla funktioner finns kvar: mallar, lager, bandprofil, projektsparning och export.
- Skapa-menyn innehåller en snabbguide för dansband/country, fler temamallar, en egen loggabyggare, lokal SDXL-bildgenerering och A4/A3-tryck-PDF.

## Uppdatering av bildindex
Appen försöker läsa den offentliga datafilen för galleriet via /api/simon-gallery när bildpanelen öppnas. Uppdateringsknappen gör ett nytt försök. Funktionen tolkar enbart data, inte körbar kod, och kompletterar det verifierade indexet med identifierade nya album/bilder. Om formatet ändras eller källan inte är tillgänglig visas det inbyggda indexet istället. Den kompletta livekopplingen har inte kunnat verifieras mot datafilens faktiska innehåll; ett officiellt JSON-API från hemsidan skulle ge säkrare synk och möjlighet att avlägsna borttagna bilder.

API:t /api/simon-image är en begränsad vidarebefordran enbart av galleriets offentliga 480/1600 px-bilder på simonsdansmedia.com, för användning där direkt bildhämtning från webbläsaren inte fungerar.

## Test
```bash
npm test
```

Projekt och bandprofil sparas fortfarande i webbläsaren. Exportera projektfiler regelbundet.
