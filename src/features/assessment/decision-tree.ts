import type {
  AssessmentTreeNode,
  AssessmentNode,
  AssessmentLeaf,
  AssessmentResult,
} from './types';

/** Type guard: checks whether a node is a leaf (result) node. */
export function isLeaf(node: AssessmentTreeNode): node is AssessmentLeaf {
  return 'pathSlug' in node;
}

/** The entry-point node ID for the assessment. */
export const ROOT_NODE_ID = 'q1';

/**
 * The full assessment decision tree stored as a flat map.
 *
 * Design: ~5 questions per path, spanning emotional, intellectual, physical,
 * and integrative dimensions. Each answer deterministically selects the next
 * branch (no scoring). Leaf nodes carry warm, reflective result messages.
 */
export const assessmentTree: Record<string, AssessmentTreeNode> = {
  // ── Q1: Opening emotional question ─────────────────────────────
  q1: {
    id: 'q1',
    question:
      'When you think about what you need most right now, what resonates?',
    dimension: 'emotional',
    options: [
      {
        id: 'q1-a',
        text: 'I want to open my heart while learning to hold healthy boundaries',
        nextNodeId: 'q2-heart',
      },
      {
        id: 'q1-b',
        text: 'I feel a quiet inner knowing that wants to be expressed more fully',
        nextNodeId: 'q2-wisdom',
      },
      {
        id: 'q1-c',
        text: 'I want to understand things deeply and turn that understanding into strength',
        nextNodeId: 'q2-depth',
      },
    ],
  },

  // ── HEART BRANCH (toward Chesed & Gevurah) ─────────────────────
  'q2-heart': {
    id: 'q2-heart',
    question: 'When you give to others, how do you tend to feel afterward?',
    dimension: 'emotional',
    options: [
      {
        id: 'q2h-a',
        text: 'Nourished -- giving fills me up',
        nextNodeId: 'q3-heart-open',
      },
      {
        id: 'q2h-b',
        text: 'Sometimes drained -- I give more than I have',
        nextNodeId: 'q3-heart-boundaries',
      },
    ],
  },
  'q3-heart-open': {
    id: 'q3-heart-open',
    question:
      'In your body, where do you notice tension when you hold back from saying what you feel?',
    dimension: 'physical',
    options: [
      {
        id: 'q3ho-a',
        text: 'My chest tightens -- like my heart is pulling inward',
        nextNodeId: 'q4-heart-chest',
      },
      {
        id: 'q3ho-b',
        text: 'My throat -- words get stuck there',
        nextNodeId: 'q4-heart-throat',
      },
    ],
  },
  'q3-heart-boundaries': {
    id: 'q3-heart-boundaries',
    question:
      'When someone crosses a line, your first instinct is to...',
    dimension: 'integrative',
    options: [
      {
        id: 'q3hb-a',
        text: 'Absorb it and deal with my feelings later',
        nextNodeId: 'q4-heart-absorb',
      },
      {
        id: 'q3hb-b',
        text: 'Feel a flash of frustration, then second-guess myself',
        nextNodeId: 'q4-heart-frustration',
      },
    ],
  },
  'q4-heart-chest': {
    id: 'q4-heart-chest',
    question:
      'If you could cultivate one quality this season, it would be...',
    dimension: 'integrative',
    options: [
      {
        id: 'q4hc-a',
        text: 'Courageous softness -- staying open even when it is scary',
        nextNodeId: 'leaf-chesed-gevurah-1',
      },
      {
        id: 'q4hc-b',
        text: 'Gentle firmness -- knowing when enough is enough',
        nextNodeId: 'leaf-chesed-gevurah-2',
      },
    ],
  },
  'q4-heart-throat': {
    id: 'q4-heart-throat',
    question:
      'What kind of practice calls to you right now?',
    dimension: 'physical',
    options: [
      {
        id: 'q4ht-a',
        text: 'Something that opens and stretches -- creating space in my body',
        nextNodeId: 'leaf-chesed-gevurah-1',
      },
      {
        id: 'q4ht-b',
        text: 'Something grounding -- feeling steady and rooted',
        nextNodeId: 'leaf-chesed-gevurah-2',
      },
    ],
  },
  'q4-heart-absorb': {
    id: 'q4-heart-absorb',
    question:
      'When you imagine a life with clear, loving boundaries, you feel...',
    dimension: 'emotional',
    options: [
      {
        id: 'q4ha-a',
        text: 'Relieved -- like putting down something heavy',
        nextNodeId: 'leaf-chesed-gevurah-1',
      },
      {
        id: 'q4ha-b',
        text: 'Nervous -- I worry I will lose connection',
        nextNodeId: 'leaf-chesed-gevurah-2',
      },
    ],
  },
  'q4-heart-frustration': {
    id: 'q4-heart-frustration',
    question:
      'The strength you most admire in others is...',
    dimension: 'integrative',
    options: [
      {
        id: 'q4hf-a',
        text: 'The ability to say no with warmth',
        nextNodeId: 'leaf-chesed-gevurah-2',
      },
      {
        id: 'q4hf-b',
        text: 'The ability to forgive without losing themselves',
        nextNodeId: 'leaf-chesed-gevurah-1',
      },
    ],
  },

  // ── WISDOM BRANCH (toward Chochmah & Chesed) ──────────────────
  'q2-wisdom': {
    id: 'q2-wisdom',
    question:
      'When an insight comes to you, what do you usually do with it?',
    dimension: 'intellectual',
    options: [
      {
        id: 'q2w-a',
        text: 'I want to share it right away -- wisdom feels meant to flow outward',
        nextNodeId: 'q3-wisdom-share',
      },
      {
        id: 'q2w-b',
        text: 'I sit with it -- I need time to let it settle before I act',
        nextNodeId: 'q3-wisdom-sit',
      },
    ],
  },
  'q3-wisdom-share': {
    id: 'q3-wisdom-share',
    question:
      'In your ideal spiritual practice, the body is...',
    dimension: 'physical',
    options: [
      {
        id: 'q3ws-a',
        text: 'A vessel for energy -- I want to feel flow and movement',
        nextNodeId: 'q4-wisdom-flow',
      },
      {
        id: 'q3ws-b',
        text: 'A resting place -- stillness is where I find truth',
        nextNodeId: 'q4-wisdom-still',
      },
    ],
  },
  'q3-wisdom-sit': {
    id: 'q3-wisdom-sit',
    question:
      'When making a decision, you trust...',
    dimension: 'integrative',
    options: [
      {
        id: 'q3ws2-a',
        text: 'My gut feeling -- before my mind catches up',
        nextNodeId: 'q4-wisdom-gut',
      },
      {
        id: 'q3ws2-b',
        text: 'A combination of intuition and careful thought',
        nextNodeId: 'q4-wisdom-both',
      },
    ],
  },
  'q4-wisdom-flow': {
    id: 'q4-wisdom-flow',
    question:
      'What does generosity mean to you right now?',
    dimension: 'emotional',
    options: [
      {
        id: 'q4wf-a',
        text: 'Being present for others without agenda',
        nextNodeId: 'leaf-chochmah-chesed-1',
      },
      {
        id: 'q4wf-b',
        text: 'Sharing what I have learned on my own journey',
        nextNodeId: 'leaf-chochmah-chesed-2',
      },
    ],
  },
  'q4-wisdom-still': {
    id: 'q4-wisdom-still',
    question:
      'The word that speaks to your soul right now is...',
    dimension: 'integrative',
    options: [
      {
        id: 'q4ws-a',
        text: 'Luminous',
        nextNodeId: 'leaf-chochmah-chesed-1',
      },
      {
        id: 'q4ws-b',
        text: 'Spacious',
        nextNodeId: 'leaf-chochmah-chesed-2',
      },
    ],
  },
  'q4-wisdom-gut': {
    id: 'q4-wisdom-gut',
    question:
      'When you feel most aligned, you are...',
    dimension: 'emotional',
    options: [
      {
        id: 'q4wg-a',
        text: 'Giving freely from a place of fullness',
        nextNodeId: 'leaf-chochmah-chesed-1',
      },
      {
        id: 'q4wg-b',
        text: 'Seeing connections that others miss',
        nextNodeId: 'leaf-chochmah-chesed-2',
      },
    ],
  },
  'q4-wisdom-both': {
    id: 'q4-wisdom-both',
    question:
      'If you could wake up tomorrow with one gift, it would be...',
    dimension: 'integrative',
    options: [
      {
        id: 'q4wb-a',
        text: 'The ability to see people exactly as they are and love them anyway',
        nextNodeId: 'leaf-chochmah-chesed-1',
      },
      {
        id: 'q4wb-b',
        text: 'Clarity of purpose that moves easily into action',
        nextNodeId: 'leaf-chochmah-chesed-2',
      },
    ],
  },

  // ── DEPTH BRANCH (toward Binah & Gevurah) ─────────────────────
  'q2-depth': {
    id: 'q2-depth',
    question:
      'When you encounter something complex, you feel...',
    dimension: 'intellectual',
    options: [
      {
        id: 'q2d-a',
        text: 'Energized -- I want to take it apart and understand every layer',
        nextNodeId: 'q3-depth-analyze',
      },
      {
        id: 'q2d-b',
        text: 'Patient -- I know understanding will come if I stay with it',
        nextNodeId: 'q3-depth-patient',
      },
    ],
  },
  'q3-depth-analyze': {
    id: 'q3-depth-analyze',
    question:
      'In your body, clarity feels like...',
    dimension: 'physical',
    options: [
      {
        id: 'q3da-a',
        text: 'A cool, still lake -- calm and transparent',
        nextNodeId: 'q4-depth-calm',
      },
      {
        id: 'q3da-b',
        text: 'A fire in my core -- focused and burning away what is not needed',
        nextNodeId: 'q4-depth-fire',
      },
    ],
  },
  'q3-depth-patient': {
    id: 'q3-depth-patient',
    question:
      'The spiritual quality you want to deepen this year is...',
    dimension: 'integrative',
    options: [
      {
        id: 'q3dp-a',
        text: 'Discernment -- knowing what truly matters',
        nextNodeId: 'q4-depth-discern',
      },
      {
        id: 'q3dp-b',
        text: 'Discipline -- following through on what I know to be right',
        nextNodeId: 'q4-depth-discipline',
      },
    ],
  },
  'q4-depth-calm': {
    id: 'q4-depth-calm',
    question:
      'When you sit in meditation, what arises most often?',
    dimension: 'emotional',
    options: [
      {
        id: 'q4dc-a',
        text: 'Patterns and connections -- my mind naturally maps things',
        nextNodeId: 'leaf-binah-gevurah-1',
      },
      {
        id: 'q4dc-b',
        text: 'A sense of holding -- containing everything without reaction',
        nextNodeId: 'leaf-binah-gevurah-2',
      },
    ],
  },
  'q4-depth-fire': {
    id: 'q4-depth-fire',
    question:
      'Strength, to you, means...',
    dimension: 'integrative',
    options: [
      {
        id: 'q4df-a',
        text: 'The power to stay with difficult truths',
        nextNodeId: 'leaf-binah-gevurah-1',
      },
      {
        id: 'q4df-b',
        text: 'The courage to act decisively from understanding',
        nextNodeId: 'leaf-binah-gevurah-2',
      },
    ],
  },
  'q4-depth-discern': {
    id: 'q4-depth-discern',
    question:
      'What kind of practice would serve you now?',
    dimension: 'physical',
    options: [
      {
        id: 'q4dd-a',
        text: 'Something contemplative -- slow, intentional, reflective',
        nextNodeId: 'leaf-binah-gevurah-1',
      },
      {
        id: 'q4dd-b',
        text: 'Something structured -- clear sequences that build concentration',
        nextNodeId: 'leaf-binah-gevurah-2',
      },
    ],
  },
  'q4-depth-discipline': {
    id: 'q4-depth-discipline',
    question:
      'When you feel truly understood by someone, it is because they see your...',
    dimension: 'emotional',
    options: [
      {
        id: 'q4ddi-a',
        text: 'Depth -- the way I think about and process the world',
        nextNodeId: 'leaf-binah-gevurah-1',
      },
      {
        id: 'q4ddi-b',
        text: 'Determination -- the quiet resolve beneath my surface',
        nextNodeId: 'leaf-binah-gevurah-2',
      },
    ],
  },

  // ── LEAF NODES ─────────────────────────────────────────────────
  'leaf-chesed-gevurah-1': {
    id: 'leaf-chesed-gevurah-1',
    pathSlug: 'chesed-gevurah',
    pathName: 'Chesed & Gevurah',
    reflectiveMessage:
      'Your heart is seeking balance right now -- the sacred space where love and boundaries meet. This path invites you to explore that tender edge, learning to give with fullness and to hold with grace.',
  },
  'leaf-chesed-gevurah-2': {
    id: 'leaf-chesed-gevurah-2',
    pathSlug: 'chesed-gevurah',
    pathName: 'Chesed & Gevurah',
    reflectiveMessage:
      'There is a strength growing in your heart -- a readiness to love more fiercely and to protect what matters most. This path walks with you through that beautiful tension between openness and discernment.',
  },
  'leaf-chochmah-chesed-1': {
    id: 'leaf-chochmah-chesed-1',
    pathSlug: 'chochmah-chesed',
    pathName: 'Chochmah & Chesed',
    reflectiveMessage:
      'There is a quiet wisdom stirring in you, ready to flow into open-hearted action. This path honors that inner knowing and invites it to become a wellspring of generosity and light.',
  },
  'leaf-chochmah-chesed-2': {
    id: 'leaf-chochmah-chesed-2',
    pathSlug: 'chochmah-chesed',
    pathName: 'Chochmah & Chesed',
    reflectiveMessage:
      'Your intuition runs deep, and it is asking to be trusted more fully. This path helps you channel that flash of insight into loving, purposeful action -- wisdom becoming kindness in motion.',
  },
  'leaf-binah-gevurah-1': {
    id: 'leaf-binah-gevurah-1',
    pathSlug: 'binah-gevurah',
    pathName: 'Binah & Gevurah',
    reflectiveMessage:
      'You are drawn to depth and clarity -- understanding that becomes a source of real strength. This path supports that contemplative power, helping you transform insight into purposeful action.',
  },
  'leaf-binah-gevurah-2': {
    id: 'leaf-binah-gevurah-2',
    pathSlug: 'binah-gevurah',
    pathName: 'Binah & Gevurah',
    reflectiveMessage:
      'There is a quiet fire in your understanding -- a clarity that wants to be wielded with precision and care. This path nurtures that disciplined depth, turning comprehension into sacred strength.',
  },
};

