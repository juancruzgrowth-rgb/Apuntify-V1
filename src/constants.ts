import { Topic } from './types';

export const TOPICS: Topic[] = [
  {
    id: '1',
    title: 'Present Perfect vs Simple Past',
    category: 'Grammar',
    date: 'March 15, 2026',
    description: 'Understanding the difference between actions completed at an unspecified time and specific past events.',
    newWords: 8,
    exercises: 12,
    explanation: 'The **Present Perfect** is used to describe actions that happened at an **unspecified time** in the past, or actions that started in the past and **continue to the present**. In contrast, the **Simple Past** is used for actions that happened at a **specific time** and are finished.',
    keyRule: "Use 'have/has + past participle'. Never use specific time markers (yesterday, last year) with Present Perfect.",
    examples: [
      { en: 'I have visited London three times.', es: 'He visitado Londres tres veces.' },
      { en: 'She has lived here since 2020.', es: 'Ella ha vivido aquí desde 2020.' },
      { en: "They haven't finished the project yet.", es: 'Ellos no han terminado el proyecto todavía.' }
    ],
    vocabulary: [
      { word: 'accomplish', translation: 'lograr, conseguir', example: 'She accomplished all her goals.', partOfSpeech: 'verb' },
      { word: 'unspecified', translation: 'no especificado', example: 'It happened at an unspecified time.', partOfSpeech: 'adjective' },
      { word: 'prior to', translation: 'antes de', example: 'Prior to the meeting, review the notes.', partOfSpeech: 'preposition' },
      { word: 'hitherto', translation: 'hasta ahora', example: 'Hitherto, we have not seen any results.', partOfSpeech: 'adverb' },
      { word: 'milestone', translation: 'hito, meta', example: 'Reaching 1000 users was a major milestone.', partOfSpeech: 'noun' },
      { word: 'bring up', translation: 'mencionar', example: "Don't bring up the budget during lunch.", partOfSpeech: 'phrasal verb' }
    ]
  },
  {
    id: '2',
    title: 'Describing People & Personalities',
    category: 'Speaking',
    date: 'March 12, 2026',
    description: 'Learn advanced adjectives and idioms to describe character traits and physical appearance effectively.',
    newWords: 15,
    exercises: 8,
    explanation: 'When describing people, we can focus on **physical appearance** (height, hair, eyes) or **personality traits** (introverted, reliable, witty). Using a variety of adjectives makes your descriptions more vivid and precise.',
    keyRule: 'Use "be" for personality traits (He is kind) and "have" for physical features (He has blue eyes).',
    examples: [
      { en: 'He is a bit of a cold fish.', es: 'Él es un poco distante/poco amigable.' },
      { en: 'She has a heart of gold.', es: 'Ella tiene un corazón de oro.' },
      { en: 'My brother is quite laid-back.', es: 'Mi hermano es bastante tranquilo/relajado.' }
    ],
    vocabulary: [
      { word: 'reliable', translation: 'fiable, confiable', example: 'She is a very reliable employee.', partOfSpeech: 'adjective' },
      { word: 'witty', translation: 'ingenioso, agudo', example: 'His witty remarks made everyone laugh.', partOfSpeech: 'adjective' },
      { word: 'laid-back', translation: 'tranquilo, relajado', example: 'The boss is surprisingly laid-back.', partOfSpeech: 'adjective' },
      { word: 'stubborn', translation: 'terco, testarudo', example: 'He is too stubborn to admit he is wrong.', partOfSpeech: 'adjective' },
      { word: 'narrow-minded', translation: 'cerrado de mente', example: 'We should not be narrow-minded about new ideas.', partOfSpeech: 'adjective' },
      { word: 'eccentric', translation: 'excéntrico', example: 'The old man was known for his eccentric habits.', partOfSpeech: 'adjective' }
    ]
  },
  {
    id: '3',
    title: 'Business Email Vocabulary',
    category: 'Vocabulary',
    date: 'March 10, 2026',
    description: 'Master formal and semi-formal expressions for professional communication and email etiquette.',
    newWords: 20,
    exercises: 15,
    explanation: 'Professional emails require a specific set of **formal expressions**. Knowing how to start, transition, and end an email correctly is crucial for business success.',
    keyRule: 'Always double-check the level of formality required for your recipient.',
    examples: [
      { en: 'I am writing to inquire about...', es: 'Le escribo para preguntar sobre...' },
      { en: 'Please find attached the report.', es: 'Adjunto encontrará el informe.' },
      { en: 'I look forward to hearing from you.', es: 'Quedo a la espera de sus noticias.' }
    ],
    vocabulary: [
      { word: 'inquire', translation: 'preguntar, consultar', example: 'I am writing to inquire about the position.', partOfSpeech: 'verb' },
      { word: 'attachment', translation: 'archivo adjunto', example: 'Please check the attachment for details.', partOfSpeech: 'noun' },
      { word: 'furthermore', translation: 'además, es más', example: 'Furthermore, we need to consider the cost.', partOfSpeech: 'adverb' },
      { word: 'regarding', translation: 'con respecto a', example: 'I have a question regarding the schedule.', partOfSpeech: 'preposition' },
      { word: 'sincerely', translation: 'atentamente', example: 'Yours sincerely, John Doe.', partOfSpeech: 'adverb' },
      { word: 'apologize', translation: 'disculparse', example: 'We apologize for any inconvenience.', partOfSpeech: 'verb' }
    ]
  },
  {
    id: '4',
    title: 'Conditional Sentences (0, 1, 2, 3)',
    category: 'Grammar',
    date: 'March 8, 2026',
    description: 'A comprehensive guide to all four types of conditionals and when to use them.',
    newWords: 5,
    exercises: 20,
    explanation: 'Conditionals are used to talk about **real or hypothetical situations**. Zero is for facts, First for real possibilities, Second for imaginary present/future, and Third for imaginary past.',
    keyRule: 'Remember: "If" + "will" is usually incorrect in the same clause.',
    examples: [
      { en: 'If it rains, the grass gets wet.', es: 'Si llueve, la hierba se moja. (Zero)' },
      { en: "If I win the lottery, I'll buy a boat.", es: 'Si gano la lotería, compraré un barco. (First)' },
      { en: 'If I were you, I would go.', es: 'Si yo fuera tú, iría. (Second)' }
    ],
    vocabulary: [
      { word: 'hypothetical', translation: 'hipotético', example: 'This is just a hypothetical situation.', partOfSpeech: 'adjective' },
      { word: 'consequence', translation: 'consecuencia', example: 'Every action has a consequence.', partOfSpeech: 'noun' },
      { word: 'unless', translation: 'a menos que', example: "I won't go unless you come too.", partOfSpeech: 'preposition' },
      { word: 'provided that', translation: 'siempre que', example: 'You can stay provided that you are quiet.', partOfSpeech: 'preposition' },
      { word: 'suppose', translation: 'suponer', example: 'Suppose you won, what would you do?', partOfSpeech: 'verb' },
      { word: 'outcome', translation: 'resultado', example: 'We are waiting for the final outcome.', partOfSpeech: 'noun' }
    ]
  },
  {
    id: '5',
    title: 'Talking About Future Plans',
    category: 'Speaking',
    date: 'March 5, 2026',
    description: 'Differentiating between "will", "going to", and Present Continuous for future arrangements.',
    newWords: 6,
    exercises: 10,
    explanation: 'We use **"will"** for spontaneous decisions, **"going to"** for intentions, and **Present Continuous** for fixed arrangements.',
    keyRule: 'Use Present Continuous for things already written in your diary.',
    examples: [
      { en: "I'm meeting her at 5 PM.", es: 'Me voy a reunir con ella a las 5 PM.' },
      { en: "I'm going to learn French next year.", es: 'Voy a aprender francés el año que viene.' },
      { en: "I think it'll rain tomorrow.", es: 'Creo que lloverá mañana.' }
    ],
    vocabulary: [
      { word: 'arrangement', translation: 'acuerdo, plan fijo', example: 'We have an arrangement to meet.', partOfSpeech: 'noun' },
      { word: 'intention', translation: 'intención', example: 'My intention is to finish early.', partOfSpeech: 'noun' },
      { word: 'spontaneous', translation: 'espontáneo', example: 'It was a spontaneous decision.', partOfSpeech: 'adjective' },
      { word: 'schedule', translation: 'horario, programar', example: 'The train schedule has changed.', partOfSpeech: 'noun' },
      { word: 'predict', translation: 'predecir', example: 'It is hard to predict the future.', partOfSpeech: 'verb' },
      { word: 'definite', translation: 'definitivo, claro', example: 'We need a definite answer.', partOfSpeech: 'adjective' }
    ]
  },
  {
    id: '6',
    title: 'Phrasal Verbs with "Get"',
    category: 'Vocabulary',
    date: 'March 3, 2026',
    description: 'Common phrasal verbs using "get" and their multiple meanings in context.',
    newWords: 12,
    exercises: 18,
    explanation: 'The verb **"get"** is incredibly versatile in English. When combined with particles, it creates many essential phrasal verbs for daily conversation.',
    keyRule: 'Context is key to understanding which "get" phrasal verb is being used.',
    examples: [
      { en: 'I get along well with my sister.', es: 'Me llevo bien con mi hermana.' },
      { en: 'We need to get over this problem.', es: 'Tenemos que superar este problema.' },
      { en: 'She got away with the crime.', es: 'Ella se salió con la suya con el crimen.' }
    ],
    vocabulary: [
      { word: 'get along', translation: 'llevarse bien', example: 'Do you get along with your boss?', partOfSpeech: 'phrasal verb' },
      { word: 'get over', translation: 'superar', example: 'It took him months to get over the flu.', partOfSpeech: 'phrasal verb' },
      { word: 'get away', translation: 'escapar, salir con la suya', example: 'The thief got away.', partOfSpeech: 'phrasal verb' },
      { word: 'get by', translation: 'apañárselas', example: 'My English is good enough to get by.', partOfSpeech: 'phrasal verb' },
      { word: 'get across', translation: 'hacer entender', example: 'I couldn\'t get my point across.', partOfSpeech: 'phrasal verb' },
      { word: 'get down to', translation: 'ponerse manos a la obra', example: 'Let\'s get down to business.', partOfSpeech: 'phrasal verb' }
    ]
  },
  {
    id: '7',
    title: 'Passive Voice',
    category: 'Grammar',
    date: 'Feb 28, 2026',
    description: 'How to shift focus from the doer to the action using the passive voice.',
    newWords: 4,
    exercises: 14,
    explanation: 'The **Passive Voice** is used when the focus is on the **action** or the **object** of the action, rather than the person performing it.',
    keyRule: 'Form: "be" + past participle. The agent is introduced with "by".',
    examples: [
      { en: 'The cake was eaten by the dog.', es: 'El pastel fue comido por el perro.' },
      { en: 'The letter is being written now.', es: 'La carta está siendo escrita ahora.' },
      { en: 'The bridge was built in 1920.', es: 'El puente fue construido en 1920.' }
    ],
    vocabulary: [
      { word: 'emphasize', translation: 'enfatizar', example: 'We need to emphasize the importance of safety.', partOfSpeech: 'verb' },
      { word: 'recipient', translation: 'receptor', example: 'The recipient of the award was shocked.', partOfSpeech: 'noun' },
      { word: 'anonymous', translation: 'anónimo', example: 'The donor wished to remain anonymous.', partOfSpeech: 'adjective' },
      { word: 'formal', translation: 'formal', example: 'The passive voice is common in formal writing.', partOfSpeech: 'adjective' },
      { word: 'transform', translation: 'transformar', example: 'We can transform active sentences to passive.', partOfSpeech: 'verb' },
      { word: 'agent', translation: 'agente', example: 'The agent is the person who does the action.', partOfSpeech: 'noun' }
    ]
  },
  {
    id: '8',
    title: 'Discussing News & Current Events',
    category: 'Speaking',
    date: 'Feb 25, 2026',
    description: 'Useful phrases for expressing opinions, agreeing, and disagreeing on topical issues.',
    newWords: 10,
    exercises: 6,
    explanation: 'Talking about the news requires specific vocabulary to **express opinions** and **react to information**. It\'s important to be able to agree or disagree politely.',
    keyRule: 'Use "In my opinion" or "From my perspective" to soften your statements.',
    examples: [
      { en: 'I couldn\'t agree more.', es: 'No podría estar más de acuerdo.' },
      { en: 'That\'s a valid point, but...', es: 'Es un punto válido, pero...' },
      { en: 'What\'s your take on this?', es: '¿Cuál es tu opinión sobre esto?' }
    ],
    vocabulary: [
      { word: 'perspective', translation: 'perspectiva', example: 'Try to see it from my perspective.', partOfSpeech: 'noun' },
      { word: 'controversial', translation: 'polémico, controversial', example: 'It was a very controversial decision.', partOfSpeech: 'adjective' },
      { word: 'headline', translation: 'titular', example: 'The headline caught my attention.', partOfSpeech: 'noun' },
      { word: 'unbiased', translation: 'imparcial', example: 'We need an unbiased report.', partOfSpeech: 'adjective' },
      { word: 'current', translation: 'actual', example: 'Stay informed about current events.', partOfSpeech: 'adjective' },
      { word: 'impact', translation: 'impacto', example: 'The news had a huge impact.', partOfSpeech: 'noun' }
    ]
  },
  {
    id: '9',
    title: 'Idioms for Everyday Conversations',
    category: 'Vocabulary',
    date: 'Feb 22, 2026',
    description: 'Common English idioms that will make you sound more like a native speaker.',
    newWords: 18,
    exercises: 10,
    explanation: 'Idioms are expressions whose meaning is not predictable from the usual meanings of its constituent elements. They are essential for **natural-sounding English**.',
    keyRule: 'Don\'t translate idioms literally; learn them as single units of meaning.',
    examples: [
      { en: 'It\'s a piece of cake.', es: 'Es pan comido.' },
      { en: 'Break a leg!', es: '¡Mucha suerte!' },
      { en: 'Under the weather.', es: 'Sentirse un poco mal/enfermo.' }
    ],
    vocabulary: [
      { word: 'idiom', translation: 'modismo', example: 'English is full of idioms.', partOfSpeech: 'noun' },
      { word: 'figurative', translation: 'figurado', example: 'The meaning is figurative, not literal.', partOfSpeech: 'adjective' },
      { word: 'piece of cake', translation: 'pan comido', example: 'The exam was a piece of cake.', partOfSpeech: 'noun' },
      { word: 'break a leg', translation: 'mucha suerte', example: 'Break a leg at your performance!', partOfSpeech: 'verb' },
      { word: 'out of the blue', translation: 'de la nada', example: 'He called me out of the blue.', partOfSpeech: 'adverb' },
      { word: 'once in a blue moon', translation: 'muy de vez en cuando', example: 'I only see him once in a blue moon.', partOfSpeech: 'adverb' }
    ]
  }
];
