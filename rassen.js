// t = Tier (hund/huhn), s = Stufe 1-3, o = Herkunft, m = Erkennungsmerkmal. Neue Rassen brauchen auch Fotos, eine Gruppe in AEHNLICH und mögliche Kurznamen in KURZ.
const RASSEN = [
// Hunde, leicht
{id:"dalmatiner",t:"hund",s:1,n:"Dalmatiner",o:"Kroatien",m:"Weißes, kurzes Fell mit schwarzen oder braunen Tupfen. Welpen kommen ganz weiß zur Welt."},
{id:"mops",t:"hund",s:1,n:"Mops",o:"China",m:"Kleiner, kräftiger Körper, dunkle Maske, Stirnfalten und Ringelrute."},
{id:"dackel",t:"hund",s:1,n:"Dackel",o:"Deutschland",m:"Sehr kurze Beine und ein langer Rücken, gezüchtet für die Jagd im Dachsbau."},
{id:"schaeferhund",t:"hund",s:1,n:"Deutscher Schäferhund",o:"Deutschland",m:"Große Stehohren, langer Fang und meist ein dunkler Sattel auf braunem Fell."},
{id:"golden",t:"hund",s:1,n:"Golden Retriever",o:"Großbritannien",m:"Welliges, cremefarbenes bis goldenes Fell mit Fransen an Beinen und Rute."},
{id:"husky",t:"hund",s:1,n:"Siberian Husky",o:"Sibirien",m:"Dichte Gesichtsmaske, Stehohren und oft blaue oder verschiedenfarbige Augen."},
{id:"pudel",t:"hund",s:1,n:"Pudel",o:"Frankreich",m:"Dichte Locken, die kaum haaren, und eine schmale, lange Schnauze."},
{id:"chihuahua",t:"hund",s:1,n:"Chihuahua",o:"Mexiko",m:"Kleinste Hunderasse der Welt, mit apfelförmigem Kopf und riesigen Ohren."},
{id:"bernhardiner",t:"hund",s:1,n:"Bernhardiner",o:"Schweiz",m:"Riesig, weiß mit rotbraunen Platten und einer dunklen Gesichtsmaske."},
{id:"bordercollie",t:"hund",s:1,n:"Border Collie",o:"Großbritannien",m:"Oft schwarz-weiß mit weißer Blesse, dazu ein sehr wacher, fixierender Blick."},
{id:"beagle",t:"hund",s:1,n:"Beagle",o:"Großbritannien",m:"Meist dreifarbig, mit langen Hängeohren und weißer Rutenspitze."},
{id:"rottweiler",t:"hund",s:1,n:"Rottweiler",o:"Deutschland",m:"Schwarz mit rotbraunen Abzeichen, breiter Kopf und kräftiger Körper."},
{id:"labrador",t:"hund",s:1,n:"Labrador Retriever",o:"Großbritannien",m:"Kurzes, dichtes Fell in Schwarz, Braun oder Gelb und eine kräftige Rute wie bei einem Otter."},
{id:"jackrussell",t:"hund",s:1,n:"Jack Russell Terrier",o:"England, Zucht in Australien",m:"Klein und flink, überwiegend weiß mit braunen oder schwarzen Flecken."},
{id:"malteser",t:"hund",s:1,n:"Malteser",o:"Mittelmeerraum",m:"Langes, seidiges Fell in reinem Weiß, dazu schwarze Knopfaugen."},
{id:"zwergspitz",t:"hund",s:1,n:"Zwergspitz",o:"Deutschland",m:"Winzig, mit abstehendem Plüschfell und Fuchsgesicht. Er heißt auch Pomeranian."},
// Hunde, mittel
{id:"boxer",t:"hund",s:2,n:"Deutscher Boxer",o:"Deutschland",m:"Kurze, breite Schnauze mit dunkler Maske auf einem sportlichen Körper."},
{id:"dobermann",t:"hund",s:2,n:"Dobermann",o:"Deutschland",m:"Schlank und elegant, mit langem Kopf und rostroten Abzeichen."},
{id:"shiba",t:"hund",s:2,n:"Shiba Inu",o:"Japan",m:"Fuchsrotes Fell, helle Wangen und eine eingerollte Rute."},
{id:"cocker",t:"hund",s:2,n:"English Cocker Spaniel",o:"Großbritannien",m:"Tief angesetzte, lange Ohren mit seidigem, welligem Fell."},
{id:"westie",t:"hund",s:2,n:"West Highland White Terrier",o:"Schottland",m:"Immer weiß, mit rundem Kopf, kleinen Stehohren und dunklen Augen."},
{id:"yorkie",t:"hund",s:2,n:"Yorkshire Terrier",o:"England",m:"Seidiges, langes Fell, am Körper stahlblau und am Kopf goldbraun."},
{id:"bernersennen",t:"hund",s:2,n:"Berner Sennenhund",o:"Schweiz",m:"Der einzige Sennenhund mit langem Fell, dreifarbig mit weißem Brustkreuz."},
{id:"frenchie",t:"hund",s:2,n:"Französische Bulldogge",o:"Frankreich",m:"Aufrechte Fledermausohren, kurze Nase und kompakter Körper."},
{id:"weimaraner",t:"hund",s:2,n:"Weimaraner",o:"Deutschland",m:"Silbergraues Fell und bernsteinfarbene Augen."},
{id:"dogge",t:"hund",s:2,n:"Deutsche Dogge",o:"Deutschland",m:"Eine der größten Rassen überhaupt, mit langem, kantigem Kopf."},
{id:"chowchow",t:"hund",s:2,n:"Chow-Chow",o:"China",m:"Löwenartige Mähne und eine blauschwarze Zunge."},
{id:"corgi",t:"hund",s:2,n:"Welsh Corgi Pembroke",o:"Wales",m:"Kurze Beine, große Stehohren und ein fuchsähnliches Gesicht."},
{id:"akita",t:"hund",s:2,n:"Akita Inu",o:"Japan",m:"Viel größer als der Shiba, mit breitem Kopf, kleinen Stehohren und dicker Ringelrute."},
{id:"aussie",t:"hund",s:2,n:"Australian Shepherd",o:"USA",m:"Oft marmoriertes Fell, Merle genannt. Trotz des Namens kommt er aus Amerika."},
{id:"collie",t:"hund",s:2,n:"Langhaarcollie",o:"Schottland",m:"Lange, schmale Schnauze und üppige Mähne. Bekannt aus der Serie Lassie."},
{id:"samojede",t:"hund",s:2,n:"Samojede",o:"Sibirien",m:"Schneeweißes, dickes Fell. Die Mundwinkel zeigen nach oben, als würde er lächeln."},
{id:"bulldogge",t:"hund",s:2,n:"Englische Bulldogge",o:"Großbritannien",m:"Breit und tief gebaut, mit vielen Falten, Unterbiss und kleinen Rosenohren."},
{id:"cavalier",t:"hund",s:2,n:"Cavalier King Charles Spaniel",o:"Großbritannien",m:"Kleiner Spaniel mit großen, dunklen Augen und langen, seidigen Ohren."},
{id:"neufundlaender",t:"hund",s:2,n:"Neufundländer",o:"Kanada",m:"Bärenhafter Wasserhund mit dichtem Fell, meist schwarz, und Schwimmhäuten zwischen den Zehen."},
{id:"shihtzu",t:"hund",s:2,n:"Shih Tzu",o:"Tibet",m:"Das Fell wächst über der kurzen Nase nach oben, das Gesicht erinnert an eine Chrysantheme."},
// Hunde, schwer
{id:"vizsla",t:"hund",s:3,n:"Magyar Vizsla",o:"Ungarn",m:"Semmelgelbes, kurzes Fell. Nase und Augen passen farblich dazu."},
{id:"ridgeback",t:"hund",s:3,n:"Rhodesian Ridgeback",o:"Südliches Afrika",m:"Auf dem Rücken wächst ein Fellstreifen gegen die Wuchsrichtung."},
{id:"basenji",t:"hund",s:3,n:"Basenji",o:"Zentralafrika",m:"Faltige Stirn, spitze Ohren und eng geringelte Rute. Er bellt kaum."},
{id:"barsoi",t:"hund",s:3,n:"Barsoi",o:"Russland",m:"Großer Windhund mit welligem Fell und auffallend langem, schmalem Kopf."},
{id:"saluki",t:"hund",s:3,n:"Saluki",o:"Naher Osten",m:"Sehr schlanker Windhund mit langen Fransen an Ohren und Rute."},
{id:"eurasier",t:"hund",s:3,n:"Eurasier",o:"Deutschland",m:"Mischung aus Wolfsspitz, Chow-Chow und Samojede, oft mit dunkler Maske."},
{id:"leonberger",t:"hund",s:3,n:"Leonberger",o:"Deutschland",m:"Riesig, mit löwengelbem bis rotbraunem Fell und schwarzer Maske."},
{id:"toller",t:"hund",s:3,n:"Nova Scotia Duck Tolling Retriever",o:"Kanada",m:"Kleinster Retriever, rotes Fell, oft mit weißen Abzeichen."},
{id:"entlebucher",t:"hund",s:3,n:"Entlebucher Sennenhund",o:"Schweiz",m:"Der kleinste Sennenhund, kurzhaarig, mit niedrigen Beinen und Hängeohren."},
{id:"appenzellerhund",t:"hund",s:3,n:"Appenzeller Sennenhund",o:"Schweiz",m:"Mittelgroß und kurzhaarig, die Rute liegt eingerollt auf dem Rücken."},
{id:"lagotto",t:"hund",s:3,n:"Lagotto Romagnolo",o:"Italien",m:"Dichte, wollige Locken am ganzen Körper. Er wird als Trüffelhund eingesetzt."},
{id:"hovawart",t:"hund",s:3,n:"Hovawart",o:"Deutschland",m:"Langes, leicht welliges Fell in Blond, Schwarz oder Schwarzmarken."},
{id:"rauhaarbracke",t:"hund",s:3,n:"Steirische Rauhaarbracke",o:"Steiermark",m:"Raues, zottiges Fell in Rot oder Falb. Carl Peintinger züchtete sie ab 1870 in der Steiermark."},
{id:"brandlbracke",t:"hund",s:3,n:"Brandlbracke",o:"Österreich",m:"Schwarz und kurzhaarig, mit rotbraunen Flecken über den Augen. Deshalb heißt sie auch Vieräugl."},
{id:"tirolerbracke",t:"hund",s:3,n:"Tiroler Bracke",o:"Tirol",m:"Schlanker Jagdhund mit breiten Hängeohren, meist rot oder schwarzrot."},
{id:"dachsbracke",t:"hund",s:3,n:"Alpenländische Dachsbracke",o:"Österreich",m:"Kräftiger Körper auf kurzen Beinen, mit dichtem Fell, meist hirschrot."},
{id:"pinscher",t:"hund",s:3,n:"Österreichischer Pinscher",o:"Österreich",m:"Früher der typische Hofhund auf dem Bauernhof. Heute ist er selten."},
{id:"whippet",t:"hund",s:3,n:"Whippet",o:"Großbritannien",m:"Kleiner, kurzhaariger Windhund mit gewölbtem Rücken und tiefer Brust."},
{id:"grosserschweizer",t:"hund",s:3,n:"Großer Schweizer Sennenhund",o:"Schweiz",m:"Der größte Sennenhund, dreifarbig wie der Berner, aber mit kurzem Fell."},
{id:"wolfshund",t:"hund",s:3,n:"Irischer Wolfshund",o:"Irland",m:"Einer der größten Hunde der Welt, schlank, mit rauem Fell und Bart."},
{id:"kooiker",t:"hund",s:3,n:"Kooikerhondje",o:"Niederlande",m:"Weiß mit orangeroten Platten. Lange, schwarze Haarspitzen an den Ohren heißen Ohrringe."},
// Hühner, leicht
{id:"seidenhuhn",t:"huhn",s:1,n:"Seidenhuhn",o:"Ostasien",m:"Das Gefieder wirkt wie Fell. Die Haut ist dunkel, und es hat fünf Zehen."},
{id:"brahma",t:"huhn",s:1,n:"Brahma",o:"USA, asiatische Vorfahren",m:"Sehr groß, mit dicht befiederten Füßen und kleinem Erbsenkamm."},
{id:"cochin",t:"huhn",s:1,n:"Cochin",o:"China",m:"Kugelrund, weiches Gefieder und üppig befiederte Füße."},
{id:"orpington",t:"huhn",s:1,n:"Orpington",o:"England",m:"Massig und tief gebaut, mit fülligem Gefieder und unbefiederten Läufen."},
{id:"paduaner",t:"huhn",s:1,n:"Paduaner",o:"Europa",m:"Große runde Federhaube und Federbart, dafür kein Kamm."},
{id:"italiener",t:"huhn",s:1,n:"Italiener",o:"Italien",m:"Schlank, mit großem Kamm, weißen Ohrscheiben und gelben Beinen."},
{id:"sussex",t:"huhn",s:1,n:"Sussex",o:"England",m:"Oft weiß mit schwarz gezeichnetem Hals und schwarzem Schwanz."},
{id:"nackthals",t:"huhn",s:1,n:"Nackthalshuhn",o:"Siebenbürgen, früher Österreich-Ungarn",m:"Hals und Kropf sind nackt und rot. 1875 war es in Wien erstmals auf einer großen Ausstellung zu sehen."},
{id:"wyandotte",t:"huhn",s:1,n:"Wyandotte",o:"USA",m:"Runder Körper und flacher Rosenkamm, oft mit dunkel gesäumten Federn."},
{id:"sebright",t:"huhn",s:1,n:"Sebright",o:"England",m:"Winziges Zwerghuhn, jede Feder ist fein schwarz gesäumt. Der Hahn hat keine Sichelfedern."},
{id:"haubenhuhn",t:"huhn",s:1,n:"Holländer Haubenhuhn",o:"Niederlande",m:"Große Federkugel auf dem Kopf, oft in anderer Farbe als der Körper. Einen Bart hat es nicht."},
{id:"plymouth",t:"huhn",s:1,n:"Plymouth Rock",o:"USA",m:"Schwarz-weiß gestreifte Federn am ganzen Körper, einfacher Kamm und gelbe Beine."},
{id:"chabo",t:"huhn",s:1,n:"Chabo",o:"Japan",m:"Zwerghuhn mit extrem kurzen Beinen und hoch aufgerichtetem Schwanz."},
{id:"serama",t:"huhn",s:1,n:"Serama",o:"Malaysia",m:"Kleinste Hühnerrasse der Welt. Sie steht kerzengerade, mit weit vorgestreckter Brust."},
// Hühner, mittel
{id:"araucana",t:"huhn",s:2,n:"Araucana",o:"Chile",m:"Legt türkise Eier. Viele Tiere haben Federbüschel an den Ohren oder keinen Schwanz."},
{id:"marans",t:"huhn",s:2,n:"Marans",o:"Frankreich",m:"Bekannt für schokoladenbraune Eier. Der französische Typ hat leicht befiederte Läufe."},
{id:"vorwerk",t:"huhn",s:2,n:"Vorwerkhuhn",o:"Deutschland",m:"Goldgelber Körper, dazu Hals und Schwanz in sattem Schwarz."},
{id:"altsteirer",t:"huhn",s:2,n:"Altsteirer",o:"Österreich",m:"Kleiner Federschopf hinter dem Kamm. Alte Landrasse aus der Steiermark."},
{id:"sulmtaler",t:"huhn",s:2,n:"Sulmtaler",o:"Österreich",m:"Kräftiger als der Altsteirer, mit Schopf. Bei der Henne liegt der Kamm in Wickelform."},
{id:"spitzhaube",t:"huhn",s:2,n:"Appenzeller Spitzhaube",o:"Schweiz",m:"Nach vorn geneigte Haube und V-förmiger Hörnerkamm."},
{id:"barnevelder",t:"huhn",s:2,n:"Barnevelder",o:"Niederlande",m:"Braune Federn mit doppeltem schwarzem Saum, der grün schimmert."},
{id:"hamburger",t:"huhn",s:2,n:"Hamburger Huhn",o:"Norddeutschland und Niederlande",m:"Zierlich, mit Rosenkamm und oft mit schwarzen Tupfen auf hellem Grund."},
{id:"strupphuhn",t:"huhn",s:2,n:"Strupphuhn",o:"vermutlich Asien",m:"Die Federn biegen sich nach außen und wirken wie gelockt. Bei Regen wird es schnell nass."},
{id:"houdan",t:"huhn",s:2,n:"Houdan",o:"Frankreich",m:"Haube, Bart und fünf Zehen, dazu meist schwarz-weiß geschecktes Gefieder."},
{id:"uccle",t:"huhn",s:2,n:"Ukkeler Bartzwerg",o:"Belgien",m:"Zwerghuhn mit Bart, einfachem Kamm und stark befiederten Füßen."},
{id:"antwerpener",t:"huhn",s:2,n:"Antwerpener Bartzwerg",o:"Belgien",m:"Zwerghuhn mit dichtem Federbart und Rosenkamm, die Läufe sind glatt."},
{id:"newhampshire",t:"huhn",s:2,n:"New Hampshire",o:"USA",m:"Kräftig goldbraun bis kastanienrot, mit schwarzem Schwanz und gelben Beinen."},
{id:"zwergkaempfer",t:"huhn",s:2,n:"Moderner Englischer Zwergkämpfer",o:"England",m:"Sehr lange Beine, langer Hals und knappes, eng anliegendes Gefieder."},
// Hühner, schwer
{id:"lakenfelder",t:"huhn",s:3,n:"Lakenfelder",o:"Deutschland und Niederlande",m:"Weißer Körper, Hals und Schwanz tiefschwarz."},
{id:"welsumer",t:"huhn",s:3,n:"Welsumer",o:"Niederlande",m:"Rebhuhnfarbig mit einfachem Kamm und gelben Beinen. Legt dunkelbraune Eier."},
{id:"rhodelaender",t:"huhn",s:3,n:"Rhodeländer",o:"USA",m:"Tief rotbraunes, glänzendes Gefieder und ein kastenförmiger Körper."},
{id:"bielefelder",t:"huhn",s:3,n:"Bielefelder Kennhuhn",o:"Deutschland",m:"Gesperbertes Gefieder in warmen Tönen. Küken sind nach Geschlecht unterscheidbar."},
{id:"cemani",t:"huhn",s:3,n:"Ayam Cemani",o:"Indonesien",m:"Komplett schwarz, auch Kamm, Schnabel und Haut."},
{id:"phoenix",t:"huhn",s:3,n:"Phönix",o:"Deutschland, japanische Vorfahren",m:"Hähne tragen außergewöhnlich lange, schleppende Schwanzfedern."},
{id:"lachshuhn",t:"huhn",s:3,n:"Deutsches Lachshuhn",o:"Deutschland, französische Vorfahren",m:"Lachsfarbene Hennen mit voller Bartkrause und fünf Zehen."},
{id:"lafleche",t:"huhn",s:3,n:"La Flèche",o:"Frankreich",m:"Schwarz, mit zwei aufrechten Kammhörnern wie ein kleiner Teufel."},
{id:"brakel",t:"huhn",s:3,n:"Brakel",o:"Belgien",m:"Einfarbiger Hals in Weiß oder Gold, der Körper ist dunkel quergebändert."},
{id:"dorking",t:"huhn",s:3,n:"Dorking",o:"England",m:"Sehr alte Rasse mit langem, tiefem Körper, kurzen Beinen und fünf Zehen."},
{id:"sumatra",t:"huhn",s:3,n:"Sumatra",o:"Indonesien",m:"Schwarz mit grünem Glanz, langem Schwanz und dunkelrotem bis schwärzlichem Gesicht."},
{id:"yokohama",t:"huhn",s:3,n:"Yokohama",o:"Deutschland, japanische Vorfahren",m:"Meist weiß mit rotem Rücken. Die Hähne tragen lange Schwanzfedern."},
{id:"sundheimer",t:"huhn",s:3,n:"Sundheimer",o:"Baden",m:"Weiß mit schwarzer Zeichnung an Hals und Schwanz, dazu leicht befiederte Läufe."},
{id:"kraeher",t:"huhn",s:3,n:"Bergischer Kräher",o:"Bergisches Land",m:"Schwarz mit goldbraunen Tupfen. Die Hähne krähen besonders lang gezogen."},
{id:"thueringer",t:"huhn",s:3,n:"Thüringer Barthuhn",o:"Thüringen",m:"Voller Backenbart unter dem Schnabel und nur kleine Kehllappen."},
];

