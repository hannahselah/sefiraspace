/** Path slugs corresponding to the 3 sefirotic paths in the database. */
export type PathSlug = 'chesed-gevurah' | 'chochmah-chesed' | 'binah-gevurah';

/** A single answer option within a question node. */
export interface AssessmentOption {
  id: string;
  text: string;
  nextNodeId: string;
}

/** A question node in the decision tree. */
export interface AssessmentNode {
  id: string;
  question: string;
  dimension: 'emotional' | 'intellectual' | 'physical' | 'integrative';
  options: AssessmentOption[];
}

/** A leaf (result) node in the decision tree. */
export interface AssessmentLeaf {
  id: string;
  pathSlug: PathSlug;
  reflectiveMessage: string;
  pathName: string;
}

/** Union of all tree node types. */
export type AssessmentTreeNode = AssessmentNode | AssessmentLeaf;

/** The result returned after completing the assessment. */
export interface AssessmentResult {
  pathSlug: PathSlug;
  pathName: string;
  reflectiveMessage: string;
  answers: Record<string, string>;
}
