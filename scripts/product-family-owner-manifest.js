const routes = [
  { file: 'en/cg-engine.html', language: 'en', family: 'cg' },
  { file: 'en/cb-engine.html', language: 'en', family: 'cb' },
  { file: 'en/horizontal-engine.html', language: 'en', family: 'horizontal' },
  { file: 'en/engine-parts.html', language: 'en', family: 'parts' },
  { file: 'es/motor-cg.html', language: 'es', family: 'cg' },
  { file: 'es/motor-cb.html', language: 'es', family: 'cb' },
  { file: 'es/motor-horizontal.html', language: 'es', family: 'horizontal' },
  { file: 'es/repuestos-motor.html', language: 'es', family: 'parts' },
  { file: 'pt/motor-cg.html', language: 'pt', family: 'cg' },
  { file: 'pt/motor-cb.html', language: 'pt', family: 'cb' },
  { file: 'pt/motor-horizontal.html', language: 'pt', family: 'horizontal' },
  { file: 'pt/pecas-de-motor.html', language: 'pt', family: 'parts' },
  { file: 'ru/dvigatel-cg.html', language: 'ru', family: 'cg' },
  { file: 'ru/dvigatel-cb.html', language: 'ru', family: 'cb' },
  { file: 'ru/gorizontalnyj-dvigatel.html', language: 'ru', family: 'horizontal', protected: true },
  { file: 'ru/zapchasti-dvigatelya.html', language: 'ru', family: 'parts' },
  { file: 'ar/cg-engine.html', language: 'ar', family: 'cg', dir: 'rtl' },
  { file: 'ar/cb-engine.html', language: 'ar', family: 'cb', dir: 'rtl' },
  { file: 'ar/horizontal-engine.html', language: 'ar', family: 'horizontal', dir: 'rtl' },
  { file: 'ar/engine-parts.html', language: 'ar', family: 'parts', dir: 'rtl' },
  { file: 'fr/cg-engine.html', language: 'fr', family: 'cg' },
  { file: 'fr/cb-engine.html', language: 'fr', family: 'cb' },
  { file: 'fr/horizontal-engine.html', language: 'fr', family: 'horizontal' },
  { file: 'fr/engine-parts.html', language: 'fr', family: 'parts' }
];