// Rassen, die man leicht verwechselt. Je mehr gemeinsame Gruppen, desto eher stehen zwei zusammen zur Wahl.
const AEHNLICH = `
rauhaarbracke brandlbracke tirolerbracke dachsbracke
rauhaarbracke brandlbracke tirolerbracke dachsbracke
brandlbracke rottweiler dobermann hovawart
dackel dachsbracke corgi beagle
bernersennen entlebucher appenzellerhund grosserschweizer
bernersennen entlebucher appenzellerhund grosserschweizer
bernersennen bernhardiner neufundlaender leonberger
vizsla ridgeback tirolerbracke basenji
vizsla weimaraner dalmatiner ridgeback dogge labrador
barsoi saluki whippet wolfshund
barsoi saluki whippet wolfshund
golden labrador toller hovawart
toller kooiker cavalier cocker
cavalier cocker
akita shiba eurasier chowchow
akita shiba husky samojede
samojede zwergspitz eurasier chowchow
schaeferhund husky rottweiler bordercollie
mops frenchie boxer bulldogge
mops frenchie boxer bulldogge
frenchie chihuahua mops
malteser westie pudel shihtzu
yorkie shihtzu malteser westie
chihuahua zwergspitz malteser mops jackrussell
pudel lagotto malteser
lagotto rauhaarbracke wolfshund pinscher
bordercollie aussie collie corgi
bordercollie aussie collie bernersennen
beagle dackel jackrussell
beagle jackrussell dalmatiner
leonberger hovawart eurasier toller
pinscher entlebucher kooiker toller
bernhardiner golden labrador rottweiler
boxer dogge dobermann weimaraner
paduaner haubenhuhn houdan spitzhaube
paduaner haubenhuhn houdan seidenhuhn
sulmtaler altsteirer
sulmtaler altsteirer spitzhaube
uccle antwerpener thueringer araucana lachshuhn
uccle antwerpener chabo serama zwergkaempfer
houdan paduaner thueringer
brahma cochin orpington
brahma cochin orpington wyandotte
sussex sundheimer lakenfelder brahma
sussex sundheimer dorking lachshuhn
wyandotte sebright barnevelder
wyandotte sebright plymouth
hamburger brakel spitzhaube kraeher
hamburger brakel kraeher lakenfelder
plymouth bielefelder marans
plymouth sussex italiener nackthals
rhodelaender newhampshire welsumer vorwerk
rhodelaender newhampshire bielefelder barnevelder
altsteirer welsumer italiener phoenix araucana
sulmtaler lachshuhn barnevelder marans
cemani sumatra lafleche marans
cemani sumatra lafleche thueringer
phoenix yokohama sumatra
phoenix yokohama kraeher
lakenfelder vorwerk sundheimer
chabo serama sebright
strupphuhn seidenhuhn cochin paduaner
uccle strupphuhn cochin
dorking bielefelder welsumer
zwergkaempfer altsteirer newhampshire
italiener chabo nackthals
`.trim().split("\n").map((z) => z.split(" "));

