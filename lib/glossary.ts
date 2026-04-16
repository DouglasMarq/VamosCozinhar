export interface GlossaryEntry {
  term: string;
  aliases?: string[];
  explanation: string;
}

export const GLOSSARY: GlossaryEntry[] = [
  {
    term: 'xícara de chá',
    aliases: ['xícaras de chá'],
    explanation:
      'Medida de cozinha equivalente a aproximadamente 240 ml (ou 240 g de líquidos).',
  },
  {
    term: 'xícara',
    aliases: ['xícaras'],
    explanation:
      'Medida de cozinha equivalente a aproximadamente 240 ml. Use uma caneca grande como referência.',
  },
  {
    term: 'colher de sopa',
    aliases: [
      'colheres de sopa',
      'colher (sopa)',
      'colheres (sopa)',
      'colher de sopas',
    ],
    explanation:
      'Medida equivalente a aproximadamente 15 ml. É a colher grande usada para tomar sopa.',
  },
  {
    term: 'colher de chá',
    aliases: ['colheres de chá', 'colher (chá)', 'colheres (chá)'],
    explanation:
      'Medida equivalente a aproximadamente 5 ml. É a colher pequena usada para mexer o café.',
  },
  {
    term: 'colher de sobremesa',
    aliases: [
      'colheres de sobremesa',
      'colher (sobremesa)',
      'colheres (sobremesa)',
    ],
    explanation:
      'Medida equivalente a aproximadamente 10 ml. Fica entre a colher de chá e a de sopa.',
  },
  {
    term: 'pitada',
    aliases: ['pitadas'],
    explanation:
      'Pequena quantidade que cabe entre a ponta do polegar e do indicador. Menos que 1/8 de colher de chá.',
  },
  {
    term: 'banho-maria',
    aliases: ['banho maria'],
    explanation:
      'Técnica de cozinhar um alimento dentro de um recipiente que fica mergulhado em outro com água quente. Aquece devagar e sem queimar.',
  },
  {
    term: 'refogar',
    aliases: ['refoga', 'refogue', 'refogado', 'refogada', 'refogando'],
    explanation:
      'Fritar rapidamente em pouco óleo, geralmente com alho e/ou cebola, até soltar aroma. Não deixe queimar.',
  },
  {
    term: 'dourar',
    aliases: ['doura', 'doure', 'dourado', 'dourada', 'dourando'],
    explanation:
      'Fritar até o alimento ganhar cor dourada na parte de fora, sem queimar.',
  },
  {
    term: 'selar',
    aliases: ['sela', 'sele', 'selado', 'selada', 'selando'],
    explanation:
      'Cozinhar em fogo alto por pouco tempo para formar uma casca dourada por fora, mantendo o interior suculento.',
  },
  {
    term: 'grelhar',
    aliases: ['grelha', 'grelhe', 'grelhado', 'grelhada', 'grelhando'],
    explanation:
      'Cozinhar direto sobre uma chapa ou grelha bem quente, com pouco ou nenhum óleo.',
  },
  {
    term: 'fogo baixo',
    explanation:
      'Chama pequena. A comida cozinha devagar, sem ferver forte. Ideal para molhos e cozidos longos.',
  },
  {
    term: 'fogo médio',
    explanation:
      'Chama intermediária. Cozinha sem queimar e sem demorar demais. É o padrão para a maioria das receitas.',
  },
  {
    term: 'fogo alto',
    explanation:
      'Chama forte. Usado para ferver água rápido, selar carnes ou dourar rapidamente.',
  },
  {
    term: 'ponto de neve',
    explanation:
      'Claras de ovo batidas até ficarem brancas e firmes, formando picos que não caem quando você vira a tigela.',
  },
  {
    term: 'ponto de fita',
    explanation:
      'Ovos batidos com açúcar até a mistura escorrer formando uma fita contínua que demora a desaparecer.',
  },
  {
    term: 'incorporar',
    aliases: ['incorpora', 'incorpore', 'incorporado', 'incorporando'],
    explanation:
      'Misturar dois ingredientes com delicadeza, de baixo para cima, sem bater, para não perder o ar.',
  },
  {
    term: 'reservar',
    aliases: ['reserva', 'reserve', 'reservado', 'reservada', 'reservando'],
    explanation:
      'Guardar o ingrediente já preparado em um lugar separado para usar depois, no momento certo da receita.',
  },
  {
    term: 'marinar',
    aliases: ['marina', 'marine', 'marinado', 'marinada', 'marinando'],
    explanation:
      'Deixar o alimento de molho em um tempero líquido por um tempo para ganhar sabor antes de cozinhar.',
  },
  {
    term: 'temperar',
    aliases: ['tempera', 'tempere', 'temperado', 'temperada', 'temperando'],
    explanation:
      'Adicionar sal, pimenta e/ou outros temperos ao alimento para dar sabor.',
  },
  {
    term: 'escaldar',
    aliases: ['escalda', 'escalde', 'escaldado', 'escaldada', 'escaldando'],
    explanation:
      'Mergulhar rapidamente em água fervente. Serve para tirar casca de tomate ou reduzir o amargor de verduras.',
  },
  {
    term: 'branquear',
    aliases: ['branqueia', 'branqueie', 'branqueado', 'branqueando'],
    explanation:
      'Ferver rapidamente e em seguida passar em água gelada. Mantém a cor viva de legumes.',
  },
  {
    term: 'fervura',
    explanation:
      'Quando o líquido está borbulhando forte, com bolhas grandes subindo continuamente.',
  },
  {
    term: 'ferver',
    aliases: ['ferve', 'fervendo', 'fervido', 'fervida'],
    explanation:
      'Aquecer um líquido até que ele comece a borbulhar forte e soltar vapor.',
  },
  {
    term: 'untar',
    aliases: ['unta', 'unte', 'untado', 'untada', 'untando'],
    explanation:
      'Passar uma camada fina de gordura (óleo, manteiga) na forma para o alimento não grudar.',
  },
  {
    term: 'polvilhar',
    aliases: ['polvilha', 'polvilhe', 'polvilhado', 'polvilhando'],
    explanation:
      'Espalhar um ingrediente em pó (farinha, açúcar, queijo ralado) por cima, em camada fina.',
  },
  {
    term: 'peneirar',
    aliases: ['peneira', 'peneire', 'peneirado', 'peneirando'],
    explanation:
      'Passar um ingrediente em pó pela peneira para desfazer grumos e deixar mais leve.',
  },
  {
    term: 'bater em ponto de neve',
    explanation:
      'Bater claras de ovo até ficarem brancas e firmes, formando picos que não caem.',
  },
  {
    term: 'a gosto',
    explanation:
      'Use a quantidade que você achar boa. Prove e ajuste — geralmente aparece com sal e pimenta.',
  },
  {
    term: 'al dente',
    explanation:
      'Cozido, mas ainda firme ao morder. Usado principalmente para massas e alguns legumes.',
  },
  {
    term: 'fatiar',
    aliases: ['fatia', 'fatie', 'fatiado', 'fatiada', 'fatiando'],
    explanation: 'Cortar em fatias — pedaços largos e finos.',
  },
  {
    term: 'picar',
    aliases: ['pica', 'pique', 'picado', 'picada', 'picando'],
    explanation: 'Cortar em pedaços pequenos e irregulares.',
  },
  {
    term: 'ralar',
    aliases: ['rala', 'rale', 'ralado', 'ralada', 'ralando'],
    explanation:
      'Passar o alimento pelo ralador para obter pedaços bem finos ou em lascas.',
  },
];

export interface FlatGlossaryEntry {
  surface: string;
  explanation: string;
}

export const FLAT_GLOSSARY: FlatGlossaryEntry[] = GLOSSARY.flatMap(e => [
  { surface: e.term, explanation: e.explanation },
  ...(e.aliases ?? []).map(a => ({ surface: a, explanation: e.explanation })),
]);
