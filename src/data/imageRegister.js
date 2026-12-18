/**
 * IMAGE REGISTER (brief §13 / Appendix A, D & E)
 * ---------------------------------------------------------------
 * Free Unsplash photos (Unsplash+ / premium excluded), sourced from the discovery
 * links given in the brief. They are ILLUSTRATIVE ONLY: they do not show KERNVEX
 * facilities, staff, machinery, products or projects, and every slot is badged
 * "Illustrative" on the site. Replace them with genuine KERNVEX photography as it
 * becomes available. Licence: Unsplash Licence (https://unsplash.com/license) —
 * check the licence for each photo again before publication.
 *
 * To swap in a genuine photo: put the optimised file in /public/images/ and replace the
 * entry's `id` with `src: '/images/your-file.webp'`.
 * Director portraits: company-supplied only — never stock or AI (Appendix D).
 */
const U = (id, credit, page, alt) => ({ id, credit, page: `https://unsplash.com/photos/${page}`, alt });

export const IMAGES = {
  hero: [
    U('1781330173666-11f8818d6eb2', 'Daniel Miksha', 'a-row-of-complex-industrial-machinery-in-a-modern-facility-K-AGcjpmU-c', 'Row of industrial machinery in a modern facility'),
    U('1717386255773-1e3037c81788', 'Homa Appliances', 'a-large-machine-in-a-large-building-pWUyHVJgLhg', 'Large machine in an industrial building'),
    U('1787422429941-b1966d776195', 'PJ Wallace', 'person-walking-through-industrial-factory-iE8gGyIrAAw', 'Person walking through an industrial factory'),
  ],
  facility: [
    U('1717386255773-1e3037c81788', 'Homa Appliances', 'a-large-machine-in-a-large-building-pWUyHVJgLhg', 'Industrial production facility'),
    U('1647427060118-4911c9821b82', 'Simon Kadula', 'a-factory-filled-with-lots-of-orange-machines-8gr6bObQLOI', 'Factory with automated machines'),
  ],
  consulting: [
    U('1517048676732-d65bc937f952', 'Dylan Gillis', 'people-sitting-on-chair-in-front-of-table-while-holding-pens-during-daytime-KdeqA3aTnBY', 'Business strategy meeting'),
    U('1542744173-8e7e53415bb0', 'Campaign Creators', 'man-standing-in-front-of-people-sitting-beside-table-with-laptop-computers-gMsnXqILjp4', 'Business review presentation'),
    U('1758691737543-09a1b2b715fa', 'Vitaly Gariev', 'diverse-group-of-people-in-a-modern-office-meeting-5V6KbvRcnV8', 'Planning meeting in a modern office'),
  ],
  engineering: [
    U('1769147339214-076740872485', 'EnCata PD', 'two-metal-mechanical-parts-on-engineering-blueprints-SRqJ3eli-4I', 'Mechanical parts on engineering drawings'),
    U('1780034766288-9b436534d428', 'Raymond Sime', 'schuck-group-ruler-with-metal-parts-and-technical-drawings-KCgTyuYE5JA', 'Metal parts with technical drawings'),
    U('1606337321936-02d1b1a4d5ef', 'Pavel Neznanov', 'metal-gears-and-mechanical-machine-parts-w95Fb7EEcjE', 'Gears and mechanical machine parts'),
  ],
  project: [
    U('1621905252507-b35492cc74b4', 'Emmanuel Ikwuegbu', 'person-in-hard-hat-and-shirt-zWOgsj3j0wA', 'Engineer in a hard hat on site'),
    U('1747999918007-e3442cabb23a', 'TECNIC Bioprocess Solutions', 'a-worker-is-concentrating-at-multiple-computer-screens-SQkt_CJ-ARs', 'Engineer monitoring a project at multiple screens'),
    U('1748027869634-fc2e545cfb0c', 'Citadel Life Safety', 'a-construction-worker-is-examining-a-door-K4dBR3TiH4U', 'Site inspection'),
  ],
  cnc: [
    U('1740209475472-aa7d280f7452', 'aluminum Zheng ji', 'a-machine-that-is-cutting-a-piece-of-metal-sxtClAGwRck', 'CNC machine cutting metal'),
    U('1666634157070-6fd830fb5672', 'Sven Daniel', 'metal-rod-machining-on-lathe-eaanLTG7TCU', 'Metal rod being turned on a lathe'),
    U('1666618090858-fbcee636bd3e', 'Sven Daniel', 'a-close-up-of-a-machine-DV_rG1mjDxs', 'Machining close-up'),
  ],
  vmc: [
    U('1666618090858-fbcee636bd3e', 'Sven Daniel', 'a-close-up-of-a-machine-DV_rG1mjDxs', 'Machining centre close-up'),
    U('1740209475472-aa7d280f7452', 'aluminum Zheng ji', 'a-machine-that-is-cutting-a-piece-of-metal-sxtClAGwRck', 'Spindle cutting a metal workpiece'),
    U('1694532476388-afaab4a379f3', 'Jonathan Castañeda', 'a-milling-machine-cutting-a-piece-of-wood-ywXd8UB4_LM', 'Milling machine in operation'),
  ],
  laser: [
    U('1764114235891-66ff86abaf87', 'Zoshua Colah', 'industrial-laser-cutter-working-on-metal-sheet-x0Q7F6h-dXk', 'Industrial laser cutter on sheet metal'),
    U('1735494033576-9c882e80504c', 'Cemrecan Yurtman', 'a-machine-cutting-a-piece-of-metal-with-sparks-thdb7o0nLyc', 'Laser cutting metal with sparks'),
    U('1738162837451-2041c1418f54', 'Cemrecan Yurtman', 'a-machine-that-is-cutting-a-piece-of-metal-qk2i7n39-B0', 'Cutting head working on metal'),
  ],
  sheet: [
    U('1764114235896-034c8772de01', 'Zoshua Colah', 'industrial-laser-cutter-working-on-metal-sheet-4enstJBOGww', 'Sheet metal processing'),
    U('1564182842834-681b7be6de4b', 'Spencer Davis', 'person-measuring-metal-frame-in-workshop-QTKwYmMumfk', 'Measuring a fabricated metal frame'),
    U('1598302936625-6075fbd98dd7', 'Josh Beech', 'person-grinding-metal-beam-with-sparks-tXJhAFVOHVk', 'Grinding a metal beam'),
  ],
  roll: [
    U('1787672357830-ef4281855d47', 'Divaris Shirichena', 'metal-roll-forming-machine-in-factory-JYzPqRKuhn4', 'Metal roll-forming machine'),
    U('1538474705339-e87de81450e8', 'Samuel Sianipar', 'grayscale-photography-of-metal-pipes-scUBcasSvbE', 'Formed metal profiles'),
  ],
  tube: [
    U('1586057285471-2f78bffaf074', 'Danylo Sorokin', 'blue-and-white-metal-pipe-rYQlRntSU0E', 'Formed metal tube'),
    U('1538474705339-e87de81450e8', 'Samuel Sianipar', 'grayscale-photography-of-metal-pipes-scUBcasSvbE', 'Metal tubes'),
    U('1646009445351-b8192e095f3a', 'Roger Starnes Sr', 'a-close-up-of-a-bunch-of-pipes-on-a-wall-uSfiDo13ois', 'Bent tube assemblies'),
  ],
  diecast: [
    U('1751979362679-8687eb4d9301', 'Joseph Grieveson', 'molten-metal-is-being-poured-into-molds-hJqaSkr796w', 'Molten metal poured into moulds'),
    U('1723632670536-e3104577a19c', 'Diecasting Mould', 'a-couple-of-metal-parts-sitting-on-top-of-a-table-D60xwIqu-jA', 'Die-cast metal parts'),
    U('1727372416961-131342689e1e', 'Salvador Escalante', 'a-pile-of-metal-parts-sitting-next-to-each-other-oFe9f0VHEEc', 'Finished cast components'),
  ],
  injection: [
    U('1730705788367-dbd288c40ee7', 'RPWORLD', 'a-factory-filled-with-lots-of-machines-and-machinery-IWJNXtezL2I', 'Injection moulding machines'),
    U('1532186773960-85649e5cb70b', 'Louis Reed', 'robotic-arm-on-circuit-board-wSTCaQpiLtc', 'Automated nozzle over a part'),
  ],
  powder: [
    U('1759159091245-fc043faacddc', 'Hans Westbeek', 'person-in-hazmat-suit-holding-a-circular-object-NKjCkOZ6CDo', 'Operator in protective suit for coating'),
    U('1571989928659-6da14ecfec42', 'Han Chenxu', 'orange-industrial-machine-covered-with-white-textiles-dzUgmHwONrw', 'Industrial finishing equipment'),
  ],
  gfrp: [
    U('1739117296710-6f1fb589cc08', 'Khang Nguyen', 'a-man-working-on-a-machine-in-a-factory-FW1vmwIbBhI', 'Composite manufacturing work'),
    U('1596630746584-70e37fe6c313', 'Charlotte Harrison', 'white-and-gray-metal-pipe-yXyxFNhAuIw', 'Finished composite structure'),
  ],
  pcb: [
    U('1640955785023-1854685dae05', 'Vishnu Mohanan', 'microchip-placement-on-circuit-board-zs4gtT8thO0', 'Microchip placement on a circuit board'),
    U('1675602488512-bdd631490fcb', 'Bermix Studio', 'a-close-up-of-a-computer-chip-on-a-printed-circuit-board-tTurhPw9bwQ', 'Chip on a printed circuit board'),
    U('1517077304055-6e89abbf09b0', 'Chris Ried', 'tilt-shift-photography-of-green-computer-motherboard-bN5XdU-bap4', 'Populated circuit board'),
  ],
  electrical: [
    U('1780034766312-73825064806c', 'Raymond Sime', 'open-industrial-electrical-control-panel-with-wires-and-modules-NAchd3UmxXo', 'Industrial control panel with wiring'),
    U('1544724569-5f546fd6f2b5', 'Markus Spiske', 'electrical-switch-box-with-circuit-breakers-kK7uPfb2YWU', 'Switch box with circuit breakers'),
    U('1783419482520-2f8b80a40369', 'Aleksandr Lyaptsev', 'electrical-control-panel-with-multiple-modules-and-intricate-wiring-lTAh5dGmN-8', 'Control panel modules and wiring'),
  ],
  magnet: [
    U('1681108212545-04cabe9cf771', 'Trophim Laptev', 'a-group-of-three-metal-cylinders-sitting-next-to-each-other-tzs6YfTZ2ps', 'Metal cylinder components'),
    U('1596877454778-9103606a5349', 'Mika Baumeister', 'black-and-red-round-device-9LeEVZ6czAU', 'Round magnetic component'),
  ],
  assembly: [
    U('1589793463357-5fb813435467', 'Remy Gieling', 'people-working-at-factory-assembly-line-KP6XQIEjjPA', 'Factory assembly line'),
    U('1777383975764-bec6f5cabf00', 'Lilian Do Khac', 'robotic-arms-assembling-a-car-chassis-on-a-factory-line-EyqUxJuOb1Q', 'Robotic assembly line'),
    U('1567789884554-0b844b597180', 'Lenny Kuhne', 'gray-vehicle-being-fixed-inside-factory-using-robot-machines-jHZ70nRk7Ns', 'Automated assembly'),
  ],
  weld: [
    U('1504328345606-18bbc8c9d7d1', 'Christopher Burns', 'man-using-welding-machine-Wiu3w-99tNg', 'Welder at work'),
    U('1455165814004-1126a7199f9b', 'Rob Lambert', 'welder-working-on-metal-with-sparks-9Q_pLLP_jmA', 'Welder with protective helmet and gloves'),
    U('1698664683348-f9f35b809821', 'Morteza Mohammadi', 'a-welder-working-on-a-piece-of-metal-ZkvJnta6bAI', 'Fabrication welding'),
  ],
  wind: [
    U('1548337138-e87d889cc369', 'Nicholas Doherty', 'white-electic-windmill-pONBhDyOFoM', 'Wind turbine'),
    U('1595437193398-f24279553f4f', 'Nazrin Babashova', 'white-wind-turbine-on-top-of-a-building-iKjAj_oq-IE', 'Small wind turbine on a building'),
    U('1562519990-50eb51e282b2', 'Thomas Réaubourg', 'white-windmill-during-daytime-JRUVbgJJTBM', 'Wind turbine in daylight'),
  ],
  solar: [
    U('1509391366360-2e959784a276', 'American Public Power Association', 'solar-panels-on-green-field-513dBrMJ_5w', 'Ground-mounted solar panels'),
    U('1624397640148-949b1732bb0a', 'Bill Mead', 'person-installing-solar-panel-on-roof-wmaP3Tl80ww', 'Rooftop solar installation'),
    U('1668097613572-40b7c11c8727', 'Markus Spiske', 'a-person-working-on-a-solar-panel-rNn_TU8dvoY', 'Technician working on a solar panel'),
  ],
  hybrid: [
    U('1762381157166-f51ac99ab412', 'Bernd Dittrich', 'wind-turbines-and-solar-panels-in-a-rural-landscape-gFud7-XmQvk', 'Wind turbines and solar panels together'),
  ],
  trading: [
    U('1605732562742-3023a888e56e', 'Aron Yigin', 'stacked-orange-shipping-containers-sNY6B9NsPP8', 'Shipping containers for global trade'),
    U('1785314981488-8345bc70dc92', 'Richard Williams', 'a-wall-of-stacked-colorful-shipping-containers-HRsoSaOLXqA', 'Stacked shipping containers'),
  ],
  quality: [
    U('1758873263563-5ba4aa330799', 'Hans Westbeek', 'hands-using-a-digital-caliper-to-measure-metal-part-_luiFaaZU6k', 'Digital caliper measuring a metal part'),
    U('1747999827332-163aa33cd597', 'TECNIC Bioprocess Solutions', 'a-man-measures-a-metal-component-carefully-EA7QL-GJWRM', 'Dimensional inspection of a component'),
    U('1563448448467-7fc866d214bb', 'Aswin Anand', 'gray-dial-caliper-0Hmh461Goog', 'Dial caliper'),
  ],
  // ---- Management consultancy ----
  strategy: [
    U('1758873269181-270f5b7fc6aa', 'Vitaly Gariev', 'woman-presenting-a-business-strategy-to-colleagues-NNFACGKyzZw', 'Business strategy presentation'),
    U('1758873269013-d914addd5d3b', 'Vitaly Gariev', 'man-presenting-ideas-on-whiteboard-to-colleagues-QiUWAuFleVg', 'Presenting ideas on a whiteboard'),
    U('1758691736872-61a1f75fe2d5', 'Vitaly Gariev', 'team-collaborating-with-sticky-notes-on-glass-wall-TSyD0nGc0Bs', 'Team planning with sticky notes'),
    U('1532622785990-d2c36a76f5a6', 'Kaleidico', 'two-people-drawing-on-whiteboard-26MJGnCM0Wc', 'Process mapping on a whiteboard'),
    U('1581091877018-dac6a371d50f', 'ThisisEngineering', 'two-colleagues-discussing-ideas-at-whiteboard-uOhBxB23Wao', 'Engineers discussing ideas at a whiteboard'),
  ],
  analytics: [
    U('1551288049-bebda4e38f71', 'Luke Chesser', 'graphs-of-performance-analytics-on-a-laptop-screen-JKUTrJ4vK00', 'Performance analytics dashboard'),
    U('1763038311036-6d18805537e5', 'Apex Virtual Education', 'woman-working-on-laptop-with-charts-and-graphs-KNQUEQwTCY4', 'Reviewing charts and graphs'),
    U('1686061594225-3e92c0cd51b0', '1981 Digital', 'a-computer-screen-with-a-bunch-of-data-on-it-bMWHu8wU1Vk', 'Operational data on screen'),
  ],
  operations: [
    U('1761195696590-3490ea770aa1', 'Trans Russia', 'men-observe-automated-conveyor-belt-system-in-warehouse-4nfPgBofTs4', 'Reviewing an automated conveyor system'),
    U('1598299803204-b73796f43289', 'Sam Moghadam', 'man-operating-industrial-factory-machinery-bN_aaTKfwM0', 'Operator running factory machinery'),
  ],
  partnership: [
    U('1758519288905-38b7b00c1023', 'Vitaly Gariev', 'two-businessmen-shaking-hands-across-a-table-lZXX-QVdyXY', 'Business partners shaking hands'),
    U('1521791136064-7986c2920216', 'Cytonn Photography', 'two-people-shaking-hands-n95VMLxqM2I', 'Agreement handshake'),
  ],
  // ---- Engineering consultancy ----
  drawing: [
    U('1503387837-b154d5074bd2', 'Daniel McCullough', 'person-drafting-on-blueprint--FPFq_trr2Y', 'Drafting on a blueprint'),
    U('1581092160562-40aa08e78837', 'ThisisEngineering', 'engineer-measuring-technical-drawings-on-desk-WDCE0T4khsE', 'Engineer measuring technical drawings'),
    U('1603901622056-0a5bee231395', 'Lucas Kepner', 'architectural-blueprints-with-drafting-tools-Yn8D5B8C-eY', 'Blueprints and drafting tools'),
    U('1764740109279-c7a8abd78821', 'Vooglam Eyewear', 'desk-with-laptop-blueprints-and-tools-0dhIl78b__o', 'Design desk with laptop and drawings'),
  ],
  prototype: [
    U('1758387933125-5ac945b4e2cd', 'Jakub Żerdzicki', 'close-up-of-a-3d-printer-in-operation-IrpcG2ZcOuM', '3D printer producing a prototype'),
    U('1611117775350-ac3950990985', 'Minku Kang', '3d-printers-creating-blue-plastic-cylinders-aCniNTiIFd8', 'Row of 3D printers making parts'),
    U('1758435170505-e9b2772348c1', 'Jakub Żerdzicki', '3d-printer-with-orange-accents-on-workbench-gJ8bkUlUFkY', 'Prototype printer on a workbench'),
  ],
  testing: [
    U('1581092160607-ee22621dd758', 'ThisisEngineering', 'student-operating-machinery-in-engineering-workshop-omrpeqLz6Po', 'Engineer testing in a workshop'),
    U('1581092334651-ddf26d9a09d0', 'ThisisEngineering', 'man-in-brown-jacket-using-a-machine-fr5h_07OrPI', 'Engineer operating test equipment'),
    U('1745571479662-54a2ad1c747f', 'Maxim Tolchinskiy', 'someone-is-working-on-a-circuit-board-Ila_9WOmPHA', 'Testing an electronic assembly'),
  ],
  // ---- Project management ----
  site: [
    U('1768926968986-a88590ce5025', 'Wasif Ali', 'construction-workers-in-hard-hats-and-safety-vests-on-site-fBtNXtM4o3k', 'Site team in hard hats and safety vests'),
    U('1716037991590-c975184b37df', 'Wesley Pacífico', 'a-woman-wearing-a-hard-hat-holding-a-piece-of-paper-MThcHX1xBAs', 'Engineer reviewing plans on site'),
    U('1786744026397-32dade526eaa', 'Florian Haider', 'industrial-construction-site-from-above-seHtvl29J78', 'Aerial view of an industrial construction site'),
    U('1742112125630-dd2955dd6120', 'RONNAKORN TRIRAGANON', 'construction-workers-are-inspecting-plans-on-the-jobsite-tEepjQhromE', 'Inspecting plans on the jobsite'),
  ],
  planning: [
    U('1608303588026-884930af2559', 'Pedro Miranda', 'people-reviewing-architectural-blueprints-on-desk-3QzMBrvCeyQ', 'Team reviewing project drawings'),
    U('1531403009284-440f080d1e12', 'Alvaro Reyes', 'person-working-on-blue-and-white-paper-on-board-qWwpHwip31M', 'Project planning board'),
    U('1768055105012-4c53791b2877', 'Jakub Żerdzicki', 'hand-checking-off-items-on-a-to-do-list-fXlL5I0IvK0', 'Checking off project tasks'),
    U('1758873272412-7166447a94ae', 'Vitaly Gariev', 'two-people-discussing-a-diagram-on-a-chalkboard-wall-1tWSpIVPi78', 'Discussing a project diagram'),
  ],
  install: [
    U('1581091212991-8891c7d4bd9b', 'ThisisEngineering', 'engineers-working-in-automotive-factory-WjOWazUPAss', 'Engineers commissioning factory equipment'),
    U('1496247749665-49cf5b1022e9', 'Ant Rozetsky', 'interior-of-large-industrial-factory-SLIFI67jv5k', 'Large industrial production hall'),
    U('1717386255773-a456c611dc4e', 'Homa Appliances', 'industrial-manufacturing-machine-control-panel-_XDK4naBbgw', 'Machine control panel at handover'),
    U('1768128834406-f5b1b962af9d', 'waa towaw', 'industrial-plant-illuminated-at-night-with-complex-machinery-qObu9oxpjSs', 'Industrial plant at night'),
  ],
  // person: intentionally empty — director portraits must be company-supplied.
};

/** Build an optimised Unsplash URL (WebP/AVIF via auto=format, per brief §13). */
export const imgUrl = (entry, w = 1600) =>
  entry.src || `https://images.unsplash.com/photo-${entry.id}?auto=format&fit=crop&w=${w}&q=78`;

export const pickImage = (kind, n = 0) => {
  const list = IMAGES[kind];
  return list && list.length ? list[n % list.length] : null;
};
