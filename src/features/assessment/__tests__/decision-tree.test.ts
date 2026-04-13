import {
  assessmentTree,
  ROOT_NODE_ID,
  isLeaf,
  getNextNode,
  getResult,
} from '../decision-tree';
import type { AssessmentNode, AssessmentLeaf, PathSlug } from '../types';

const VALID_PATH_SLUGS: PathSlug[] = [
  'chesed-gevurah',
  'chochmah-chesed',
  'binah-gevurah',
];

describe('Assessment Decision Tree', () => {
  describe('tree structure', () => {
    it('has a root node', () => {
      expect(assessmentTree[ROOT_NODE_ID]).toBeDefined();
    });

    it('root node is a question (not a leaf)', () => {
      const root = assessmentTree[ROOT_NODE_ID];
      expect(isLeaf(root)).toBe(false);
    });

    it('every option in every question node points to a valid node', () => {
      for (const [nodeId, node] of Object.entries(assessmentTree)) {
        if (!isLeaf(node)) {
          for (const option of (node as AssessmentNode).options) {
            expect(assessmentTree[option.nextNodeId]).toBeDefined();
          }
        }
      }
    });

    it('every leaf node maps to one of the 3 valid path slugs', () => {
      for (const node of Object.values(assessmentTree)) {
        if (isLeaf(node)) {
          const leaf = node as AssessmentLeaf;
          expect(VALID_PATH_SLUGS).toContain(leaf.pathSlug);
          expect(leaf.reflectiveMessage.length).toBeGreaterThan(20);
          expect(leaf.pathName.length).toBeGreaterThan(0);
        }
      }
    });

    it('no path exceeds 6 questions', () => {
      function maxDepth(nodeId: string, depth: number): number {
        const node = assessmentTree[nodeId];
        if (isLeaf(node)) return depth;
        const qNode = node as AssessmentNode;
        return Math.max(
          ...qNode.options.map((o) => maxDepth(o.nextNodeId, depth + 1)),
        );
      }
      const depth = maxDepth(ROOT_NODE_ID, 0);
      expect(depth).toBeLessThanOrEqual(6);
      expect(depth).toBeGreaterThanOrEqual(3); // at least ~3 questions
    });

    it('each question node has 2-3 options', () => {
      for (const node of Object.values(assessmentTree)) {
        if (!isLeaf(node)) {
          const qNode = node as AssessmentNode;
          expect(qNode.options.length).toBeGreaterThanOrEqual(2);
          expect(qNode.options.length).toBeLessThanOrEqual(3);
        }
      }
    });
  });

  describe('isLeaf', () => {
    it('returns true for leaf nodes', () => {
      const leaf: AssessmentLeaf = {
        id: 'test-leaf',
        pathSlug: 'chesed-gevurah',
        reflectiveMessage: 'Test message',
        pathName: 'Test Path',
      };
      expect(isLeaf(leaf)).toBe(true);
    });

    it('returns false for question nodes', () => {
      const question: AssessmentNode = {
        id: 'test-q',
        question: 'Test?',
        dimension: 'emotional',
        options: [{ id: 'a', text: 'A', nextNodeId: 'next' }],
      };
      expect(isLeaf(question)).toBe(false);
    });
  });

  describe('getNextNode', () => {
    it('returns the correct child node for a given answer', () => {
      const root = assessmentTree[ROOT_NODE_ID] as AssessmentNode;
      const firstOption = root.options[0];
      const nextNode = getNextNode(ROOT_NODE_ID, firstOption.id);
      expect(nextNode).toBe(assessmentTree[firstOption.nextNodeId]);
    });

    it('throws for invalid option id', () => {
      expect(() => getNextNode(ROOT_NODE_ID, 'nonexistent-option')).toThrow();
    });

    it('throws for leaf node id', () => {
      // Find a leaf node
      const leafEntry = Object.entries(assessmentTree).find(([, n]) =>
        isLeaf(n),
      );
      expect(leafEntry).toBeDefined();
      expect(() => getNextNode(leafEntry![0], 'any')).toThrow();
    });
  });

  describe('getResult', () => {
    it('returns null for non-leaf nodes', () => {
      const root = assessmentTree[ROOT_NODE_ID];
      expect(getResult(root)).toBeNull();
    });

    it('returns AssessmentResult for leaf nodes', () => {
      const leafNode = Object.values(assessmentTree).find((n) =>
        isLeaf(n),
      ) as AssessmentLeaf;
      expect(leafNode).toBeDefined();

      const result = getResult(leafNode);
      expect(result).not.toBeNull();
      expect(result!.pathSlug).toBe(leafNode.pathSlug);
      expect(result!.pathName).toBe(leafNode.pathName);
      expect(result!.reflectiveMessage).toBe(leafNode.reflectiveMessage);
      expect(result!.answers).toEqual({});
    });
  });

  describe('full traversals', () => {
    /**
     * Helper: traverse the tree by always picking the option at the given index
     * (0 = first, 1 = second, etc). Returns the final leaf's pathSlug.
     */
    function traverseByIndex(pickIndex: number): PathSlug {
      let currentId = ROOT_NODE_ID;
      let depth = 0;
      while (depth < 10) {
        const node = assessmentTree[currentId];
        if (isLeaf(node)) return (node as AssessmentLeaf).pathSlug;
        const qNode = node as AssessmentNode;
        const idx = Math.min(pickIndex, qNode.options.length - 1);
        currentId = qNode.options[idx].nextNodeId;
        depth++;
      }
      throw new Error('Traversal exceeded max depth');
    }

    it('full traversal through first options leads to a valid path', () => {
      const slug = traverseByIndex(0);
      expect(VALID_PATH_SLUGS).toContain(slug);
    });

    it('full traversal through second options leads to a valid path', () => {
      const slug = traverseByIndex(1);
      expect(VALID_PATH_SLUGS).toContain(slug);
    });

    it('full traversal through last options leads to a valid path', () => {
      const slug = traverseByIndex(2);
      expect(VALID_PATH_SLUGS).toContain(slug);
    });

    it('all three path slugs are reachable from the tree', () => {
      const reachable = new Set<PathSlug>();

      function walk(nodeId: string) {
        const node = assessmentTree[nodeId];
        if (isLeaf(node)) {
          reachable.add((node as AssessmentLeaf).pathSlug);
          return;
        }
        for (const option of (node as AssessmentNode).options) {
          walk(option.nextNodeId);
        }
      }

      walk(ROOT_NODE_ID);
      expect(reachable.size).toBe(3);
      for (const slug of VALID_PATH_SLUGS) {
        expect(reachable.has(slug)).toBe(true);
      }
    });
  });
});
