export interface Release {
  version: string;
  date: string;
  title: string;
  latest?: boolean;
  items: string[];
}

export const releases: Release[] = [
  {
    version: 'v1.7.6',
    date: 'December 2026',
    title: 'Formulieren gekoppeld aan uw eigen gegevens',
    latest: true,
    items: [
      'Een formulier kan een tabel in uw eigen database bijhouden. Elke registratie wordt ook daar opgeslagen, en gegevens uit die tabel zijn eenmalig of volgens een vast schema in te lezen.',
      'Een formulier op een bewerkbare kaartlaag schrijft via de Cook-server in de tabel achter die laag. Wie wat wanneer via Cook wijzigde, blijft per object met historie bewaard.',
      'Lukt het opslaan in de tabel niet, dan wordt er niets vastgelegd en ziet de gebruiker de foutmelding. Zo lopen Cook en uw database nooit uit elkaar.',
      'In het formulierbeheer toont het tabblad Verbinding welke tabel en dienst gekoppeld zijn, welke kolommen bij welke velden horen en hoeveel objecten via Cook zijn gewijzigd.',
      'Objectinformatie van WMS-lagen houdt rekening met de filters en stijlen van de laag, en toont per laag welke objecten zijn aangeklikt, in 2D en in 3D.',
      'Schuine luchtfoto’s van Cyclomedia openen op een iPad binnen Cook als de pop-up wordt geblokkeerd.',
      'Printen geeft geen onterechte melding over ingezoomd beeld meer op iPads, Retina-schermen en Windows met schermschaling.',
      'Een foutmelding bij het importeren staat bovenaan in beeld, en bij een import uit de datacatalogus legt Cook uit welke rechten ontbreken.',
      'Na het inloggen staat de cursor meteen in het veld voor de code van tweestapsverificatie, ook na een foute code.',
    ],
  },
  {
    version: 'v1.7.5',
    date: 'November 2026',
    title: 'Formulieren exporteren en de kaart in 3D',
    items: [
      'Een nieuw formulierdashboard met export naar Excel, en een registratiepagina met de registratie op de kaart.',
      'Vectordata staat in de Digital Twin in 3D: bomen, hagen, lantaarnpalen en bruggen uit de BGT. 3D BAG en de BGT staan er standaard in.',
      'Per configuratie een legenda op de kaart zelf aanzetten, met alleen de kaarten die op dat moment zichtbaar zijn.',
      'De buffertool werkt met een afstand in meters vanaf het object, per laag te kiezen, en zit als paneel onderin net als de tekentools.',
      'Redlining en meten onthouden uw tekeningen, met een kleurpalet, een lijst van tekeningen en een knop om alles te verwijderen. Ze zijn al bruikbaar terwijl de kaartlagen nog laden.',
      'Per gebruiker inloggen met Azure SSO of met een wachtwoord. Een nieuwe gebruiker met het e-maildomein van de organisatie krijgt standaard SSO.',
      'Een organisatie kan tweestapsverificatie verplicht stellen.',
      'Gebruikersbeheer toont accountinformatie en wanneer iemand voor het laatst inlogde, met overzichtelijke en scrollbare configuratielijsten.',
      'De accountmail is korter en wijst de weg naar de handleiding via de accountknop.',
      'Wisselen tussen 2D en 3D houdt de getoonde configuratie vast, en de werkbalk blijft compact bij veel tools.',
      'Bij het printen blijft de gekozen schaal staan, en Street Smart opent op een iPad binnen Cook als de pop-up wordt geblokkeerd.',
      'Zoeken is sneller zichtbaar bij trage bronnen, en beschermde kaartbronnen vragen niet meer om een inlogvenster van de browser.',
    ],
  },
  {
    version: 'v1.7.4',
    date: 'Oktober 2026',
    title: 'Betrouwbaarder kaartbeheer',
    items: [
      'Een kaart wordt in één keer opgeslagen: lagen, groepen, velden en het schaalniveau blijven bij elkaar, ook na het verwijderen van een laag.',
      'Een import via GetCapabilities overschrijft geen bestaande lagen meer.',
      'Kaartgroepen en lagen in de kaarteditor alfabetisch sorteren.',
      'Een registratie toont een verzoeknummer in de kop, en de mails noemen dat nummer met de aanleiding erbij.',
      'Wie een registratie opent zonder bewerkrecht, ziet dat meteen. De samenvatting van de ingediende gegevens is in te klappen.',
      'Filters op verschillende velden in het formulieroverzicht werken samen, en de kaartlaag volgt het gekozen tabblad.',
      'Geometrie van een registratie verslepen en kopiëren, waarna de kaartlaag direct ververst.',
      'Voorbeelden van achtergrondkaarten laden sneller en betrouwbaarder, ook voor ArcGIS-bronnen.',
      'EsriJSON-sublagen zijn los aan en uit te zetten.',
    ],
  },
  {
    version: 'v1.7.3',
    date: 'September 2026',
    title: 'Rondleiding en vernieuwde formulieren',
    items: [
      'Een interactieve rondleiding vervangt de oude handleiding. Kies een hoofdstuk of loop alles in één keer door; de rondleiding toont alleen de onderdelen die in uw configuratie aan staan.',
      'Staan er veel registraties in beeld, dan bundelt de kaart ze tot genummerde bolletjes in de huisstijl. Zoomt u in tot een overzichtelijk aantal, dan verschijnen de vlakken zelf weer, in hun eigen kleur.',
      'Formulieren met duizenden registraties laden sneller en tonen alle registraties op de kaart, niet alleen de eerste duizend. Een registratie openen gaat ook merkbaar sneller.',
      'In het formulieroverzicht staan Aan mij gekoppeld, Geschiedenis en Gearchiveerd samen onder één knop Weergave, en een ontbrekende foto toont een nette melding.',
      'Per formulier instellen welke tekenvormen beschikbaar zijn en welke kop erboven staat.',
      'Het beheerscherm van een formulier legt bij elke optie uit wat die doet. Met Rechten afdwingen bepaalt u of de rechten per keuze-optie gelden; staat die uit, dan kan iedereen met toegang bewerken.',
      'Een veld kan de indiener automatisch mailen zodra iemand anders het wijzigt, en met een veldconditie zet u een antwoord vast, bijvoorbeeld zodra er een update is gegeven.',
      'Notificaties per keuze-optie gaan alleen nog uit bij een echte wijziging, en Eigen notificaties alleen naar de maker van de registratie.',
      'Rechten, notificaties en tekeninstellingen van een formulier blijven bewaard bij het opslaan van andere wijzigingen, en Geldig vanaf werkt nu ook zonder einddatum.',
      'Een registratie kan niet meer per ongeluk zonder ingevulde gegevens op de kaart belanden.',
      'Elke openbare configuratie heeft een eigen webadres: een kopie krijgt automatisch een nieuwe naam, zodat een gedeelde link blijft werken.',
      'Betere weergave op telefoons met een notch of afgeronde schermhoeken, en kaartgroepen staan weer in de juiste volgorde.',
    ],
  },
  {
    version: 'v1.7.2',
    date: 'Augustus 2026',
    title: 'Rustiger kaartbeeld',
    items: [
      'Lagen die op het huidige zoomniveau niets tonen staan gedimd in de legenda, zodat meteen duidelijk is waarom een kaart niet zichtbaar is.',
      'Bronvermeldingen van de gebruikte kaartlagen staan nu op de kaart zelf.',
      'Wisselen naar een ander tabblad tijdens het bewerken sluit de bewerkmodus netjes af, in plaats van onzichtbaar door te laten lopen.',
      'Configuraties met tientallen kaarten openen zonder wachttijd, en slepen en zoomen blijft vloeiend met veel lagen aan.',
      'Lagen kiezen bij het instellen van een kaart gaat via een opgeruimd en sneller venster.',
      'Zoekingangen zijn samengevoegd tot herbruikbare records en centraal te beheren onder Extra > Zoekingangen, met resultaten die op relevantie zijn gerangschikt.',
    ],
  },
  {
    version: 'v1.7.1',
    date: 'Juli 2026',
    title: 'De legenda naar eigen hand',
    items: [
      'Per configuratie de volgorde van kaarten en kaartgroepen in de legenda bepalen, zodat het meest gebruikte bovenaan staat.',
      'Eigen legenda-keuzes blijven staan wanneer de beheerder kaarten toevoegt of aanpast: alleen zelf gewijzigde onderdelen worden bewaard.',
      'Kaarten die al in een kaartgroep zitten verschijnen niet meer daarnaast nog eens los in dezelfde configuratie.',
      'De beheerschermen onthouden op welke pagina u gebleven was.',
      'Is de server even niet bereikbaar, dan is dat direct zichtbaar.',
    ],
  },
  {
    version: 'v1.7.0',
    date: 'Juni 2026',
    title: 'Vernieuwde interface & snellere viewer',
    items: [
      'Volledig vernieuwde en consistente interface voor alle beheerschermen (gebruikers, kaarten en configuraties).',
      'Snellere laadtijden door slim en gefaseerd laden van onderdelen en compactere bestanden.',
      'Vernieuwde, uniforme iconografie voor een rustiger en herkenbaarder beeld.',
      'Verbeteringen in het beheer en gebruik van formulieren.',
      'Panoramax-integratie: open 360°-streetview rechtstreeks in de viewer.',
    ],
  },
  {
    version: 'v1.6.6',
    date: 'April/mei 2026',
    title: 'Kaarten toevoegen zonder uitzoekwerk',
    items: [
      'Een kaartlaag toevoegen rechtstreeks uit de landelijke PDOK-catalogus of uit de datacatalogus: zoeken, kiezen, klaar. De instellingen worden automatisch ingevuld.',
      'Tot 30 dagen ingelogd blijven op een vertrouwd apparaat, met in de statistieken inzicht vanaf welke apparaten is ingelogd.',
      'Als organisatie een eigen wachtwoordbeleid instellen.',
      'Openbare kaartpagina’s worden via een automatische sitemap beter gevonden in zoekmachines.',
      'Bij het exporteren zelf kiezen in welke projectie de gegevens worden geleverd.',
      'Excel-, Shape-, GeoPackage- en GeoJSON-bestanden importeren via één vaste, snellere route.',
    ],
  },
  {
    version: 'v1.6.5',
    date: 'Maart 2026',
    title: 'Kaarten in uw eigen stijl',
    items: [
      'Vectorkaarten opmaken met eigen kleuren, symbolen en labels, met andere instellingen per zoomniveau zodat de kaart nooit vol staat.',
      'Ondersteuning voor OGC API Features als kaartbron.',
      'Alle lagen in de legenda met één knop aan- of uitzetten.',
      'Nieuwe achtergrondkiezer met voorbeeldafbeeldingen, zodat u ziet wat u kiest.',
      'Een openbare configuratie eerst zelf bekijken voordat de link gedeeld wordt.',
      'Een eigen organisatiepagina voor het beheren van instellingen en huisstijl.',
    ],
  },
  {
    version: 'v1.6.4',
    date: 'Februari 2026',
    title: 'Verbeterslag beheer formulieren',
    items: [
      'Verbeterslag in het beheer van de formulieren.',
      'Mails koppelen middels een morph-relatie.',
      'Fixes voor verhoogde stabiliteit.',
      'Optimalisaties middels meer individuele componenten.',
    ],
  },
  {
    version: 'v1.6.3',
    date: 'December 2025',
    title: 'Update formulier-rechten',
    items: [
      'Formulieren zijn geoptimaliseerd.',
      'Formulier-rechten zijn vereenvoudigd.',
      'Mogelijkheid om tijdens het printen te annuleren.',
    ],
  },
  {
    version: 'v1.6.2',
    date: 'Juli-november 2025',
    title: 'Van melding tot afronding',
    items: [
      'Registraties in fases afwerken en archiveren wat klaar is, zodat het overzicht schoon blijft.',
      'Een registratie toewijzen aan een collega; in het overzicht is zichtbaar wie waaraan werkt.',
      'Een formulierendashboard dat in één oogopslag laat zien hoe de registraties ervoor staan.',
      'GeoJSON-, DGN- en ECW-bestanden toevoegen aan de kaarten.',
      'E-mails in uw eigen huisstijl, met een testmail vooraf en de verzendstatus achteraf.',
      'Schuine luchtfoto’s van Streetsmart en Cyclomedia zelf instellen.',
      'Een kaartlaag die niet beschikbaar is, is meteen herkenbaar in de legenda.',
      'Werken met datum- en tijdvelden in tabellen en sorteren op elke kolom.',
    ],
  },
  {
    version: 'v1.6.1',
    date: 'Juni 2025',
    title: 'Kleine verbeteringen en bugfixes',
    items: [
      'Bewerken van formulieren met geavanceerde instellingen voor beheerders.',
      'Rechtstreeks zoeken op databasetabellen voor een zoekingang op maat.',
      'Redlining bewaren in een configuratie zodat collega’s hier inzicht op hebben.',
    ],
  },
];

export interface RoadmapEntry {
  period: string;
  status?: string;
  items?: string[];
}

export const roadmap: RoadmapEntry[] = [
  {
    period: '2026',
    items: [
      'API-first architectuur: volledige implementatie Cook Datacatalogus (OGC API voor Features, Tiles en Records).',
      'Slimme datakwaliteit: automatische datavalidaties via ETL (FME Flow).',
      'Datacatalogus-uitbreiding: meer soorten datadistributie.',
      'Uitbreiding koppelingen: integratie met DSO (Digitaal Stelsel Omgevingswet).',
      '3D-viewing op basis van Three.js (zonder Cesium): textured meshes, LiDAR point clouds en doorsnedes/profielen.',
    ],
  },
  {
    period: '2027',
    status: 'TBA',
  },
  {
    period: '2028-2029',
    status: 'TBA',
  },
];
