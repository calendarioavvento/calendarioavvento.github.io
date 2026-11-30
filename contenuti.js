// QUI SI CAMBIANO I TESTI. Scrivi solo tra le virgolette "...", e lascia virgole e parentesi.  \n = vai a capo.
// etichetta = la pillola in alto; disegno = l'immagine; titolo e testo = quello che legge Cesca.
// retro: la foto e' a sorpresa, e questo e' il disegno sul dorso.
// coupon: "..." = il giorno appare come buono; la frase e' la riga di validita' in fondo.
const LOCKER = "Missione di oggi: passa al locker.\nC'è una sorpresa con il tuo nome.\nIl codice te lo mando io.";
window.CONTENUTI = {
  1:  { etichetta: "UNA LETTERA", disegno: "busta", foto: "foto/01.jpg", titolo: "Mancano 10 giorni al nostro abbraccio",
        data: "1 dicembre 2026", saluto: "Amore mio,", chiusa: "Con tantiffimo amore,", firma: "Teo",
        testo: "volevo regalarti qualcosa che non finisse in un giorno solo. Così te ne ho preparati ventiquattro.\nIn questi giorni siamo lontani, e la cosa che mi manca di più sono le cose piccole: averti accanto senza dover dire niente, sentirti ridere, baciarti quando mi va (cioè sempre).\nNon posso essere lì ogni mattina, ma posso fare in modo che ogni mattina tu trovi qualcosa di mio. Un modo per dirti che ci sono e che ti amo, anche da qui.\nGrazie per come mi fai stare. Con te mi sento a casa, ovunque siamo.\nOgni regalino che apri è un giorno in meno senza di me." },
  2:  { etichetta: "UN DOLCE", disegno: "gommose", titolo: "Caramelle in arrivo", testo: LOCKER },
  3:  { etichetta: "UN BUONO", disegno: "ciak", titolo: "Film", testo: "Scegli tu il film e lo guardiamo insieme in videochiamata.", coupon: "Valido stasera" },
  4:  { etichetta: "UN RICORDO", disegno: "foto", foto: "foto/04.jpg", retro: "cuori", titolo: "La nostra prima foto insieme", testo: "Mamma mia quanto ero bruttino.\nPerò è comunque un bel ricordo.\nE spesso ripenso che se non fossi uscito quella sera mi sarei perso un qualcosa di meraviglioso." },
  5:  { etichetta: "UN BUONO", disegno: "desiderio", titolo: "Esprimi un desiderio", testo: "Lo esaudisco appena arrivo.", coupon: "Valido appena arrivo", desiderio: true },
  6:  { etichetta: "STASERA", disegno: "cena", titolo: "La cena la offro io", testo: "Non cucinare.\nOrdinerò al delivery il tuo piatto preferito." },
  7:  { etichetta: "UN DOLCE", disegno: "galatine", titolo: "Galatine", testo: LOCKER },
  8:  { etichetta: "REGALINO SKINCARE", disegno: "crema", titolo: "Un momento tutto per te", testo: LOCKER },
  9:  { etichetta: "UN DOLCE", disegno: "lecca", titolo: "Chupa Chups", testo: LOCKER },
  10: { etichetta: "UN PENSIERO", disegno: "valigia", titolo: "Domani ti vedo", testo: "Appena arrivo:\n• Tante coccoline\n• Tanti bacini\n• Tanto amore" },
  11: { etichetta: "ECCOMI", disegno: "massaggio", titolo: "Massaggio", testo: "Sono qui.\nMettiti comoda, al resto penso io.", coupon: "Valido da stasera, quando vuoi" },
  12: { etichetta: "STASERA", disegno: "chef", titolo: "Chef a domicilio", testo: "Pulizia e amore inclusi.\nFaccio la spesa, cucino e riordino.", coupon: "Valido stasera a cena" },
  13: { etichetta: "TUTTO PER TE", disegno: "fotocamera", titolo: "Servizio fotografico", testo: "Oggi la protagonista sei tu.\nAl resto penso io.", coupon: "Valido oggi" },
  14: { etichetta: "REGALINO 3D", disegno: "cubo", titolo: "Fatto da me in 3D", testo: "Non lo trovi in nessun negozio." },
  15: { etichetta: "UN REGALINO", disegno: "lattina", titolo: "Un po' di carica", testo: "Il tuo energy drink." },
  16: { etichetta: "UN RICORDO", disegno: "foto", video: "foto/16.mp4", copertina: "foto/16-copertina.jpg", formato: "368/640", retro: "palco", titolo: "Il nostro primo viaggio", testo: "Anche se non è stato un vero e proprio viaggio insieme, io lo considero comunque come tale.\nPerché lo ricordo come uno dei momenti più belli della mia vita.\nTi amo." },
  17: { etichetta: "REGALINO SKINCARE", disegno: "detergente", titolo: "Per le tue coccole", testo: "Perché ti meriti di viziarti." },
  18: { etichetta: "UN BUONO", disegno: "corona", titolo: "Oggi decidi tutto tu", testo: "Io dico solo di sì.", coupon: "Valido tutto il giorno" },
  19: { etichetta: "REGALINO SKINCARE", disegno: "patch", titolo: "Per te", testo: "Questo me l'avevi chiesto, eh." },
  20: { etichetta: "UN BUONO", disegno: "tazza", titolo: "Colazione a letto", testo: "Tu non ti alzi.\nDimmi pure cosa vuoi, porto tutto io.", coupon: "Valido oggi" },
  21: { etichetta: "PER TE", disegno: "elenco", titolo: "5 cose che amo di te", carta: true,
        testo: "I tuoi occhietti\nLa tua dolcezza\nIl modo in cui ti prendi cura di me\nGli occhi con cui guardi il mondo\nOvviamente culonzo e tettonze" },
  22: { etichetta: "UN REGALINO", disegno: "bottiglia", titolo: "Powerade", testo: "Per arrivare in forma a Natale." },
  23: { etichetta: "REGALINO SKINCARE", disegno: "balsamo", titolo: "Un'ultima coccola", testo: "Domani è il giorno grande." },
  24: { etichetta: "LA VIGILIA", disegno: "fiocco", attesa: "Per questo regalo devi aspettare mezzanotte.", titolo: "Il tuo regalo di Natale", testo: "Ti aspetta: vieni a scartarlo." }
};
