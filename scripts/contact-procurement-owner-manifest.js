const products = [
  {
    value: 'horizontal',
    owner: {
      en: '/en/horizontal-engine',
      es: '/es/motor-horizontal',
      pt: '/pt/motor-horizontal',
      ru: '/ru/gorizontalnyj-dvigatel',
      ar: '/ar/horizontal-engine',
      fr: '/fr/horizontal-engine'
    }
  },
  {
    value: 'cg',
    owner: {
      en: '/en/cg-engine',
      es: '/es/motor-cg',
      pt: '/pt/motor-cg',
      ru: '/ru/dvigatel-cg',
      ar: '/ar/cg-engine',
      fr: '/fr/cg-engine'
    }
  },
  {
    value: 'cb',
    owner: {
      en: '/en/cb-engine',
      es: '/es/motor-cb',
      pt: '/pt/motor-cb',
      ru: '/ru/dvigatel-cb',
      ar: '/ar/cb-engine',
      fr: '/fr/cb-engine'
    }
  },
  {
    value: 'parts',
    owner: {
      en: '/en/engine-parts',
      es: '/es/repuestos-motor',
      pt: '/pt/pecas-de-motor',
      ru: '/ru/zapchasti-dvigatelya',
      ar: '/ar/engine-parts',
      fr: '/fr/engine-parts'
    }
  },
  { value: 'multiple', owner: null }
];

const routes = [
  { file: 'en/contact.html', language: 'en', path: '/en/contact', sourceForm: 'contact_owner_en', dir: 'ltr' },
  { file: 'es/contacto.html', language: 'es', path: '/es/contacto', sourceForm: 'contact_owner_es', dir: 'ltr' },
  { file: 'pt/contato.html', language: 'pt', path: '/pt/contato', sourceForm: 'contact_owner_pt', dir: 'ltr' },
  { file: 'ru/kontakty.html', language: 'ru', path: '/ru/kontakty', sourceForm: 'contact_owner_ru', dir: 'ltr' },
  { file: 'ar/contact.html', language: 'ar', path: '/ar/contact', sourceForm: 'contact_owner_ar', dir: 'rtl' },
  { file: 'fr/contact.html', language: 'fr', path: '/fr/contact', sourceForm: 'contact_owner_fr', dir: 'ltr' }
];

