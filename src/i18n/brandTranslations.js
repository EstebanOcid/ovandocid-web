import { brands } from '../data/brands'

const brandOverrides = {
  en: {
    pupuya: {
      subtitle: 'Huesillo Peach Liqueur',
      denomination: 'Signature Aperitif & Liqueur · Original & All-Natural',
      statusLabel: 'Available',
      origin: 'Chile',
      websiteLabel: 'Visit Website',
      tagline: 'The sun-drenched memory of Chilean huesillo, elevated to fine mixology.',
      description:
        'Inspired by the ocean breeze of Chile’s central coast and the country’s most cherished summer tradition, Pupuya transforms sun-dried huesillo peaches into a luminous, silky, and deeply aromatic signature liqueur—crafted both for the aperitif hour and after-dinner conversation.',
      story:
        'Crafted in small batches by Casa Ovando Cid through patient natural maceration of selected dehydrated peaches and subtle botanical notes. Each bottle, hand-wrapped in illustrated paper inspired by the coastal flora of Pupuya, celebrates Chilean culinary heritage through modern liqueur craftsmanship.',
      gallery: [
        'Official 750 ml presentation hand-wrapped in illustrated signature paper',
        'Golden-hour coastal ritual overlooking the Chilean Pacific',
        'Coastal Pupuya Spritz garnished with fresh rosemary and lavender blossom',
        'The golden expression of the contemporary Chilean aperitif',
        'Presence in signature cocktail bars and the house tasting room',
      ],
      tastingNotes: {
        color: 'Brilliant golden amber with copper highlights and delicate legs.',
        nose: 'Sun-dried peach, delicate ulmo blossom honey, blonde caramel, apricot skin, and a subtle floral undertone.',
        palate:
          'Silky, enveloping entry; natural sweetness balanced by bright stone-fruit acidity, toasted pit notes, fine cinnamon, and warm spice.',
        finish: 'Long, clean, and fragrant, leaving a lingering memory of candied summer fruit.',
      },
      technicalSheet: [
        { label: 'Category', value: 'Signature Liqueur / Aperitif' },
        { label: 'Alcohol by Volume', value: '20° G.L. (20% ABV)' },
        { label: 'Format', value: '750 ml bottle in hand-illustrated wrap' },
        { label: 'Key Ingredient', value: 'Selected Chilean huesillo (sun-dried peach)' },
        { label: 'Method', value: 'Small-batch natural maceration, free of artificial essences' },
        { label: 'Serving Temperature', value: '6 °C – 8 °C (43 °F – 46 °F) or over crystal-clear ice' },
        { label: 'Origin', value: 'Produced and bottled in Chile by Casa Ovando Cid' },
      ],
      perfectServe: [
        {
          name: 'Coastal Pupuya Spritz',
          subtitle: 'Signature aperitif cocktail',
          glassware: 'Large balloon goblet filled with crystal-clear ice',
          recipe: [
            '60 ml Pupuya — Huesillo Liqueur',
            '90 ml chilled Chilean Brut sparkling wine',
            '30 ml fine-bubble soda water',
            'Garnish: fresh rosemary sprig and lavender blossom',
          ],
        },
        {
          name: 'Pupuya on the Rocks & Citrus Twist',
          subtitle: 'Pure after-dinner serve',
          glassware: 'Old Fashioned rocks glass with a large clear ice cube',
          recipe: [
            '75 ml chilled Pupuya — Huesillo Liqueur',
            '1 large solid clear ice sphere or cube',
            'Expressed essential oils of fresh orange or subtle lemon peel',
          ],
        },
      ],
      pairings: [
        'Aged goat cheeses, baked brie with roasted nuts, or artisanal Chilean mantecoso cheese.',
        'Coastal crudo, white fish tiradito, or appetizers with smoky and citrus accents.',
        'Contemporary pastries, almond tarts, natural vanilla bean gelato, or 70% dark chocolate.',
      ],
    },
    'white-dog': {
      subtitle: 'Whisky-Style Spirit',
      denomination: 'Whisky-Style Grain Spirit · Pure Character',
      statusLabel: 'Coming Soon',
      origin: 'Chile',
      tagline: 'Raw, honest, and authentic character inspired by pure grain.',
      description:
        'A whisky-style expression with a direct, clean, and uncompromising profile. Worked attentively in our cellar through controlled resting and precise finishing to highlight primary cereal aromatics.',
      story:
        'White Dog explores the untamed side of the whisky tradition prior to extended wood aging—conceived for contemporary cocktail bars and palates seeking a forthright, expressive character bearing the Casa Ovando Cid seal.',
      abv: '40° – 43° G.L. (Est.)',
      volume: '750 ml / Growler',
      tastingNotes: {
        color: 'Crystal clear, bright, with clean viscosity.',
        nose: 'Sweet corn and malted barley, warm baked bread, white pepper, and mineral hints.',
        palate: 'Vibrant, warm entry; natural grain sweetness, silky texture, and lively spice.',
        finish: 'Dry, honest, and persistent with echoes of toasted grain.',
      },
      technicalSheet: [
        { label: 'Category', value: 'Spirit — White Dog Whisky Style' },
        { label: 'Status', value: 'Cellar resting & refinement · Upcoming release' },
        { label: 'Estimated ABV', value: '40% – 43% ABV' },
        { label: 'Profile', value: 'Pure grain character · Controlled unaged resting' },
      ],
    },
    noctua: {
      subtitle: 'Herbal Liqueur',
      denomination: 'Nocturnal Botanical Maceration · House Digestif',
      statusLabel: 'Coming Soon',
      origin: 'Chile',
      placeholderCode: 'BOTANICAL BATCH · NO. 03',
      tagline: 'Botanical complexity crafted for the stillness of night and after-dinner ritual.',
      description:
        'A guarded architecture of native herbs, bitter roots, barks, and blossoms slowly macerated in darkness. Noctua emerges as Ovando Cid’s grand botanical digestif: deep, balsamic, and magnetic.',
      story:
        'Named after the owl that watches over the silence of our cellar, Noctua balances noble botanical bitterness, herbal freshness, and warm spice through patient resting—ideal neat after dinner or anchoring classic cocktails.',
      abv: '32° G.L. (Est.)',
      volume: '750 ml',
      tastingNotes: {
        color: 'Deep mahogany with olive-green and dark amber reflections.',
        nose: 'Wild mountain herbs, gentian root, bitter orange peel, star anise, and resin.',
        palate:
          'Poised tension between silky sweetness and noble botanical bitterness, layered with minty herbs and warm spice.',
        finish: 'Balsamic, long, and comforting—tailored for the after-dinner table.',
      },
      technicalSheet: [
        { label: 'Category', value: 'Signature Herbal Liqueur & Amaro' },
        { label: 'Status', value: 'Resting & botanical maturation · Coming soon' },
        { label: 'Estimated ABV', value: '32% ABV' },
        { label: 'Suggested Serve', value: 'Neat at cellar temperature, over a large rock, or in classic mixology' },
      ],
    },
    'linea-cervecera': {
      name: 'BREWING LINE',
      subtitle: 'Casa Ovando Cid Craft Beers',
      denomination: 'Signature Fermentations & Barrel Maturation',
      statusLabel: 'In Development',
      origin: 'Chile',
      abv: '5.5° – 8.5° G.L.',
      volume: '330 ml · On-Trade Kegs',
      tagline: 'Characterful malts, patient fermentation, and maturation alongside our oak barrels.',
      description:
        'Ovando Cid’s brewing program explores European-inspired and experimental styles: from copper ales and silky stouts to small batches rested and matured in our cellar’s oak barrels.',
      story:
        'At Casa Ovando Cid, craft brewing and our maceration and aging cellar share a roof, philosophy, and technical rigor. Currently finalizing flagship recipes for gastronomic bottles and exclusive draft allocations.',
      gallery: [
        'Served in the official etched Ovando Cid goblet — ruby hue and dense ivory foam',
        'Experimental cellar trilogy in development: Amber, Dark Stout, and Barrel-Aged Red Ale',
        'Balanced amber expression with rich malt character',
      ],
      tastingNotes: {
        color: 'Ranging from deep copper amber to dark mahogany with persistent ivory head.',
        nose: 'Toasted malts, fine caramel, dried fruits, noble esters, and subtle oak nuances.',
        palate: 'Structured body, fine carbonation, and a clean gastronomic finish.',
        finish: 'Balanced, complex, and designed for table pairing.',
      },
      technicalSheet: [
        { label: 'Category', value: 'Signature & Cellar-Matured Craft Beers' },
        { label: 'Status', value: 'In development · Cellar pilot batches' },
        { label: 'Styles Under Study', value: 'Cellar Amber, Barrel-Aged Dark Ale & Experimental Red' },
        { label: 'Future Formats', value: 'Gastronomic bottle & select On-Trade draft' },
      ],
    },
  },

  pt: {
    pupuya: {
      subtitle: 'Licor de Huesillo',
      denomination: 'Aperitivo & Licor Autoral · Original e Natural',
      statusLabel: 'Disponível',
      origin: 'Chile',
      websiteLabel: 'Visitar Site',
      tagline: 'A memória solar do huesillo chileno, elevada à alta coquetelaria.',
      description:
        'Inspirado na brisa marinha da costa central e na tradição mais querida do verão chileno, Pupuya transforma o pêssego huesillo seco ao sol em um licor autoral luminoso, sedoso e profundamente aromático. Uma criação contemporânea concebida tanto para o ritual do aperitivo quanto para a sobremesa.',
      story:
        'Elaborado em pequenos lotes pela Casa Ovando Cid por meio de maceração paciente de pêssegos desidratados selecionados e sutis notas botânicas. Cada garrafa, envolta à mão em papel ilustrado inspirado na flora costeira de Pupuya, celebra o encontro entre patrimônio gastronômico chileno e ofício licoreiro moderno.',
      gallery: [
        'Apresentação oficial 750 ml envolta à mão em papel ilustrado autoral',
        'Ritual costeiro ao entardecer diante do Pacífico chileno',
        'Pupuya Spritz Costeiro com alecrim fresco e flor de lavanda',
        'O novo caráter dourado do aperitivo chileno contemporâneo',
        'Presença em bares autorais e na sala de degustação da casa',
      ],
      tastingNotes: {
        color: 'Âmbar dourado brilhante com reflexos acobreados e lágrima delicada.',
        nose: 'Pêssego seco ao sol, mel suave de flor de ulmo, caramelo claro, casca de damasco e sutil fundo floral.',
        palate:
          'Entrada sedosa e envolvente; dulçor equilibrado pela acidez natural da fruta, notas de caroço tostado, canela fina e especiarias quentes.',
        finish: 'Longo, limpo e perfumado, deixando lembrança persistente de fruta de verão confitada.',
      },
      technicalSheet: [
        { label: 'Categoria', value: 'Licor / Aperitivo Autoral' },
        { label: 'Graduação Alcoólica', value: '20° G.L. (20% Alc./Vol.)' },
        { label: 'Formato', value: 'Garrafa 750 ml com envoltório ilustrado' },
        { label: 'Ingrediente Nobre', value: 'Huesillo chileno selecionado (pêssego desidratado ao sol)' },
        { label: 'Elaboração', value: 'Maceração natural em pequenos lotes, sem essências artificiais' },
        { label: 'Temperatura Ideal', value: '6 °C a 8 °C ou sobre gelo cristalino' },
        { label: 'Origem', value: 'Produzido e engarrafado no Chile pela Casa Ovando Cid' },
      ],
      perfectServe: [
        {
          name: 'Pupuya Spritz Costeiro',
          subtitle: 'Coquetel assinatura de aperitivo',
          glassware: 'Taça balão ampla com bastante gelo cristalino',
          recipe: [
            '60 ml de Pupuya — Licor de Huesillo',
            '90 ml de espumante Brut chileno bem gelado',
            '30 ml de água com gás de bolha fina',
            'Guarnição: ramo de alecrim fresco e flor de lavanda',
          ],
        },
        {
          name: 'Pupuya on the Rocks & Casca Cítrica',
          subtitle: 'Serviço puro de sobremesa',
          glassware: 'Copo baixo Old Fashioned com cubo grande de gelo maciço',
          recipe: [
            '75 ml de Pupuya — Licor de Huesillo gelado',
            '1 pedra grande de gelo translúcido',
            'Óleos essenciais expressos de casca de laranja ou limão sutil',
          ],
        },
      ],
      pairings: [
        'Tábua de queijos de cabra maturados, brie assado com castanhas ou queijo amanteigado artesanal.',
        'Crudos costeiros, tiradito de peixe branco ou entradas com notas defumadas e cítricas.',
        'Confeitaria contemporânea, tortas de amêndoas, sorvete de baunilha natural ou chocolate amargo 70%.',
      ],
    },
    'white-dog': {
      subtitle: 'Estilo Whisky',
      denomination: 'Espirituoso Estilo Whisky · Caráter Puro',
      statusLabel: 'Em Breve',
      origin: 'Chile',
      tagline: 'Caráter cru, franco e autêntico inspirado na pureza do grão.',
      description:
        'Proposta de estilo whisky com perfil direto, limpo e sem concessões. Uma expressão honesta trabalhada em adega por meio de repouso controlado e afinação precisa para evidenciar as notas primárias de cereal.',
      story:
        'White Dog explora a vertente mais indômita do estilo whisky antes das longas guardas em madeira. Uma edição pensada para bares contemporâneos, coquetelaria autoral e paladares que buscam caráter franco sob o selo Casa Ovando Cid.',
      abv: '40° – 43° G.L. (Est.)',
      volume: '750 ml / Growler',
      tastingNotes: {
        color: 'Cristalino absoluto, brilhante e de densidade limpa.',
        nose: 'Milho doce e cevada maltada, pão recém-assado, pimenta-branca e notas minerais.',
        palate: 'Ataque vibrante e quente; dulçor natural do cereal, textura sedosa e especiaria viva.',
        finish: 'Seco, franco e persistente, com eco de grão tostado.',
      },
      technicalSheet: [
        { label: 'Categoria', value: 'Espirituoso — Estilo White Dog Whisky' },
        { label: 'Status', value: 'Em repouso e afinação de adega · Próximo lançamento' },
        { label: 'Graduação Estimada', value: '40° – 43° G.L.' },
        { label: 'Perfil', value: 'Caráter puro de grão · Repouso controlado sem madeira' },
      ],
    },
    noctua: {
      subtitle: 'Licor de Ervas',
      denomination: 'Maceração Botânica Noturna · Digestivo da Casa',
      statusLabel: 'Em Breve',
      origin: 'Chile',
      placeholderCode: 'LOTE BOTÂNICO · N° 03',
      tagline: 'Complexidade botânica concebida para a quietude da noite e a sobremesa.',
      description:
        'Uma arquitetura secreta de ervas nativas, raízes amargas, cascas e flores maceradas lentamente na escuridão. Noctua nasce como o grande digestivo botânico da Ovando Cid: profundo, balsâmico e magnético.',
      story:
        'Batizado em homenagem à coruja que guarda o silêncio de nossa adega, Noctua equilibra amargor elegante, frescor herbal e calor especiado por meio de repouso paciente — ideal para encerrar a refeição ou estruturar alta coquetelaria.',
      abv: '32° G.L. (Est.)',
      volume: '750 ml',
      tastingNotes: {
        color: 'Mogno profundo com reflexos verde-oliva e âmbar escuro.',
        nose: 'Ervas da montanha, raiz de genciana, casca de laranja-amarga, anis-estrelado e resina.',
        palate:
          'Equilíbrio tenso entre dulçor sedoso e amargor botânico nobre, com camadas mentoladas e especiadas.',
        finish: 'Balsâmico, longo e reconfortante, ideal para o pós-jantar.',
      },
      technicalSheet: [
        { label: 'Categoria', value: 'Licor de Ervas & Amaro Autoral' },
        { label: 'Status', value: 'Em repouso e maturação botânica · Em breve' },
        { label: 'Graduação Estimada', value: '32° G.L.' },
        { label: 'Serviço Sugerido', value: 'Puro em temperatura de adega, sobre gelo ou na alta coquetelaria' },
      ],
    },
    'linea-cervecera': {
      name: 'LINHA CERVEJEIRA',
      subtitle: 'Cervejas da Casa Ovando Cid',
      denomination: 'Fermentações Autorais & Maturação em Barrica',
      statusLabel: 'Em desenvolvimento',
      origin: 'Chile',
      abv: '5.5° – 8.5° G.L.',
      volume: '330 ml · Barril On-Trade',
      tagline: 'Maltes de caráter, fermentação paciente e maturação junto às nossas barricas.',
      description:
        'A expressão cervejeira da Ovando Cid explora estilos de inspiração europeia e experimental: de ales acobreadas e stouts sedosas a lotes repousados e maturados nas barricas de carvalho da nossa adega.',
      story:
        'Na Casa Ovando Cid, a cervejaria e a adega de maceração e guarda compartilham teto, filosofia e rigor técnico. Atualmente em desenvolvimento de receitas definitivas para garrafa gastronômica e linhas exclusivas de chope.',
      gallery: [
        'Serviço na taça oficial Ovando Cid — perfil rubi e espuma cremosa',
        'Trilogia experimental em desenvolvimento: Amber, Dark Stout e Red Ale de guarda',
        'Expressão âmbar de corpo equilibrado e caráter maltado',
      ],
      tastingNotes: {
        color: 'Do âmbar acobreado profundo ao mogno escuro com espuma marfim persistente.',
        nose: 'Maltes tostados, caramelo fino, frutas secas, ésteres nobres e sutis notas de carvalho.',
        palate: 'Corpo estruturado, carbonatação fina e final gastronômico limpo.',
        finish: 'Equilibrado, complexo e desenhado para harmonização à mesa.',
      },
      technicalSheet: [
        { label: 'Categoria', value: 'Cervejas Artesanais Autorais & de Guarda' },
        { label: 'Status', value: 'Em desenvolvimento · Lotes-piloto de adega' },
        { label: 'Estilos em Estudo', value: 'Amber de Guarda, Barrel-Aged Dark Ale & Red Experimental' },
        { label: 'Formatos Futuros', value: 'Garrafa gastronômica e barril selecionado' },
      ],
    },
  },

  ru: {
    pupuya: {
      subtitle: 'Ликёр из персика уэсильо',
      denomination: 'Авторский аперитив и ликёр · Натуральный состав',
      statusLabel: 'В наличии',
      origin: 'Чили',
      websiteLabel: 'Перейти на сайт',
      tagline: 'Солнечная память чилийского уэсильо, возведённая в ранг высокой миксологии.',
      description:
        'Вдохновлённый океанским бризом центрального побережья Чили и самой тёплой летней традицией страны, Pupuya превращает высушенные на солнце персики уэсильо в сияющий, шелковистый и глубоко ароматный авторский ликёр — для ритуала аперитива и неспешного дижестива.',
      story:
        'Создаётся малыми партиями домом Ovando Cid путём бережной натуральной мацерации отборных вяленых персиков и тонких ботанических нот. Каждая бутылка, вручную обёрнутая в иллюстрированную бумагу с мотивами прибрежной флоры Пупуйи, соединяет кулинарное наследие Чили и современное ликёрное мастерство.',
      gallery: [
        'Официальная бутылка 750 мл в авторской иллюстрированной обёртке ручной работы',
        'Вечерний ритуал подачи на фоне заката над Тихим океаном',
        'Коктейль Pupuya Spritz со свежим розмарином и цветком лаванды',
        'Золотой характер современного чилийского аперитива',
        'Присутствие в авторских барах и дегустационном зале дома',
      ],
      tastingNotes: {
        color: 'Сияющий золотисто-янтарный цвет с медными отблесками и благородной текстурой.',
        nose: 'Высушенный на солнце персик, нежный мёд цветков ульмо, светлая карамель, кожица кураги и тонкий цветочный шлейф.',
        palate:
          'Шелковистое, обволакивающее начало; природная сладость уравновешена живой фруктовой кислотностью, нотами обжаренной косточки, тонкой корицы и тёплых специй.',
        finish: 'Долгое, чистое и душистое послевкусие с оттенками летних засахаренных фруктов.',
      },
      technicalSheet: [
        { label: 'Категория', value: 'Авторский ликёр / Аперитив' },
        { label: 'Крепость', value: '20% об. (20° G.L.)' },
        { label: 'Объём', value: 'Бутылка 750 мл в иллюстрированной обёртке' },
        { label: 'Ключевой ингредиент', value: 'Отборный чилийский уэсильо (вяленый на солнце персик)' },
        { label: 'Метод производства', value: 'Натуральная мацерация малыми партиями без искусственных эссенций' },
        { label: 'Температура подачи', value: '6 °C – 8 °C или на крупном прозрачном кубе льда' },
        { label: 'Происхождение', value: 'Произведено и бутилировано в Чили домом Ovando Cid' },
      ],
      perfectServe: [
        {
          name: 'Прибрежный Pupuya Spritz',
          subtitle: 'Фирменный аперитивный коктейль',
          glassware: 'Большой винный бокал-баллон, наполненный прозрачным льдом',
          recipe: [
            '60 мл ликёра Pupuya — Licor de Huesillo',
            '90 мл хорошо охлаждённого чилийского игристого Brut',
            '30 мл содовой тонкой газации',
            'Гарнир: веточка свежего розмарина и соцветие лаванды',
          ],
        },
        {
          name: 'Pupuya на камнях с цитрусовой цедрой',
          subtitle: 'Чистая дижестивная подача',
          glassware: 'Низкий бокал Old Fashioned с крупным кубом прозрачного льда',
          recipe: [
            '75 мл охлаждённого ликёра Pupuya',
            '1 крупный монолитный куб льда',
            'Эфирные масла свежесрезанной цедры апельсина или лимона',
          ],
        },
      ],
      pairings: [
        'Выдержанные козьи сыры, запечённый бри с орехами или ремесленный сливочный сыр.',
        'Морское крудо, тирадито из белой рыбы или закуски с лёгким дымным и цитрусовым акцентом.',
        'Авторские десерты, миндальные тарты, натуральное ванильное мороженое или горький шоколад 70%.',
      ],
    },
    'white-dog': {
      subtitle: 'В стиле виски',
      denomination: 'Зерновой спиртной напиток в стиле виски · Чистый характер',
      statusLabel: 'Скоро',
      origin: 'Чили',
      tagline: 'Первозданный, честный и аутентичный характер чистого зерна.',
      description:
        'Напиток в стиле виски с прямым, чистым и бескомпромиссным профилем. Доведён в нашем погребе методом контролируемого отдыха и точной гармонизации, чтобы раскрыть первичную ароматику злаков.',
      story:
        'White Dog обращается к необузданной грани культуры виски до длительной выдержки в дубе. Релиз создан для современных баров, авторской миксологии и ценителей открытого зернового характера под знаком Ovando Cid.',
      abv: '40% – 43% об. (ожид.)',
      volume: '750 мл / Гроулер',
      tastingNotes: {
        color: 'Абсолютно прозрачный, кристальный и блестящий.',
        nose: 'Сладкая кукуруза и соложёный ячмень, свежевыпеченный хлеб, белый перец и минеральные тона.',
        palate: 'Яркая тёплая атака; природная сладость злаков, шелковистая текстура и живая пряность.',
        finish: 'Сухое, прямое и стойкое послевкусие с эхом обжаренного зерна.',
      },
      technicalSheet: [
        { label: 'Категория', value: 'Спиртной напиток — стиль White Dog Whisky' },
        { label: 'Статус', value: 'Отдых и гармонизация в погребе · Скоро в продаже' },
        { label: 'Ожидаемая крепость', value: '40% – 43% об.' },
        { label: 'Профиль', value: 'Чистый зерновой характер · Контролируемый отдых без дуба' },
      ],
    },
    noctua: {
      subtitle: 'Травяной ликёр',
      denomination: 'Ночная ботаническая мацерация · Домашний дижестив',
      statusLabel: 'Скоро',
      origin: 'Чили',
      placeholderCode: 'БОТАНИЧЕСКАЯ ПАРТИЯ · № 03',
      tagline: 'Ботаническая глубина, созданная для ночной тишины и неспешного завершения ужина.',
      description:
        'Тайная композиция местных трав, горьких кореньев, коры и цветов, медленно настоянных в темноте погреба. Noctua — великий ботанический дижестив дома Ovando Cid: глубокий, бальзамический и притягательный.',
      story:
        'Названный в честь совы, охраняющей покой нашего погреба, Noctua соединяет благородную горечь, травяную свежесть и пряную теплоту благодаря долгому отдыху — для чистой подачи после ужина или классических коктейлей.',
      abv: '32% об. (ожид.)',
      volume: '750 мл',
      tastingNotes: {
        color: 'Глубокий цвет красного дерева с оливковыми и тёмно-янтарными отблесками.',
        nose: 'Горные травы, корень горечавки, цедра горького апельсина, бадьян и древесная смола.',
        palate:
          'Выверенный баланс шелковистой сладости и благородной ботанической горечи с мятно-пряными слоями.',
        finish: 'Бальзамическое, долгое и согревающее дижестивное послевкусие.',
      },
      technicalSheet: [
        { label: 'Категория', value: 'Авторский травяной ликёр и Амаро' },
        { label: 'Статус', value: 'Отдых и ботаническая выдержка · Скоро' },
        { label: 'Ожидаемая крепость', value: '32% об.' },
        { label: 'Рекомендуемая подача', value: 'В чистом виде при температуре погреба, на льду или в коктейлях' },
      ],
    },
    'linea-cervecera': {
      name: 'ПИВОВАРЕННАЯ ЛИНИЯ',
      subtitle: 'Авторское пиво дома Ovando Cid',
      denomination: 'Авторская ферментация и выдержка в бочках',
      statusLabel: 'В разработке',
      origin: 'Чили',
      abv: '5.5% – 8.5% об.',
      volume: '330 мл · Кеги On-Trade',
      tagline: 'Характерный солод, терпеливое брожение и выдержка рядом с нашими дубовыми бочками.',
      description:
        'Пивоваренное направление Ovando Cid исследует европейские и экспериментальные стили: от медных элей и бархатистых стаутов до партий, созревающих в дубовых бочках нашего погреба.',
      story:
        'В доме Ovando Cid пивоварня и погреб мацерации и выдержки разделяют общую крышу, философию и строгую технику. Сейчас мы завершаем рецептуры для гастрономической бутылки и разливных линий.',
      gallery: [
        'Подача в фирменном бокале Ovando Cid — рубиновый профиль и плотная кремовая пена',
        'Экспериментальная трилогия в разработке: Amber, Dark Stout и выдержанный Red Ale',
        'Сбалансированный янтарный эль с выразительным солодовым телом',
      ],
      tastingNotes: {
        color: 'От глубокого медно-янтарного до тёмного махагона со стойкой кремовой шапкой пены.',
        nose: 'Обжаренный солод, тонкая карамель, сухофрукты, благородные эфиры и лёгкие нюансы дуба.',
        palate: 'Структурное тело, деликатная карбонизация и чистый гастрономический финал.',
        finish: 'Сбалансированное, сложное, созданное для высокой кухни.',
      },
      technicalSheet: [
        { label: 'Категория', value: 'Авторское и выдержанное ремесленное пиво' },
        { label: 'Статус', value: 'В разработке · Пилотные партии погреба' },
        { label: 'Изучаемые стили', value: 'Выдержанный Amber, Barrel-Aged Dark Ale и экспериментальный Red' },
        { label: 'Форматы', value: 'Гастрономическая бутылка и кеги для ресторанов' },
      ],
    },
  },
}

/**
 * Devuelve el arreglo de marcas combinando los datos base de `src/data/brands.js`
 * con las traducciones del idioma activo. Si se agrega una nueva marca a `brands.js`
 * sin traducción aún, funciona automáticamente con sus textos base en español.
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
