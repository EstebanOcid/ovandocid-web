import { brands } from '../data/brands'

const brandOverrides = {
  en: {
    pupuya: {
      subtitle: 'Huesillo Aperitif',
      denomination: 'ARTISANAL APERITIF · 100% HUESILLO PEACH',
      statusLabel: 'Available',
      origin: 'Chile',
      websiteLabel: 'Visit Website',
      tagline: 'The flavor of Chilean huesillo peach, brought into the aperitif world.',
      description:
        'Our debut release and calling card. Pupuya is an artisanal aperitif made 100% with sun-dried Chilean huesillo peaches: golden, fresh, aromatic, and highly versatile. Crafted to enjoy neat over ice or in simple cocktails like a Spritz or Tonic.',
      story:
        'Crafted in small batches in La Vega de Pupuya through patient maceration of selected sun-dried huesillos—with no artificial colorings, no flavorings, and no added spices. Each bottle captures the direct flavor of the fruit in a light, modern format that is easy to enjoy behind the bar or at home.',
      gallery: [
        'Official 750 ml presentation wrapped in signature illustrated paper',
        'Coastal aperitif at sunset overlooking the Chilean Pacific',
        'Pupuya Spritz served over crystal ice with fresh botanicals',
        'A golden, fresh format easy to enjoy on a terrace or around the table',
        'Presence in bars and our house tasting room',
      ],
      tastingNotes: {
        color: 'Natural brilliant gold, drawn purely from the fruit itself.',
        nose: 'Sun-dried peach, ripe stone fruit, warm pit notes, and a naturally aromatic profile.',
        palate:
          'Approachable, light entry; natural fruit sweetness balanced by fresh acidity and a clean finish.',
        finish: 'Clean, fruity, and refreshing—inviting the next sip.',
      },
      technicalSheet: [
        { label: 'Category', value: 'Artisanal Aperitif' },
        { label: 'Alcohol by Volume', value: '20° G.L. (20% ABV)' },
        { label: 'Format', value: '750 ml bottle in illustrated wrap' },
        { label: 'Ingredient', value: '100% sun-dried Chilean huesillo peach' },
        {
          label: 'Method',
          value: 'Patient maceration in La Vega de Pupuya—no colorings, flavorings, or added spices',
        },
        { label: 'Ideal Temperature', value: '6 °C – 8 °C (43 °F – 46 °F) or straight over ice' },
        { label: 'Origin', value: 'La Vega de Pupuya · Navidad, Chile' },
      ],
      perfectServe: [
        {
          name: 'Pupuya Spritz',
          subtitle: 'Fresh aperitif cocktail',
          glassware: 'Large balloon glass with plenty of ice',
          recipe: [
            '60 ml Pupuya — Huesillo Aperitif',
            '90 ml chilled Chilean Brut sparkling wine',
            '30 ml soda water',
            'Garnish: fresh rosemary sprig or citrus peel',
          ],
        },
        {
          name: 'Pupuya on the Rocks',
          subtitle: 'Simple, direct serve',
          glassware: 'Rocks glass with large ice cubes',
          recipe: [
            '75 ml chilled Pupuya — Huesillo Aperitif',
            'Plenty of solid ice',
            'Optional: orange or lemon peel to highlight its freshness',
          ],
        },
      ],
      pairings: [
        'Soft or aged cheese boards, roasted nuts, and casual terrace bites.',
        'White fish, ceviche, coastal crudo, or fresh starters with citrus notes.',
        'Simple seasonal fruit desserts, almond tarts, or artisanal ice cream.',
      ],
    },
    'white-dog': {
      subtitle: 'Whisky Style',
      denomination: 'UPCOMING RELEASE · PURE GRAIN PROFILE',
      statusLabel: 'Coming Soon',
      origin: 'Chile',
      abv: '40° – 43° G.L. est.',
      volume: '750 ml',
      tagline: 'The original character of grain built for contemporary mixology.',
      description:
        'A project in development exploring the most direct side of grain spirit before touching wood. We are aiming for a clean, honest, and expressive profile designed especially for contemporary cocktails.',
      story:
        'With White Dog we want to bring bartenders and curious drinkers closer to the original character of grain without hiding anything behind long wood aging. We are currently fine-tuning the recipe and cellar resting to achieve a versatile spirit with clear presence in the glass and great performance in signature cocktails.',
      targetProfile:
        'Crystal clear, clean, and aromatic, focused on sweet cereal notes, an approachable texture, and a dry, direct finish.',
      technicalSheet: [
        { label: 'Category', value: 'Spirit — Unaged Whisky Style' },
        { label: 'Status', value: 'Upcoming release · Recipe tuning & cellar resting' },
        { label: 'Estimated ABV', value: '40% – 43% ABV est.' },
        { label: 'Planned Format', value: '750 ml' },
      ],
    },
    noctua: {
      subtitle: 'Herbal Liqueur',
      denomination: 'IN DEVELOPMENT · BOTANICAL DIGESTIF',
      statusLabel: 'Coming Soon',
      origin: 'Chile',
      placeholderCode: 'BOTANICAL BATCH · IN DEVELOPMENT',
      abv: '32° G.L. est.',
      volume: '750 ml',
      tagline: 'Balanced herbal freshness, pleasant bitterness, and warmth for after dinner.',
      description:
        'Our future herbal digestif. A maceration of herbs, bitter roots, and barks designed to balance freshness, bitterness, and warmth—both for after-dinner sipping and classic cocktails.',
      story:
        'Inspired by the owl on our crest, Noctua is our take on a herbal liqueur with its own identity. We are running maceration trials combining pleasant bitterness, fresh herbal notes, and restrained sweetness that works neat over ice or in bar cocktails.',
      targetProfile:
        'Dark amber color, herbal and citrus aroma, with a clean balance between botanical freshness and a warm finish.',
      technicalSheet: [
        { label: 'Category', value: 'Herbal Liqueur — Botanical Digestif' },
        { label: 'Status', value: 'In development · Cellar maceration trials' },
        { label: 'Estimated ABV', value: '32% ABV est.' },
        { label: 'Intended Serve', value: 'Over ice after dinner or in classic bar cocktails' },
      ],
    },
    'linea-cervecera': {
      name: 'BREWING LINE',
      subtitle: 'Ovando Cid Beers',
      denomination: 'IN DEVELOPMENT · FERMENTATION & BARREL',
      statusLabel: 'In Development',
      origin: 'Chile',
      abv: '5.5° – 8.5° G.L.',
      volume: '330 ml · On-Trade Kegs',
      tagline: 'Characterful, highly drinkable beers and oak barrel-aged batches.',
      description:
        'Beer is where our story began. Today we are developing new recipes for bottle and draft, pairing European-inspired styles with batches rested in oak barrels.',
      story:
        'We are returning to our brewing roots with a new chapter focused on gastronomy and distribution. We are refining reliable recipes for bottles and draft lines while keeping what we have always loved making: beers with character, great drinkability, and interesting interplay with wood.',
      gallery: [
        'Served in the etched Ovando Cid goblet — malty character and creamy head',
        'Cellar recipe trials: European-inspired styles and barrel resting',
        'Amber profile built for great drinkability and food pairing',
      ],
      targetProfile:
        'Malty, structured, food-friendly styles—ranging from approachable table beers to limited oak-matured batches.',
      technicalSheet: [
        { label: 'Category', value: 'Ovando Cid Beers · Bottle & Draft' },
        { label: 'Status', value: 'In development · Core recipe refinement' },
        { label: 'ABV Range', value: '5.5% – 8.5% ABV' },
        { label: 'Formats', value: '330 ml · On-Trade Kegs' },
      ],
    },
  },

  pt: {
    pupuya: {
      subtitle: 'Aperitivo de Huesillo',
      denomination: 'APERITIVO ARTESANAL · 100% HUESILLO',
      statusLabel: 'Disponível',
      origin: 'Chile',
      websiteLabel: 'Visitar Site',
      tagline: 'O sabor do huesillo chileno levado ao universo do aperitivo.',
      description:
        'Nosso primeiro lançamento e cartão de visitas. Pupuya é um aperitivo artesanal feito 100% com pêssego huesillo seco ao sol: dourado, fresco, aromático e muito versátil. Pensado para beber puro com gelo ou em drinques simples como Spritz e Tonic.',
      story:
        'Elaborado em pequenos lotes em La Vega de Pupuya por maceração paciente de huesillos selecionados, sem corantes, sem aromatizantes e sem especiarias adicionadas. Cada garrafa busca capturar o sabor direto da fruta em um formato leve, moderno e fácil de apreciar no bar ou em casa.',
      gallery: [
        'Apresentação oficial 750 ml envolta em papel ilustrado autoral',
        'Aperitivo costeiro ao entardecer diante do Pacífico chileno',
        'Pupuya Spritz com gelo cristalino e botânicos frescos',
        'Um formato dourado, fresco e fácil de aproveitar no terraço ou à mesa',
        'Presença em bares e na sala de degustação da casa',
      ],
      tastingNotes: {
        color: 'Dourado brilhante natural, obtido unicamente da fruta.',
        nose: 'Pêssego desidratado ao sol, fruta madura, notas quentes de caroço e perfil naturalmente aromático.',
        palate:
          'Entrada macia e leve, dulçor natural da fruta equilibrado por acidez fresca e final limpo.',
        finish: 'Limpo, frutado e refrescante — convida ao próximo gole.',
      },
      technicalSheet: [
        { label: 'Categoria', value: 'Aperitivo Artesanal' },
        { label: 'Graduação Alcoólica', value: '20° G.L. (20% Alc./Vol.)' },
        { label: 'Formato', value: 'Garrafa 750 ml com envoltório ilustrado' },
        { label: 'Ingrediente', value: '100% huesillo chileno seco ao sol' },
        {
          label: 'Elaboração',
          value: 'Maceração paciente em La Vega de Pupuya, sem corantes, aromatizantes nem especiarias adicionadas',
        },
        { label: 'Temperatura Ideal', value: '6 °C a 8 °C ou direto com gelo' },
        { label: 'Origem', value: 'La Vega de Pupuya · Navidad, Chile' },
      ],
      perfectServe: [
        {
          name: 'Pupuya Spritz',
          subtitle: 'Coquetel fresco de aperitivo',
          glassware: 'Taça balão ampla com bastante gelo',
          recipe: [
            '60 ml de Pupuya — Aperitivo de Huesillo',
            '90 ml de espumante Brut chileno bem gelado',
            '30 ml de água com gás',
            'Guarnição: ramo de alecrim fresco ou casca cítrica',
          ],
        },
        {
          name: 'Pupuya on the Rocks',
          subtitle: 'Serviço direto e simples',
          glassware: 'Copo baixo com pedras grandes de gelo',
          recipe: [
            '75 ml de Pupuya — Aperitivo de Huesillo gelado',
            'Bastante gelo',
            'Opcional: casca de laranja ou limão para realçar o frescor',
          ],
        },
      ],
      pairings: [
        'Tábuas de queijos leves ou curados, castanhas tostadas e petiscos.',
        'Peixes brancos, ceviches, crudos costeiros ou entradas frescas com toque cítrico.',
        'Sobremesas simples com frutas da estação, tortas de amêndoas ou sorvete artesanal.',
      ],
    },
    'white-dog': {
      subtitle: 'Estilo Whisky',
      denomination: 'PRÓXIMO LANÇAMENTO · PERFIL DE CEREAL PURO',
      statusLabel: 'Em Breve',
      origin: 'Chile',
      abv: '40° – 43° G.L. est.',
      volume: '750 ml',
      tagline: 'O caráter original do grão pensado para a coquetelaria contemporânea.',
      description:
        'Um projeto em desenvolvimento que explora o lado mais direto do destilado de cereal antes de passar por madeira. Buscamos um perfil limpo, franco e expressivo, pensado especialmente para coquetelaria contemporânea.',
      story:
        'Com White Dog queremos aproximar bares e curiosos do caráter original do grão sem esconder nada atrás de longas guardas. Atualmente estamos ajustando receita e afinação em adega para alcançar um espirituoso versátil, com presença na taça e ótimo desempenho em coquetéis autorais.',
      targetProfile:
        'Transparente, limpo e aromático, com foco em notas doces de cereal, textura macia e final seco e direto.',
      technicalSheet: [
        { label: 'Categoria', value: 'Espirituoso — Estilo Whisky sem madeira' },
        { label: 'Status', value: 'Próximo lançamento · Ajuste de receita e afinação em adega' },
        { label: 'Graduação Estimada', value: '40° – 43° G.L. est.' },
        { label: 'Formato Estimado', value: '750 ml' },
      ],
    },
    noctua: {
      subtitle: 'Licor de Ervas',
      denomination: 'EM DESENVOLVIMENTO · DIGESTIVO BOTÂNICO',
      statusLabel: 'Em Breve',
      origin: 'Chile',
      placeholderCode: 'LOTE BOTÂNICO · EM DESENVOLVIMENTO',
      abv: '32° G.L. est.',
      volume: '750 ml',
      tagline: 'Equilíbrio entre frescor herbal, amargor agradável e calor para o pós-jantar.',
      description:
        'Nosso futuro digestivo herbal. Uma maceração de ervas, raízes amargas e cascas pensada para equilibrar frescor, amargor e aquecimento, tanto para a sobremesa quanto para a coquetelaria clássica.',
      story:
        'Inspirado na coruja do nosso brasão, Noctua é nossa aposta em um licor de ervas com identidade própria. Estamos realizando testes de maceração que combinem amargor agradável, notas herbais frescas e dulçor contido para funcionar puro com gelo ou em drinques de balcão.',
      targetProfile:
        'Cor âmbar escura, aroma herbal e cítrico, com equilíbrio limpo entre frescor botânico e final quente.',
      technicalSheet: [
        { label: 'Categoria', value: 'Licor de Ervas — Digestivo Botânico' },
        { label: 'Status', value: 'Em desenvolvimento · Testes de maceração em adega' },
        { label: 'Graduação Estimada', value: '32° G.L. est.' },
        { label: 'Serviço Pensado', value: 'Puro com gelo após a refeição ou em coquetéis de bar' },
      ],
    },
    'linea-cervecera': {
      name: 'LINHA CERVEJEIRA',
      subtitle: 'Cervejas Ovando Cid',
      denomination: 'EM DESENVOLVIMENTO · FERMENTAÇÃO & BARRICA',
      statusLabel: 'Em desenvolvimento',
      origin: 'Chile',
      abv: '5.5° – 8.5° G.L.',
      volume: '330 ml · Barril On-Trade',
      tagline: 'Cervejas com caráter, ótima drinkability e passagem por barrica de carvalho.',
      description:
        'A cerveja é a origem da nossa história. Hoje estamos desenvolvendo novas receitas para garrafa e barril, combinando estilos de inspiração europeia com lotes repousados em barrica de carvalho.',
      story:
        'Voltamos às nossas raízes cervejeiras em uma nova etapa focada em gastronomia e distribuição. Estamos afinando receitas estáveis para garrafa e chope, mantendo o que sempre gostamos de fazer: cervejas com personalidade, boa drinkability e cruzamentos interessantes com a madeira.',
      gallery: [
        'Serviço na taça gravada Ovando Cid — caráter maltado e espuma cremosa',
        'Testes de receitas na adega: estilos de inspiração europeia e guarda',
        'Perfil âmbar pensado para boa drinkability e gastronomia',
      ],
      targetProfile:
        'Estilos maltados, estruturados e gastronômicos, desde receitas acessíveis para acompanhar a refeição até partidas limitadas maturadas em carvalho.',
      technicalSheet: [
        { label: 'Categoria', value: 'Cervejas Ovando Cid · Garrafa & Barril' },
        { label: 'Status', value: 'Em desenvolvimento · Afinação de receitas estáveis' },
        { label: 'Graduação', value: '5.5° – 8.5° G.L.' },
        { label: 'Formatos', value: '330 ml · Barril On-Trade' },
      ],
    },
  },

  ru: {
    pupuya: {
      subtitle: 'Аперитив из персика уэсильо',
      denomination: 'РЕМЕСЛЕННЫЙ АПЕРИТИВ · 100% УЭСИЛЬО',
      statusLabel: 'В наличии',
      origin: 'Чили',
      websiteLabel: 'Перейти на сайт',
      tagline: 'Вкус чилийского персика уэсильо, перенесённый в мир аперитивов.',
      description:
        'Наш первый релиз и визитная карточка дома. Pupuya — ремесленный аперитив, созданный на 100% из высушенных на солнце персиков уэсильо: золотистый, свежий, ароматный и очень универсальный. Отлично пьётся со льдом или в простых коктейлях вроде Spritz и Tonic.',
      story:
        'Производится небольшими партиями в Ла-Вега-де-Пупуйя методом неспешной мацерации отборных плодов уэсильо — без красителей, без ароматизаторов и без добавления специй. Каждая бутылка передаёт прямой вкус фрукта в лёгком современном формате для бара или дома.',
      gallery: [
        'Бутылка 750 мл в фирменной иллюстрированной обёртке',
        'Прибрежный аперитив на закате у Тихого океана',
        'Коктейль Pupuya Spritz с прозрачным льдом и свежими травами',
        'Золотистый и свежий формат для террасы и дружеского стола',
        'Подача в барах и дегустационном зале дома',
      ],
      tastingNotes: {
        color: 'Естественный сияющий золотистый цвет, полученный исключительно от фрукта.',
        nose: 'Вяленый на солнце персик, спелые фрукты, тёплые ноты косточки и природная ароматика.',
        palate:
          'Мягкое и лёгкое начало, натуральная фруктовая сладость в балансе со свежей кислинкой и чистым финалом.',
        finish: 'Чистое, фруктовое и освежающее — приглашает к следующему глотку.',
      },
      technicalSheet: [
        { label: 'Категория', value: 'Ремесленный аперитив' },
        { label: 'Крепость', value: '20% об. (20° G.L.)' },
        { label: 'Формат', value: 'Бутылка 750 мл в иллюстрированной обёртке' },
        { label: 'Сырьё', value: '100% чилийский персик уэсильо солнечной сушки' },
        {
          label: 'Производство',
          value: 'Терпеливая мацерация в Ла-Вега-де-Пупуйя без красителей, ароматизаторов и специй',
        },
        { label: 'Подача', value: '6 °C – 8 °C или просто со льдом' },
        { label: 'Происхождение', value: 'Ла-Вега-де-Пупуйя · Навидад, Чили' },
      ],
      perfectServe: [
        {
          name: 'Pupuya Spritz',
          subtitle: 'Свежий аперитивный коктейль',
          glassware: 'Большой винный бокал с обильным льдом',
          recipe: [
            '60 мл Pupuya — Аперитив из уэсильо',
            '90 мл холодного чилийского игристого Brut',
            '30 мл содовой',
            'Гарнир: веточка свежего розмарина или цедра цитрусовых',
          ],
        },
        {
          name: 'Pupuya со льдом',
          subtitle: 'Простая чистая подача',
          glassware: 'Низкий бокал с крупным льдом',
          recipe: [
            '75 мл охлаждённого Pupuya',
            'Крупный лёд',
            'По желанию: цедра апельсина или лимона для акцента свежести',
          ],
        },
      ],
      pairings: [
        'Сырные тарелки, обжаренные орехи и лёгкие закуски на террасе.',
        'Белая рыба, севиче, морское крудо и свежие блюда с цитрусовыми нотами.',
        'Несложные фруктовые десерты, миндальные тарты или ремесленное мороженое.',
      ],
    },
    'white-dog': {
      subtitle: 'Стиль виски',
      denomination: 'СКОРО · ЧИСТЫЙ ЗЕРНОВОЙ ПРОФИЛЬ',
      statusLabel: 'Скоро',
      origin: 'Чили',
      abv: '40% – 43% об. (ожид.)',
      volume: '750 мл',
      tagline: 'Первозданный характер зерна для современной барной миксологии.',
      description:
        'Проект в разработке, исследующий самую прямую сторону зернового дистиллята до контакта с деревом. Мы ищем чистый, честный и выразительный профиль специально для современной коктейльной культуры.',
      story:
        'С White Dog мы хотим показать барам и ценителям исходный характер зерна, ничего не пряча за долгой выдержкой в бочке. Сейчас мы доводим рецептуру и отдых в погребе, чтобы получить универсальный напиток с характером в бокале и отличной работой в авторских коктейлях.',
      targetProfile:
        'Прозрачный, чистый и ароматный, с акцентом на сладкие злаковые ноты, мягкую текстуру и сухой прямой финал.',
      technicalSheet: [
        { label: 'Категория', value: 'Спиртной напиток — стиль виски без дуба' },
        { label: 'Статус', value: 'Скоро · Настройка рецептуры и отдых в погребе' },
        { label: 'Ожидаемая крепость', value: '40% – 43% об.' },
        { label: 'Планируемый объём', value: '750 мл' },
      ],
    },
    noctua: {
      subtitle: 'Травяной ликёр',
      denomination: 'В РАЗРАБОТКЕ · БОТАНИЧЕСКИЙ ДИЖЕСТИВ',
      statusLabel: 'Скоро',
      origin: 'Чили',
      placeholderCode: 'БОТАНИЧЕСКАЯ ПАРТИЯ · В РАЗРАБОТКЕ',
      abv: '32% об. (ожид.)',
      volume: '750 мл',
      tagline: 'Баланс травяной свежести, мягкой горечи и тепла после ужина.',
      description:
        'Наш будущий травяной дижестив. Мацерация трав, горьких кореньев и коры, задуманная ради баланса свежести, благородной горечи и теплоты — как после ужина, так и в классических коктейлях.',
      story:
        'Вдохновлённый совой с нашего герба, Noctua — наш взгляд на травяной ликёр с собственным лицом. Сейчас мы проводим пробные мацерации, соединяя приятную горечь, свежие травяные ноты и сдержанную сладость для подачи со льдом или в барных миксах.',
      targetProfile:
        'Тёмно-янтарный цвет, травяной и цитрусовый аромат, чистый баланс ботанической свежести и тёплого финала.',
      technicalSheet: [
        { label: 'Категория', value: 'Травяной ликёр — Ботанический дижестив' },
        { label: 'Статус', value: 'В разработке · Пробные мацерации в погребе' },
        { label: 'Ожидаемая крепость', value: '32% об.' },
        { label: 'Подача', value: 'Со льдом после ужина или в классических коктейлях' },
      ],
    },
    'linea-cervecera': {
      name: 'ПИВОВАРЕННАЯ ЛИНИЯ',
      subtitle: 'Пиво Ovando Cid',
      denomination: 'В РАЗРАБОТКЕ · ФЕРМЕНТАЦИЯ И БОЧКА',
      statusLabel: 'В разработке',
      origin: 'Чили',
      abv: '5.5% – 8.5% об.',
      volume: '330 мл · Кеги On-Trade',
      tagline: 'Пиво с характером, высокой питкостью и выдержкой в дубовых бочках.',
      description:
        'С пива началась наша история. Сегодня мы разрабатываем новые рецепты для бутылки и кег, сочетая европейские стили с партиями, отдохнувшими в дубовых бочках.',
      story:
        'Мы возвращаемся к своим пивоваренным корням на новом этапе, ориентированном на гастрономию и дистрибуцию. Оттачиваем стабильные рецепты для бутылки и разливных линий, сохраняя главное: характер, отличную питкость и интересные пересечения с дубом.',
      gallery: [
        'Подача в фирменном бокале Ovando Cid — солодовый профиль и плотная пена',
        'Пробные варки в погребе: европейская классика и выдержка',
        'Янтарный стиль, созданный для хорошей питкости и гастрономии',
      ],
      targetProfile:
        'Солодовые, структурные и гастрономичные стили — от понятных столовых сортов на каждый день до лимитированных партий из дубовых бочек.',
      technicalSheet: [
        { label: 'Категория', value: 'Пиво Ovando Cid · Бутылка и Кеги' },
        { label: 'Статус', value: 'В разработке · Отладка базовых рецептур' },
        { label: 'Крепость', value: '5.5% – 8.5% об.' },
        { label: 'Форматы', value: '330 мл · Кеги On-Trade' },
      ],
    },
  },
}

/**
 * Devuelve el arreglo de marcas combinando los datos base de `src/data/brands.js`
 * con las traducciones del idioma activo.
 */
export function getLocalizedBrands(lang) {
  if (!lang || lang === 'es' || !brandOverrides[lang]) {
    return brands
  }

  const overridesForLang = brandOverrides[lang]

  return brands.map((brand) => {
    const ov = overridesForLang[brand.id]
    if (!ov) return brand

    const localizedGallery =
      brand.gallery && ov.gallery
        ? brand.gallery.map((item, idx) => ({
            ...item,
            caption: ov.gallery[idx] || item.caption,
          }))
        : brand.gallery

    const localizedPerfectServe =
      brand.perfectServe && ov.perfectServe
        ? brand.perfectServe.map((serve, idx) => ({
            ...serve,
            ...(ov.perfectServe[idx] || {}),
          }))
        : brand.perfectServe

    return {
      ...brand,
      ...ov,
      gallery: localizedGallery,
      perfectServe: localizedPerfectServe,
    }
  })
}
