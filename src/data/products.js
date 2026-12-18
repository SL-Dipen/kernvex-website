// DEMO / SAMPLE catalogue. Names, codes and specs are placeholders to demonstrate the layout.
// Real data (names, codes, drawings, approved specs, photos) must come from KERNVEX (brief §8, App. B).
const spec = (process) => ({
  Material: 'To be confirmed',
  Process: process,
  Configurations: 'To be confirmed',
  'Tolerance / rating': 'On approval',
});

export const PRODUCT_CATEGORIES = [
  'Machined Components', 'Sheet-Metal Products', 'Castings & Mouldings',
  'Electrical & Electronics', 'Magnets', 'Renewable Energy',
];

export const PRODUCTS = [
  { slug: 'sample-precision-machined-part', code: 'KVX-SMP-001', name: 'Precision Machined Component', category: 'Machined Components',
    kind: 'cnc', description: 'Sample listing showing how a CNC / VMC machined component will appear, with code, specifications and datasheet.',
    specs: spec('CNC / VMC machining'), applications: ['OEM assemblies', 'Industrial machinery'], capability: 'cnc-machining', featured: true },
  { slug: 'sample-sheet-metal-enclosure', code: 'KVX-SMP-002', name: 'Sheet-Metal Enclosure', category: 'Sheet-Metal Products',
    kind: 'sheet', description: 'Sample listing for a formed and powder-coated sheet-metal enclosure.',
    specs: spec('Laser cutting, bending, powder coating'), applications: ['Control panels', 'Equipment housings'], capability: 'sheet-metal-processing', featured: true },
  { slug: 'sample-aluminium-casting', code: 'KVX-SMP-003', name: 'Aluminium Die-Cast Housing', category: 'Castings & Mouldings',
    kind: 'diecast', description: 'Sample listing for an aluminium die-cast housing with machined features.',
    specs: spec('Aluminium die casting, machining'), applications: ['Industrial equipment', 'Electrical housings'], capability: 'aluminium-die-casting', featured: false },
  { slug: 'sample-moulded-component', code: 'KVX-SMP-004', name: 'Moulded Polymer Component', category: 'Castings & Mouldings',
    kind: 'injection', description: 'Sample listing for an injection-moulded polymer part.',
    specs: spec('Injection moulding'), applications: ['Enclosures', 'Assemblies'], capability: 'injection-moulding', featured: false },
  { slug: 'sample-control-panel', code: 'KVX-SMP-005', name: 'Control Panel Assembly', category: 'Electrical & Electronics',
    kind: 'electrical', description: 'Sample listing for a wired control panel assembly with test documentation.',
    specs: spec('Panel build, wiring, testing'), applications: ['Machinery control', 'Renewable systems'], capability: 'electrical-electronics', featured: true },
  { slug: 'sample-pcb-assembly', code: 'KVX-SMP-006', name: 'PCB Assembly', category: 'Electrical & Electronics',
    kind: 'pcb', description: 'Sample listing for a populated and tested printed circuit board assembly.',
    specs: spec('SMT assembly, inspection, testing'), applications: ['Electronics', 'Instrumentation'], capability: 'pcb-manufacturing', featured: false },
  { slug: 'sample-magnet-assembly', code: 'KVX-SMP-007', name: 'Industrial Magnet Assembly', category: 'Magnets',
    kind: 'magnet', description: 'Sample listing for a magnetic component or assembly.',
    specs: spec('Magnetising, inspection'), applications: ['Industrial equipment', 'Separation'], capability: 'industrial-magnets', featured: false },
  { slug: 'sample-vawt', code: 'KVX-SMP-008', name: 'Vertical Axis Wind Turbine', category: 'Renewable Energy',
    kind: 'wind', description: 'Sample listing for a small vertical axis wind turbine system.',
    specs: spec('Fabrication, GFRP, assembly'), applications: ['Small wind power', 'Solar-wind hybrid'], capability: 'gfrp-manufacturing', featured: true },
];
