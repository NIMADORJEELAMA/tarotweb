export type TarotCard = {
  name: string;
  symbol: string;
  suit: string;
  upright: string;
  reversed: string;
  love: string;
  career: string;
  finance: string;
  guidance: string;
};

const majorCards: TarotCard[] = [
  {
    name: "The Fool",
    symbol: "✧",
    suit: "Major Arcana",
    upright:
      "A beautiful new beginning is approaching. Take a leap of faith and trust the journey ahead.",
    reversed:
      "Fear of the unknown may be holding you back. Think carefully before making impulsive decisions.",
    love: "A fresh romantic beginning, unexpected attraction, or a new chapter in love.",
    career:
      "A new opportunity, career change, or exciting professional adventure.",
    finance:
      "Be open to new financial possibilities, but avoid careless spending.",
    guidance: "Trust yourself enough to take the first step.",
  },
  {
    name: "The Magician",
    symbol: "✦",
    suit: "Major Arcana",
    upright:
      "You already possess the tools and abilities needed to manifest what you desire. Your potential is powerful.",
    reversed:
      "Your talents may be going unused, or someone may not be showing their true intentions.",
    love: "Powerful attraction and the ability to create the relationship you truly want.",
    career: "Your skills and confidence can open important doors.",
    finance:
      "A good time to use your abilities to create new income opportunities.",
    guidance: "Turn your intentions into action.",
  },
  {
    name: "The High Priestess",
    symbol: "☾",
    suit: "Major Arcana",
    upright:
      "Something important is unfolding beneath the surface. Listen to your intuition and trust what you feel.",
    reversed:
      "You may be ignoring your inner voice or overlooking something important.",
    love: "Hidden feelings, unspoken emotions, and a deeper connection.",
    career:
      "Observe before acting. Important information may not yet be available.",
    finance:
      "Take time to understand your financial situation before making decisions.",
    guidance: "Not everything needs an immediate answer.",
  },
  {
    name: "The Empress",
    symbol: "❀",
    suit: "Major Arcana",
    upright:
      "Abundance, love, beauty, and growth are entering your life. Something you have nurtured is ready to flourish.",
    reversed:
      "You may be giving too much to others while neglecting your own needs.",
    love: "Deep affection, nurturing love, and emotional fulfillment.",
    career: "Creative success and growth in your professional life.",
    finance: "A period of increasing comfort and material abundance.",
    guidance: "Give yourself the same love you freely give others.",
  },
  {
    name: "The Emperor",
    symbol: "♔",
    suit: "Major Arcana",
    upright:
      "Stability, discipline, and strong foundations are becoming important. Take control of your direction.",
    reversed:
      "You may be dealing with controlling energy or struggling with boundaries.",
    love: "A desire for commitment, stability, and a dependable partner.",
    career: "Leadership, authority, and building long-term success.",
    finance: "Create structure and discipline around your finances.",
    guidance: "Lead your life with confidence and responsibility.",
  },
  {
    name: "The Hierophant",
    symbol: "✧",
    suit: "Major Arcana",
    upright:
      "Tradition, wisdom, and meaningful commitments are highlighted. Guidance may come from a trusted source.",
    reversed: "You may need to question expectations and choose your own path.",
    love: "Traditional commitment, marriage, and shared values.",
    career: "Learning, mentorship, and established career paths.",
    finance:
      "Follow a structured financial plan rather than taking unnecessary risks.",
    guidance: "Learn from wisdom, but never lose your individuality.",
  },
  {
    name: "The Lovers",
    symbol: "♡",
    suit: "Major Arcana",
    upright:
      "A powerful connection, meaningful choice, or alignment of the heart and soul is approaching.",
    reversed:
      "Miscommunication, emotional imbalance, or conflicting values may need attention.",
    love: "Romance, soulmate connections, reconciliation, and important relationship decisions.",
    career: "A partnership or decision that aligns with your personal values.",
    finance: "Make financial decisions that reflect your long-term priorities.",
    guidance: "Choose what genuinely aligns with your heart.",
  },
  {
    name: "The Chariot",
    symbol: "✦",
    suit: "Major Arcana",
    upright:
      "Victory is possible through determination and focus. You are moving toward an important breakthrough.",
    reversed:
      "Lack of direction or conflicting priorities may be slowing your progress.",
    love: "Taking control of your romantic future and moving forward together.",
    career: "Ambition, advancement, and overcoming professional obstacles.",
    finance: "Stay disciplined and focused on your financial goals.",
    guidance: "Keep moving forward, even when the road becomes difficult.",
  },
  {
    name: "Strength",
    symbol: "♌",
    suit: "Major Arcana",
    upright:
      "Your inner strength is greater than you realize. Patience, courage, and compassion will guide you.",
    reversed:
      "Self-doubt or emotional exhaustion may be affecting your confidence.",
    love: "A relationship strengthened through patience, trust, and understanding.",
    career: "Quiet determination will help you overcome challenges.",
    finance: "Be patient and consistent with financial decisions.",
    guidance: "True strength does not need to be loud.",
  },
  {
    name: "The Hermit",
    symbol: "☾",
    suit: "Major Arcana",
    upright:
      "A period of reflection and self-discovery will bring the clarity you seek.",
    reversed:
      "You may be isolating yourself or avoiding an important conversation.",
    love: "Taking space to understand your feelings and relationship needs.",
    career:
      "Reflect on your purpose before choosing your next professional step.",
    finance: "Review your priorities and focus on financial independence.",
    guidance: "Sometimes stepping back helps you see the bigger picture.",
  },
  {
    name: "Wheel of Fortune",
    symbol: "☼",
    suit: "Major Arcana",
    upright:
      "A turning point is approaching. Circumstances may shift in ways that create new possibilities.",
    reversed:
      "Delays or unexpected changes may require patience and adaptability.",
    love: "A change in relationship circumstances or an unexpected romantic development.",
    career: "A new opportunity or shift in your professional direction.",
    finance: "Financial circumstances may change; stay adaptable.",
    guidance: "Welcome change instead of resisting it.",
  },
  {
    name: "Justice",
    symbol: "⚖",
    suit: "Major Arcana",
    upright:
      "Truth, fairness, and accountability are coming into focus. Decisions have meaningful consequences.",
    reversed: "An imbalance or unresolved matter may need honest attention.",
    love: "Honest communication and balanced effort in relationships.",
    career: "Fair recognition and important professional decisions.",
    finance: "Review agreements, responsibilities, and financial commitments.",
    guidance: "Be honest with yourself about what is fair.",
  },
  {
    name: "The Hanged Man",
    symbol: "✧",
    suit: "Major Arcana",
    upright:
      "A pause is giving you the opportunity to see things differently. Release control and gain perspective.",
    reversed:
      "You may be resisting necessary change or remaining stuck in an unhelpful situation.",
    love: "A period of waiting or reconsidering what you want from love.",
    career: "A temporary pause before a different direction becomes clear.",
    finance: "Avoid rushing decisions while circumstances remain uncertain.",
    guidance: "A new perspective can change everything.",
  },
  {
    name: "Death",
    symbol: "♧",
    suit: "Major Arcana",
    upright:
      "A significant ending is making room for transformation. Something old must change for something new to begin.",
    reversed: "Resistance to change may be prolonging an ending.",
    love: "A relationship is entering a major transformation or closing an old chapter.",
    career:
      "An old professional chapter may be ending to make room for something better suited to you.",
    finance: "Let go of outdated financial habits and build new foundations.",
    guidance: "An ending is not always a loss. Sometimes it is a beginning.",
  },
  {
    name: "Temperance",
    symbol: "☼",
    suit: "Major Arcana",
    upright:
      "Balance, patience, and healing are entering your life. Things are gradually coming together.",
    reversed:
      "Excess, impatience, or imbalance may be creating unnecessary tension.",
    love: "Healing, compromise, and a peaceful relationship dynamic.",
    career: "Progress through cooperation and a balanced approach.",
    finance: "Avoid extremes and maintain a sustainable financial plan.",
    guidance: "Give things the time they need to unfold.",
  },
  {
    name: "The Devil",
    symbol: "♠",
    suit: "Major Arcana",
    upright:
      "An attachment, temptation, or unhealthy pattern may be influencing your choices. Recognize where your power lies.",
    reversed:
      "You may be ready to break free from something that has been holding you back.",
    love: "Intense attraction, attachment, jealousy, or relationship patterns requiring attention.",
    career:
      "Beware of unhealthy work dynamics or choices driven entirely by money.",
    finance: "Watch impulsive spending and unhealthy financial dependencies.",
    guidance: "You have more freedom than you may currently realize.",
  },
  {
    name: "The Tower",
    symbol: "⚡",
    suit: "Major Arcana",
    upright:
      "An unexpected revelation or sudden change may challenge what you believed to be stable.",
    reversed:
      "You may be avoiding a necessary change or quietly rebuilding after disruption.",
    love: "A truth may come to light, changing how you understand a relationship.",
    career: "An unexpected professional shift may encourage a fresh direction.",
    finance: "Review unstable foundations and prepare for unexpected expenses.",
    guidance: "What is genuine can be rebuilt on stronger foundations.",
  },
  {
    name: "The Star",
    symbol: "✧",
    suit: "Major Arcana",
    upright:
      "Hope, renewal, and inspiration are returning. A brighter chapter is possible after a difficult period.",
    reversed:
      "You may be struggling to trust the future or recognize your own progress.",
    love: "Emotional healing and renewed hope in love.",
    career: "Inspiration, creative opportunities, and renewed confidence.",
    finance: "Stay hopeful while making practical financial plans.",
    guidance: "Allow yourself to believe in better possibilities.",
  },
  {
    name: "The Moon",
    symbol: "☾",
    suit: "Major Arcana",
    upright:
      "Not everything is as it appears. Uncertainty and intuition are asking you to look beyond the surface.",
    reversed:
      "Confusion may begin to clear as hidden concerns become easier to understand.",
    love: "Unspoken feelings, uncertainty, and the need for emotional clarity.",
    career: "Avoid assumptions and seek clarity before making decisions.",
    finance:
      "Check details carefully and avoid decisions based on incomplete information.",
    guidance: "Give yourself time to distinguish intuition from fear.",
  },
  {
    name: "The Sun",
    symbol: "☀",
    suit: "Major Arcana",
    upright:
      "Joy, success, and renewed confidence are highlighted. A period of warmth and positivity is possible.",
    reversed:
      "You may be overlooking happiness or experiencing temporary delays.",
    love: "Warmth, happiness, openness, and a joyful romantic connection.",
    career: "Recognition, achievement, and positive professional developments.",
    finance:
      "A favorable outlook and increased confidence around financial goals.",
    guidance: "Let yourself appreciate the good things already unfolding.",
  },
  {
    name: "Judgement",
    symbol: "✧",
    suit: "Major Arcana",
    upright:
      "A powerful realization is approaching. You are being invited to release the past and answer a deeper calling.",
    reversed:
      "Self-doubt or unresolved matters may be keeping you from moving forward.",
    love: "A relationship reassessment, second chances, or an important emotional realization.",
    career: "A calling, professional awakening, or significant decision.",
    finance:
      "Learn from previous financial decisions and choose a better direction.",
    guidance: "You are allowed to become a new version of yourself.",
  },
  {
    name: "The World",
    symbol: "◎",
    suit: "Major Arcana",
    upright:
      "Completion, achievement, and fulfillment are approaching. A meaningful chapter is coming together.",
    reversed:
      "An unfinished matter or lack of closure may be delaying your next beginning.",
    love: "A mature, fulfilling connection or an important relationship milestone.",
    career:
      "Successful completion of a project or achievement of a major goal.",
    finance:
      "A long-term financial goal may be reaching an important milestone.",
    guidance: "Celebrate how far you have come.",
  },
];

