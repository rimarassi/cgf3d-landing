/*
 * CGF 3D — catálogo e configurações da landing page.
 *
 * Como editar:
 * - price: troque `null` por um número (ex.: 89.90). Com `null`, o card mostra "Sob consulta".
 * - image: quando houver foto real, informe o caminho (ex.: "img/produtos/vaso-espiral.jpg").
 *   Enquanto for `null`, o site exibe um placeholder ilustrado, sem quebrar nenhuma imagem.
 * - badge: use apenas textos reais e verificáveis (ex.: "Novo", "Sob encomenda").
 * - options: cada item precisa de value, label e available (false mostra "Indisponível").
 *   Cores usam `token` para reaproveitar as cores do design system.
 * - settings: preencha os {{DEFINIR}} com os dados oficiais quando estiverem definidos.
 */
(function () {
  'use strict';

  const M = (value, label, available) => ({ value, label, available: available !== false });
  const S = (value, label, short, available) => ({ value, label, short: short || label, available: available !== false });
  const C = (value, label, token, available) => ({ value, label, token, available: available !== false });

  const sizesPM = [
    S('p', 'Pequeno · até 10 cm', 'pequeno'),
    S('m', 'Médio · 10 a 18 cm', 'médio'),
    S('g', 'Grande · 18 a 25 cm', 'grande')
  ];

  const colorsBasics = [
    C('azul', 'Azul', 'brand'),
    C('preto', 'Preto', 'ink'),
    C('branco', 'Branco', 'canvas')
  ];

  window.CGF_DATA = {
    brand: {
      name: 'CGF 3D',
      slogan: 'Ideias ganham forma',
      whatsapp: '5511916375992'
    },

    settings: {
      whatsapp: '5511916375992',
      // Escassez honesta: informe quantas vagas reais existem nesta semana.
      // Enquanto for null, a página não exibe número — apenas "confirmada no WhatsApp".
      weeklySlots: null,
      // Dados oficiais pendentes. Substitua os {{DEFINIR}} quando estiverem definidos.
      maxPrintSize: '{{DEFINIR}}',
      leadTime: '{{DEFINIR}}',
      payment: 'Combine pelo WhatsApp',
      exchange: 'Combine pelo WhatsApp'
    },

    categories: [
      { id: 'decoracao', label: 'Decoração e vasos', icon: 'vase' },
      { id: 'luminarias', label: 'Luminárias e abajures', icon: 'lamp' },
      { id: 'organizadores', label: 'Organizadores e utilidades', icon: 'organizer' },
      { id: 'presentes', label: 'Presentes e personalizados', icon: 'gift' },
      { id: 'colecionaveis', label: 'Colecionáveis e miniaturas', icon: 'figurine' },
      { id: 'gamer', label: 'Acessórios gamer e tech', icon: 'gamepad' },
      { id: 'tecnicas', label: 'Peças técnicas e reposição', icon: 'gear' },
      { id: 'prototipagem', label: 'Prototipagem e sob medida', icon: 'blueprint' }
    ],

    products: [
      {
        id: 'vaso-espiral',
        name: 'Vaso Espiral',
        category: 'decoracao',
        price: null,
        badge: 'Sob encomenda',
        image: null,
        alt: 'Vaso decorativo espiral impresso em 3D',
        options: {
          material: [M('pla', 'PLA'), M('petg', 'PETG'), M('resina', 'Resina'), M('tpu', 'TPU', false)],
          size: sizesPM,
          color: [C('azul', 'Azul', 'brand'), C('prata', 'Prata', 'silver'), C('preto', 'Preto', 'ink')]
        }
      },
      {
        id: 'vaso-facetado',
        name: 'Vaso Geométrico Facetado',
        category: 'decoracao',
        price: null,
        badge: 'Novo',
        image: null,
        alt: 'Vaso geométrico facetado impresso em 3D',
        options: {
          material: [M('pla', 'PLA'), M('petg', 'PETG')],
          size: sizesPM,
          color: [C('branco', 'Branco', 'canvas'), C('prata', 'Prata', 'silver'), C('azul', 'Azul', 'brand')]
        }
      },
      {
        id: 'cachepo-duplo',
        name: 'Cachepô Duplo',
        category: 'decoracao',
        price: null,
        badge: null,
        image: null,
        alt: 'Cachepô duplo para plantas impresso em 3D',
        options: {
          material: [M('pla', 'PLA')],
          size: [S('p', 'Pequeno · até 10 cm', 'pequeno'), S('m', 'Médio · 10 a 18 cm', 'médio')],
          color: colorsBasics
        }
      },
      {
        id: 'luminaria-lua',
        name: 'Luminária Lua',
        category: 'luminarias',
        price: null,
        badge: 'Sob encomenda',
        image: null,
        alt: 'Luminária em formato de lua impressa em 3D',
        options: {
          material: [M('pla', 'PLA'), M('petg', 'PETG')],
          size: [S('p', 'Pequeno · até 15 cm', 'pequeno'), S('m', 'Médio · 15 a 22 cm', 'médio')],
          color: [C('branco', 'Branco', 'canvas'), C('azul', 'Azul', 'brand'), C('prata', 'Prata', 'silver')]
        }
      },
      {
        id: 'abajur-onda',
        name: 'Abajur Onda',
        category: 'luminarias',
        price: null,
        badge: null,
        image: null,
        alt: 'Abajur com cúpula ondulada impressa em 3D',
        options: {
          material: [M('pla', 'PLA'), M('petg', 'PETG')],
          size: [S('m', 'Médio · 20 cm', 'médio'), S('g', 'Grande · 30 cm', 'grande')],
          color: [C('branco', 'Branco', 'canvas'), C('preto', 'Preto', 'ink'), C('azul', 'Azul', 'brand')]
        }
      },
      {
        id: 'luminaria-cogumelo',
        name: 'Luminária Cogumelo',
        category: 'luminarias',
        price: null,
        badge: 'Novo',
        image: null,
        alt: 'Luminária em formato de cogumelo impressa em 3D',
        options: {
          material: [M('pla', 'PLA')],
          size: [S('p', 'Pequeno · até 12 cm', 'pequeno'), S('m', 'Médio · 12 a 20 cm', 'médio')],
          color: [C('branco', 'Branco', 'canvas'), C('azul', 'Azul', 'brand'), C('prata', 'Prata', 'silver')]
        }
      },
      {
        id: 'organizador-mesa',
        name: 'Organizador de Mesa Modular',
        category: 'organizadores',
        price: null,
        badge: 'Novo',
        image: null,
        alt: 'Organizador de mesa modular impresso em 3D',
        options: {
          material: [M('pla', 'PLA'), M('petg', 'PETG')],
          size: sizesPM,
          color: colorsBasics
        }
      },
      {
        id: 'organizador-gaveta',
        name: 'Organizador de Gaveta',
        category: 'organizadores',
        price: null,
        badge: null,
        image: null,
        alt: 'Organizador de gaveta com divisórias impresso em 3D',
        options: {
          material: [M('pla', 'PLA')],
          size: [S('m', 'Médio · 20 cm', 'médio'), S('g', 'Grande · 30 cm', 'grande')],
          color: [C('preto', 'Preto', 'ink'), C('branco', 'Branco', 'canvas'), C('prata', 'Prata', 'silver')]
        }
      },
      {
        id: 'chaveiro-nome',
        name: 'Chaveiro com Nome',
        category: 'presentes',
        price: null,
        badge: 'Personalizável',
        image: null,
        alt: 'Chaveiro personalizado com nome impresso em 3D',
        options: {
          material: [M('pla', 'PLA')],
          size: [S('u', 'Único · até 8 cm', 'único')],
          color: [C('azul', 'Azul', 'brand'), C('preto', 'Preto', 'ink'), C('amarelo', 'Amarelo', 'warning')]
        }
      },
      {
        id: 'letreiro-mesa',
        name: 'Letreiro de Mesa',
        category: 'presentes',
        price: null,
        badge: 'Sob encomenda',
        image: null,
        alt: 'Letreiro de mesa personalizado impresso em 3D',
        options: {
          material: [M('pla', 'PLA')],
          size: [S('p', 'Pequeno · até 15 cm', 'pequeno'), S('m', 'Médio · 15 a 25 cm', 'médio')],
          color: [C('branco', 'Branco', 'canvas'), C('preto', 'Preto', 'ink'), C('azul', 'Azul', 'brand')]
        }
      },
      {
        id: 'lembrancinhas-lote',
        name: 'Lembrancinhas em Lote',
        category: 'presentes',
        price: null,
        badge: 'Sob encomenda',
        image: null,
        alt: 'Lembrancinhas personalizadas impressas em 3D para eventos',
        options: {
          material: [M('pla', 'PLA'), M('petg', 'PETG')],
          size: [S('p', 'Peças até 5 cm', 'até 5 cm'), S('m', 'Peças de 5 a 10 cm', '5 a 10 cm')],
          color: [C('azul', 'Azul', 'brand'), C('branco', 'Branco', 'canvas'), C('amarelo', 'Amarelo', 'warning')]
        }
      },
      {
        id: 'miniatura-rpg',
        name: 'Miniatura para RPG',
        category: 'colecionaveis',
        price: null,
        badge: 'Novo',
        image: null,
        alt: 'Miniatura de mesa para RPG impressa em resina',
        options: {
          material: [M('resina', 'Resina'), M('pla', 'PLA')],
          size: [S('32', '32 mm', '32 mm'), S('50', '50 mm', '50 mm'), S('75', '75 mm', '75 mm')],
          color: [C('prata', 'Cinza claro', 'silver'), C('branco', 'Branco', 'canvas'), C('preto', 'Preto', 'ink')]
        }
      },
      {
        id: 'boneco-colecionavel',
        name: 'Boneco Colecionável',
        category: 'colecionaveis',
        price: null,
        badge: 'Sob encomenda',
        image: null,
        alt: 'Boneco colecionável impresso em 3D',
        options: {
          material: [M('resina', 'Resina'), M('pla', 'PLA')],
          size: [S('10', '10 cm', '10 cm'), S('15', '15 cm', '15 cm'), S('20', '20 cm', '20 cm')],
          color: [C('branco', 'Branco', 'canvas'), C('prata', 'Cinza claro', 'silver'), C('azul', 'Azul', 'brand')]
        }
      },
      {
        id: 'base-cenografica',
        name: 'Base Cenográfica',
        category: 'colecionaveis',
        price: null,
        badge: null,
        image: null,
        alt: 'Base cenográfica modular para miniaturas impressa em 3D',
        options: {
          material: [M('pla', 'PLA')],
          size: [S('p', 'Pequena · 10 cm', 'pequena'), S('m', 'Média · 20 cm', 'média')],
          color: [C('preto', 'Preto', 'ink'), C('prata', 'Cinza claro', 'silver'), C('branco', 'Branco', 'canvas')]
        }
      },
      {
        id: 'suporte-headset',
        name: 'Suporte de Headset',
        category: 'gamer',
        price: null,
        badge: null,
        image: null,
        alt: 'Suporte de mesa para headset impresso em 3D',
        options: {
          material: [M('pla', 'PLA'), M('petg', 'PETG')],
          size: [S('u', 'Único · para mesa', 'único')],
          color: colorsBasics
        }
      },
      {
        id: 'suporte-controle',
        name: 'Suporte para Controles',
        category: 'gamer',
        price: null,
        badge: 'Novo',
        image: null,
        alt: 'Suporte de mesa para dois controles impresso em 3D',
        options: {
          material: [M('pla', 'PLA'), M('petg', 'PETG')],
          size: [S('1', '1 controle', '1 controle'), S('2', '2 controles', '2 controles')],
          color: [C('preto', 'Preto', 'ink'), C('azul', 'Azul', 'brand'), C('branco', 'Branco', 'canvas')]
        }
      },
      {
        id: 'passa-cabo',
        name: 'Passa-cabo Gamer',
        category: 'gamer',
        price: null,
        badge: null,
        image: null,
        alt: 'Passa-cabo para mesa gamer impresso em 3D',
        options: {
          material: [M('pla', 'PLA'), M('tpu', 'TPU')],
          size: [S('p', 'Pequeno · 3 cabos', 'pequeno'), S('m', 'Médio · 5 cabos', 'médio')],
          color: [C('preto', 'Preto', 'ink'), C('azul', 'Azul', 'brand'), C('prata', 'Prata', 'silver')]
        }
      },
      {
        id: 'engrenagem-reposicao',
        name: 'Engrenagem de Reposição',
        category: 'tecnicas',
        price: null,
        badge: 'Sob encomenda',
        image: null,
        alt: 'Engrenagem de reposição impressa em 3D',
        options: {
          material: [M('petg', 'PETG'), M('tpu', 'TPU'), M('pla', 'PLA')],
          size: [S('p', 'Pequena · até 50 mm', 'até 50 mm'), S('m', 'Média · 50 a 100 mm', '50 a 100 mm')],
          color: [C('preto', 'Preto', 'ink'), C('branco', 'Branco', 'canvas'), C('prata', 'Prata', 'silver')]
        }
      },
      {
        id: 'tampa-botao',
        name: 'Tampa e Botão de Reposição',
        category: 'tecnicas',
        price: null,
        badge: null,
        image: null,
        alt: 'Tampa e botão de reposição impressos em 3D',
        options: {
          material: [M('petg', 'PETG')],
          size: [S('p', 'Pequeno · até 30 mm', 'até 30 mm'), S('m', 'Médio · 30 a 60 mm', '30 a 60 mm')],
          color: [C('preto', 'Preto', 'ink'), C('branco', 'Branco', 'canvas'), C('prata', 'Prata', 'silver')]
        }
      },
      {
        id: 'clipe-trava',
        name: 'Clipe e Trava de Reposição',
        category: 'tecnicas',
        price: null,
        badge: 'Sob encomenda',
        image: null,
        alt: 'Clipe e trava de reposição impressos em 3D',
        options: {
          material: [M('petg', 'PETG'), M('tpu', 'TPU')],
          size: [S('p', 'Pequeno · até 40 mm', 'até 40 mm'), S('m', 'Médio · 40 a 80 mm', '40 a 80 mm')],
          color: [C('preto', 'Preto', 'ink'), C('branco', 'Branco', 'canvas')]
        }
      },
      {
        id: 'prototipo-funcional',
        name: 'Protótipo Funcional',
        category: 'prototipagem',
        price: null,
        badge: 'Sob encomenda',
        image: null,
        alt: 'Protótipo funcional impresso em 3D',
        options: {
          material: [M('petg', 'PETG'), M('pla', 'PLA'), M('resina', 'Resina')],
          size: sizesPM,
          color: [C('prata', 'Cinza claro', 'silver'), C('branco', 'Branco', 'canvas'), C('preto', 'Preto', 'ink')]
        }
      },
      {
        id: 'peca-sob-medida',
        name: 'Peça Sob Medida',
        category: 'prototipagem',
        price: null,
        badge: 'Sob encomenda',
        image: null,
        alt: 'Peça sob medida impressa em 3D a partir de medidas do cliente',
        options: {
          material: [M('pla', 'PLA'), M('petg', 'PETG'), M('tpu', 'TPU'), M('resina', 'Resina')],
          size: [S('custom', 'Sob medida', 'sob medida')],
          color: [C('preto', 'Preto', 'ink'), C('branco', 'Branco', 'canvas'), C('prata', 'Prata', 'silver'), C('azul', 'Azul', 'brand')]
        }
      },
      {
        id: 'maquete-mockup',
        name: 'Maquete e Mockup',
        category: 'prototipagem',
        price: null,
        badge: null,
        image: null,
        alt: 'Maquete física e mockup impressos em 3D',
        options: {
          material: [M('pla', 'PLA'), M('resina', 'Resina')],
          size: sizesPM,
          color: [C('branco', 'Branco', 'canvas'), C('prata', 'Cinza claro', 'silver'), C('preto', 'Preto', 'ink')]
        }
      }
    ]
  };
})();
