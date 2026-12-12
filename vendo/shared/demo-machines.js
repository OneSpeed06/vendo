/* =====================================================================
 * Vendo — standaard-automaten voor de demodata
 * ---------------------------------------------------------------------
 * Plaats, locatie en type komen uit het dashboard (door het team juist gezet).
 * De inhoud is zo gekozen dat elke situatie in de demo voorkomt:
 *  - goed gevulde automaten, maar ook "bijna leeg" (KG.11, KG.51)
 *  - lege en bijna lege vakken (bijvullijst + meldingen voor de vulploeg)
 *  - één defecte automaat (KG.12) en automaten met een gemelde storing
 *  - Kinder Bueno is overal uitverkocht: een favoriet van de demo-student,
 *    zodat je in de demo "terug op voorraad" kan tonen door bij te vullen
 *
 * Aanpassen kan via het dashboard: zet de automaten juist (Kaart →
 * Verplaatsen / Automaat toevoegen, Beheer voor de vakken) en klik op
 * "Bewaar als demodata". Vervang dan dit bestand door het gedownloade
 * bestand en commit het.
 *
 * x en y = positie in % van het grondplan van dat verdiep.
 * slots  = [productId, aantal, capaciteit] per vak (A1, A2, …).
 * seedId verandert bij elke wijziging; daardoor krijgt iedereen automatisch
 * de nieuwe demodata.
 * ===================================================================== */