// Andere Namen, die beim Eintippen auch zählen.
const KURZ = {
  chihuahua: "Tschihuahua, Schihuahua, Chiwawa, Tschiwawa",
  dackel: "Dachshund, Teckel", schaeferhund: "Schäferhund, DSH, Schäfer", golden: "Golden, Goldie", husky: "Husky, Sibirischer Husky", pudel: "Königspudel, Kleinpudel, Großpudel",
  bernhardiner: "Sankt Bernhardshund, St. Bernhardshund", labrador: "Labrador, Labi, Labbi", jackrussell: "Jack Russell, Russell Terrier, Parson Russell Terrier, Jacky", zwergspitz: "Pomeranian, Pommeranian, Deutscher Zwergspitz, Spitz, Pom",
  boxer: "Boxer", dobermann: "Dobermannpinscher", shiba: "Shiba", cocker: "Cocker Spaniel, Cocker, Englischer Cocker Spaniel, Englischer Cocker", westie: "Westie, West Highland Terrier, White Terrier, Highland Terrier",
  yorkie: "Yorkie, Yorkshire, Yorki", bernersennen: "Berner, Berner Sennen", frenchie: "Frenchie, Bully, French Bulldog, Französische Bulldoge", dogge: "Dogge, Great Dane", chowchow: "Chow",
  corgi: "Corgi, Welsh Corgi, Pembroke, Pembroke Corgi", akita: "Akita, Japanischer Akita", aussie: "Aussie, Australischer Schäferhund, Australian Shepard, Shepherd", collie: "Collie, Rough Collie, Schottischer Schäferhund, Lassie, Langhaar Collie",
  samojede: "Samojedenspitz, Samoyede", bulldogge: "Bulldogge, English Bulldog, Bulldog, Englisch Bulldogge", cavalier: "Cavalier, Cavalier King Charles, King Charles Spaniel, King Charles", shihtzu: "Shi Tzu, Shitzu, Shih Tsu, Schitzu, Schi Tsu, Shitsu",
  vizsla: "Vizsla, Vischla, Wischla, Wizsla, Ungarischer Vorstehhund, Viszla, Magyar Viszla", ridgeback: "Ridgeback", barsoi: "Borzoi, Russischer Windhund", toller: "Toller, Duck Tolling Retriever, Nova Scotia, Nova Scotia Retriever, Nova Scotia Toller",
  entlebucher: "Entlebucher", appenzellerhund: "Appenzeller", lagotto: "Lagotto, Trüffelhund, Wasserhund der Romagna", rauhaarbracke: "Rauhaarbracke, Peintinger Bracke, Peintingerbracke, Steirische Bracke, Steirische Rauhhaarbracke, Rauhhaarbracke",
  brandlbracke: "Vieräugl, Österreichische Glatthaarige Bracke, Österreichische Bracke, Brandl, Österreichische Brandlbracke", tirolerbracke: "Tiroler", dachsbracke: "Dachsbracke, Alpenländer Dachsbracke", pinscher: "Pinscher, Österreichischer Kurzhaarpinscher",
  whippet: "Whippet Windhund", grosserschweizer: "Großer Schweizer, Grosser Schweizer Sennenhund, Schweizer Sennenhund", wolfshund: "Wolfshund, Irish Wolfhound, Wolfhound", kooiker: "Kooiker, Kooikerhund, Nederlandse Kooikerhondje, Kooikerhondj",
  seidenhuhn: "Seidenhuhn, Zwerg-Seidenhuhn, Seidenhenne", brahma: "Brahmahuhn", cochin: "Cochinhuhn, Kochin, Cochinchina, Zwerg-Cochin", italiener: "Italienerhuhn, Leghorn, Italienisches Huhn", nackthals: "Nackthals, Siebenbürger Nackthalshuhn",
  sebright: "Zwerg-Sebright", haubenhuhn: "Haubenhuhn, Holländisches Haubenhuhn, Holländer, Holländische Haube, Weißhaube", plymouth: "Plymouth, Plymouth Rocks, Gestreifter Plymouth Rock, Amrock, Amrocks", chabo: "Japanisches Zwerghuhn, Chabos",
  marans: "Maran, Maranshuhn", vorwerk: "Vorwerk", altsteirer: "Steirer, Steirerhuhn, Altsteirer Huhn", sulmtaler: "Sulmtaler Huhn", spitzhaube: "Spitzhaube, Spitzhaubenhuhn, Appenzeller Spitzhaubenhuhn, Appenzeller", hamburger: "Hamburger, Hamburger Silberlack, Silberlack",
  strupphuhn: "Strupp, Gelocktes Huhn, Lockenhuhn, Struppiges Huhn", houdan: "Houdanhuhn", uccle: "Ukkeler, Uccle, Federfüßiger Bartzwerg, Ükkeler Bartzwerg, Ükkeler", antwerpener: "Antwerpener", newhampshire: "Hampshire, New Hampshire Red", zwergkaempfer: "Englischer Zwergkämpfer, Zwergkämpfer, Moderner Englischer Kämpfer, Moderner Zwergkämpfer, Modern Game, Englischer Kämpfer",
  rhodelaender: "Rhode Island Red, Rhodeland", bielefelder: "Bielefelder, Kennhuhn", cemani: "Cemani", phoenix: "Phönixhuhn, Phoenix, Phoenixhuhn, Langschwanzhuhn", lachshuhn: "Lachshuhn, Faverolles", lafleche: "La Fleche, Flèche",
  brakel: "Brakelhuhn, Braekel", sumatra: "Sumatrahuhn", yokohama: "Yokohamahuhn", kraeher: "Kräher, Bergische Kräher, Bergkräher", thueringer: "Barthuhn, Thüringer, Thüringer Barthühner, Thüringer Pausbäckchen",
};

// Zu ungenaue Namen: Das Spiel fragt nach, statt sie als falsch zu werten.
const UNGENAU = {
  bracke: "rauhaarbracke brandlbracke tirolerbracke dachsbracke", jagdhund: "rauhaarbracke brandlbracke tirolerbracke dachsbracke vizsla weimaraner beagle dackel", sennenhund: "bernersennen entlebucher appenzellerhund grosserschweizer", schweizersennenhund: "bernersennen entlebucher appenzellerhund",
  retriever: "golden labrador toller", terrier: "jackrussell westie yorkie", spaniel: "cocker cavalier", bulldogge: "frenchie", bulldog: "frenchie", collie: "bordercollie", windhund: "barsoi saluki whippet wolfshund", schaeferhund: "aussie collie", spitz: "samojede eurasier", mischling: "",
  haubenhuhn: "paduaner houdan spitzhaube", haube: "paduaner haubenhuhn houdan spitzhaube", bartzwerg: "uccle antwerpener", zwerghuhn: "sebright chabo serama uccle antwerpener zwergkaempfer", zwerg: "sebright chabo serama uccle antwerpener zwergkaempfer", kaempfer: "zwergkaempfer", barthuhn: "uccle antwerpener", langschwanzhuhn: "yokohama",
};