/**
 * Get the next node in the tree given a current node ID and the selected option ID.
 * Throws if the current node is a leaf or if the option ID is not found.
 */
export function getNextNode(
  currentNodeId: string,
  optionId: string,
): AssessmentTreeNode {
  const current = assessmentTree[currentNodeId];
  if (!current) {
    throw new Error(`Node not found: ${currentNodeId}`);
  }
  if (isLeaf(current)) {
    throw new Error(`Cannot get next node from leaf: ${currentNodeId}`);
  }
  const node = current as AssessmentNode;
  const option = node.options.find((o) => o.id === optionId);
  if (!option) {
    throw new Error(
      `Option "${optionId}" not found on node "${currentNodeId}"`,
    );
  }
  const next = assessmentTree[option.nextNodeId];
  if (!next) {
    throw new Error(`Next node not found: ${option.nextNodeId}`);
  }
  return next;
}

/**
 * Extract the assessment result from a leaf node.
 * Returns null for question (non-leaf) nodes.
 */
export function getResult(node: AssessmentTreeNode): AssessmentResult | null {
  if (!isLeaf(node)) return null;
  const leaf = node as AssessmentLeaf;
  return {
    pathSlug: leaf.pathSlug,
    pathName: leaf.pathName,
    reflectiveMessage: leaf.reflectiveMessage,
    answers: {},
  };
}