window.VENDO_DEMO_MACHINES = {
  seedId: '2026-12-12-volledige-testdata',
  machines: [
    // ---------- Gelijkvloers ----------
    { id: 'KG01', code: 'KG.01', campusId: 'groenplaats', floor: 0, location: 'Inkom, tussen onthaal en trap', type: 'snack', x: 61, y: 37, status: 'ok', lastRefillHoursAgo: 20,
      // goed gevuld, maar Kinder Bueno is op
      slots: [['bueno', 0, 8], ['snickers', 6, 8], ['twix', 5, 8], ['mms', 7, 8], ['lays', 4, 8], ['proteinbar', 5, 6]] },
    { id: 'KG02', code: 'KG.02', campusId: 'groenplaats', floor: 0, location: 'Hal bij lokaal 004', type: 'drank', x: 67, y: 35, status: 'ok', lastRefillHoursAgo: 26,
      // storing gemeld (betalen werkt niet)
      slots: [['cola', 6, 10], ['cola-zero', 7, 10], ['fanta', 5, 10], ['icetea', 4, 10], ['water', 9, 14], ['water-bruis', 6, 12]] },
    { id: 'KG03', code: 'KG.03', campusId: 'groenplaats', floor: 0, location: 'Inkom, naast het onthaal', type: 'drank', x: 66, y: 23, status: 'ok', lastRefillHoursAgo: 4,
      // net bijgevuld: alles bijna vol
      slots: [['redbull', 8, 10], ['redbull-sf', 9, 10], ['cola-zero', 10, 10], ['water', 13, 14], ['icetea', 9, 10], ['fanta', 8, 10]] },
    { id: 'KG04-dvi9', code: 'KG.04', campusId: 'groenplaats', floor: 0, location: 'Inkom, naast KG.03', type: 'koffie', x: 61, y: 24, status: 'ok', lastRefillHoursAgo: 12,
      slots: [['espresso', 85, 120], ['cappuccino', 64, 120], ['choco', 40, 80], ['thee', 55, 80]] },

    // ---------- Verdiep 1 ----------
    { id: 'KG11', code: 'KG.11', campusId: 'groenplaats', floor: 1, location: 'Gang aan de bibliotheek (116)', type: 'snack', x: 22, y: 57, status: 'ok', lastRefillHoursAgo: 70,
      // bijna leeg: lage vulgraad, een paar vakken bijna op
      slots: [['snickers', 2, 8], ['twix', 1, 8], ['mms', 2, 8], ['lays-paprika', 1, 8], ['notenmix', 1, 6], ['appel', 2, 8]] },
    { id: 'KG12', code: 'KG.12', campusId: 'groenplaats', floor: 1, location: 'Gang bij lokaal 108, aan de toiletten', type: 'drank', x: 26, y: 54, status: 'defect', lastRefillHoursAgo: 30,
      // defect: niet zichtbaar in de app (tenzij je de filter "Defect" aanzet)
      slots: [['cola', 7, 10], ['cola-zero', 6, 10], ['redbull', 5, 10], ['water', 10, 14]] },
    { id: 'KG13-ggsn', code: 'KG.13', campusId: 'groenplaats', floor: 1, location: 'Trappenhal naast 117', type: 'drank', x: 30, y: 52, status: 'ok', lastRefillHoursAgo: 2,
      slots: [['water', 14, 14], ['water-bruis', 11, 12], ['redbull', 9, 10], ['icetea', 10, 10]] },

    // ---------- Verdiep 2 ----------
    { id: 'KG21-k2pf', code: 'KG.21', campusId: 'groenplaats', floor: 2, location: 'Bij trappenhal naast 218', type: 'drank', x: 23, y: 53, status: 'ok', lastRefillHoursAgo: 30,
      slots: [['cola', 5, 10], ['fanta', 4, 10], ['icetea', 6, 10], ['water', 8, 14]] },
    { id: 'KG22-kaq1', code: 'KG.22', campusId: 'groenplaats', floor: 2, location: 'Bij trappenhal naast 218 (rechts)', type: 'drank', x: 27, y: 51, status: 'ok', lastRefillHoursAgo: 40,
      // één vak leeg, één bijna op
      slots: [['redbull', 3, 10], ['redbull-sf', 2, 10], ['cola-zero', 0, 10], ['water-bruis', 7, 12]] },

    // ---------- Verdiep 3 ----------
    { id: 'KG31', code: 'KG.31', campusId: 'groenplaats', floor: 3, location: 'Bij lokaal 306', type: 'koffie', x: 65, y: 75, status: 'ok', lastRefillHoursAgo: 50,
      // warme chocomelk bijna op
      slots: [['espresso', 45, 120], ['cappuccino', 30, 120], ['choco', 8, 80], ['thee', 35, 80]] },
    { id: 'KG32-m513', code: 'KG.32', campusId: 'groenplaats', floor: 3, location: 'Naast lokaal 305', type: 'drank', x: 69, y: 75, status: 'ok', lastRefillHoursAgo: 18,
      slots: [['redbull', 6, 10], ['cola', 7, 10], ['water', 10, 14], ['fanta', 6, 10]] },

    // ---------- Verdiep 4 ----------
    { id: 'KG41', code: 'KG.41', campusId: 'groenplaats', floor: 4, location: 'Cafetaria (411), aan de ingang', type: 'drank', x: 22, y: 61, status: 'ok', lastRefillHoursAgo: 6,
      // storing gemeld (koeling)
      slots: [['redbull', 9, 10], ['cola', 8, 10], ['water', 11, 14], ['icetea', 9, 10], ['cola-zero', 7, 10], ['redbull-sf', 6, 10]] },
    { id: 'KG42', code: 'KG.42', campusId: 'groenplaats', floor: 4, location: 'Cafetaria (411), achteraan', type: 'drank', x: 26, y: 59, status: 'ok', lastRefillHoursAgo: 8,
      slots: [['water', 12, 14], ['water-bruis', 10, 12], ['icetea', 7, 10], ['fanta', 6, 10]] },
    { id: 'KG43-kh6k', code: 'KG.43', campusId: 'groenplaats', floor: 4, location: 'Bij trappenhal naast 412', type: 'snack', x: 29, y: 57, status: 'ok', lastRefillHoursAgo: 14,
      // gezonde snacks; ook hier is Kinder Bueno op
      slots: [['bueno', 0, 8], ['proteinbar', 4, 6], ['notenmix', 5, 6], ['appel', 6, 8], ['lays', 5, 8], ['mms', 3, 8]] },

    // ---------- Verdiep 5 ----------
    { id: 'KG51', code: 'KG.51', campusId: 'groenplaats', floor: 5, location: 'Aan STIP (501)', type: 'drank', x: 24, y: 60, status: 'ok', lastRefillHoursAgo: 96,
      // al 4 dagen niet bijgevuld: bijna leeg, een vak volledig op
      slots: [['water', 2, 14], ['cola', 0, 10], ['fanta', 1, 10], ['cola-zero', 2, 10]] },
  ],
};
