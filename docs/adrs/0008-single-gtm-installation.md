# ADR 0008: En samlad installation via Google Tag Manager

## Status

Accepterad för fk338.

## Kontext och beslut

Webbplatsen ska använda GTM-containern `GTM-KB8XRDDL` och Google Ads-id
`AW-18598872567`. Medlemmens ursprungliga underlag laddade `gtm.js` men
initierade kön med `gtag('js', new Date())`. Det blandade två installationssätt
och saknade GTM:s start-händelse.

`index.html` innehåller därför en standardbootstrap för GTM i `head`. Den
behåller en befintlig `window.dataLayer`, köar `gtm.start` med `event: 'gtm.js'`
och infogar därefter en asynkron laddare för `GTM-KB8XRDDL`. Vites befintliga
statiska sidgenerering bevarar samma bootstrap på startsidan, alla deklarerade
undersidor och `404.html`. Ingen separat `gtag.js`-installation, extra
sidvisningshändelse eller konverteringshändelse läggs till i React.

Google Ads ska konfigureras genom denna container, så att samma destination
inte får parallella installationer. Kodinstallationen innebär inte att Ads
är konfigurerat eller att Google tar emot data.

## Återstående containerkonfiguration

Containeråtkomst och innehållet i publicerad GTM-version har inte kunnat
fastställas i denna leverans. Ingen containerändring har gjorts.

1. Öppna `GTM-KB8XRDDL` med behörig åtkomst. Granska befintliga Google-taggar,
   destinationer, utlösare och samtyckesinställningar, inklusive om
   `AW-18598872567` redan hanteras. Kontrollera även andra installationer på
   den publicerade webbplatsen innan någon ytterligare tagg aktiveras.
2. Återanvänd befintlig Google-tagg för destinationen om den redan finns.
   Annars konfigurera en Google-tagg med tagg-id `AW-18598872567` i containern
   för webbplatsens sidor. Använd containerns avsedda initieringsutlösare och
   befintliga samtyckeskrav. Ändringar av samtyckesbeteendet kräver separat
   underlag; denna kodleverans inför ingen sådan ändring.
3. Kontrollera i GTM Preview/Tag Assistant att rätt container laddas en gång
   och att avsedd Google-tagg aktiveras enligt inställningarna utan dubblering.
   Publicera sedan den granskade containerversionen genom ordinarie flöde.
4. Verifiera den publicerade webbplatsen och Google Ads-destinationens faktiska
   mottagning separat. Dokumentera observerad version och resultat. Lägg inte
   till konverteringsetiketter eller konverteringshändelser utan nytt underlag.

## Leveransstatus och verifieringsgräns

- Kodinstallation: bootstrap och regressionsskydd ingår i denna källleverans.
- Publicering: driftsättning av webbplatsen och publicerad GTM-version är inte
  observerade eller utförda i detta arbete.
- Google Ads: återstående containerkonfiguration enligt ovan; installation av
  Ads-destinationen är inte verifierad.
- Googles mottagning: inte observerad. Inga påståenden om fungerande mätning
  eller mottagna konverteringar görs.

Ordinarie native quality bygger och kontrollerar statiska dokument. Ett test
kör den verkliga inline-bootstrapen i minnet och observerar start-kön vid
laddarinfogning, både med tom och befintlig dataLayer. Extern laddning ersätts
med en infogningsmottagare; testerna skickar ingen trafik till Google.
Artefaktkontrollen kräver en enda bootstrap i head, rätt container-id, ingen
parallell Google-taggladdare och oförändrad bootstrap i undersidor och 404.
Detta bevisar kodens installationskontrakt, inte publicering eller mottagning.

## Konsekvenser

Arkitekturen förblir statisk React/TypeScript/Vite. Framtida spårningsändringar
ska börja med granskning av containern och denna enda installationsväg.
Om nya destinationer, konverteringar eller samtyckeskrav tillkommer behöver
beslutet och beteendeproven uppdateras innan de införs.
