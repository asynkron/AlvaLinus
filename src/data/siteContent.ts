import type { SiteContent } from "../types/site";

export const siteContent = {
  meeting: {
    title: "Boka möte",
    intro: "Berätta vad du planerar och föreslå en tid. Detta är en mötesförfrågan. Vi återkommer för att bekräfta tiden.",
    delivery: "Webbplatsen skickar inget. Öppna ett e-postutkast eller förbered text att kopiera till webmail. Granska och skicka mejlet själv till {recipient}. Vi kan inte se om mejlet skickas eller kommer fram.",
    closeLabel: "Stäng mötesförfrågan",
    submitLabel: "Öppna e-postutkast",
    prepareLabel: "Förbered mötesförfrågan att kopiera",
    retryLabel: "Försök öppna e-postutkastet igen",
    prepared: "Mötesförfrågan är förberedd, men inget har skickats av webbplatsen. Skicka det själv i ditt e-postprogram eller kopiera texten nedan till webmail.",
    handoffError: "E-postutkastet kunde inte öppnas. Dina uppgifter finns kvar. Försök igen eller kopiera texten nedan till ett nytt mejl.",
    errorSummary: "Kontrollera de markerade fälten innan du förbereder mötesförfrågan.",
    conditionalThanks: "När du själv har skickat mejlet gäller vår hälsning: ”Tack! Vi kontaktar dig inom 24 timmar!” Vi återkommer för att bekräfta önskad tid. Detta är ingen bekräftelse på att mejlet har skickats eller tagits emot.",
    draftLabel: "Mötesförfrågan att kopiera",
    draftHelp: "Markera och kopiera hela texten till ett nytt mejl i exempelvis webmail. Använd mottagaren och ämnet som anges och skicka själv. Du kan också välja att öppna ett e-postutkast.",
    subject: "Mötesförfrågan via webbplatsen",
    fields: {
      name: { label: "Namn", requiredMessage: "Ange ditt namn." },
      email: { label: "E-post", requiredMessage: "Ange din e-postadress.", invalidMessage: "Ange en giltig e-postadress, till exempel namn@foretag.se." },
      phone: { label: "Telefon (valfritt)", requiredMessage: "" },
      date: { label: "Önskat datum", requiredMessage: "Välj önskat datum.", invalidMessage: "Ange ett giltigt datum." },
      time: { label: "Önskad tid", requiredMessage: "Välj önskad tid.", invalidMessage: "Ange en giltig tid." },
      message: { label: "Vad har du tänkt?", requiredMessage: "Berätta vad du har tänkt." },
    },
  },
  inventory: {
    eyebrow: "Tjänsteöversikt",
    heading: "Tydliga vägar för rätt uppdrag",
    helper: "Hitta snabbt till företagets viktigaste information, tjänster och offertkontakt.",
    checkedAt: "2026-06-16T10:05:00Z",
    source: "Current route inventory and owner-approved service structure",
    pageCount: 58,
    routeDecision:
      "Mark, schakt, dränering, grundläggning och tomtplanering – vi hjälper dig hela vägen från första kontakt till färdigt resultat. Använd genvägarna för att hitta rätt tjänst eller begära en offert.",
    primaryRoutes: [
      { label: "Offertberäkning", href: "/offertberakning/" },
      { label: "Hem", href: "/" },
      { label: "Tjänster", href: "/tjanster/" },
      { label: "Om oss", href: "/om-oss/" },
      { label: "Dränering", href: "/dranering/" },
      { label: "Kontakt", href: "/kontakt/" },
    ],
  },
  routes: [
    {
      id: "quote", kind: "quote", label: "Offertberäkning", href: "/offertberakning/",
      heroPhotoAssetPath: "/page-visuals/quote-hero.webp",
      heroPhotoSrcSet:
        "/page-visuals/quote-hero-640.webp 640w, /page-visuals/quote-hero-960.webp 960w, /page-visuals/quote-hero.webp 1672w",
      heroPhotoSizes: "100vw",
      summary: "Välj kalkyl för husdränering eller uppfart och få en preliminär totalsumma att prata vidare om.",
      visual: { assetPath: "/page-visuals/svard-entreprenad-quote.svg", alt: "Måttsatt uppfart", intent: "Visar ytan som ligger till grund för kalkylen." },
    },
    {
      id: "drainage-quote", kind: "quote", label: "Dräneringsberäkning", href: "/draneringsberakning/",
      heroPhotoAssetPath: "/page-visuals/draneringsberakning-hero.webp",
      heroPhotoSrcSet:
        "/page-visuals/dranering-photo-400.webp 400w, /page-visuals/dranering-photo-640.webp 640w, /page-visuals/draneringsberakning-hero.webp 900w",
      heroPhotoSizes: "100vw",
      summary: "Preliminär dräneringskalkyl per löpmeter med direkt totalsumma och e-postförfrågan.",
      visual: {
        assetPath: "/page-visuals/svard-entreprenad-draneringsberakning.svg",
        alt: "Uppmätt dräneringslängd runt husgrund med schakt och rör",
        intent: "Visar löpmeterlängden som ligger till grund för dräneringskalkylen.",
      },
    },
    {
      id: "home",
      kind: "home",
      label: "Hem",
      href: "/",
      summary: "Startsida med översikt över tjänster, arbetsprocess och offertkontakt.",
      heroPhotoAssetPath: "/page-visuals/hero-photo.webp",
      heroPhotoSrcSet:
        "/page-visuals/hero-photo-640.webp 640w, /page-visuals/hero-photo-960.webp 960w, /page-visuals/hero-photo.webp 1600w",
      heroPhotoSizes: "100vw",
      visual: {
        assetPath: "/page-visuals/svard-entreprenad-home.svg",
        alt: "Entreprenadmaskin vid färdigplanerad tomt för Svärd Entreprenads startsida",
        intent: "Etablerar helhetsintrycket för mark- och anläggningsarbeten i Örebro.",
      },
    },
    {
      id: "services",
      kind: "services",
      label: "Tjänster",
      href: "/tjanster/",
      summary: "Samlad sida för de huvudsakliga mark-, bygg- och anläggningstjänsterna.",
      heroPhotoAssetPath: "/page-visuals/services-hero.webp",
      heroPhotoSrcSet:
        "/page-visuals/services-hero-640.webp 640w, /page-visuals/services-hero-960.webp 960w, /page-visuals/services-hero.webp 1672w",
      heroPhotoSizes: "100vw",
      visual: {
        assetPath: "/page-visuals/svard-entreprenad-services.svg",
        alt: "Samlad vy över markarbeten, stensättning och dräneringstjänster",
        intent: "Visar bredden i tjänsteutbudet utan att prioritera en enskild kategori.",
      },
    },
    {
      id: "inhyrning",
      kind: "inquiry",
      label: "Inhyrning",
      href: "/inhyrning/",
      summary: "Förfrågan för företag som söker inhyrd hjälp med F-skattad personal.",
      heroPhotoAssetPath: "/page-visuals/inhyrning-hero.svg",
      visual: {
        assetPath: "/page-visuals/svard-entreprenad-inhyrning.svg",
        alt: "Företagsförfrågan om inhyrd personal med uppdragsbeskrivning och timpris",
        intent: "Kopplar inhyrningssidan till företag som söker F-skattad hjälp med tydliga uppdragsuppgifter.",
      },
    },
    {
      id: "about",
      kind: "about",
      label: "Om oss",
      href: "/om-oss/",
      summary:
        "Läs om Svärd Entreprenads arbetssätt, erfarenhet och ansvar från första spadtag till färdigt resultat.",
      heroPhotoAssetPath: "/page-visuals/svard-entreprenad-about.svg",
      visual: {
        assetPath: "/page-visuals/svard-entreprenad-about.svg",
        alt: "Arbetslag som planerar ett markprojekt vid arbetsplatsen",
        intent: "Stärker berättelsen om ansvar, erfarenhet och tydlig arbetsprocess.",
      },
    },
    {
      id: "stensattning",
      kind: "service",
      sourceId: "stensattning",
      label: "Stensättning",
      href: "/stensattning/",
      summary: "Egen tjänstesida för stensättning, marksten och stenmurar.",
      heroPhotoAssetPath: "/page-visuals/stensattning-photo.webp",
      heroPhotoSrcSet:
        "/page-visuals/stensattning-photo-400.webp 400w, /page-visuals/stensattning-photo-640.webp 640w, /page-visuals/stensattning-photo.webp 900w",
      heroPhotoSizes: "100vw",
      visual: {
        assetPath: "/page-visuals/svard-entreprenad-stensattning.svg",
        alt: "Stenmur längs en trädgård under anläggningsarbete",
        intent: "Lyfter precision, finish och hållbara stenytor för stensättningssidan.",
      },
    },
    {
      id: "markarbete",
      kind: "service",
      sourceId: "markarbete",
      label: "Markarbete",
      href: "/markarbete/",
      summary: "Egen tjänstesida för mark och anläggning.",
      heroPhotoAssetPath: "/page-visuals/markarbete-photo.webp",
      heroPhotoSrcSet:
        "/page-visuals/markarbete-photo-400.webp 400w, /page-visuals/markarbete-photo-640.webp 640w, /page-visuals/markarbete-photo.webp 900w",
      heroPhotoSizes: "100vw",
      visual: {
        assetPath: "/page-visuals/svard-entreprenad-markarbete.svg",
        alt: "Planerad jordyta och stenlagd gång vid markarbete",
        intent: "Förankrar sidan i breda mark- och anläggningsarbeten från grund till yta.",
      },
    },
    {
      id: "gravjobb",
      kind: "service",
      sourceId: "gravjobb",
      label: "Grävjobb",
      href: "/gravjobb/",
      summary: "Egen tjänstesida för maskin- och grävarbeten, inklusive poolgrävning.",
      heroPhotoAssetPath: "/page-visuals/gravjobb-photo.webp",
      heroPhotoSrcSet:
        "/page-visuals/gravjobb-photo-400.webp 400w, /page-visuals/gravjobb-photo-640.webp 640w, /page-visuals/gravjobb-photo.webp 900w",
      heroPhotoSizes: "100vw",
      visual: {
        assetPath: "/page-visuals/svard-entreprenad-gravjobb.svg",
        alt: "Grävmaskin vid pågående markarbete intill en byggnad",
        intent: "Kommunicerar maskinkapacitet och korrekt förarbete för grävsidan.",
      },
    },
    {
      id: "dranering",
      kind: "service",
      sourceId: "dranering",
      label: "Dränering",
      href: "/dranering/",
      summary:
        "Toppsida för dränering med fuktsäkra markarbeten, schakt, återfyllnad och trygg hantering runt husgrund och mur.",
      heroPhotoAssetPath: "/page-visuals/dranering-photo.webp",
      heroPhotoSrcSet:
        "/page-visuals/dranering-photo-400.webp 400w, /page-visuals/dranering-photo-640.webp 640w, /page-visuals/dranering-photo.webp 900w",
      heroPhotoSizes: "100vw",
      visual: {
        assetPath: "/page-visuals/svard-entreprenad-dranering.svg",
        alt: "Dräneringsschakt intill husgrund med rör och återfyllnad",
        intent: "Gör fuktskydd, schakt och trygg grundhantering visuellt tydligt.",
      },
    },
    {
      id: "tradgard",
      kind: "service",
      sourceId: "tradgard",
      label: "Trädgårdsplanering",
      href: "/tradgardsplanering/",
      summary: "Egen tjänstesida för tomt- och trädgårdsplanering.",
      heroPhotoAssetPath: "/page-visuals/tradgard-generated.webp",
      heroPhotoSrcSet:
        "/page-visuals/tradgard-generated-640.webp 640w, /page-visuals/tradgard-generated-960.webp 960w, /page-visuals/tradgard-generated.webp 1568w",
      heroPhotoSizes: "100vw",
      visual: {
        assetPath: "/page-visuals/svard-entreprenad-tradgardsplanering.svg",
        alt: "Planerad trädgård med nivåer, gångar och färdiga utemiljöer",
        intent: "Visar hur tomtplanering binder ihop höjder, planteringar och användbara ytor.",
      },
    },
    {
      id: "contact",
      kind: "contact",
      label: "Kontakt",
      href: "/kontakt/",
      summary: "Egen kontaktsida för offertförfrågningar, platsbesök och nästa steg.",
      heroPhotoAssetPath: "/page-visuals/svard-entreprenad-contact.svg",
      visual: {
        assetPath: "/page-visuals/svard-entreprenad-contact.svg",
        alt: "Anteckningar och offertunderlag inför platsbesök för markprojekt",
        intent: "Sätter kontaktflödet i ett konkret offert- och platsbesökssammanhang.",
      },
    },
  ],
  hero: {
    eyebrow: "Mark & anläggning i Örebro",
    title: "Svärd Entreprenad",
    intro:
      "Välkommen till Svärd Entreprenad\n\nVi erbjuder professionella mark- och anläggningsarbeten för privatpersoner, företag och fastighetsägare. Med fokus på kvalitet, noggrannhet och pålitlighet levererar vi hållbara lösningar inom schaktning, dränering, VA-arbeten, grundläggning och tomtplanering.\n\nDin trygga partner från första spadtag till färdigt resultat.",
    primaryAction: {
      label: "Våra tjänster",
      href: "/tjanster/",
    },
    secondaryAction: {
      label: "Kontakta oss för offert",
      href: "/kontakt/",
    },
    stats: [
      { value: "Kvalitet", label: "noggrant utförda markarbeten" },
      { value: "Trygghet", label: "tydliga överenskommelser och ansvar" },
      { value: "Hållbart", label: "lösningar som håller över tid" },
    ],
  },
  about: {
    title: "Om oss",
    summary:
      "På Svärd Entreprenad brinner vi för att skapa hållbara och välutförda mark- och anläggningsarbeten.",
    body: [
      "På Svärd Entreprenad brinner vi för att skapa hållbara och välutförda mark- och anläggningsarbeten. Med erfarenhet, kompetens och ett stort engagemang hjälper vi privatpersoner, företag och fastighetsägare att genomföra projekt av alla storlekar.",
      "Vi erbjuder tjänster inom markarbeten, schaktning, dränering, VA-arbeten, grundläggning, tomtplanering, stenläggning och övriga anläggningsarbeten. Oavsett om det handlar om att förbereda marken för ett nybygge, anlägga en uppfart eller genomföra större entreprenader arbetar vi alltid med samma mål – att leverera ett resultat som håller över tid.",
      "För oss är kvalitet, noggrannhet och pålitlighet självklara delar av varje uppdrag. Vi tror på god kommunikation, tydliga överenskommelser och ett professionellt bemötande genom hela projektet. Genom att kombinera modern utrustning med gedigen yrkeskunskap kan vi erbjuda effektiva lösningar anpassade efter varje kunds behov.",
      "När du väljer Svärd Entreprenad får du en trygg samarbetspartner som tar ansvar från första spadtag till färdigt resultat.",
    ],
  },
  services: [
    {
      id: "stensattning",
      title: "Stensättning",
      summary:
        "Planerade stenytor, marksten och murar för entréer, gångar och gårdar där finish och bärighet behöver hålla över tid.",
      guidance:
        "Stensättning passar när entréer, gångar eller gårdar ska få stenytor, marksten eller murar med noggrant underarbete, rätt fall och fogar så finish och bärighet håller över tid.",
      photoSrc: "/page-visuals/stensattning-photo.webp",
      photoObjectPosition: "50% 55%",
      href: "/stensattning/",
      tags: ["Marksten Örebro", "Stenmurar", "Finplanering"],
    },
    {
      id: "markarbete",
      title: "Markarbete",
      summary:
        "Bredden i mark och anläggning samlad i ett erbjudande för privatpersoner, företag och kommunala projekt.",
      guidance:
        "Markarbete passar när uppdraget samlar flera delar av mark och anläggning, från schakt och tomtförberedelse till kompletterande anläggningsarbeten för privatpersoner, företag och större projekt.",
      photoSrc: "/page-visuals/markarbete-photo.webp",
      href: "/markarbete/",
      tags: ["Schakt", "Tomt", "Anläggning"],
    },
    {
      id: "gravjobb",
      title: "Grävjobb",
      summary:
        "Maskin- och grävarbeten för husgrunder, avlopp, VA, tomter och poolgrävning där rätt förarbete avgör slutresultatet.",
      guidance:
        "Grävjobb passar när arbetet kräver maskin och schakt, till exempel husgrunder, avlopp och VA, tomter eller poolgrävning, och förarbetet behöver göras rätt direkt på plats.",
      photoSrc: "/page-visuals/gravjobb-photo.webp",
      photoObjectPosition: "50% 55%",
      href: "/gravjobb/",
      tags: ["Grävning", "Husgrund", "Poolgrävning"],
    },
    {
      id: "dranering",
      title: "Dränering",
      summary:
        "Dräneringar och fuktsäkra markarbeten runt hus, murar och tomter med ansvar för hela arbetskedjan.",
      detail:
        "Dräneringssidan är en egen toppnivå för besökare som behöver fuktsäkring runt husgrund, mur eller källarvägg. Innehållet lyfter helheten från bedömning och grävning till återställning.",
      guidance:
        "Dränering passar när fukt hotar husgrund, murar eller tomtytor och hela arbetskedjan från bedömning och grävning till återställning ska tas om hand av samma utförare.",
      photoSrc: "/page-visuals/dranering-photo.webp",
      href: "/dranering/",
      tags: ["Dränering", "Mur", "Fuktskydd"],
      quoteCalculator: {
        href: "/draneringsberakning/",
        eyebrow: "Kostnadsberäkning",
        heading: "Räkna på din dränering",
        description:
          "Ange dräneringens längd i löpmeter och få direkt en preliminär totalsumma.",
        cta: "Öppna dräneringsberäkningen",
      },
    },
    {
      id: "tradgard",
      title: "Trädgårdsplanering",
      summary:
        "Tomt- och trädgårdsplanering som binder ihop höjder, ytor, planteringar och praktisk användning.",
      guidance:
        "Trädgårdsplanering passar när tomten behöver en helhet där höjder, ytor, planteringar och praktisk användning planeras ihop innan markarbetet sätts.",
      photoSrc: "/page-visuals/tradgard-generated.webp",
      href: "/tradgardsplanering/",
      tags: ["Tomtplanering", "Utemiljö", "Finish"],
    },
  ],
  process: [
    {
      title: "Första kontakt",
      summary: "Behov, plats och tidsbild samlas in så rätt kompetens kan kopplas på från start.",
    },
    {
      title: "Genomgång",
      summary: "Projektet gås igenom på plats med förutsättningar, ansvar och offertunderlag.",
    },
    {
      title: "Utförande",
      summary: "Certifierade team genomför mark-, bygg- eller anläggningsarbetet med löpande avstämning.",
    },
    {
      title: "Slutfört arbete",
      summary: "Arbetet lämnas över med fokus på kvalitet, miljö och en nöjd kund.",
    },
  ],
  trust: [
    {
      title: "Allt inom mark & anläggning",
      summary:
        "Husgrunder, stensättning, stenmurar, enskilt avlopp, VA, dräneringar, poolgrävning och relaterade markjobb samlas under samma kompetens.",
    },
    {
      title: "Noggrant utförande",
      summary:
        "Kvalitet, noggrannhet och pålitlighet är självklara delar från första genomgång till färdigt resultat.",
    },
    {
      title: "Mångårig erfarenhet",
      summary:
        "Teamen beskrivs som certifierade och erfarna, med bred kompetens som används för att hålla hög standard i varje uppdrag.",
    },
  ],
  partners: [],
  sectionHeadings: {
    services: {
      eyebrow: "Våra tjänster",
      title: "En pålitlig partner inom mark, bygg och anläggning",
      summary:
        "Svärd Entreprenad hjälper privatpersoner, företag och fastighetsägare med markarbeten, dränering, grundläggning, stenläggning och andra anläggningsuppdrag.",
      readMoreLabel: "Läs mer",
      readMoreAriaPrefix: "Läs mer om",
    },
    process: {
      eyebrow: "Arbetsprocess",
      title: "Från första kontakt till slutfört arbete",
      summary:
        "Varje uppdrag drivs med tydlig dialog, planering på plats och noggrant utförande hela vägen till färdigt resultat.",
    },
    trust: {
      eyebrow: "Varför välja oss",
      title: "Därför väljer kunder oss",
      summary: "Garantier, certifieringar och bred erfarenhet ligger bakom varje uppdrag vi tar oss an.",
    },
    partners: {
      eyebrow: "Samarbetspartner",
      title: "Samarbetspartner",
      summary:
        "Partnerfältet är uppdaterat enligt ägarens önskemål och visar endast aktuell samarbetspartner.",
    },
  },
  contact: {
    title: "Kontakta oss för offert",
    summary: "Skicka en förfrågan om ditt projekt så återkommer Svärd Entreprenad med nästa steg.",
    offertLabel: "Boka ett kostnadsfritt besök eller be om offert",
    form: {
      ariaLabel: "Offertförfrågan via e-post",
      recipientEmail: "linus.svardd@outlook.com",
      subject: "Offertförfrågan från alvalinus.se",
      submitLabel: "Skicka offertförfrågan",
      draft: {
        prepareLabel: "Förbered utkast att kopiera",
        label: "Projektförfrågan att kopiera",
        help: "Markera och kopiera texten till din webbmejl eller ett annat e-postprogram. Granska och skicka mejlet själv. Ändrar du uppgifterna behöver du förbereda utkastet igen.",
        recipientLabel: "Till",
        subjectLabel: "Ämne",
      },
      handoffNote:
        "Här finns inga separata fält för e-post eller telefon. Skriv hur vi kan nå dig i Meddelande eller i mejlet du skickar. I Boka möte anger du E-post (obligatoriskt) och Telefon (valfritt). Din förfrågan öppnas i ditt eget e-postprogram för granskning och utskick. Webbplatsen kan inte bekräfta att meddelandet har levererats. Fungerar inte överlämningen når du oss direkt på",
      nameField: {
        label: "Namn",
        name: "name",
        placeholder: "Ditt namn",
      },
      customerTypeField: {
        label: "Kundtyp",
        name: "customerType",
        options: ["Privatperson", "Företag", "BRF eller fastighetsägare"],
      },
      serviceField: {
        label: "Tjänst",
        name: "service",
        options: ["Stensättning", "Markarbete", "Grävjobb", "Dränering", "Trädgårdsplanering", "Annat"],
      },
      messageField: {
        label: "Meddelande",
        name: "message",
        placeholder: "Beskriv projektet, platsen och önskad tid.",
        rows: 5,
      },
    },
    items: [
      { label: "E-post", value: "linus.svardd@outlook.com", href: "mailto:linus.svardd@outlook.com" },
      { label: "Telefon", value: "070-214 67 83", href: "tel:+46702146783" },
    ],
  },
  quote: {
    shared: {
      vatLegend: "Moms",
      vatInclusiveLabel: "Inkl. moms",
      vatExclusiveLabel: "Exkl. moms",
      individualQuoteHeading: "Kontakta oss för en individuell offert",
      individualQuoteSendLabel: "Kontakta oss för offert",
      formAriaLabel: "Projektets förutsättningar",
      resultAriaLabel: "Din beräkning",
      resultHeading: "Din kostnadsbild",
      resultCaption: "Preliminärt underlag",
      totalLabel: "Beräknad totalsumma",
      disclaimer:
        "Detta är en uppskattning, inte en bindande offert. Markförhållanden, åtkomst och omfattning bedöms innan slutpris lämnas. Eventuellt ROT-avdrag och betalningsvillkor specificeras i den verkliga offerten.",
      sendLabel: "Begär offert på underlaget",
      sendInvalidLabel: "Kontrollera dina uppgifter",
      mailHelp: "Öppnar ditt e-postprogram. Inget skickas automatiskt.",
      draftLabel: "Visa e-postutkast",
      draftHelp: "Markera och kopiera mottagare, ämne och meddelande till din webmail. Inget skickas eller kopieras automatiskt. Ändrar du uppgifterna behöver du visa utkastet igen.",
      draftRecipientLabel: "Mottagare",
      draftSubjectLabel: "Ämne",
      draftBodyLabel: "Meddelande",
      printLabel: "Skriv ut / spara som PDF",
      shareLabel: "Skapa delbar länk",
      shareHelp: "Länken innehåller dina mått, val av tillval och moms samt eventuella projektanteckningar. Alla som får länken kan läsa innehållet och se samma beräkning.",
      shareCopiedMessage: "Länken har kopierats till urklipp.",
      shareFallbackMessage: "Kopieringen misslyckades. Markera och kopiera länken ovan manuellt.",
    },
    uppfart: {
      breadcrumbLabel: "Offertberäkning",
      heading: "Räkna på ditt projekt",
      intro: "Välj vad du vill ha hjälp med för att få en preliminär kostnadsbild.",
      choiceHeading: "Vad gäller din offertförfrågan?",
      choiceSummary: "Välj vilken kalkyl du vill använda.",
      drainageChoiceLabel: "Räkna på husdränering",
      drivewayChoiceLabel: "Räkna på uppfart",
      backLinkLabel: "← Välj annan kalkyl",
      workHeading: "Uppfart",
      workSummary: "Asfalterad uppfart med markarbete och transport.",
      areaLabel: "Uppfartens yta",
      areaUnit: "m²",
      quantityHelp: "Ange en yta större än noll.",
      asphaltLabel: "Inkludera asfalt",
      asphaltHelp: "Avmarkera för att bara beräkna markarbete.",
      asphaltYesLabel: "Ja",
      asphaltNoLabel: "Nej",
      notesLabel: "Om ditt projekt",
      notesOptionalLabel: "(valfritt)",
      notesPlaceholder: "Plats, nuvarande underlag och önskad tid för arbetet…",
      resetLabel: "Återställ exempel",
      error: "Ange en yta större än 0.",
      mail: {
        recipientEmail: "linus.svardd@outlook.com",
        subject: "Offertförfrågan – uppfart",
        bodyTemplate:
          "Hej! Jag önskar en offert för uppfart.\n\nYta: {area} m²\nAsfalt: {asphalt}\nPreliminär summa: {total} ({vat}).\nOmfattning behöver bekräftas.\n\nProjekt / plats / kontaktuppgifter:\n{notes}",
      },
      individualQuote: {
        description: "För uppfarter med en yta över 100 m² behöver vi göra en individuell bedömning. Kontakta oss så hjälper vi dig med en offert anpassad efter projektets omfattning och förutsättningar.",
        bodyTemplate: "Hej! Jag önskar en individuell offert för uppfart.\n\nYta: {area} m²\nAsfalt: {asphalt}\n\nProjekt / plats / kontaktuppgifter:\n{notes}",
      },
      pricing: { perSquareMeter: 950, asphaltPerSquareMeter: 667, fixedCost: 4900 },
    },
    drainage: {
      breadcrumbLabel: "Dräneringsberäkning",
      heading: "Vad kostar din dränering?",
      intro: "Fyll i längden runt huset och få ett preliminärt underlag att prata vidare om.",
      workHeading: "Husdränering",
      workSummary: "Dränering runt husgrund med schaktning, fuktskydd och återfyllning.",
      lengthLabel: "Dräneringens längd",
      lengthUnit: "löpmeter",
      lengthHelp: "Ange en längd större än noll.",
      includedHeading: "Det här ingår",
      includedParagraphs: [
        "Etablering och schaktning längs husgrund, dräneringsrör och dränerande material, fuktskydd, återfyllning och grovåterställning samt borttransport av överblivna massor.",
        "Exemplet utgår från normal åtkomst och markförhållanden. Eventuella tilläggsarbeten stäms av innan de utförs.",
      ],
      notesLabel: "Om ditt projekt",
      notesOptionalLabel: "(valfritt)",
      notesPlaceholder: "Plats, förutsättningar och önskad tid för arbetet…",
      resetLabel: "Återställ exempel",
      error: "Ange en längd större än 0.",
      drivewayCrossLinkQuestion: "Ska du istället bygga en uppfart?",
      drivewayCrossLinkLabel: "Räkna på uppfart",
      mail: {
        recipientEmail: "linus.svardd@outlook.com",
        subject: "Offertförfrågan – husdränering",
        bodyTemplate:
          "Hej! Jag önskar en offert för husdränering.\n\nLängd: {length} löpmeter\nPreliminär summa: {total} ({vat}).\nOmfattning behöver bekräftas.\n\nProjekt / plats / kontaktuppgifter:\n{notes}",
      },
      individualQuote: {
        description: "För dräneringsarbeten med en längd över 100 löpmeter behöver vi göra en individuell bedömning. Kontakta oss så hjälper vi dig med en offert anpassad efter projektets omfattning och förutsättningar.",
        bodyTemplate: "Hej! Jag önskar en individuell offert för husdränering.\n\nLängd: {length} löpmeter\n\nProjekt / plats / kontaktuppgifter:\n{notes}",
      },
      pricing: { boundaryMeters: 55, firstTierPerMeter: 3500, aboveBoundaryPerMeter: 3000, fixedCost: 6900 },
    },
  },
  inquiry: {
    breadcrumbLabel: "Inhyrning",
    heading: "Söker ni en F-skattare?",
    intro: "Berätta om ert företag och uppdrag, så får vi ett bra underlag för att återkomma till er.",
    formHeading: "Skicka en förfrågan",
    formNote: "Fyll i uppgifterna nedan. Alla fält är obligatoriska om inget annat anges.",
    formAriaLabel: "Förfrågan om inhyrning",
    errorSummary: "Formuläret kan inte skickas än. Kontrollera fälten med felmeddelanden nedan och försök igen.",
    submitLabel: "Skicka förfrågan",
    mailHelpTemplate:
      "Öppnar ett utkast i ditt e-postprogram till {recipient}. Inget skickas automatiskt – ni skickar mejlet själva.",
    confirmationTemplate:
      "Webbplatsen har bett ditt e-postprogram öppna ett utkast till {recipient} med uppgifterna ifyllda. Granska utkastet och skicka mejlet själv – webbplatsen kan inte skicka eller bekräfta att mejlet har levererats.",
    openFailureMessage:
      "Det gick inte att öppna e-postutkastet. Försök igen eller kopiera texten nedan till ditt e-postprogram. Granska och skicka mejlet själv – inget har skickats av webbplatsen.",
    reopenPrompt: "Öppnas inte ditt e-postprogram?",
    reopenLinkLabel: "Öppna utkastet igen",
    draft: {
      prepareLabel: "Förbered utkast att kopiera",
      preparedMessage: "Utkastet är klart att kopiera nedan. Granska och skicka mejlet själv.",
      label: "Utkast att kopiera",
      help: "Markera och kopiera texten nedan till din webbmejl eller ett annat e-postprogram. Granska och skicka mejlet själv. Om du ändrar uppgifterna behöver du förbereda utkastet igen.",
      textTemplate: "Till: {recipient}\nÄmne: {subject}\n\n{body}",
    },
    asideAriaLabel: "Bra att veta inför förfrågan",
    asideHeading: "En tydlig start",
    asideSummary:
      "Med information om företaget, uppdraget och tidsperioden kan vi ta ställning till förfrågan och kontakta er för en genomgång.",
    asideItems: [
      "Beskriv vilken hjälp ni behöver",
      "Ange erbjudet timpris och tidsperiod",
      "Lämna kontaktuppgifter så vi kan återkomma",
    ],
    optionalMark: "(valfritt)",
    rateBasis: {
      label: "Momsstatus för timpriset",
      emptyOption: "Ej angivet",
      options: ["inklusive moms", "exklusive moms"],
    },
    fields: {
      company: { label: "Företagets namn", placeholder: "Företagets namn" },
      person: { label: "Kontaktperson", placeholder: "För- och efternamn" },
      email: { label: "E-post", placeholder: "namn@foretag.se" },
      phone: { label: "Telefon", placeholder: "Telefonnummer" },
      org: { label: "Organisationsnummer", placeholder: "Organisationsnummer" },
      work: {
        label: "Vad behöver ni inhyrd hjälp med?",
        placeholder: "Till exempel grävmaskinist eller markarbete",
      },
      rate: {
        label: "Erbjudet timpris",
        placeholder: "Belopp i kr per timme",
        hint: "Ange gärna momsstatus för priset i listan nedan eller i beskrivningen. Väljer ni Ej angivet behöver mottagaren klargöra om timpriset är inklusive eller exklusive moms.",
      },
      duration: {
        label: "Hur länge gäller uppdraget?",
        placeholder: "Till exempel 3 veckor eller april–juni",
      },
      description: {
        label: "Beskriv ärendet",
        placeholder: "Beskriv uppdraget, platsen och övrigt som är bra för oss att veta.",
      },
    },
    validation: {
      companyRequired: "Ange företagets namn.",
      personRequired: "Ange en kontaktperson.",
      emailRequired: "Ange en e-postadress så att vi kan återkomma till er.",
      emailInvalid: "Ange en giltig e-postadress, till exempel namn@foretag.se.",
      workRequired: "Beskriv vad ni behöver inhyrd hjälp med.",
      rateRequired: "Ange erbjudet timpris som ett belopp i kronor.",
      rateNotAmount: "Timpriset ska vara ett belopp i kronor, till exempel 650.",
      rateNegative: "Timpriset kan inte vara ett negativt belopp.",
      durationRequired: "Ange hur länge uppdraget gäller.",
      descriptionRequired: "Beskriv ärendet.",
    },
    mail: {
      subject: "Förfrågan om inhyrning",
      emptyValue: "–",
      bodyTemplate:
        "Förfrågan om inhyrning via webbplatsen.\n\nFöretag: {company}\nKontaktperson: {person}\nE-post: {email}\nTelefon: {phone}\nOrganisationsnummer: {org}\nBehov av inhyrning: {work}\nErbjudet timpris: {rate} kr/timme\nUppdragets längd: {duration}\nBeskriv ärendet:\n{description}",
      rateBasisTemplate: " ({basis})",
    },
  },
  chrome: {
    brand: {
      name: "Svärd Entreprenad",
      logoSrc: "/svard-entreprenad-logo.svg",
    },
    skipLinkLabel: "Hoppa till innehåll",
    navAriaLabel: "Huvudnavigation",
    mobileNavAriaLabel: "Mobilnavigation",
    menuOpenLabel: "Öppna meny",
    menuCloseLabel: "Stäng meny",
    emptyStateTitle: "Inget innehåll ännu",
    emptyStateMessage: "Lägg till statiska dataposter i src/data.",
    emptyStateActionLabel: "Kontakta oss",
    quoteFallback: "Laddar offertberäkningen…",
    inquiryFallback: "Laddar förfrågan om inhyrning…",
    breadcrumb: {
      ariaLabel: "Brödsmulor",
      homeLabel: "Hem",
    },
    contactBand: {
      eyebrow: "Nästa steg",
      ctaLabel: "Kontakta oss",
    },
    calcMenu: {
      label: "Kalkyler",
      links: [
        { label: "Dränering", href: "/draneringsberakning/" },
        { label: "Uppfart", href: "/offertberakning/#uppfart" },
      ],
    },
    footer: {
      tagline: "Din lokala partner för mark, schakt, dränering och anläggning.",
      pageHeading: "Sidor",
      servicesHeading: "Tjänster",
      contactHeading: "Kontakt",
      pageNavAriaLabel: "Sidfotsnavigation",
      servicesNavAriaLabel: "Tjänster",
    },
    notFound: {
      title: "Sidan finns inte",
      eyebrow: "Okänd sida",
      summaryTemplate:
        "{path} matchar ingen aktuell sida. Välj en av genvägarna nedan för att komma vidare.",
      shortcutsLabel: "Genvägar",
    },
    service: {
      heroEyebrow: "Tjänst",
      guidanceHeading: "När tjänsten passar",
    },
  },
} satisfies SiteContent;