const locales = {
  en: {
    title: 'B2B Motorcycle Engine Inquiry | Contact CHIXIANG MOTOR',
    description: 'Send a B2B inquiry for horizontal, CG or CB motorcycle engines and engine parts. Include company, market, application and expected quantity.',
    h1: 'Send a B2B Engine Inquiry',
    home: 'Home',
    breadcrumbLabel: 'Breadcrumb',
    pageLead: 'Tell us your company, target market, engine family, application and expected quantity.',
    procurementHeading: 'Information for a useful quotation',
    procurementIntro: 'CHIXIANG MOTOR currently supplies motorcycle engines, cargo-tricycle engines, ATV/off-road engines and matching engine parts for qualified B2B projects.',
    checklistHeading: 'Please prepare',
    checklist: [
      'Company name and destination country or market',
      'Engine family, model reference or part information',
      'Vehicle application and expected quantity',
      'Required starting, clutch, transmission, cooling or reverse configuration'
    ],
    productLinksLabel: 'Product family pages',
    commercialHeading: 'Standard Commercial & Warranty Terms',
    commercialTerms: [
      { label: 'MOQ', value: '50 units minimum order (mixed loading across available engine models supported)' },
      { label: 'Standard Lead Time', value: 'Approx. 10 working days for standard configurations after order confirmation' },
      { label: 'Trade Terms & Ports', value: 'Default FOB Guangzhou; other major Chinese export ports supported per buyer logistics requirements' },
      { label: 'After-Sales & Warranty', value: 'Warranty covers verified manufacturing or assembly defects per executed formal sales contract / Proforma Invoice (accounting for reasonable customs clearance and arrival inspection windows; requires engine serial number and photo/video evidence). Confirmed claims are settled by mutual agreement via: (1) free replacement parts in your next order, (2) invoice credit note deduction, or (3) direct courier dispatch of verified replacement parts (excluding normal wear or improper lubrication/coolant/installation).' }
    ],
    channelHeading: 'Supplemental contact channels',
    formHeading: 'Procurement inquiry form',
    formLead: 'The form is the primary inquiry route. We will review the details before discussing configuration and quotation.',
    formFileHint: 'Have an Excel parts list, old engine nameplate photo, or installation drawings? Send files directly to sales@chixiangmotor.com or WhatsApp +86 19008225410.',
    fields: {
      name: 'Your name', company: 'Company', contact: 'Primary contact', email: 'Email (optional)',
      country: 'Destination country or market', product: 'Product interest', quantity: 'Expected quantity',
      application: 'Application', requirements: 'Models, configuration and other requirements'
    },
    placeholders: {
      name: 'Full name', company: 'Company name', contact: 'Email, phone, WeChat or another reachable contact',
      email: 'name@company.com', country: 'Country or target market', quantity: 'Expected quantity',
      requirements: 'Models, displacement, starting method, clutch, transmission, cooling, reverse, parts or packaging needs'
    },
    products: {
      horizontal: 'Horizontal engine family', cg: 'CG engine family', cb: 'CB engine family',
      parts: 'Engine parts', multiple: 'Multiple families / request a recommendation'
    },
    applications: {
      motorcycle: 'Motorcycle', cargoTricycle: 'Cargo tricycle', atvOffroad: 'ATV / off-road vehicle',
      replacement: 'Replacement market', assembly: 'Assembly project', other: 'Other B2B application'
    },
    selectProduct: 'Select a product family',
    selectApplication: 'Select an application',
    channels: { email: 'Email', wechat: 'WeChat', whatsapp: 'WhatsApp', phone: 'Phone', youtube: 'YouTube Factory Channel' },
    channelOrder: ['email', 'wechat', 'whatsapp', 'phone'],
    wechatQrAlt: 'CHIXIANG MOTOR WeChat QR code',
    actions: { submit: 'Send procurement inquiry', form: 'Inquiry form', email: 'Email' },
    messages: {
      sending: 'Sending your inquiry...',
      success: 'Your inquiry was sent successfully. Our team will review it and reply.',
      validation: 'Please complete all required fields.',
      turnstile: 'Please complete the security verification.',
      spam: 'Submission could not be accepted.',
      fallback: 'We could not send the form. Your information has been kept. Please retry or email sales@chixiangmotor.com.'
    }
  },
  es: {
    title: 'Consulta B2B de motores de motocicleta | CHIXIANG MOTOR',
    description: 'Envíe una consulta B2B sobre motores horizontales, CG, CB y repuestos. Incluya empresa, mercado, aplicación y cantidad estimada.',
    h1: 'Envíe una consulta B2B de motores',
    home: 'Inicio',
    breadcrumbLabel: 'Ruta de navegación',
    pageLead: 'Indique su empresa, mercado de destino, familia de motor, aplicación y cantidad estimada.',
    procurementHeading: 'Información para preparar una cotización útil',
    procurementIntro: 'CHIXIANG MOTOR suministra actualmente motores para motocicletas, motores para trimotos de carga, motores para ATV/todoterreno y repuestos compatibles para proyectos B2B calificados.',
    checklistHeading: 'Prepare estos datos',
    checklist: [
      'Nombre de la empresa y país o mercado de destino',
      'Familia de motor, referencia del modelo o datos del repuesto',
      'Aplicación del vehículo y cantidad estimada',
      'Configuración requerida de arranque, embrague, transmisión, refrigeración o reversa'
    ],
    productLinksLabel: 'Páginas de familias de productos',
    commercialHeading: 'Condiciones comerciales y garantía estándar',
    commercialTerms: [
      { label: 'Pedido mínimo (MOQ)', value: '50 unidades (se admite carga mixta entre los modelos disponibles)' },
      { label: 'Plazo de despacho habitual', value: 'Aprox. 10 días hábiles para configuraciones estándar tras confirmar el pedido' },
      { label: 'Puerto FOB', value: 'FOB Guangzhou por defecto; otros puertos principales de China disponibles según requerimiento logístico del comprador' },
      { label: 'Garantía y repuestos posventa', value: 'Garantía por defectos verificados de fabricación o ensamblaje conforme al contrato formal de venta / Proforma Invoice (incluye ventana razonable de desaduanaje e inspección; requiere número de serie y foto/video). Las reclamaciones validadas se resuelven de mutuo acuerdo mediante: (1) reposición sin costo en el siguiente pedido, (2) nota de crédito / descuento en factura (Credit Note), o (3) envío directo por courier (excluye desgaste normal o mala instalación/lubricación).' }
    ],
    channelHeading: 'Canales de contacto complementarios',
    formHeading: 'Formulario de consulta de compras',
    formLead: 'El formulario es el canal principal. Revisaremos los datos antes de tratar la configuración y la cotización.',
    formFileHint: '¿Tiene lista de repuestos en Excel, foto de la placa del motor usado o planos? Envíelos directo a sales@chixiangmotor.com o WhatsApp +86 19008225410.',
    fields: {
      name: 'Nombre', company: 'Empresa', contact: 'Contacto principal', email: 'Email (opcional)',
      country: 'País o mercado de destino', product: 'Producto de interés', quantity: 'Cantidad estimada',
      application: 'Aplicación', requirements: 'Modelos, configuración y otros requisitos'
    },
    placeholders: {
      name: 'Nombre completo', company: 'Nombre de la empresa', contact: 'Email, teléfono, WeChat u otro contacto disponible',
      email: 'nombre@empresa.com', country: 'País o mercado objetivo', quantity: 'Cantidad estimada',
      requirements: 'Modelos, cilindrada, arranque, embrague, transmisión, refrigeración, reversa, repuestos o embalaje'
    },
    products: {
      horizontal: 'Familia de motores horizontales', cg: 'Familia de motores CG', cb: 'Familia de motores CB',
      parts: 'Repuestos de motor', multiple: 'Varias familias / solicitar recomendación'
    },
    applications: {
      motorcycle: 'Motocicleta', cargoTricycle: 'Trimoto de carga', atvOffroad: 'ATV / vehículo todoterreno',
      replacement: 'Mercado de reposición', assembly: 'Proyecto de ensamblaje', other: 'Otra aplicación B2B'
    },
    selectProduct: 'Seleccione una familia de productos',
    selectApplication: 'Seleccione una aplicación',
    channels: { email: 'Email', wechat: 'WeChat', whatsapp: 'WhatsApp', phone: 'Teléfono', youtube: 'Canal oficial YouTube' },
    channelOrder: ['email', 'whatsapp', 'wechat', 'phone'],
    wechatQrAlt: 'Código QR de WeChat de CHIXIANG MOTOR',
    actions: { submit: 'Enviar consulta de compras', form: 'Formulario', email: 'Email' },
    messages: {
      sending: 'Enviando su consulta...',
      success: 'Su consulta se envió correctamente. Nuestro equipo la revisará y responderá.',
      validation: 'Complete todos los campos obligatorios.',
      turnstile: 'Complete la verificación de seguridad.',
      spam: 'No se pudo aceptar el envío.',
      fallback: 'No pudimos enviar el formulario. Sus datos se han conservado. Inténtelo de nuevo o escriba a sales@chixiangmotor.com.'
    }
  },
  pt: {
    title: 'Consulta B2B de motores de motocicleta | CHIXIANG MOTOR',
    description: 'Envie uma consulta B2B sobre motores horizontais, CG, CB e peças. Inclua empresa, mercado, aplicação e quantidade estimada.',
    h1: 'Envie uma consulta B2B de motores',
    home: 'Início',
    breadcrumbLabel: 'Navegação estrutural',
    pageLead: 'Informe sua empresa, mercado de destino, família do motor, aplicação e quantidade estimada.',
    procurementHeading: 'Informações para uma cotação útil',
    procurementIntro: 'A CHIXIANG MOTOR fornece atualmente motores para motocicletas, motores para triciclos de carga, motores para ATV/off-road e peças compatíveis para projetos B2B qualificados.',
    checklistHeading: 'Prepare estes dados',
    checklist: [
      'Nome da empresa e país ou mercado de destino',
      'Família do motor, referência do modelo ou dados da peça',
      'Aplicação do veículo e quantidade estimada',
      'Configuração necessária de partida, embreagem, transmissão, refrigeração ou ré'
    ],
    productLinksLabel: 'Páginas das famílias de produtos',
    commercialHeading: 'Condições comerciais e garantia padrão',
    commercialTerms: [
      { label: 'Pedido mínimo (MOQ)', value: '50 unidades (aceitamos carregamento misto entre modelos de motores disponíveis)' },
      { label: 'Prazo padrão de embarque', value: 'Aprox. 10 dias úteis para configurações padrão após confirmação do pedido' },
      { label: 'Termos e porto FOB', value: 'Padrão FOB Guangzhou; outros principais portos chineses de exportação atendidos conforme necessidade do comprador' },
      { label: 'Garantia e reposição de peças', value: 'Garantia contra defeitos verificados de fabricação ou montagem conforme contrato formal de venda / Proforma Invoice (com prazo razoável para desembaraço e conferência; requer número de série e foto/vídeo). Casos confirmados são resolvidos em comum acordo via: (1) envio gratuito das peças no próximo pedido, (2) crédito em fatura (Credit Note), ou (3) envio direto por courier expresso (exclui desgaste natural ou uso/instalação inadequados).' }
    ],
    channelHeading: 'Canais de contato complementares',
    formHeading: 'Formulário de consulta de compras',
    formLead: 'O formulário é o canal principal. Analisaremos os dados antes de discutir configuração e cotação.',
    formFileHint: 'Tem planilha Excel de peças, foto da plaqueta do motor antigo ou desenhos? Envie direto para sales@chixiangmotor.com ou WhatsApp +86 19008225410.',
    fields: {
      name: 'Nome', company: 'Empresa', contact: 'Contato principal', email: 'Email (opcional)',
      country: 'País ou mercado de destino', product: 'Produto de interesse', quantity: 'Quantidade estimada',
      application: 'Aplicação', requirements: 'Modelos, configuração e outros requisitos'
    },
    placeholders: {
      name: 'Nome completo', company: 'Nome da empresa', contact: 'Email, telefone, WeChat ou outro contato disponível',
      email: 'nome@empresa.com', country: 'País ou mercado-alvo', quantity: 'Quantidade estimada',
      requirements: 'Modelos, cilindrada, partida, embreagem, transmissão, refrigeração, ré, peças ou embalagem'
    },
    products: {
      horizontal: 'Família de motores horizontais', cg: 'Família de motores CG', cb: 'Família de motores CB',
      parts: 'Peças de motor', multiple: 'Várias famílias / solicitar recomendação'
    },
    applications: {
      motorcycle: 'Motocicleta', cargoTricycle: 'Triciclo de carga', atvOffroad: 'ATV / veículo off-road',
      replacement: 'Mercado de reposição', assembly: 'Projeto de montagem', other: 'Outra aplicação B2B'
    },
    selectProduct: 'Selecione uma família de produtos',
    selectApplication: 'Selecione uma aplicação',
    channels: { email: 'Email', wechat: 'WeChat', whatsapp: 'WhatsApp', phone: 'Telefone', youtube: 'Canal oficial YouTube' },
    channelOrder: ['email', 'whatsapp', 'wechat', 'phone'],
    wechatQrAlt: 'Código QR do WeChat da CHIXIANG MOTOR',
    actions: { submit: 'Enviar consulta de compras', form: 'Formulário', email: 'Email' },
    messages: {
      sending: 'Enviando sua consulta...',
      success: 'Sua consulta foi enviada. Nossa equipe analisará os dados e responderá.',
      validation: 'Preencha todos os campos obrigatórios.',
      turnstile: 'Conclua a verificação de segurança.',
      spam: 'Não foi possível aceitar o envio.',
      fallback: 'Não foi possível enviar o formulário. Seus dados foram mantidos. Tente novamente ou envie um email para sales@chixiangmotor.com.'
    }
  },
  ru: {
    title: 'B2B-запрос на мотоциклетные двигатели | CHIXIANG MOTOR',
    description: 'Отправьте B2B-запрос на горизонтальные двигатели, серии CG и CB или запчасти. Укажите компанию, рынок, применение и количество.',
    h1: 'Отправить B2B-запрос на двигатели',
    home: 'Главная',
    breadcrumbLabel: 'Навигационная цепочка',
    pageLead: 'Укажите компанию, целевой рынок, семейство двигателя, применение и планируемое количество.',
    procurementHeading: 'Данные для содержательного предложения',
    procurementIntro: 'CHIXIANG MOTOR поставляет мотоциклетные двигатели, двигатели для грузовых трициклов, двигатели для ATV/внедорожной техники и совместимые запчасти для квалифицированных B2B-проектов.',
    checklistHeading: 'Подготовьте информацию',
    checklist: [
      'Название компании и страна или целевой рынок',
      'Семейство двигателя, обозначение модели или данные запчасти',
      'Применение техники и планируемое количество',
      'Нужная конфигурация запуска, сцепления, коробки передач, охлаждения или реверса'
    ],
    productLinksLabel: 'Страницы семейств продукции',
    commercialHeading: 'Стандартные коммерческие условия и гарантия',
    commercialTerms: [
      { label: 'Минимальный заказ (MOQ)', value: 'от 50 единиц (возможна смешанная погрузка разных доступных моделей)' },
      { label: 'Стандартный срок отгрузки', value: 'около 10 рабочих дней для стандартных конфигураций после подтверждения заказа' },
      { label: 'Условия FOB и порты', value: 'по умолчанию FOB Гуанчжоу (другие порты КНР по согласованию); также поддерживается подготовка и стыковка отгрузки под ж/д и автомобильную доставку (карго и сборные грузы) для стран ЕАЭС/СНГ' },
      { label: 'Гарантия и замена запчастей', value: 'Гарантия на подтверждённые производственные или сборочные дефекты действует в рамках срока, закреплённого в официальном контракте / счёте-проформе (PI), с учётом таможенной очистки и приёмки (требуется серийный номер двигателя и фото/видео). По согласованию сторон компенсация осуществляется: (1) досылкой запчастей в следующем заказе, (2) взаимозачётом стоимости в счёте (Credit Note), либо (3) прямой экспресс-доставкой подтверждённых деталей (кроме естественного износа и нарушений эксплуатации).' }
    ],
    channelHeading: 'Дополнительные способы связи',
    formHeading: 'Форма запроса для закупки',
    formLead: 'Форма — основной канал запроса. Мы изучим данные до обсуждения конфигурации и предложения.',
    formFileHint: 'Есть список запчастей в Excel, фото шильдика старого двигателя или чертёж? Пришлите файлы напрямую на sales@chixiangmotor.com или WhatsApp +86 19008225410.',
    fields: {
      name: 'Имя', company: 'Компания', contact: 'Основной контакт', email: 'Email (необязательно)',
      country: 'Страна или целевой рынок', product: 'Интересующая продукция', quantity: 'Планируемое количество',
      application: 'Применение', requirements: 'Модели, конфигурация и другие требования'
    },
    placeholders: {
      name: 'Имя и фамилия', company: 'Название компании', contact: 'Email, телефон, WeChat или другой доступный контакт',
      email: 'name@company.com', country: 'Страна или рынок', quantity: 'Планируемое количество',
      requirements: 'Модели, объём, запуск, сцепление, передачи, охлаждение, реверс, запчасти или упаковка'
    },
    products: {
      horizontal: 'Семейство горизонтальных двигателей', cg: 'Семейство двигателей CG', cb: 'Семейство двигателей CB',
      parts: 'Запчасти для двигателей', multiple: 'Несколько семейств / нужна рекомендация'
    },
    applications: {
      motorcycle: 'Мотоцикл', cargoTricycle: 'Грузовой трицикл', atvOffroad: 'ATV / внедорожная техника',
      replacement: 'Рынок запчастей и замены', assembly: 'Сборочный проект', other: 'Другое B2B-применение'
    },
    selectProduct: 'Выберите семейство продукции',
    selectApplication: 'Выберите применение',
    channels: { email: 'Email', wechat: 'WeChat', whatsapp: 'WhatsApp', phone: 'Телефон', youtube: 'Официальный канал YouTube' },
    channelOrder: ['email', 'wechat', 'whatsapp', 'phone'],
    wechatQrAlt: 'QR-код WeChat CHIXIANG MOTOR',
    actions: { submit: 'Отправить запрос на закупку', form: 'Форма запроса', email: 'Email' },
    messages: {
      sending: 'Запрос отправляется...',
      success: 'Запрос успешно отправлен. Наша команда изучит данные и ответит.',
      validation: 'Заполните все обязательные поля.',
      turnstile: 'Пройдите проверку безопасности.',
      spam: 'Не удалось принять отправку.',
      fallback: 'Форму не удалось отправить. Введённые данные сохранены. Повторите попытку или напишите на sales@chixiangmotor.com.'
    }
  },
  ar: {
    title: 'استفسار B2B عن محركات الدراجات النارية | CHIXIANG MOTOR',
    description: 'أرسل استفسار B2B عن المحركات الأفقية أو فئات CG وCB وقطع المحركات، مع الشركة والسوق والاستخدام والكمية المتوقعة.',
    h1: 'أرسل استفسار شراء B2B عن المحركات',
    home: 'الرئيسية',
    breadcrumbLabel: 'مسار التنقل',
    pageLead: 'اذكر شركتك والسوق المستهدف وفئة المحرك والاستخدام والكمية المتوقعة.',
    procurementHeading: 'معلومات تساعدنا على إعداد عرض مفيد',
    procurementIntro: 'تورّد CHIXIANG MOTOR حاليًا محركات للدراجات النارية ومحركات لدراجات الشحن ثلاثية العجلات ومحركات ATV والطرق الوعرة وقطع محركات متوافقة لمشروعات B2B المؤهلة.',
    checklistHeading: 'يرجى تجهيز',
    checklist: [
      'اسم الشركة وبلد أو سوق الوجهة',
      'فئة المحرك أو مرجع الطراز أو بيانات القطعة',
      'استخدام المركبة والكمية المتوقعة',
      'متطلبات التشغيل والقابض وناقل الحركة والتبريد أو الرجوع للخلف'
    ],
    productLinksLabel: 'صفحات فئات المنتجات',
    commercialHeading: 'الشروط التجارية والضمان القياسي',
    commercialTerms: [
      { label: 'الحد الأدنى للطلب (MOQ)', value: '50 وحدة كحد أدنى (مع إمكانية خلط الموديلات المتاحة في الشحنة نفسها)' },
      { label: 'مدة التجهيز القياسية', value: 'نحو 10 أيام عمل للمواصفات القياسية بعد تأكيد الطلب' },
      { label: 'شروط الشحن والموانئ', value: 'FOB قوانغتشو افتراضيًا، مع دعم الموانئ الصينية الرئيسية الأخرى حسب متطلبات العميل' },
      { label: 'الضمان وقطع الغيار بعد البيع', value: 'يغطي الضمان عيوب التصنيع أو التجميع المؤكدة وفق المدة المحددة في عقد البيع الرسمي / الفاتورة المبدئية PI (مع احتساب فترة التخليص الجمركي والفحص عند الوصول؛ ويتطلب الرقم التسلسلي للمحرك وصورة أو فيديو واضحًا). تُسوّى الحالات المعتمدة بالاتفاق عبر أحد الخيارات التالية: (1) إرسال قطع البديل مع الطلبية التالية، (2) خصم رصيد في الفاتورة (Credit Note)، أو (3) شحن القطع المؤكدة عبر البريد السريع (ويُستثنى التآكل الطبيعي أو سوء الاستخدام/التركيب).' }
    ],
    channelHeading: 'قنوات اتصال إضافية',
    formHeading: 'نموذج استفسار المشتريات',
    formLead: 'النموذج هو قناة الاستفسار الأساسية. سنراجع التفاصيل قبل مناقشة التكوين وعرض السعر.',
    formFileHint: 'هل لديك قائمة قطع غيار بصيغة Excel أو صورة لوحة المحرك القديم أو رسومات فنية؟ أرسلها مباشرة إلى sales@chixiangmotor.com أو واتساب +86 19008225410.',
    fields: {
      name: 'الاسم', company: 'الشركة', contact: 'وسيلة الاتصال الأساسية', email: 'البريد الإلكتروني (اختياري)',
      country: 'بلد أو سوق الوجهة', product: 'المنتج المطلوب', quantity: 'الكمية المتوقعة',
      application: 'الاستخدام', requirements: 'الطرازات والتكوين والمتطلبات الأخرى'
    },
    placeholders: {
      name: 'الاسم الكامل', company: 'اسم الشركة', contact: 'البريد أو الهاتف أو WeChat أو وسيلة اتصال متاحة',
      email: 'name@company.com', country: 'البلد أو السوق المستهدف', quantity: 'الكمية المتوقعة',
      requirements: 'الطرازات والسعة والتشغيل والقابض وناقل الحركة والتبريد والرجوع للخلف والقطع أو التغليف'
    },
    products: {
      horizontal: 'فئة المحركات الأفقية', cg: 'فئة محركات CG', cb: 'فئة محركات CB',
      parts: 'قطع المحركات', multiple: 'عدة فئات / طلب توصية'
    },
    applications: {
      motorcycle: 'دراجة نارية', cargoTricycle: 'دراجة شحن ثلاثية العجلات', atvOffroad: 'ATV / مركبة للطرق الوعرة',
      replacement: 'سوق الاستبدال', assembly: 'مشروع تجميع', other: 'استخدام B2B آخر'
    },
    selectProduct: 'اختر فئة المنتج',
    selectApplication: 'اختر الاستخدام',
    channels: { email: 'البريد الإلكتروني', wechat: 'WeChat', whatsapp: 'WhatsApp', phone: 'الهاتف', youtube: 'قناة يوتيوب الرسمية' },
    channelOrder: ['email', 'whatsapp', 'wechat', 'phone'],
    wechatQrAlt: 'رمز WeChat الخاص بـ CHIXIANG MOTOR',
    actions: { submit: 'إرسال استفسار المشتريات', form: 'نموذج الاستفسار', email: 'البريد' },
    messages: {
      sending: 'جارٍ إرسال الاستفسار...',
      success: 'تم إرسال الاستفسار بنجاح. سيراجع فريقنا البيانات ويرد عليك.',
      validation: 'يرجى إكمال جميع الحقول المطلوبة.',
      turnstile: 'يرجى إكمال التحقق الأمني.',
      spam: 'تعذر قبول الإرسال.',
      fallback: 'تعذر إرسال النموذج. تم الاحتفاظ بالبيانات. حاول مرة أخرى أو راسل sales@chixiangmotor.com.'
    }
  },
  fr: {
    title: 'Demande de devis B2B moteurs moto & tricycles | CHIXIANG MOTOR',
    description: 'Envoyez une demande de devis B2B FOB Guangzhou pour moteurs CG, tricycles à eau HW300, moteurs horizontaux et moteurs/pièces adaptables Bajaj & TVS.',
    h1: 'Demander un devis B2B (Export & Vente en gros)',
    home: 'Accueil',
    breadcrumbLabel: 'Fil d\'Ariane',
    pageLead: 'Indiquez votre société, pays ou port de destination (Abidjan, Douala, Cotonou, Dakar), modèle et quantité prévue.',
    procurementHeading: 'Informations utiles pour préparer votre devis',
    procurementIntro: 'CHIXIANG MOTOR fournit en gros des moteurs CG refroidis par air et par eau, des moteurs horizontaux, des moteurs pour tricycle cargo et des moteurs complets et pièces de rechange adaptables Bajaj / TVS, avec chargement mixte en conteneur depuis Chongqing.',
    checklistHeading: 'Éléments à préciser',
    checklist: [
      'Nom de la société, pays et port de destination (ex. Abidjan, Douala, Cotonou, Dakar ; pour les pays enclavés en transit, indiquez le pays final)',
      'Famille de moteur, référence de modèle ou numéro OEM à titre d\'identification',
      'Application du véhicule (moto commerciale, tricycle cargo) et quantité (MOQ 50 unités)',
      'Configuration souhaitée : démarrage, embrayage, boîte de vitesses, refroidissement ou marche arrière'
    ],
    productLinksLabel: 'Gammes de produits en français',
    commercialHeading: 'Conditions commerciales, exportation Afrique de l\'Ouest / Centrale & garantie',
    commercialTerms: [
      { label: 'Quantité minimale (MOQ)', value: '50 moteurs minimum (commande mixte de plusieurs modèles et moteurs complets et pièces détachées dans un même conteneur)' },
      { label: 'Délai standard de préparation', value: 'Environ 10 jours ouvrables pour les configurations courantes après confirmation de commande' },
      { label: 'Conditions & Ports d\'exportation', value: 'FOB Guangzhou, Chine par défaut (autres grands ports chinois négociables selon le dossier). Le transport maritime et le dédouanement à l\'arrivée sont assurés par l\'acheteur et son transitaire ; ports courants : Abidjan, Douala, Cotonou, Dakar (merci de préciser le pays de destination finale en transit si pays enclavé).' },
      { label: 'Documents & suivi BSC / BESC', value: 'Facture commerciale, liste de colisage et liste des modèles et numéros de série moteur gravés fournis selon contrat ; certificat d\'origine confirmé sur demande. Le bordereau BSC / BESC est coordonné par l\'importateur et son transitaire selon les exigences du port de destination, avec appui documentaire de l\'usine.' },
      { label: 'Garantie après-vente', value: 'Garantie sur les défauts vérifiés de fabrication ou d\'assemblage selon la durée convenue au contrat de vente / facture proforma (incluant un délai raisonnable de dédouanement et de réception ; numéro de série moteur et photos/vidéos requis). Selon accord, l\'indemnisation s\'effectue au choix : (1) remplacement sur le lot suivant, (2) avoir comptable / Credit Note sur facture, ou (3) expédition express directe des pièces vérifiées (hors usure normale ou défaut d\'entretien/montage).' }
    ],
    channelHeading: 'Canaux de contact directs',
    formHeading: 'Formulaire de demande de devis export',
    formLead: 'Le formulaire est la voie prioritaire pour chiffrer votre commande. Nous vérifions les configurations techniques avant d\'établir la facture proforma.',
    formFileHint: 'Vous disposez d\'une liste de pièces Excel, photo de plaque moteur ou plans de montage ? Envoyez-les directement à sales@chixiangmotor.com ou WhatsApp +86 19008225410.',
    fields: {
      name: 'Votre nom', company: 'Société', contact: 'Contact principal (WhatsApp / Tél / Email)', email: 'Email (optionnel)',
      country: 'Pays & port de destination', product: 'Famille de produits', quantity: 'Quantité estimée',
      application: 'Application', requirements: 'Modèles, pièces détachées, port et remarques'
    },
    placeholders: {
      name: 'Nom complet', company: 'Raison sociale', contact: 'WhatsApp (+225 / +237...), téléphone ou email',
      email: 'nom@societe.com', country: 'Ex. Côte d\'Ivoire (Abidjan), Cameroun (Douala)...', quantity: 'Ex. 50 moteurs + kit pièces',
      requirements: 'Modèles (CG150, CG200, HW300, BM150, horizontal 110/125...), démarrage, boîte/marche arrière, pièces détachées ou transit pays enclavé'
    },
    products: {
      horizontal: 'Moteurs horizontaux (110–150 cm³)', cg: 'Moteurs CG & Tricycle à eau', cb: 'Moteurs CB (distribution par chaîne)',
      parts: 'Moteurs & Pièces Bajaj / TVS et pièces détachées', multiple: 'Commande mixte (moteurs + pièces détachées)'
    },
    ownerLinkLabels: {
      horizontal: 'Moteurs horizontaux',
      cg: 'Moteurs CG & Tricycle à eau',
      cb: 'Moteurs CB (Chaîne)',
      parts: 'Pièces moteur & Bajaj / TVS'
    },
    applications: {
      motorcycle: 'Moto commerciale / moto-taxi', cargoTricycle: 'Tricycle cargo (refroidissement liquide / air)', atvOffroad: 'Quad / tout-terrain (ATV)',
      replacement: 'Marché de la rechange & grossiste', assembly: 'Ligne d\'assemblage locale', other: 'Autre projet B2B'
    },
    selectProduct: 'Sélectionnez une gamme',
    selectApplication: 'Sélectionnez une application',
    channels: { email: 'Email', wechat: 'WeChat', whatsapp: 'WhatsApp', phone: 'Téléphone', youtube: 'Chaîne officielle YouTube' },
    channelOrder: ['whatsapp', 'email', 'wechat', 'phone'],
    wechatQrAlt: 'Code QR WeChat CHIXIANG MOTOR',
    actions: { submit: 'Envoyer la demande de devis', form: 'Formulaire', email: 'Email' },
    messages: {
      sending: 'Envoi de votre demande en cours...',
      success: 'Votre demande de devis a bien été envoyée. Notre équipe export l\'analysera et vous répondra.',
      validation: 'Veuillez remplir tous les champs obligatoires.',
      turnstile: 'Veuillez valider la vérification de sécurité.',
      spam: 'L\'envoi n\'a pas pu être accepté.',
      fallback: 'L\'envoi du formulaire a échoué. Vos données ont été conservées. Réessayez ou écrivez à sales@chixiangmotor.com.'
    }
  }
};

module.exports = { routes, products, locales };