const locales = {
  en: {
    labels: {
      approvedHeading: 'Engine Series & Specifications', model: 'Model', nominal: 'Nominal class',
      actual: 'Actual displacement', boreStroke: 'Bore × stroke', maxPower: 'Max power', maxTorque: 'Max torque',
      compression: 'Compression ratio', netWeight: 'Net weight', grossWeight: 'Gross weight (pkg)',
      dimensions: 'Overall dimensions', packageDimensions: 'Export carton dimensions', cooling: 'Cooling', start: 'Starting method',
      starterPosition: 'Electric-starter position', clutch: 'Clutch', gears: 'Transmission', options: 'Supplemental options',
      marketReference: 'Market/search reference', applications: 'Applications', checklist: 'Information needed for quotation',
      familyOptions: 'Engine Configurations & Options', parts: 'Parts categories', category: 'Category', examples: 'Examples',
      related: 'Related product and company pages', faq: 'FAQ', contact: 'Send an inquiry', products: 'All products',
      about: 'About the factory', email: 'Email sales', carburetor: 'Carburetor',
      hwHeading: 'HW Water Heavy-Duty Specifications (200–350 cc)',
      hwNote: 'Single-cylinder, 4-stroke vertical water-cooled architecture with cooling fins, 1.5 L oil capacity, 20-roller one-way starter clutch, and high-output DC magneto. Pressure-splash lubrication, CDI ignition, electric/kick start, manual wet multi-plate clutch. Standard 5-speed forward transmission (compatible with external reverse gearboxes).',
      horizontalCatalogHeading: 'Catalog & Reference Horizontal Specifications (110–150 cc)',
      horizontalCatalogNote: '110/125/130 specs reflect the owner catalog (10° inclined OHC four-stroke, AC CDI ignition, automatic wet multi-plate clutch, 4-speed constant mesh; note CX152FMH-6 is our 110cc-platform bored-out 125cc-class nominal model with 107 ml actual displacement, and CX152FMH-5B (130) is the catalog designation for the 54 × 54 mm square-bore 123.67 ml class); 140 cc (CX1P56FMJ) and 150 cc (CX1P60FMJ) reflect standard YX-class reference metrics (manual or semi-automatic clutch; CX1P60FMJ uses an internal cylinder-head oil circuit with no external oil radiator).',
      horizontalMarketFitmentHeading: 'Core Configuration & Overseas Market Fitment Matrix (110–150 cc)',
      horizontalMarketFitmentColumns: ['Version / Market Search', 'Model & Cross-Reference Code', 'Clutch & Transmission', 'Target Vehicles', 'Core B2B Fitment Value'],
      horizontalMarketFitmentRows: [
        ['Wave 110 / 125-Class Dual-Clutch / Semi-Automatic', 'CX152FMH-5B (106.7 mL) & CX152FMH-6 (110cc-platform bored-out 125cc-class nominal model, 107 mL actual · Ref. 1P52FMH)', 'Dual-clutch / automatic centrifugal semi-automatic, 4-speed', 'Honda Wave 110, Thai Honda 110, C110, Cub & underbone motorcycles', 'Standard OEM-pattern replacement for commuter underbone fleets with upper/lower starter options'],
        ['Direct Bolt-On 130cc Upgrade', 'CX152FMH-5B (130) (123.67 mL · 54×54 mm · Ref. 1P54FMI)', 'Dual-clutch semi-auto or manual wet multi-plate, 4-speed', 'Wave 110 / 110cc–125cc underbone frames upgrading load & gradeability', 'Direct bolt-on replacement on Wave 110 / 110cc chassis mounts with zero frame cutting or welding'],
        ['Single-Clutch Motorcycle & Light Tricycle (110–150cc)', 'CX152FMH-5B / CX1P56FMJ (140cc) / CX1P60FMJ (150cc)', 'Single-clutch manual wet multi-plate, 4-speed (optional built-in reverse / 1+1)', 'Two-wheel commuter/pit-bike motorcycles & light cargo tricycles', 'Covers two-wheel manual builds AND light utility tricycles with reverse option in 50-unit mixed loads']
      ],
      horizontalMarketFitmentNote: 'Every horizontal configuration above (110cc / 125cc / 130cc / 140cc / 150cc) shares factory 2D dual-mount coordinates (60.5 mm rear / 81 mm up, 170.5 mm rear / 26 mm down) and supports 50-unit mixed-model ordering.',
      packingScopeHeading: 'Standard Export Packing & Accessory Scope',
      packingScopeBody: 'Complete engines ship with the core engine assembly and factory stator/rotor coils. Ancillary items (kick-starter lever, gearshift lever, intake manifold, carburetor such as PZ26/PZ27/PZ30, CDI/regulator/relay kit, and carton or 12-unit palletized export packing) are explicitly confirmed on your order BOM / Proforma Invoice before shipment.'
    },
    intro: {
      cg: 'CHIXIANG MOTOR supplies CG air-cooled and approved CG water-cooled engine families for international B2B distributors, assembly projects and replacement markets.',
      cb: 'CHIXIANG MOTOR supplies CB150, CB200-C and CB250 air-cooled motorcycle engines for qualified wholesale, assembly and replacement projects.',
      horizontal: 'CHIXIANG MOTOR supplies compact CX horizontal air-cooled engines in approved 110–150 cc nominal classes for wholesale and assembly projects.',
      parts: 'CHIXIANG MOTOR supplies motorcycle and cargo-tricycle engine parts for distributor stock, assembly support and after-sales service.'
    },
    values: {
      air: 'Air-cooled', water: 'Water-cooled', internalOil: 'Air-cooled with an internal cylinder-head oil circuit; no external oil radiator',
      electricKick: 'Electric / kick start', kickElectric: 'Kick or electric start', upperLower: 'Upper or lower for electric-start versions',
      manualWet: 'Manual wet multi-plate', autoWet: 'Automatic wet multi-plate', manualSemi: 'Manual or semi-automatic', manual: 'Manual clutch', five: '5-speed constant mesh', fiveRotaryReverse: '5-speed rotary (optional reverse)',
      four: '4 gears', fourConstant: '4-speed constant mesh', reverse: 'Built-in reverse or 1+1 gearbox configuration available'
    },
    applications: {
      cg: ['Work and street motorcycles', 'Cargo-tricycle or ATV configurations when ordered for that application', 'Distributor replacement and assembly projects'],
      cb: ['Street, utility, and off-road motorcycles (150cc / 200cc / 250cc platforms)', 'Distributor replacement stock', 'Qualified motorcycle assembly projects'],
      horizontal: ['Mopeds, pit bikes and light enduro applications', 'Light ATV and OEM motorcycle assembly projects', 'Distributor wholesale supply'],
      parts: ['Distributor spare-parts stock', 'Engine assembly and maintenance support', 'After-sales service for matching engine families']
    },
    checklist: {
      engine: ['Target engine model or nominal displacement', 'Quantity and destination market', 'Starting, clutch, transmission and reverse configuration', 'Vehicle application and any interface requirements'],
      parts: ['Engine code and part name', 'Clear part photo or reference sample when available', 'Required quantity', 'Destination market']
    },
    marketNote: 'YX names are Russian-market search and selection references. These CX engines are manufactured by CHIXIANG MOTOR; YX is not the product brand or manufacturer.',
    familyCards: [
      ['CG balance-shaft configuration', 'For motorcycle applications, a balance shaft helps reduce single-cylinder vibration and improve running smoothness, with 5-speed (1-N-2-3-4-5), rotary, or built-in reverse gearboxes tailored to the platform.'],
      ['Tsunami water-cooled family', 'A strengthened CG water-cooled family featuring dual cooling fins and enlarged sump oil capacity for sustained heavy-duty thermal stability in cargo-tricycle and utility platforms.'],
      ['HW Water heavy-duty family', 'A heavy-duty CG water-cooled upgrade with cooling fins, 1.5 L oil capacity, heavy-duty internal parts, a 20-roller one-way starter clutch and a high-output magneto. Standard 5-speed forward transmission (compatible with external reverse gearboxes).'],
      ['Automatic-clutch water-cooled family', 'Available only in CG150 and CG175 classes, with automatic centrifugal clutch. It is a separate family from built-in-reverse configurations.']
    ],
    partsCategories: [
      ['Cylinder Set', 'Cylinder blocks, pistons, rings and gasket kits (sized per displacement)'],
      ['Cylinder Head', 'Cylinder head assemblies, intake/exhaust ports and cam/valve seats'],
      ['Clutch Plate', 'Friction plates, steel plates, 20-roller one-way & heavy-duty clutch assemblies'],
      ['Magneto Coil', 'Stator coils (including high-output DC options) and rotor/flywheel assemblies'],
      ['Valve', 'Intake and exhaust valves paired per head and displacement specification'],
      ['Oil Pump', 'Oil pump assemblies and drive gears for pressurized splash lubrication'],
      ['Crankshaft', 'Crankshafts and connecting-rod assemblies matching exact stroke & pin specs'],
      ['Starting Shaft', 'Kick-starter shafts, return springs and ratchet gears'],
      ['Variable Shaft', 'Gearshift drums, shift forks and gear-selector shafts'],
      ['Main Shaft', 'Transmission main shafts, countershafts and constant-mesh gear sets'],
      ['Starter Motor', 'Electric starter motors (upper or lower mount depending on engine code)'],
      ['Bearings, Spark Plugs & Gears', 'Crankcase bearings, spark plugs and primary/timing drive gears'],
      ['Electrical & Ignition Parts', 'CDI units, voltage regulators/rectifiers, ignition coils and starter relays']
    ],
    partsMatrixHeading: 'Engine Platform Coverage & Fitment Checklist',
    partsMatrixColumns: ['Engine family', 'Core overhaul & wear parts supplied', 'Engineering interface checklist'],
    partsMatrixRows: [
      ['Horizontal CX (110–150 cc)', 'Cylinder set, head, clutch plates, magneto stator, 4-speed shafts, starter/shift shafts, AC CDI', 'Nominal/actual cc, bore size, manual vs. automatic/semi-auto clutch, upper/lower starter mount'],
      ['CG Air-Cooled (125–250 cc)', 'Cylinder & piston kit, pushrod/rocker head, 5-speed shafts, crankshaft, magneto, oil pump', 'Exact model code (CG125–CG250), bore × stroke, wristpin diameter, balance-shaft option'],
      ['CG Water & HW (150–350 cc)', 'Water-cooled cylinder/head, 20-roller one-way starter clutch (HW), high-output DC magneto, valves, gaskets, PZ30-matched parts', 'Standard SB vs. HW series, output shaft/spline, magneto plug pins, presence or absence of reverse gear'],
      ['CB Series (150–250 cc)', 'OHC chain-driven cylinder head, timing chain & tensioner, 5-speed transmission, crankshaft, clutch', 'Exact model (CB150 / CB200-C / CB250), displacement (149 / 197 / 223 cc), electrical connector style']
    ],
    partsMatrixNote: 'Parts can be consolidated into mixed container orders alongside complete engines (MOQ 50 engines / mixed-order support, ~10 working days regular lead time, FOB Guangzhou or major Chinese ports, manufacturing-defect warranty per executed sales contract / Proforma Invoice (verified via serial number + photo/video: settled via next-order replacement, credit note, or negotiated courier dispatch).',
    faq: {
      horizontal: [
        ['Can the 130cc horizontal engine directly replace a Wave 110 / 110cc engine without modifying the frame?', 'Yes. Our 130cc direct bolt-on upgrade (CX152FMH-5B (130), 123.67 mL / Ref. 1P54FMI) shares the exact 2D dual-mount chassis coordinates (60.5 mm rear / 81 mm up, 170.5 mm rear / 26 mm down) and 116.5 mm countershaft offset with standard Honda Wave 110 / 1P52FMH 110cc engines — no cutting or welding required.'],
        ['How do B2B buyers choose between Dual-Clutch (Semi-Automatic) and Single-Clutch horizontal engines?', 'Choose dual-clutch semi-automatic (CX152FMH-5B 106.7 mL, or CX152FMH-6 110cc-platform bored-out 125cc-class nominal model at 107 mL actual) for Honda Wave 110, Thai Honda 110, C110 and Cub commuter bikes; choose single-clutch manual (110–150cc including CX1P56FMJ 140cc and CX1P60FMJ 150cc) for manual-clutch motorcycles, pit bikes, and light cargo tricycles requiring an optional built-in reverse / 1+1 gearbox.'],
        ['What is the MOQ, starter position range, and mixed-container rule for 110–150cc horizontal engines?', 'Standard wholesale MOQ is 50 units with mixed-model loading across 110cc / 125cc / 130cc / 140cc / 150cc and matching spare parts (~10 working days FOB Guangzhou). Specify upper or lower electric-starter mount and dual vs. single clutch on your PI; manufacturing defects are covered per executed sales contract / Proforma Invoice.']
      ],
      engine: [
        ['How do you verify frame & driveline fitment?', 'Provide your target model and vehicle setup to verify four core engineering interfaces: mounting lug spacing, output-shaft spline teeth, magneto pole count, and international vs. rotary shift pattern.'],
        ['What OEM/ODM configurations are available?', 'Custom crankcase branding, export carton packaging, starting method, clutch type, and gear pattern (5-speed (1-N-2-3-4-5), rotary, or reverse options) are supported from 50-unit wholesale orders.'],
        ['Can matching spare parts ship with engines?', 'Yes. Cylinder kits, heads, clutches, crankcases, and electrical parts ship consolidated in the same mixed container as complete engines.']
      ],
      parts: [
        ['How do you match replacement parts by code?', 'Match via engine code, Chixiang PN / OEM reference, or sample measurement across bore × stroke, wristpin diameter, and magneto connector pin count.'],
        ['How is parts compatibility verified?', 'Parts are verified directly against engine platform specs, cylinder bore × stroke, spline tooth count, and stator pole configuration.'],
        ['Can parts ship with engine orders?', 'Yes. Overhaul kits, wear parts, and engine assemblies consolidate directly in 50-unit+ mixed wholesale containers.']
      ]
    },
    paths: { products: '/en/products', about: '/en/about', contact: '/en/contact', email: 'mailto:sales@chixiangmotor.com' }
  },
  es: {
    labels: {
      approvedHeading: 'Especificaciones técnicas de la serie', model: 'Modelo', nominal: 'Clase nominal',
      actual: 'Cilindrada real', boreStroke: 'Diámetro × carrera', maxPower: 'Potencia máx.', maxTorque: 'Torque máx.',
      compression: 'Compresión', netWeight: 'Peso neto', grossWeight: 'Peso bruto (empaque)',
      dimensions: 'Dimensiones', packageDimensions: 'Dimensiones caja exportación', cooling: 'Refrigeración', start: 'Arranque',
      starterPosition: 'Posición del arranque eléctrico', clutch: 'Embrague', gears: 'Transmisión', options: 'Opciones adicionales',
      marketReference: 'Referencia de mercado/búsqueda', applications: 'Aplicaciones', checklist: 'Información necesaria para cotizar',
      familyOptions: 'Configuraciones disponibles', parts: 'Categorías de repuestos', category: 'Categoría', examples: 'Ejemplos',
      related: 'Páginas relacionadas de productos y empresa', faq: 'Preguntas frecuentes', contact: 'Enviar una consulta', products: 'Todos los productos',
      about: 'Acerca de la fábrica', email: 'Enviar correo a ventas', carburetor: 'Carburador',
      hwHeading: 'Especificaciones HW Water de servicio pesado (200–350 cc)',
      hwNote: 'Arquitectura vertical monocilíndrica de 4 tiempos refrigerada por agua con aletas de enfriamiento, capacidad de aceite de 1,5 L, embrague de 20 rodillos y magneto CC de alta salida. Lubricación por presión y salpicadura, encendido CDI, arranque eléctrico/pedal y embrague manual multidisco húmedo. Transmisión estándar de 5 velocidades hacia adelante (compatible con cajas de reversa externas).',
      horizontalCatalogHeading: 'Especificaciones horizontales de catálogo y referencia (110–150 cc)',
      horizontalCatalogNote: 'Los datos de 110/125/130 cc provienen del catálogo oficial (4 tiempos inclinado 10° OHC, encendido CDI CA, embrague automático multidisco húmedo y 4 velocidades; CX152FMH-6 es nuestro modelo nominal clase 125 cc sobre plataforma 110 cc con 107 ml reales y CX152FMH-5B (130) corresponde a la versión de catálogo con diámetro × carrera cuadrado de 54 × 54 mm y 123.67 ml); 140 cc (CX1P56FMJ) y 150 cc (CX1P60FMJ) corresponden a valores estándar de referencia clase YX (embrague manual o semiautomático; CX1P60FMJ incorpora circuito interno de aceite en culata sin radiador externo).',
      horizontalMarketFitmentHeading: 'Configuración clave y compatibilidad por mercado (110–150 cc)',
      horizontalMarketFitmentColumns: ['Versión / Búsqueda en mercado', 'Modelo y código de referencia', 'Embrague y caja', 'Vehículos compatibles', 'Ventaja principal de reposición'],
      horizontalMarketFitmentRows: [
        ['Motor tipo Honda Wave 110 / clase 125 (doble embrague / semiautomático)', 'CX152FMH-5B (106.7 mL) y CX152FMH-6 (versión nominal clase 125 cc sobre plataforma 110 cc, 107 mL reales · Ref. 1P52FMH)', 'Doble embrague / semiautomático centrífugo, 4 velocidades', 'Honda Wave 110, Thai Honda 110, C110 y motos semiautomáticas', 'Repuesto estándar para flotas urbanas y reparto con arranque eléctrico superior o inferior'],
        ['Motor 130cc reemplazo directo sin modificaciones', 'CX152FMH-5B (130) (123.67 mL · 54×54 mm · Ref. 1P54FMI)', 'Doble embrague semiautomático o embrague manual, 4 velocidades', 'Chasis Wave 110 / 110cc–125cc que requieren mayor empuje en pendiente', 'Mismos puntos de anclaje que el 110cc: instalación directa sin cortar ni soldar el chasis'],
        ['Embrague sencillo para moto y motocarro / triciclo (110–150 cc)', 'CX152FMH-5B / CX1P56FMJ (140cc) / CX1P60FMJ (150cc)', 'Embrague sencillo manual multidisco, 4 velocidades (reversa integrada o 1+1 opcional)', 'Motocicletas de trabajo, pit bikes y triciclos / motocarros ligeros', 'Cubre motos de dos ruedas con embrague manual y motocarros ligeros con opción de reversa en pedido mixto']
      ],
      horizontalMarketFitmentNote: 'Todas estas configuraciones (110 / 125 / 130 / 140 / 150 cc) comparten las cotas de doble soporte del cárter (60.5 mm atrás / 81 mm arriba y 170.5 mm atrás / 26 mm abajo) y admiten pedidos mixtos desde 50 unidades.',
      packingScopeHeading: 'Alcance de empaque y accesorios de exportación',
      packingScopeBody: 'Cada motor se despacha como conjunto base con bobinas de estator/rotor de fábrica. Los accesorios complementarios (pedal de arranque, palanca de cambios, pipa de admisión, carburador tipo PZ26/PZ27/PZ30, kit eléctrico CDI/regulador/relé y empaque en caja o paletizado de 12 unidades) se confirman por escrito en la lista de pedido / Proforma antes del despacho.'
    },
    intro: {
      cg: 'CHIXIANG MOTOR suministra familias de motores CG refrigerados por aire y familias CG refrigeradas por agua aprobadas para distribuidores B2B, proyectos de ensamblaje y mercados de reposición.',
      cb: 'CHIXIANG MOTOR suministra motores CB150, CB200-C y CB250 refrigerados por aire para proyectos mayoristas, de ensamblaje y reposición.',
      horizontal: 'CHIXIANG MOTOR suministra motores horizontales CX compactos, refrigerados por aire, en clases nominales aprobadas de 110 a 150 cc.',
      parts: 'CHIXIANG MOTOR suministra repuestos para motores de motocicletas y trimotos de carga destinados a distribuidores, ensamblaje y servicio posventa.'
    },
    values: {
      air: 'Refrigerado por aire', water: 'Refrigerado por agua', internalOil: 'Refrigerado por aire con circuito interno de aceite en la culata; sin radiador externo',
      electricKick: 'Arranque eléctrico / pedal', kickElectric: 'Arranque por pedal o eléctrico', upperLower: 'Superior o inferior en versiones con arranque eléctrico',
      manualWet: 'Manual multidisco húmedo', autoWet: 'Automático multidisco húmedo', manualSemi: 'Manual o semiautomático', manual: 'Manual', five: '5 velocidades de engrane constante', fiveRotaryReverse: '5 velocidades rotativo (reversa opcional)',
      four: '4 velocidades', fourConstant: '4 velocidades de engrane constante', reverse: 'Configuración disponible con reversa integrada o caja 1+1'
    },
    applications: {
      cg: ['Motocicletas de trabajo y de calle', 'Configuraciones para trimoto de carga o ATV cuando se solicitan para esa aplicación', 'Reposición y proyectos de ensamblaje para distribuidores'],
      cb: ['Motocicletas de calle y off-road según configuración', 'Stock de reposición para distribuidores', 'Proyectos calificados de ensamblaje'],
      horizontal: ['Ciclomotores, pit bikes y enduro ligero', 'ATV ligero y proyectos de ensamblaje según configuración', 'Suministro mayorista para distribuidores'],
      parts: ['Stock mayorista de repuestos', 'Soporte para ensamblaje y mantenimiento', 'Servicio posventa de familias de motor compatibles']
    },
    checklist: {
      engine: ['Modelo objetivo o cilindrada nominal', 'Cantidad y mercado de destino', 'Configuración de arranque, embrague, transmisión y reversa', 'Aplicación del vehículo y requisitos de interfaz'],
      parts: ['Código del motor y nombre de la pieza', 'Foto clara o muestra de referencia cuando esté disponible', 'Cantidad requerida', 'Mercado de destino']
    },
    marketNote: 'Los nombres YX son referencias de mercado y búsqueda. Estos motores CX son fabricados por CHIXIANG MOTOR; YX no es la marca ni el fabricante del producto.',
    familyCards: [
      ['Configuración CG con eje balanceador', 'Para motocicletas, el eje balanceador reduce la vibración monocilíndrica y mejora la suavidad de marcha, con opciones de caja internacional de 5 velocidades, rotativa o con reversa integrada.'],
      ['Familia Tsunami refrigerada por agua', 'Familia CG reforzada con doble aleta de refrigeración y mayor capacidad de aceite para máxima estabilidad térmica bajo carga pesada continua en trimotos y vehículos utilitarios.'],
      ['Familia pesada HW Water', 'Actualización pesada CG con aletas, 1,5 L de aceite, componentes internos reforzados, embrague de 20 rodillos y magneto de alta salida. Transmisión estándar de 5 velocidades hacia adelante (compatible con cajas de reversa externas).'],
      ['Familia automática refrigerada por agua', 'Disponible solo en clases CG150 y CG175 con embrague centrífugo automático. Es distinta de las configuraciones con reversa integrada.']
    ],
    partsCategories: [
      ['Juego de cilindro (Cylinder Set)', 'Camisas, bloques, pistones, anillos y empaques según cilindrada'],
      ['Culata (Cylinder Head)', 'Conjuntos de culata, asientos de válvula y conductos'],
      ['Discos y embrague (Clutch Plate)', 'Discos de fricción, discos de acero, embrague de 20 rodillos (HW) y conjuntos'],
      ['Bobina de magneto (Magneto Coil)', 'Estatores (incluidas opciones CC de alta salida) y rotores'],
      ['Válvulas (Valve)', 'Válvulas de admisión y escape según culata y cilindrada'],
      ['Bomba de aceite (Oil Pump)', 'Conjuntos de bomba de aceite y engranajes de mando'],
      ['Cigüeñal (Crankshaft)', 'Cigüeñales y bielas según carrera y diámetro de bulón'],
      ['Eje de arranque (Starting Shaft)', 'Ejes de pedal de arranque, resortes y trinquetes'],
      ['Eje selector (Variable Shaft)', 'Tambores selectores, horquillas y ejes de cambio'],
      ['Eje principal (Main Shaft)', 'Ejes primario/secundario y juegos de piñones de transmisión'],
      ['Motor de arranque (Starter Motor)', 'Motores de arranque eléctrico (posición superior o inferior según modelo)'],
      ['Rodamientos, bujías y engranajes', 'Rodamientos de cárter, bujías y piñones primarios/distribución'],
      ['Sistema eléctrico y encendido', 'Unidades CDI, reguladores/rectificadores, bobinas de alta y relés']
    ],
    partsMatrixHeading: 'Cobertura por plataforma y lista de verificación',
    partsMatrixColumns: ['Familia de motor', 'Repuestos clave suministrados', 'Datos confirmados antes de cotizar'],
    partsMatrixRows: [
      ['Horizontal CX (110–150 cc)', 'Cilindro, culata, discos de embrague, estator, ejes de 4 velocidades, eje de arranque/cambio, CDI', 'Cilindrada real, diámetro del cilindro, embrague automático/semiautomático/manual, posición del arranque'],
      ['CG Aire (125–250 cc)', 'Kit de cilindro y pistón, culata, caja de 5 velocidades, cigüeñal, magneto, bomba de aceite', 'Código exacto (CG125–CG250), diámetro × carrera, diámetro de bulón, opción con eje balanceador'],
      ['CG Agua y HW (150–350 cc)', 'Cilindro/culata refrigerados por agua, embrague de 20 rodillos (HW), magneto de alta salida, válvulas y juntas', 'Serie SB estándar vs. HW pesado, eje de salida/estrías, conector de magneto y configuración de reversa'],
      ['Serie CB (150–250 cc)', 'Culata OHC por cadena, cadena de distribución y tensor, caja de 5 velocidades, cigüeñal y embrague', 'Modelo exacto (CB150 / CB200-C / CB250), cilindrada (149 / 197 / 223 cc) y tipo de conectores']
    ],
    partsMatrixNote: 'Los repuestos pueden consolidarse en contenedores mixtos junto con motores completos (pedidos mayoristas desde 50 motores mixtos, plazo habitual ~10 días hábiles, FOB Guangzhou o principales puertos de China, garantía por defectos de fabricación conforme a contrato/PI (con serie y foto/video: reposición en siguiente pedido, nota de crédito o courier acordado).',
    faq: {
      engine: [
        ['¿Cómo verifican la compatibilidad con el chasis y transmisión?', 'Verificamos cuatro interfaces técnicas clave: distancia entre soportes de montaje, estrías del eje de salida, polos del magneto y patrón de cambios (internacional o rotativo).'],
        ['¿Qué configuraciones OEM/ODM están disponibles?', 'Soportamos marca OEM en cárter, empaque de exportación, tipo de arranque, embrague y patrón de caja desde pedidos mayoristas de 50 unidades.'],
        ['¿Pueden enviarse repuestos junto con los motores?', 'Sí. Kits de cilindro, culatas, embragues y partes eléctricas se consolidan en el mismo contenedor mixto junto con motores completos.']
      ],
      horizontal: [
        ['¿El motor 130cc reemplazo directo encaja en un chasis Wave 110 sin modificaciones?', 'Sí. Nuestra versión de 130cc (CX152FMH-5B (130), 123.67 mL / Ref. 1P54FMI) comparte las mismas cotas de doble anclaje al cárter (60.5 mm atrás / 81 mm arriba y 170.5 mm atrás / 26 mm abajo) que el motor tipo Honda Wave 110 (1P52FMH), permitiendo reemplazo directo sin cortar ni soldar soportes.'],
        ['¿Cuándo elegir doble embrague semiautomático frente a embrague sencillo para moto o motocarro?', 'El doble embrague / semiautomático (CX152FMH-5B de 106.7 mL o CX152FMH-6, modelo nominal clase 125 sobre base 110 de 107 mL reales) es el estándar para Honda Wave 110, C110 y semiautomáticas urbanas. El embrague sencillo manual (110–150 cc, incluyendo 140cc y 150cc) atiende motocicletas de embrague manual y motocarros / triciclos ligeros con opción de reversa integrada o caja 1+1.'],
        ['¿Qué opciones de arranque, pedido mínimo y carga mixta ofrecen en 110–150 cc?', 'El MOQ es de 50 unidades con carga mixta entre 110cc / 125cc / 130cc / 140cc / 150cc y repuestos (~10 días hábiles FOB Guangzhou). Puede especificar motor de arranque superior o inferior y garantía conforme al contrato/PI ante defectos de fabricación verificados.']
      ],
      parts: [
        ['¿Cómo identifican la pieza correcta?', 'Envíe código del motor, nombre de la pieza, foto clara o muestra, cantidad y mercado de destino.'],
        ['¿Cómo se verifica la compatibilidad?', 'Se comprueba según el código del motor, la configuración y la muestra enviada.'],
        ['¿Pueden combinar repuestos con un pedido de motores?', 'Sí, después de confirmar el modelo y las cantidades requeridas.']
      ]
    },
    paths: { products: '/es/products', about: '/es/about', contact: '/es/contacto', email: 'mailto:sales@chixiangmotor.com' }
  },
  pt: {
    labels: {
      approvedHeading: 'Especificações técnicas da série', model: 'Modelo', nominal: 'Classe nominal',
      actual: 'Cilindrada real', boreStroke: 'Diâmetro × curso', maxPower: 'Potência máx.', maxTorque: 'Torque máx.',
      compression: 'Compressão', netWeight: 'Peso líquido', grossWeight: 'Peso bruto (embalagem)',
      dimensions: 'Dimensões', packageDimensions: 'Dimensões caixa exportação', cooling: 'Refrigeração', start: 'Partida',
      starterPosition: 'Posição da partida elétrica', clutch: 'Embreagem', gears: 'Transmissão', options: 'Opções adicionais',
      marketReference: 'Referência de mercado/pesquisa', applications: 'Aplicações', checklist: 'Informações necessárias para cotação',
      familyOptions: 'Configurações disponíveis', parts: 'Categorias de peças', category: 'Categoria', examples: 'Exemplos',
      related: 'Páginas relacionadas de produtos e empresa', faq: 'Perguntas frequentes', contact: 'Enviar consulta', products: 'Todos os produtos',
      about: 'Sobre a fábrica', email: 'Enviar e-mail para vendas', carburetor: 'Carburador',
      hwHeading: 'Especificações HW Water para serviço pesado (200–350 cc)',
      hwNote: 'Arquitetura vertical monocilíndrica de 4 tempos refrigerada a água com aletas, 1,5 L de óleo, embreagem de 20 roletes e magneto CC de alta saída. Lubrificação por pressão e salpico, ignição CDI, partida elétrica/pedal e embreagem manual multidisco úmida. Transmissão padrão de 5 marchas à frente (compatível com caixas de ré externas).',
      horizontalCatalogHeading: 'Especificações horizontais de catálogo e referência (110–150 cc)',
      horizontalCatalogNote: 'Os modelos 110/125/130 cc seguem o catálogo oficial (4 tempos inclinado 10° OHC, ignição CDI CA, embreagem automática multidisco úmida e 4 marchas; CX152FMH-6 é o modelo nominal classe 125 cc sobre plataforma 110 cc com 107 ml reais e CX152FMH-5B (130) é o código de catálogo para a versão quadrada 54 × 54 mm com 123.67 ml); 140 cc (CX1P56FMJ) e 150 cc (CX1P60FMJ) utilizam parâmetros padrão de referência classe YX (embreagem manual ou semiautomática; CX1P60FMJ com circuito interno de óleo no cabeçote e sem radiador externo).',
      horizontalMarketFitmentHeading: 'Configuração principal e compatibilidade por mercado (110–150 cc)',
      horizontalMarketFitmentColumns: ['Versão / Busca de mercado', 'Modelo e código de referência', 'Embreagem e câmbio', 'Aplicação em veículos', 'Diferencial técnico no mercado'],
      horizontalMarketFitmentRows: [
        ['Motor horizontal tipo Wave 110 / Biz / classe 125 (embreagem dupla / semiautomático)', 'CX152FMH-5B (106.7 mL) e CX152FMH-6 (modelo nominal classe 125cc sobre plataforma 110cc, 107 mL reais · Ref. 1P52FMH)', 'Embreagem dupla / centrífuga semiautomática, 4 marchas', 'Honda Wave 110, Thai Honda 110, C110, Biz e ciclomotores', 'Encaixe padrão para frota urbana e reposição com opções de partida elétrica superior ou inferior'],
        ['Upgrade 130cc substituição direta sem adaptação', 'CX152FMH-5B (130) (123.67 mL · 54×54 mm · Ref. 1P54FMI)', 'Embreagem dupla semiautomática ou embreagem manual, 4 marchas', 'Quadros Wave 110 / 110cc–125cc que buscam maior resposta com carga', 'Mesmos pontos de fixação do motor 110cc: montagem direta sem cortar ou soldar o chassi'],
        ['Embreagem simples para moto e triciclo leve (110–150 cc)', 'CX152FMH-5B / CX1P56FMJ (140cc) / CX1P60FMJ (150cc)', 'Embreagem simples manual multidisco, 4 marchas (opção de ré integrada ou 1+1)', 'Motocicletas de duas rodas (moped/pit bike) e triciclos leves', 'Atende motos manuais e triciclos utilitários com opção de marcha à ré no mesmo lote misto']
      ],
      horizontalMarketFitmentNote: 'Todas as opções horizontais (110 / 125 / 130 / 140 / 150 cc) compartilham a mesma furação dupla no chassi (60.5 mm atrás / 81 mm acima e 170.5 mm atrás / 26 mm abaixo) e permitem pedido misto a partir de 50 unidades.',
      packingScopeHeading: 'Padrão de embalagem e acessórios de exportação',
      packingScopeBody: 'Os motores completos saem de fábrica com o conjunto principal e bobinas de estator/rotor. Itens complementares (pedal de partida, pedal de câmbio, coletor, carburador como PZ26/PZ27/PZ30, kit CDI/regulador/relé e embalagem em caixa ou palete com 12 unidades) são confirmados expressamente na lista de pedido / Proforma antes do embarque.'
    },
    intro: {
      cg: 'A CHIXIANG MOTOR fornece famílias de motores CG refrigerados a ar e famílias CG refrigeradas a água aprovadas para distribuidores B2B, montagem e reposição.',
      cb: 'A CHIXIANG MOTOR fornece motores CB150, CB200-C e CB250 refrigerados a ar para atacado, montagem e reposição.',
      horizontal: 'A CHIXIANG MOTOR fornece motores horizontais CX compactos, refrigerados a ar, nas classes nominais aprovadas de 110 a 150 cc.',
      parts: 'A CHIXIANG MOTOR fornece peças para motores de motocicletas e triciclos de carga para estoque, montagem e pós-venda.'
    },
    values: {
      air: 'Refrigerado a ar', water: 'Refrigerado a água', internalOil: 'Refrigerado a ar com circuito interno de óleo no cabeçote; sem radiador externo',
      electricKick: 'Partida elétrica / pedal', kickElectric: 'Partida por pedal ou elétrica', upperLower: 'Superior ou inferior nas versões elétricas',
      manualWet: 'Manual multidisco úmida', autoWet: 'Automática multidisco úmida', manualSemi: 'Manual ou semiautomática', manual: 'Manual', five: '5 marchas de engrenamento constante', fiveRotaryReverse: '5 marchas rotativo (ré opcional)',
      four: '4 marchas', fourConstant: '4 marchas de engrenamento constante', reverse: 'Configuração disponível com ré integrada ou caixa 1+1'
    },
    applications: {
      cg: ['Motocicletas de trabalho e urbanas', 'Configurações para triciclo de carga ou ATV quando pedidas para essa aplicação', 'Reposição e montagem para distribuidores'],
      cb: ['Motocicletas urbanas e off-road conforme configuração', 'Estoque de reposição para distribuidores', 'Projetos qualificados de montagem'],
      horizontal: ['Ciclomotores, pit bikes e enduro leve', 'ATV leve e montagem conforme configuração', 'Fornecimento atacadista'],
      parts: ['Estoque atacadista de peças', 'Suporte à montagem e manutenção', 'Pós-venda para famílias de motor correspondentes']
    },
    checklist: {
      engine: ['Modelo ou cilindrada nominal', 'Quantidade e mercado de destino', 'Partida, embreagem, transmissão e ré', 'Aplicação do veículo e interfaces necessárias'],
      parts: ['Código do motor e nome da peça', 'Foto clara ou amostra quando disponível', 'Quantidade necessária', 'Mercado de destino']
    },
    marketNote: 'Os nomes YX são referências de mercado e pesquisa. Estes motores CX são fabricados pela CHIXIANG MOTOR; YX não é a marca nem o fabricante do produto.',
    familyCards: [
      ['Configuração CG com eixo balanceador', 'Para motocicletas, o eixo balanceador reduz a vibração monocilíndrica e melhora a suavidade, com opções de câmbio internacional de 5 marchas, rotativo ou com marcha à ré integrada.'],
      ['Família Tsunami refrigerada a água', 'Família CG reforçada com aletas de refrigeração e maior capacidade de óleo para estabilidade térmica contínua sob carga pesada em triciclos e aplicações utilitárias.'],
      ['Família pesada HW Water', 'Atualização pesada CG com aletas, 1,5 L de óleo, internos reforçados, embreagem de 20 roletes e magneto de alta saída. Transmissão padrão de 5 marchas à frente (compatível com caixas de ré externas).'],
      ['Família automática refrigerada a água', 'Disponível somente nas classes CG150 e CG175 com embreagem centrífuga automática. É separada das configurações com ré integrada.']
    ],
    partsCategories: [
      ['Conjunto de cilindro (Cylinder Set)', 'Cilindros, pistões, anéis e jogos de juntas por cilindrada'],
      ['Cabeçote (Cylinder Head)', 'Conjuntos de cabeçote, sedes de válvula e dutos'],
      ['Discos de embreagem (Clutch Plate)', 'Discos de fricção, discos de aço, embreagem de 20 roletes (HW) e conjuntos'],
      ['Bobina do magneto (Magneto Coil)', 'Estatores (incluindo versões CC de alta saída) e rotores'],
      ['Válvulas (Valve)', 'Válvulas de admissão e escape pareadas conforme cabeçote e cilindrada'],
      ['Bomba de óleo (Oil Pump)', 'Conjuntos de bomba de óleo e engrenagens de acionamento'],
      ['Virabrequim (Crankshaft)', 'Virabrequins e bielas conforme curso e diâmetro de pino'],
      ['Eixo de partida (Starting Shaft)', 'Eixos do pedal de partida, molas e catracas'],
      ['Eixo seletor (Variable Shaft)', 'Tambores seletores, garfos e eixos de mudança'],
      ['Eixo principal (Main Shaft)', 'Eixos primário/secundário e engrenagens de câmbio'],
      ['Motor de partida (Starter Motor)', 'Motores de partida elétrica (montagem superior ou inferior conforme modelo)'],
      ['Rolamentos, velas e engrenagens', 'Rolamentos de carcaça, velas e engrenagens primárias/distribuição'],
      ['Peças elétricas e ignição', 'Unidades CDI, reguladores/retificadores, bobinas de ignição e relés']
    ],
    partsMatrixHeading: 'Cobertura por plataforma e verificação de encaixe',
    partsMatrixColumns: ['Família do motor', 'Principais peças fornecidas', 'Parâmetros confirmados antes da cotação'],
    partsMatrixRows: [
      ['Horizontal CX (110–150 cc)', 'Conjunto de cilindro, cabeçote, discos, estator, eixos de 4 marchas, partida/câmbio e CDI', 'Cilindrada real, diâmetro, embreagem automática/semiautomática/manual, posição da partida elétrica'],
      ['CG a Ar (125–250 cc)', 'Kit cilindro/pistão, cabeçote, câmbio de 5 marchas, virabrequim, magneto e bomba de óleo', 'Código exato (CG125–CG250), diâmetro × curso, pino do pistão e opção com eixo balanceador'],
      ['CG Água e HW (150–350 cc)', 'Cilindro/cabeçote refrigerados a água, embreagem 20 roletes (HW), magneto de alta saída, válvulas', 'Linha SB padrão vs. HW pesada, eixo de saída/estrias, conector do magneto e presença de marcha à ré'],
      ['Série CB (150–250 cc)', 'Cabeçote OHC por corrente, corrente de comando e tensor, câmbio de 5 marchas e embreagem', 'Modelo exato (CB150 / CB200-C / CB250), cilindrada (149 / 197 / 223 cc) e conectores elétricos']
    ],
    partsMatrixNote: 'As peças podem ser consolidadas no mesmo contêiner com motores completos (MOQ de 50 motores com modelos mistos, prazo padrão ~10 dias úteis, FOB Guangzhou ou principais portos da China, garantia contra defeitos de fabricação conforme contrato/PI (série + foto/vídeo: reposição em novo pedido, crédito ou envio expresso negociado).',
    faq: {
      engine: [
        ['Como verificam o encaixe no chassi e transmissão?', 'Verificamos quatro parâmetros técnicos: distância dos coxins de fixação, estrias do eixo de saída, polos do magneto e padrão de marchas (internacional ou rotativo).'],
        ['Quais configurações OEM/ODM estão disponíveis?', 'Oferecemos marca OEM na carcaça, embalagem de exportação, partida, embreagem e câmbio a partir de pedidos de 50 unidades.'],
        ['As peças podem ser enviadas com os motores?', 'Sim. Kits de cilindro, cabeçotes, embreagens e peças elétricas são consolidados no mesmo contêiner misto com os motores completos.']
      ],
      horizontal: [
        ['O motor 130cc é substituição direta para quadros Wave 110 / Biz sem adaptação?', 'Sim. O upgrade 130cc (CX152FMH-5B (130), 123.67 mL / Ref. 1P54FMI) mantém os mesmos pontos de fixação de chassi (60.5 mm atrás / 81 mm acima e 170.5 mm atrás / 26 mm abaixo) dos motores tipo Wave 110 / 1P52FMH — montagem direta sem adaptação ou solda.'],
        ['Qual a diferença entre embreagem dupla semiautomática e embreagem simples para moto e triciclo?', 'A embreagem dupla / semiautomática equipa motos urbanas Honda Wave 110, Thai Honda 110 e Biz. Já a embreagem simples manual (110–150 cc) atende tanto motos manuais de duas rodas quanto triciclos leves com opção de marcha à ré integrada ou câmbio 1+1.'],
        ['Como funciona o pedido mínimo (MOQ) e a seleção de partida elétrica de 110 a 150 cc?', 'O MOQ é de 50 unidades com lote misto entre 110cc, 125cc, 130cc, 140cc e 150cc mais peças (~10 dias úteis FOB Guangzhou). Informe se prefere partida elétrica superior ou inferior; cobertura de garantia segue o contrato formal / Proforma Invoice.']
      ],
      parts: [
        ['Como identificam a peça correta?', 'Envie código do motor, nome da peça, foto clara ou amostra, quantidade e mercado de destino.'],
        ['Como a compatibilidade é verificada?', 'A verificação usa o código do motor, a configuração e a amostra fornecida.'],
        ['As peças podem acompanhar um pedido de motores?', 'Sim, depois da confirmação do modelo e das quantidades necessárias.']
      ]
    },
    paths: { products: '/pt/products', about: '/pt/about', contact: '/pt/contato', email: 'mailto:sales@chixiangmotor.com' }
  },
  ru: {
    labels: {
      approvedHeading: 'Технические характеристики серии', model: 'Модель', nominal: 'Номинальный класс',
      actual: 'Фактический объём', boreStroke: 'Диаметр × ход', maxPower: 'Макс. мощность', maxTorque: 'Макс. крутящий момент',
      compression: 'Степень сжатия', netWeight: 'Вес нетто', grossWeight: 'Вес брутто (упак.)',
      dimensions: 'Габариты', packageDimensions: 'Габариты экспортного короба', cooling: 'Охлаждение', start: 'Запуск',
      starterPosition: 'Положение электростартера', clutch: 'Сцепление', gears: 'Коробка передач', options: 'Дополнительные варианты',
      marketReference: 'Рыночное/поисковое обозначение', applications: 'Применение', checklist: 'Данные для расчёта предложения',
      familyOptions: 'Доступные конфигурации', parts: 'Категории запчастей', category: 'Категория', examples: 'Примеры',
      related: 'Связанные страницы продукции и компании', faq: 'Частые вопросы', contact: 'Отправить запрос', products: 'Вся продукция',
      about: 'О заводе', email: 'Написать в отдел продаж', carburetor: 'Карбюратор',
      hwHeading: 'Характеристики серии HW Water повышенной прочности (200–350 см³)',
      hwNote: 'Одноцилиндровый 4-тактный вертикальный двигатель с водяным охлаждением и оребрением, объёмом масла 1,5 л, 20-роликовой муфтой, магнето постоянного тока повышенной мощности, смазкой под давлением и разбрызгиванием, зажиганием CDI, электро-/кикстартером и ручным многодисковым сцеплением. Стандартная 5-ступенчатая коробка передач переднего хода (совместима с внешними редукторами реверса).',
      horizontalCatalogHeading: 'Каталожные и справочные характеристики (110–150 см³)',
      horizontalCatalogNote: 'Данные для 110/125/130 см³ взяты из каталога производителя (4-тактный наклон 10°, верхний распредвал, AC CDI, автоматическое многодисковое сцепление, 4 передачи; модель CX152FMH-6 представляет собой версию номинального 125-го класса на платформе 110cc с фактическим объёмом 107 мл, а обозначение каталога CX152FMH-5B (130) соответствует квадратной геометрии 54 × 54 мм и 123.67 мл); для 140 см³ (CX1P56FMJ) и 150 см³ (CX1P60FMJ) приведены стандартные справочные параметры класса YX (ручное или полуавтоматическое сцепление; CX1P60FMJ оснащён внутренним масляным контуром головки без внешнего радиатора).',
      horizontalMarketFitmentHeading: 'Матрица конфигураций и применимости для зарубежных рынков (110–150 см³)',
      horizontalMarketFitmentColumns: ['Версия / Запрос рынка', 'Модель и кросс-код', 'Сцепление и КПП', 'Применяемость техники', 'Ключевое преимущество замены'],
      horizontalMarketFitmentRows: [
        ['Полуавтомат (двойное сцепление) 110 кубов типа Wave 110 и модификация класса 125', 'CX152FMH-5B (106.7 мл) и CX152FMH-6 (номинал 125-го класса на платформе 110cc, факт. 107 мл · реф. 1P52FMH)', 'Полуавтомат (двойное центробежное сцепление), 4 передачи', 'Honda Wave 110, Thai Honda 110, C110, мопеды типа Альфа/Дельта и скутеретты', 'Штатная замена без доработок с верхним или нижним положением электростартера'],
        ['Прямая замена 130cc вместо 110cc без переделок рамы', 'CX152FMH-5B (130) (123.67 мл · 54×54 мм · реф. 1P54FMI)', 'Полуавтомат (двойное сцепление) или механика, 4 передачи', 'Рамы Wave 110 / Альфа-Дельта 110–125 см³ под усиленную тягу', 'Полностью совпадающие уши крепления со 110сс: прямая установка без резки и сварки рамы'],
        ['Механическое (одинарное) сцепление для мопеда и трицикла (110–150 см³)', 'CX152FMH-5B / CX1P56FMJ (140cc) / CX1P60FMJ (150cc)', 'Механическое (одинарное) сцепление, 4 передачи (опция встроенного реверса / 1+1)', 'Двухколёсные мопеды/питбайки и лёгкие грузовые трициклы', 'Закрывает 2-колёсные модели на механике и лёгкие трициклы с реверсом в одном смешанном контейнере']
      ],
      horizontalMarketFitmentNote: 'Все перечисленные версии (110 / 125 / 130 / 140 / 150 см³) имеют единые координаты проушин картера (60.5 мм назад / 81 мм вверх и 170.5 мм назад / 26 мм вниз) и отгружаются в миксе от 50 единиц.',
      packingScopeHeading: 'Комплектация поставки и экспортная упаковка',
      packingScopeBody: 'Базовый двигатель поставляется в сборе со штатным генератором (статор/ротор). Наличие в комплекте кикстартера, лапки КПП, впускного патрубка, карбюратора (например PZ26/PZ27/PZ30), блока CDI/реле-регулятора и формат упаковки (картон/паллета по 12 шт.) фиксируются в спецификации заказа (PI/BOM) до отгрузки.'
    },
    intro: {
      cg: 'CHIXIANG MOTOR поставляет семейства воздушных и подтверждённых водяных двигателей CG для B2B-дистрибьюторов, сборочных проектов и рынка замены.',
      cb: 'CHIXIANG MOTOR поставляет воздушные двигатели CB150, CB200-C и CB250 для оптовых, сборочных и сервисных проектов.',
      horizontal: 'CHIXIANG MOTOR поставляет компактные горизонтальные двигатели CX подтверждённых номинальных классов 110–150 см³.',
      parts: 'CHIXIANG MOTOR поставляет запчасти для двигателей мотоциклов и грузовых трициклов для складов дистрибьюторов, сборки и сервиса.'
    },
    values: {
      air: 'Воздушное', water: 'Водяное', internalOil: 'Воздушное с внутренним масляным контуром в головке цилиндра; без внешнего радиатора',
      electricKick: 'Электро- / кикстартер', kickElectric: 'Кикстартер или электростартер', upperLower: 'Верхнее или нижнее для версий с электростартером',
      manualWet: 'Ручное многодисковое в масляной ванне', autoWet: 'Автоматическое многодисковое в масляной ванне', manualSemi: 'Ручное или полуавтоматическое', manual: 'Ручное', five: '5-ступенчатая постоянного зацепления', fiveRotaryReverse: '5-ступенчатая круговая (задний ход опционально)',
      four: '4 передачи', fourConstant: '4-ступенчатая постоянного зацепления', reverse: 'Доступен встроенный реверс или коробка передач 1+1'
    },
    applications: {
      cg: ['Рабочие и дорожные мотоциклы', 'Грузовые трициклы или ATV в соответствующей заказной конфигурации', 'Замена и сборочные проекты дистрибьюторов'],
      cb: ['Дорожные и внедорожные мотоциклы в зависимости от конфигурации', 'Сервисный запас дистрибьютора', 'Квалифицированные сборочные проекты'],
      horizontal: ['Мопеды, питбайки и лёгкий эндуро', 'Лёгкие ATV и сборочные проекты с подтверждением конфигурации', 'Оптовые поставки дистрибьюторам'],
      parts: ['Оптовый склад запчастей', 'Поддержка сборки и ремонта', 'Послепродажный сервис соответствующих семейств двигателей']
    },
    checklist: {
      engine: ['Модель или номинальный объём', 'Количество и рынок назначения', 'Запуск, сцепление, коробка и реверс', 'Применение техники и требования к интерфейсам'],
      parts: ['Код двигателя и название детали', 'Чёткое фото или образец при наличии', 'Требуемое количество', 'Рынок назначения']
    },
    marketNote: 'Обозначения YX используются как рыночные и поисковые ориентиры. Эти двигатели CX производит CHIXIANG MOTOR; YX не является брендом или производителем товара.',
    familyCards: [
      ['CG с балансирным валом', 'Балансирный вал снижает вибрацию одноцилиндрового двигателя и повышает плавность хода; доступны 5-ступенчатая международная, круговая КПП или конфигурация со встроенным реверсом.'],
      ['Водяное семейство Tsunami', 'Усиленное семейство CG с дополнительными рёбрами охлаждения и увеличенным объёмом масла для стабильного теплоотвода при длительной высокой нагрузке на грузовых трициклах.'],
      ['Тяжёлое семейство HW Water', 'Усиленная версия CG с рёбрами, 1,5 л масла, тяжёлыми внутренними деталями, 20-роликовым сцеплением и магнето повышенной мощности. Стандартная 5-ступенчатая коробка передач переднего хода (совместима с внешними редукторами реверса).'],
      ['Водяное семейство с автоматическим сцеплением', 'Только классы CG150 и CG175 с центробежным автоматическим сцеплением. Отдельно от конфигураций со встроенным реверсом.']
    ],
    partsCategories: [
      ['Цилиндро-поршневая группа (Cylinder Set)', 'Цилиндры, поршни, кольца и комплекты прокладок по кубатуре'],
      ['Головка цилиндра (Cylinder Head)', 'Головки цилиндра в сборе, сёдла и каналы клапанов'],
      ['Сцепление и диски (Clutch Plate)', 'Фрикционные и стальные диски, 20-роликовая муфта (HW) и узлы в сборе'],
      ['Катушки магнето (Magneto Coil)', 'Статоры (включая генераторы постоянного тока повышенной мощности) и роторы'],
      ['Клапаны (Valve)', 'Впускные и выпускные клапаны под конкретную головку и объём'],
      ['Масляный насос (Oil Pump)', 'Масляные насосы и приводные шестерни смазки'],
      ['Коленвал (Crankshaft)', 'Коленчатые валы и шатуны под точный ход поршня и палец'],
      ['Вал кикстартера (Starting Shaft)', 'Валы кикстартера, пружины возврата и храповики'],
      ['Копирный вал КПП (Variable Shaft)', 'Барабаны переключения передач, вилки и валы селектора'],
      ['Первичный и вторичный валы (Main Shaft)', 'Первичные/вторичные валы КПП и комплекты шестерён'],
      ['Электростартер (Starter Motor)', 'Стартеры (верхнее или нижнее крепление в зависимости от модели)'],
      ['Подшипники, свечи и малые шестерни', 'Подшипники картера, свечи зажигания и первичные шестерни'],
      ['Электрика и зажигание', 'Коммутаторы CDI, реле-регуляторы, катушки зажигания и реле стартера']
    ],
    partsMatrixHeading: 'Охват по платформам и карта проверки перед заказом',
    partsMatrixColumns: ['Семейство двигателей', 'Основные узлы и детали в поставке', 'Параметры, сверяемые перед расчётом'],
    partsMatrixRows: [
      ['Горизонтальные CX (110–150 cc)', 'ЦПГ, головка, диски сцепления, статор, валы 4-ст. КПП, валы запуска/переключения, CDI', 'Фактический объём, диаметр цилиндра, тип сцепления (автомат/полуавтомат/механика), положение стартера'],
      ['CG воздушные (125–250 cc)', 'ЦПГ, головка толкательного типа, валы 5-ст. КПП, коленвал, магнето, масляный насос', 'Точный код (CG125–CG250), диаметр × ход, диаметр поршневого пальца, наличие балансирного вала'],
      ['CG водяные и HW (150–350 cc)', 'Цилиндр/головка водяного охлаждения, 20-роликовая муфта (HW), магнето повышенной мощности, клапаны', 'Стандартная серия SB или тяжёлая HW, выходной вал/шлицы, разъём магнето, наличие встроенного реверса'],
      ['Серия CB (150–250 cc)', 'Верхневальная головка OHC, цепь ГРМ и натяжитель, 5-ст. КПП, коленвал и сцепление', 'Точная модель (CB150 / CB200-C / CB250), объём (149 / 197 / 223 cc) и тип разъёмов']
    ],
    partsMatrixNote: 'Запчасти можно объединять в смешанный контейнер с комплектными двигателями (MOQ от 50 двигателей разных моделей, стандартный срок ~10 рабочих дней, FOB Гуанчжоу или другие порты Китая, возможна подготовка под ж/д и автодоставку сборных грузов; гарантия на заводской брак по контракту/PI — по серийному номеру и фото/видео: замена в следующем заказе, взаимозачёт Credit Note или экспресс-доставка).',
    faq: {
      engine: [
        ['Как проверяется совместимость с рамой и трансмиссией?', 'Сверяем четыре ключевых инженерных параметра: межосевое расстояние креплений, число шлицов выходного вала, число катушек магнето и схему КПП (международная или круговая).'],
        ['Какие OEM/ODM опции доступны?', 'Доступны брендирование картера, экспортная упаковка, выбор стартера, сцепления и схемы КПП при оптовом заказе от 50 единиц.'],
        ['Можно ли отправить запчасти вместе с двигателями?', 'Да. ЦПГ, головки блока, сцепление и электрика загружаются в один смешанный контейнер вместе с комплектными двигателями.']
      ],
      horizontal: [
        ['Встаёт ли двигатель 130cc на раму Wave 110 / 110cc без переделок рамы?', 'Да. Модификация прямой замены 130cc (CX152FMH-5B (130), 123.67 мл / реф. 1P54FMI) имеет идентичные координаты проушин картера (60.5 мм назад / 81 мм вверх и 170.5 мм назад / 26 мм вниз) с моторами типа Wave 110 / 1P52FMH — установка болт-он без сварки и резки кронштейнов.'],
        ['В чём разница между полуавтоматом (двойным сцеплением) и механикой для мопеда и трицикла?', 'Полуавтомат с двойным центробежным сцеплением подходит для Honda Wave 110, C110 и городских скутеретт. Механическое (одинарное) сцепление 110–150 см³ поставляется для классических мопедов/питбайков и лёгких трициклов с опцией встроенного реверса (задний ход / КПП 1+1).'],
        ['Каковы MOQ, расположение стартера и условия смешанной загрузки 110–150 см³?', 'Минимальная партия — от 50 штук с миксом разных кубатур (110 / 125 / 130 / 140 / 150 см³) и запчастей в одном контейнере (~10 рабочих дней, FOB Гуанчжоу). Доступны верхний и нижний электростартер; гарантия оформляется по контракту / PI.']
      ],
      parts: [
        ['Как определить нужную деталь?', 'Пришлите код двигателя, название детали, чёткое фото или образец, количество и рынок назначения.'],
        ['Как проверяется совместимость деталей?', 'Проверка выполняется по коду двигателя, конфигурации и предоставленному образцу.'],
        ['Можно ли объединить детали с заказом двигателей?', 'Да, после подтверждения модели и требуемого количества.']
      ]
    },
    paths: { products: '/ru/products', about: '/ru/about', contact: '/ru/kontakty', email: 'mailto:sales@chixiangmotor.com' }
  },
  ar: {
    labels: {
      approvedHeading: 'المواصفات الفنية للسلسلة', model: 'الطراز', nominal: 'الفئة الاسمية',
      actual: 'السعة الفعلية', boreStroke: 'القطر × الشوط', maxPower: 'أقصى قدرة', maxTorque: 'أقصى عزم',
      compression: 'نسبة الانضغاط', netWeight: 'الوزن الصافي', grossWeight: 'الوزن الإجمالي (التغليف)',
      dimensions: 'الأبعاد', packageDimensions: 'أبعاد كرتون التصدير', cooling: 'التبريد', start: 'طريقة التشغيل',
      starterPosition: 'موضع بادئ التشغيل الكهربائي', clutch: 'القابض', gears: 'ناقل الحركة', options: 'خيارات إضافية',
      marketReference: 'مرجع السوق/البحث', applications: 'الاستخدامات', checklist: 'المعلومات المطلوبة لعرض السعر',
      familyOptions: 'التكوينات المتاحة', parts: 'فئات قطع الغيار', category: 'الفئة', examples: 'أمثلة',
      related: 'صفحات المنتجات والشركة ذات الصلة', faq: 'الأسئلة الشائعة', contact: 'إرسال استفسار', products: 'جميع المنتجات',
      about: 'عن المصنع', email: 'مراسلة المبيعات', carburetor: 'المكربن',
      hwHeading: 'مواصفات سلسلة HW Water للخدمة الشاقة (200–350 سم³)',
      hwNote: 'محرك عمودي أحادي الأسطوانة رباعي الأشواط مبرد بالماء مع زعانف تبريد وسعة زيت 1.5 لتر وقابض من 20 بكرة ومغناطيس تيار مستمر عالي الخرج. تزييت بالضغط والطرطشة، إشعال CDI، تشغيل كهربائي/بالقدم، وقابض يدوي متعدد الأقراص رطب. ناقل حركة قياسي بـ 5 سرعات أمامية (متوافق مع علب تروس الرجوع الخارجية).',
      horizontalCatalogHeading: 'مواصفات الكتالوج والمرجع للمحركات الأفقية (110–150 سم³)',
      horizontalCatalogNote: 'بيانات 110/125/130 سم³ وفق الكتالوج الرسمي (رباعي الأشواط مائل 10 درجات بعمود حدبات علوي، إشعال AC CDI، قابض أوتوماتيكي متعدد الأقراص، 4 سرعات؛ ويمثل CX152FMH-6 طراز فئة 125 الاسمية المطوّر على منصة 110 سي سي بسعة فعلية 107 مل، بينما CX152FMH-5B (130) هو رمز الكتالوج للنسخة ذات القطر × الشوط المربع 54 × 54 مم وسعة 123.67 مل)؛ وتعتمد فئتا 140 سم³ (CX1P56FMJ) و150 سم³ (CX1P60FMJ) معايير المرجع القياسية لفئة YX (قابض يدوي أو نصف أوتوماتيكي؛ ويضم CX1P60FMJ دائرة زيت داخلية في رأس الأسطوانة دون مبرد خارجي).',
      horizontalMarketFitmentHeading: 'مصفوفة التكوينات الأساسية والتوافق حسب الأسواق الخارجية (110–150 سي سي)',
      horizontalMarketFitmentColumns: ['الإصدار / مصطلح السوق', 'الطراز ورمز المرجع', 'القابض وناقل الحركة', 'المركبات المتوافقة', 'ميزة التوريد والتركيب'],
      horizontalMarketFitmentRows: [
        ['نسخة Wave 110 وفئة 125 (دبل كلتش / نصف أوتوماتيك)', 'CX152FMH-5B (106.7 مل) وCX152FMH-6 (طراز فئة 125 الاسمية مطور على منصة 110 سي سي بسعة فعلية 107 مل · مرجع 1P52FMH)', 'دبل كلتش / قابض طرد مركزي نصف أوتوماتيكي، 4 سرعات', 'Honda Wave 110 وThai Honda 110 وC110 والدراجات الخفيفة', 'بديل قياسي للأساطيل والتوزيع مع خيار موضع بادئ التشغيل العلوي أو السفلي'],
        ['بديل مباشر 130 سي سي بدون تعديل الشاسيه', 'CX152FMH-5B (130) (123.67 مل · 54×54 مم · مرجع 1P54FMI)', 'دبل كلتش نصف أوتوماتيكي أو كلتش يدوي، 4 سرعات', 'هياكل Wave 110 / 110–125 سي سي المطلوب ترقية عزمها', 'نفس نقاط تثبيت محرك 110 سي سي تماماً: تركيب مباشر دون قص أو لحام الشاسيه'],
        ['كلتش واحد للدراجات النارية والتروسيكل الخفيف (110–150 سي سي)', 'CX152FMH-5B / CX1P56FMJ (140cc) / CX1P60FMJ (150cc)', 'كلتش واحد يدوي متعدد الأقراص، 4 سرعات (مع خيار رجوع مدمج أو 1+1)', 'الدراجات النارية ذات العجلتين والتروسيكل الخفيف', 'يغطي الدراجات النارية اليدوية والتروسيكل الخفيف بخيار الرجوع للخلف ضمن طلب مختلط من 50 وحدة']
      ],
      horizontalMarketFitmentNote: 'تشترك جميع الفئات الأفقية (110 / 125 / 130 / 140 / 150 سي سي) في نفس إحداثيات نقاط التثبيت المصنعية (60.5 مم خلف / 81 مم أعلى و170.5 مم خلف / 26 مم للأسفل) وتقبل الطلب المختلط من 50 محركاً.',
      packingScopeHeading: 'نطاق التغليف التصديري والملحقات القياسية',
      packingScopeBody: 'تُشحن المحركات الكاملة مع الوحدة الأساسية وملفات المغناطيس المصنعية. ويتم تأكيد شمول الملحقات الإضافية (ذراع التشغيل بالقدم، ذراع تبديل السرعات، أنبوب السحب، المكربن مثل PZ26/PZ27/PZ30، وطقم CDI والمنظم، إضافة إلى التغليف الكرتوني أو الطبليات سعة 12 محركاً) خطياً في الفاتورة المبدئية وقائمة الطلب قبل الشحن.'
    },
    intro: {
      cg: 'توفر CHIXIANG MOTOR عائلات محركات CG المبردة بالهواء وعائلات CG المبردة بالماء المعتمدة للموزعين ومشاريع التجميع وأسواق الاستبدال B2B.',
      cb: 'توفر CHIXIANG MOTOR محركات CB150 وCB200-C وCB250 المبردة بالهواء لمشاريع الجملة والتجميع والاستبدال المؤهلة.',
      horizontal: 'توفر CHIXIANG MOTOR محركات CX أفقية مدمجة مبردة بالهواء ضمن الفئات الاسمية المعتمدة من 110 إلى 150 سم³.',
      parts: 'توفر CHIXIANG MOTOR قطع غيار محركات الدراجات النارية ودراجات الشحن ثلاثية العجلات لمخزون الموزعين والتجميع وخدمة ما بعد البيع.'
    },
    values: {
      air: 'تبريد بالهواء', water: 'تبريد بالماء', internalOil: 'تبريد بالهواء مع دائرة زيت داخلية في رأس الأسطوانة؛ دون مبرد خارجي',
      electricKick: 'تشغيل كهربائي / بالقدم', kickElectric: 'تشغيل بالقدم أو كهربائي', upperLower: 'علوي أو سفلي في نسخ التشغيل الكهربائي',
      manualWet: 'يدوي متعدد الأقراص رطب', autoWet: 'أوتوماتيكي متعدد الأقراص رطب', manualSemi: 'يدوي أو نصف أوتوماتيكي', manual: 'يدوي', five: '5 سرعات بتعشيق ثابت', fiveRotaryReverse: '5 سرعات دائرية (رجوع للخلف اختياري)',
      four: '4 سرعات', fourConstant: '4 سرعات بتعشيق ثابت', reverse: 'يتوفر ترس رجوع مدمج أو ناقل حركة 1+1'
    },
    applications: {
      cg: ['دراجات العمل والدراجات العادية', 'تكوينات دراجات الشحن أو ATV عند طلبها لهذا الاستخدام', 'الاستبدال ومشاريع التجميع للموزعين'],
      cb: ['دراجات الطريق والطرق الوعرة حسب التكوين', 'مخزون استبدال للموزعين', 'مشاريع تجميع مؤهلة'],
      horizontal: ['الدراجات الصغيرة وpit bike وenduro الخفيف', 'ATV خفيف ومشاريع تجميع حسب التكوين', 'توريد بالجملة للموزعين'],
      parts: ['مخزون قطع غيار بالجملة', 'دعم التجميع والصيانة', 'خدمة ما بعد البيع لعائلات المحركات المطابقة']
    },
    checklist: {
      engine: ['طراز المحرك أو السعة الاسمية', 'الكمية وسوق الوجهة', 'تكوين التشغيل والقابض والناقل والرجوع', 'استخدام المركبة ومتطلبات التوصيل'],
      parts: ['رمز المحرك واسم القطعة', 'صورة واضحة أو عينة مرجعية عند توفرها', 'الكمية المطلوبة', 'سوق الوجهة']
    },
    marketNote: 'أسماء YX مراجع للسوق والبحث. تصنع CHIXIANG MOTOR محركات CX هذه؛ وليست YX علامة المنتج أو الشركة المصنعة.',
    familyCards: [
      ['تكوين CG بعمود موازنة', 'يقلل عمود الموازنة من اهتزاز الأسطوانة الواحدة ويعزز السلاسة في الدراجات النارية، مع توفر خيارات ناقل 5 سرعات دولي أو دائري أو ترس رجوع مدمج.'],
      ['عائلة Tsunami المبردة بالماء', 'عائلة CG معززة بزعانف تبريد وسعة زيت أكبر لضمان ثبات حراري مستمر تحت الأحمال الثقيلة في دراجات الشحن ثلاثية العجلات.'],
      ['عائلة HW Water للخدمة الشاقة', 'تطوير ثقيل لـCG بزعانف و1.5 لتر زيت وأجزاء داخلية ثقيلة وقابض 20 بكرة ومولد عالي الخرج. ناقل حركة قياسي بـ 5 سرعات أمامية (متوافق مع علب تروس الرجوع الخارجية).'],
      ['عائلة مبردة بالماء بقابض أوتوماتيكي', 'متاحة فقط لفئتي CG150 وCG175 بقابض طرد مركزي أوتوماتيكي، ومنفصلة عن تكوينات الرجوع المدمج.']
    ],
    partsCategories: [
      ['طقم الأسطوانة (Cylinder Set)', 'أسطوانات ومكابس وحلقات وجوانات حسب السعة الفعلية'],
      ['رأس الأسطوانة (Cylinder Head)', 'مجموعات رأس الأسطوانة ومقاعد الصمامات'],
      ['أقراص ومجموعة القابض (Clutch Plate)', 'أقراص احتكاك وفولاذية وقابض 20 بكرة للخدمة الشاقة (HW)'],
      ['ملف المغناطيس (Magneto Coil)', 'ملفات ثابتة (تشمل خيارات تيار مستمر عالية الخرج) ودوارات'],
      ['الصمامات (Valve)', 'صمامات السحب والعادم المطابقة لكل رأس أسطوانة'],
      ['مضخة الزيت (Oil Pump)', 'مضخات الزيت وتروس الدفع لنظام التزييت بالضغط'],
      ['عمود المرفق (Crankshaft)', 'أعمدة المرفق وأذرع التوصيل حسب الشوط وقطر المسمار'],
      ['عمود التشغيل (Starting Shaft)', 'أعمدة بادئ القدم والنوابض والتروس'],
      ['عمود تبديل السرعات (Variable Shaft)', 'طبلة التبديل والشوكات وأعمدة التبديل'],
      ['العمود الرئيسي (Main Shaft)', 'الأعمدة الرئيسية والثانوية ومجموعات تروس النقل'],
      ['محرك بادئ التشغيل (Starter Motor)', 'محركات التشغيل الكهربائي (تركيب علوي أو سفلي حسب الطراز)'],
      ['المحامل وشمعات الاحتراق والتروس', 'محامل الكرنك وشمعات الإشعال والتروس الأولية'],
      ['القطع الكهربائية والإشعال', 'وحدات CDI ومنظمات الجهد وملفات الإشعال والمرحلات']
    ],
    partsMatrixHeading: 'تغطية المنصات وقائمة التحقق قبل عرض السعر',
    partsMatrixColumns: ['عائلة المحرك', 'القطع الأساسية الموردة', 'الأبعاد المطلوب تأكيدها قبل التسعير'],
    partsMatrixRows: [
      ['المحركات الأفقية CX (110–150 سم³)', 'طقم أسطوانة ورأس وأقراص قابض وملف ثابت وأعمدة 4 سرعات وCDI', 'السعة الفعلية وقطر الأسطوانة ونوع القابض (أوتوماتيكي/نصف أوتوماتيكي/يدوي) وموضع البادئ'],
      ['CG المبردة بالهواء (125–250 سم³)', 'طقم أسطوانة ومكبس ورأس وصمامات وناقل 5 سرعات وعمود مرفق ومضخة زيت', 'رمز الطراز الدقيق (CG125–CG250) والقطر × الشوط وقطر مسمار المكبس وخيار عمود الموازنة'],
      ['CG المبردة بالماء وHW (150–350 سم³)', 'أسطوانة ورأس تبريد مائي وقابض 20 بكرة (HW) ومغناطيس عالي الخرج وصمامات', 'سلسلة SB القياسية مقابل HW الشاقة وعمود الخرج وأطراف قابس المغناطيس وخيار الرجوع'],
      ['سلسلة CB (150–250 سم³)', 'رأس أسطوانة OHC بجنزير وجنزير التوقيت والشداد وناقل 5 سرعات وعمود مرفق', 'الطراز الدقيق (CB150 / CB200-C / CB250) والسعة (149 / 197 / 223 سم³) ونوع المقابس']
    ],
    partsMatrixNote: 'يمكن تجميع قطع الغيار في نفس الحاوية المختلطة مع المحركات الكاملة (الحد الأدنى للطلب 50 محركاً بطرازات مختلطة، مدة التجهيز ~10 أيام عمل، FOB قوانغتشو أو الموانئ الصينية الرئيسية، وضمان عيوب التصنيع وفق العقد والفاتورة المبدئية PI — بالرقم التسلسلي والصور/الفيديو مع إمكانية التعويض في الطلب التالي أو خصم الرصيد أو الشحن السريع المتفق عليه).',
    faq: {
      engine: [
        ['كيف يتم التحقق من توافق الهيكل وناقل الحركة؟', 'نتحقق من أربعة معايير هندسية أساسية: أبعاد نقاط التثبيت، عدد أسنان عمود الخرج، عدد أقطاب المغناطيس، ونمط التبديل (دولي أو دائري).'],
        ['ما خيارات OEM/ODM المتاحة؟', 'نوفر علامة OEM على الغلاف وتغليف التصدير وخيارات التشغيل والقابض وناقل الحركة بدءاً من 50 وحدة للطلب المختلط.'],
        ['هل يمكن شحن قطع مطابقة مع المحركات؟', 'نعم، تُشحن أطقم الأسطوانات والرؤوس والقوابض والقطع الكهربائية في نفس الحاوية المختلطة مع المحركات الكاملة.']
      ],
      horizontal: [
        ['هل يركب محرك 130 سي سي كبديل مباشر لمحرك Wave 110 بدون تعديل الشاسيه؟', 'نعم. تتطابق نقاط تثبيت محرك الترقية 130 سي سي (CX152FMH-5B (130) سعة 123.67 مل / مرجع 1P54FMI) بنسبة 100% مع محركات Honda Wave 110 / 1P52FMH (60.5 مم خلف / 81 مم أعلى و170.5 مم خلف / 26 مم للأسفل)، مما يتيح تركيباً مباشراً دون قص أو لحام.'],
        ['كيف أختار بين دبل كلتش (نصف أوتوماتيك) وكلتش واحد للدراجات والتروسيكل الخفيف؟', 'نسخة دبل كلتش / نصف أوتوماتيك مثالية لدراجات Honda Wave 110 وC110، بينما تغطي نسخة الكلتش الواحد (110–150 سي سي) كلاً من الدراجات النارية اليدوية والتروسيكل الخفيف مع خيار ترس رجوع مدمج أو ناقل 1+1.'],
        ['ما شروط الحد الأدنى للطلب وخيارات بادئ التشغيل لمحركات 110–150 سي سي؟', 'الحد الأدنى للطلب 50 وحدة مع إمكانية خلط فئات 110 و125 و130 و140 و150 سي سي مع قطع الغيار في نفس الحاوية (~10 أيام عمل FOB قوانغتشو) وتحديد موضع السلف العلوي أو السفلي، مع ضمان عيوب التصنيع حسب العقد وPI.']
      ],
      parts: [
        ['كيف يتم تحديد القطعة الصحيحة؟', 'أرسل رمز المحرك واسم القطعة وصورة واضحة أو عينة والكمية وسوق الوجهة.'],
        ['كيف يتم التحقق من توافق القطع؟', 'يتم الفحص حسب رمز المحرك والتكوين والعينة المقدمة.'],
        ['هل يمكن دمج القطع مع طلب المحركات؟', 'نعم، بعد تأكيد الطراز والكميات المطلوبة.']
      ]
    },
    paths: { products: '/ar/products', about: '/ar/about', contact: '/ar/contact', email: 'mailto:sales@chixiangmotor.com' }
  },
  fr: {
    labels: {
      approvedHeading: 'Spécifications techniques de la gamme', model: 'Modèle', nominal: 'Classe nominale',
      actual: 'Cylindrée réelle', boreStroke: 'Alésage × course', maxPower: 'Puissance max.', maxTorque: 'Couple max.',
      compression: 'Compression', netWeight: 'Poids net', grossWeight: 'Poids brut (colis)',
      dimensions: 'Dimensions', packageDimensions: 'Dimensions colis export', cooling: 'Refroidissement', start: 'Démarrage',
      starterPosition: 'Position du démarreur électrique', clutch: 'Embrayage', gears: 'Transmission', options: 'Options complémentaires',
      marketReference: 'Référence marché', applications: 'Applications', checklist: 'Informations requises pour le devis',
      familyOptions: 'Architectures et configurations disponibles', parts: 'Catégories de pièces', category: 'Catégorie', examples: 'Exemples',
      related: 'Liens produits et contact export', faq: 'Questions fréquentes (FAQ)', contact: 'Demander un devis', products: 'Catalogue complet',
      about: 'À propos de l\'usine', email: 'Envoyer un email', carburetor: 'Carburateur',
      hwHeading: 'Spécifications HW Water usage intensif (classes 200–350 cc)',
      hwNote: 'Architecture monocylindre 4 temps verticale refroidie par eau avec ailettes de refroidissement, capacité d\'huile 1,5 L, embrayage à 20 rouleaux et magnéto CC à haut rendement. Lubrification sous pression et barbotage, allumage CDI, démarrage électrique / au kick, embrayage manuel multidisque à bain d\'huile. Boîte standard à 5 vitesses avant (compatible avec boîte de marche arrière externe).',
      horizontalCatalogHeading: 'Spécifications catalogue et référence moteurs horizontaux (110–150 cm³)',
      horizontalCatalogNote: 'Les données 110/125/130 cm³ reflètent le catalogue constructeur (4 temps incliné à 10° OHC, allumage CDI CA, embrayage automatique multidisque à bain d\'huile, boîte 4 vitesses ; CX152FMH-6 est notre version nominale classe 125 cc réalésée sur plateforme 110 cc affichant 107 ml réels, et CX152FMH-5B (130) désigne la version catalogue à alésage carré 54 × 54 mm et cylindrée réelle 123,67 ml). Les références 140 cm³ (CX1P56FMJ) et 150 cm³ (CX1P60FMJ) correspondent aux mesures standard de classe YX (embrayage manuel ou semi-automatique ; CX1P60FMJ intègre un circuit d\'huile interne dans la culasse sans radiateur externe).',
      horizontalMarketFitmentHeading: 'Configurations clés et compatibilité marchés export (110–150 cm³)',
      horizontalMarketFitmentColumns: ['Version / Recherche marché', 'Modèle et code référence', 'Embrayage et boîte', 'Véhicules compatibles', 'Avantage montage B2B'],
      horizontalMarketFitmentRows: [
        ['Moteur type Honda Wave / Cub 110 & classe 125 (double embrayage / semi-automatique)', 'CX152FMH-5B (106,7 ml) & CX152FMH-6 (modèle nominal classe 125 sur base 110 réalésée, 107 ml réels · Réf. 1P52FMH)', 'Double embrayage / semi-automatique centrifuge, 4 vitesses', 'Honda Wave 110, Thai Honda 110, Cub / C110 et Jakarta compatibles', 'Remplacement direct standard pour flottes urbaines avec démarreur haut ou bas'],
        ['Moteur 130cc remplacement direct sans modification', 'CX152FMH-5B (130) (123,67 ml · 54×54 mm · Réf. 1P54FMI)', 'Double embrayage semi-automatique ou manuel, 4 vitesses', 'Châssis Wave 110 / Cub 110–125 cm³ nécessitant plus de reprise en côte', 'Entraxe identique au 110cc : montage direct sans découpe ni soudure du cadre'],
        ['Simple embrayage pour moto et tricycle léger (110–150 cm³)', 'CX152FMH-5B / CX1P56FMJ (140cc) / CX1P60FMJ (150cc)', 'Simple embrayage manuel multidisque, 4 vitesses (marche arrière intégrée ou 1+1 en option)', 'Motos deux-roues (Cub/pit bike) et tricycles légers utilitaires', 'Couvre les deux-roues à embrayage manuel et les tricycles légers avec option marche arrière dès 50 unités mixtes']
      ],
      horizontalMarketFitmentNote: 'Toutes les configurations horizontales (110 / 125 / 130 / 140 / 150 cm³) partagent les mêmes cotes d\'entraxe (60,5 mm arrière / 81 mm haut et 170,5 mm arrière / 26 mm bas) et sont livrables en commande mixte dès 50 unités.',
      packingScopeHeading: 'Périmètre d\'emballage export et accessoires',
      packingScopeBody: 'Chaque moteur complet est livré avec l\'ensemble moteur principal et le stator/rotor d\'origine usine. Les accessoires périphériques (kick de démarrage, sélecteur de vitesses, pipe d\'admission, carburateur PZ26/PZ27/PZ30, kit CDI/régulateur/relais et emballage carton renforcé ou palette de 12 moteurs) sont confirmés explicitement sur votre facture proforma (BOM) avant expédition.'
    },
    intro: {
      cg: 'CHIXIANG MOTOR fabrique et exporte des moteurs CG à tiges de culbuteurs refroidis par air (125–250 cc) et refroidis par eau (CG150SB–CG250SB et série lourde HW200–HW350) pour distributeurs, assembleurs et flottes de tricycles cargo.',
      cb: 'CHIXIANG MOTOR fournit des moteurs CB à arbre à cames en tête (distribution par chaîne) de 150 à 250 cc.',
      horizontal: 'CHIXIANG MOTOR fournit des moteurs horizontaux CX compacts refroidis par air dans les classes nominales 110 à 150 cm³ pour motos de type Cub, applications Jakarta compatibles et projets d\'assemblage.',
      parts: 'CHIXIANG MOTOR fournit des pièces de rechange moteur pour motos et tricycles cargo.'
    },
    values: {
      air: 'Refroidissement par air', water: 'Refroidissement liquide (eau)', internalOil: 'Refroidissement par air avec circuit d\'huile interne dans la culasse (sans radiateur externe)',
      electricKick: 'Démarrage électrique / au kick', kickElectric: 'Démarrage au kick ou électrique', upperLower: 'Démarreur supérieur ou inférieur (versions électriques)',
      manualWet: 'Manuel multidisque à bain d\'huile', autoWet: 'Automatique multidisque à bain d\'huile', manualSemi: 'Manuel ou semi-automatique', manual: 'Embrayage manuel', five: '5 vitesses à prise constante', fiveRotaryReverse: '5 vitesses rotatives (marche arrière en option)',
      four: '4 vitesses', fourConstant: '4 vitesses à prise constante', reverse: 'Marche arrière intégrée ou boîte 1+1 disponible sur demande'
    },
    applications: {
      cg: ['Motos commerciales et moto-taxis (moteur complet CG150 / CG200)', 'Tricycle cargo et tricycle 250/300cc à eau selon configuration de charge', 'Commande mixte de plusieurs modèles et pièces de rechange pour distributeurs'],
      cb: ['Motos routières et tout-terrain 150–250 cc'],
      horizontal: ['Motos de type Cub et applications Jakarta compatibles (Jakarta 110 / 125)', 'Pièces moteur Jakarta, cyclomoteurs et véhicules utilitaires légers', 'Approvisionnement de gros dès 50 unités et lignes d\'assemblage'],
      parts: ['Stock de pièces de rechange grossiste']
    },
    checklist: {
      engine: ['Modèle cible ou cylindrée nominale', 'Quantité (MOQ 50 moteurs, commande mixte possible) et port de destination (Abidjan, Douala, Cotonou, Dakar)', 'Configuration : démarrage électrique / au kick, embrayage, boîte et marche arrière', 'Type de véhicule et exigences de montage / faisceau'],
      parts: ['Code moteur et désignation de la pièce', 'Photo claire ou référence OEM à titre d\'identification', 'Quantité et port de destination']
    },
    marketNote: 'Les désignations YX sont des références de recherche marché. Ces moteurs CX sont fabriqués par CHIXIANG MOTOR ; YX n\'est ni la marque ni le fabricant.',
    familyCards: [
      ['Moteur CG avec arbre d\'équilibrage', 'Pour les motos routières et utilitaires, l\'arbre d\'équilibrage réduit les vibrations monocylindres et améliore la régularité de marche, avec boîte 5 vitesses internationale, rotative ou marche arrière intégrée selon le modèle.'],
      ['Gamme Tsunami refroidie par eau', 'Architecture CG renforcée à double ailettes de refroidissement et carter d\'huile agrandi pour maintenir la stabilité thermique des tricycles cargo en service continu.'],
      ['Série lourde HW Water (200–350 cc)', 'Version renforcée pour tricycle 250/300cc à eau : ailettes de cylindre, 1,5 L d\'huile, embrayage à 20 rouleaux, magnéto CC à haut rendement et boîte 5 vitesses avant compatible avec boîte de marche arrière externe.'],
      ['Série à embrayage automatique refroidie par eau', 'Disponible uniquement en classes CG150 et CG175 avec embrayage centrifuge automatique, distincte des versions à marche arrière intégrée.']
    ],
    partsCategories: [
      ['Kit cylindre-piston', 'Blocs cylindres, pistons, segments et pochettes de joints adaptés à chaque cylindrée'],
      ['Culasse complète', 'Culasses assemblées avec soupapes, culbuteurs, conduits admission/échappement et sièges'],
      ['Embrayage & disques', 'Disques garnis, disques acier, embrayage centrifuge 20 rouleaux (HW) et cloches renforcées'],
      ['Stator & magnéto', 'Stators d\'allumage et charge CC à haut rendement et volants magnétiques'],
      ['Soupapes', 'Soupapes d\'admission et d\'échappement appairées par culasse et modèle'],
      ['Pompe à huile', 'Pompes à huile complètes et pignons d\'entraînement pour lubrification sous pression'],
      ['Vilebrequin & bielle', 'Ensembles vilebrequin et bielle équilibrés aux cotes exactes de course et axe'],
      ['Arbre de kick', 'Arbres de démarrage au kick, ressorts de rappel et rochets'],
      ['Sélecteur de vitesses', 'Tambours sélecteurs, fourchettes et axes de sélection'],
      ['Arbres de boîte & pignons', 'Arbres primaire/secondaire, trains fixes et pignons à prise constante 4/5 vitesses'],
      ['Démarreur électrique', 'Démarreurs électriques (montage supérieur ou inférieur selon code moteur)'],
      ['Roulements, bougies & pignons', 'Roulements de carter, bougies et pignons de distribution / transmission primaire'],
      ['Électrique & allumage', 'Boîtiers CDI, régulateurs/redresseurs, bobines haute tension et relais de démarreur']
    ],
    partsMatrixHeading: 'Couverture des plateformes & liste de contrôle montage',
    partsMatrixColumns: ['Famille moteur', 'Pièces d\'usure & révision fournies', 'Points à confirmer avant commande'],
    partsMatrixRows: [
      ['Horizontaux CX (110–150 cm³)', 'Kit cylindre-piston, culasse, disques d\'embrayage, stator magnéto, boîte 4 vitesses, CDI CA', 'Cylindrée réelle, alésage, embrayage manuel/auto/semi-auto, démarreur haut ou bas'],
      ['CG Refroidissement Air (125–250 cc)', 'Kit cylindre-piston, culasse à tiges de culbuteurs, boîte 5 vitesses, vilebrequin, pompe à huile', 'Code exact (CG125–CG250), alésage × course, diamètre axe de piston, option arbre d\'équilibrage'],
      ['CG Eau & HW200–350 (150–350 cc)', 'Kit de réfection moteur refroidi par eau, culasse, embrayage 20 rouleaux, magnéto CC, joints, PZ30', 'Série standard SB vs série lourde HW, cannelures arbre sortie, connecteur, marche arrière'],
      ['Série CB OHC (150–250 cc)', 'Culasse OHC à distribution par chaîne, chaîne et tendeur, boîte 5 vitesses, vilebrequin, embrayage', 'Modèle exact (CB150 / CB200-C / CB250), cylindrée (149 / 197 / 223 cc), faisceau électrique']
    ],
    partsMatrixNote: 'Les pièces détachées se consolident en commande mixte de plusieurs modèles avec les moteurs complets (MOQ 50 moteurs complets pour la commande mixte, délai ~10 jours ouvrables, FOB Guangzhou vers Abidjan / Douala / Cotonou / Dakar, garantie défauts de fabrication selon contrat/PI — numéro de série + photo/vidéo : remplacement au lot suivant, avoir / Credit Note ou envoi express convenu).',
    faq: {
      cg: [
        ['Quelle est la différence entre un moteur CG à tiges de culbuteurs et un moteur CB ?', 'Le moteur CG à tiges de culbuteurs privilégie le couple à bas régime, la simplicité mécanique et l\'entretien sur le terrain (moto commerciale et tricycle cargo), tandis que le moteur CB à arbre à cames en tête (distribution par chaîne) est destiné aux motos routières ou tout-terrain à plus haut régime.'],
        ['Comment choisir entre CG250SB et HW300 pour un tricycle 250/300cc à eau ?', 'Le CG250SB (246,3 mL) offre 11,5 kW et 19,5 N·m en architecture standard à refroidissement liquide (eau), alors que le HW300 (classe 300cc, cylindrée réelle 275,3 mL) délivre 12,5 kW et 21 N·m avec carter 1,5 L, embrayage 20 rouleaux, boîte 5 vitesses avant compatible marche arrière externe et ~80 % de pièces communes avec le HW250.'],
        ['Peut-on inclure des kits de réfection moteur refroidi par eau dans le même conteneur ?', 'Oui. La commande mixte de plusieurs modèles est acceptée dès 50 moteurs : vous pouvez combiner moteurs complets et pièces détachées dans un même conteneur (kit de réfection moteur refroidi par eau, joints, embrayage), expédiés FOB Guangzhou, Chine vers Abidjan, Douala, Cotonou ou Dakar (suivi BSC / BESC coordonné par votre transitaire).']
      ],
      horizontal: [
        ['Le moteur 130cc est-il un remplacement direct sur châssis type Honda Wave / Cub 110 sans modification ?', 'Oui. Notre version 130cc (CX152FMH-5B (130), 123,67 ml / Réf. 1P54FMI) partage exactement les mêmes cotes d\'entraxe (60,5 mm arrière / 81 mm haut et 170,5 mm arrière / 26 mm bas) que le moteur type Honda Wave / Cub 110 (1P52FMH) pour un montage direct sans découpe ni soudure.'],
        ['Comment choisir entre double embrayage (semi-automatique) et simple embrayage pour moto ou tricycle léger ?', 'Le double embrayage / semi-automatique équipe les motos type Honda Wave / Cub 110 et Jakarta. Le simple embrayage manuel (110–150 cm³) couvre à la fois les motos deux-roues manuelles et les tricycles légers avec option marche arrière intégrée ou boîte 1+1.'],
        ['Quelles sont les conditions MOQ et options de démarreur sur la gamme horizontale 110–150 cm³ ?', 'MOQ de 50 moteurs en commande mixte (110 / 125 / 130 / 140 / 150 cm³ + pièces détachées, ~10 jours ouvrables FOB Guangzhou). Choix de démarreur supérieur ou inférieur et garantie défauts de fabrication selon contrat / PI.']
      ],
      cb: [
        ['En quoi le moteur CB à arbre à cames en tête diffère-t-il du CG en Afrique ?', 'Le moteur CB à arbre à cames en tête (distribution par chaîne) utilise une chaîne silencieuse et offre moins de vibrations à haut régime sur route que le moteur CG à tiges de culbuteurs, privilégié pour la charge lourde et les moto-taxis ruraux.'],
        ['Quelles cylindrées CB sont approuvées pour l\'exportation B2B ?', 'Les plateformes CB150 (149 cc), CB200-C (197 cc, 10,2 kW) et CB250 (223 cc, 12 kW) sont disponibles à partir de 50 moteurs en commande mixte FOB Guangzhou.'],
        ['Fournissez-vous les pièces d\'usure CB (chaîne de distribution, culasse, embrayage) ?', 'Oui, les culasses OHC, chaînes de distribution, tendeurs, disques d\'embrayage et kits cylindres peuvent être groupés avec vos moteurs complets.']
      ],
      engine: [],
      parts: [
        ['Comment identifier précisément les pièces détachées moteur sans erreur ?', 'Fournissez le code moteur (ou référence Chixiang / référence OEM à titre d\'identification), l\'alésage × course et le nombre de broches du faisceau électrique.'],
        ['Peut-on grouper pièces HW200–HW350, pièces Jakarta et pièces adaptables Bajaj / TVS ?', 'Oui. En commande mixte de plusieurs modèles dès 50 moteurs ou en lots pièces dédiés, nous consolidons pièces CG/CB/HW et pièces adaptables Bajaj/TVS dans le même conteneur FOB Guangzhou.'],
        ['Quels documents export et garantie s\'appliquent ?', 'Facture commerciale, liste de colisage et relevé de séries moteur fournis ; le suivi BSC / BESC est coordonné par votre transitaire. Garantie défauts de fabrication selon contrat de vente / PI sur pièces validées (lot suivant, avoir Credit Note ou envoi express).']
      ]
    },
    paths: { products: '/fr/products', about: '/fr/about', contact: '/fr/contact', email: 'mailto:sales@chixiangmotor.com' }
  }
};

const schemaOnlyRoutes = [
  { file: 'en/ac320-atv-engine.html', language: 'en', family: 'ac320' },
  { file: 'fr/ac320-atv-engine.html', language: 'fr', family: 'ac320' },
  { file: 'es/ac320-atv-engine.html', language: 'es', family: 'ac320' },
  { file: 'pt/ac320-atv-engine.html', language: 'pt', family: 'ac320' },
  { file: 'ru/ac320-atv-engine.html', language: 'ru', family: 'ac320' },
  { file: 'ar/ac320-atv-engine.html', language: 'ar', family: 'ac320' },
  { file: 'zh-cn/cg-engine.html', language: 'zh-cn', family: 'cg' },
  { file: 'zh-cn/cb-engine.html', language: 'zh-cn', family: 'cb' },
  { file: 'zh-cn/horizontal-engine.html', language: 'zh-cn', family: 'horizontal' },
  { file: 'zh-cn/ac320-atv-engine.html', language: 'zh-cn', family: 'ac320' }
];

module.exports = { routes, schemaOnlyRoutes, locales };