const suits = [
  {
    name: "Wands",
    symbol: "🔥",
    theme: "passion, ambition, creativity, and action",
    love: "passion and attraction",
    career: "ambition and new creative opportunities",
    finance: "taking initiative to improve your financial position",
  },
  {
    name: "Cups",
    symbol: "♡",
    theme: "emotions, relationships, intuition, and love",
    love: "emotional connection and romantic feelings",
    career: "a more fulfilling and emotionally rewarding direction",
    finance: "making thoughtful decisions rather than emotional purchases",
  },
  {
    name: "Swords",
    symbol: "⚔",
    theme: "thoughts, communication, truth, and decisions",
    love: "honest conversations and emotional clarity",
    career: "important decisions and clear communication",
    finance: "careful planning and examining the facts",
  },
  {
    name: "Pentacles",
    symbol: "✧",
    theme: "money, stability, security, and material growth",
    love: "stability, commitment, and dependable affection",
    career: "professional growth and long-term opportunities",
    finance: "building security and managing resources wisely",
  },
];

const ranks = [
  "Ace",
  "Two",
  "Three",
  "Four",
  "Five",
  "Six",
  "Seven",
  "Eight",
  "Nine",
  "Ten",
  "Page",
  "Knight",
  "Queen",
  "King",
];

const rankMessages: Record<string, string> = {
  Ace: "A fresh opportunity and the beginning of a promising chapter.",
  Two: "A choice, partnership, or important decision is developing.",
  Three: "Growth, collaboration, and progress are becoming possible.",
  Four: "Stability and a need to establish stronger foundations.",
  Five: "A challenge or period of adjustment that requires patience.",
  Six: "Progress, recognition, and movement toward a better situation.",
  Seven: "A moment to reflect, assess your options, and trust your strategy.",
  Eight: "Movement, effort, and important developments through persistence.",
  Nine: "Personal growth and the results of your previous efforts.",
  Ten: "The completion of a cycle and the responsibilities that come with it.",
  Page: "Curiosity, a new message, or an opportunity to learn.",
  Knight: "Action, determination, and movement toward a goal.",
  Queen: "Confidence, maturity, intuition, and personal power.",
  King: "Leadership, mastery, responsibility, and long-term vision.",
};

const minorCards: TarotCard[] = suits.flatMap((suit) =>
  ranks.map((rank) => {
    const baseMessage = rankMessages[rank];
    return {
      name: `${rank} of ${suit.name}`,
      symbol: suit.symbol,
      suit: suit.name,
      upright: `${baseMessage} In the realm of ${suit.theme}, this brings constructive momentum.`,
      reversed: `Blocked or delayed energy around ${suit.theme}. Re-evaluate your approach before moving forward.`,
      love: `Focus on ${suit.love}. ${baseMessage}`,
      career: `Expect developments involving ${suit.career}. ${baseMessage}`,
      finance: `Guidance points toward ${suit.finance}. ${baseMessage}`,
      guidance: `Channel the energy of ${suit.name.toLowerCase()} with intention and clarity.`,
    };
  }),
);

export const tarotDeck: TarotCard[] = [...majorCards, ...minorCards];
