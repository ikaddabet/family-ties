export type Relation =
  | 'parent'
  | 'child'
  | 'sibling'
  | 'grandparent'
  | 'aunt-uncle'
  | 'cousin'
  | 'other-family'
  | 'friend';

export const RELATIONS: { value: Relation; label: string }[] = [
  { value: 'parent', label: 'Parent' },
  { value: 'child', label: 'Child' },
  { value: 'sibling', label: 'Sibling' },
  { value: 'grandparent', label: 'Grandparent' },
  { value: 'aunt-uncle', label: 'Aunt / Uncle' },
  { value: 'cousin', label: 'Cousin' },
  { value: 'other-family', label: 'Other family' },
  { value: 'friend', label: 'Friend' },
];

export const RELATION_LABEL: Record<Relation, string> = RELATIONS.reduce(
  (acc, r) => ({ ...acc, [r.value]: r.label }),
  {} as Record<Relation, string>,
);

// Higher = more urgent to maintain. Aligns with the Islamic priority of
// closest kin first (parents, then siblings/children, then extended).
export const RELATION_WEIGHT: Record<Relation, number> = {
  parent: 1.0,
  child: 0.95,
  sibling: 0.9,
  grandparent: 0.85,
  'aunt-uncle': 0.7,
  cousin: 0.55,
  'other-family': 0.4,
  friend: 0.3,
};

export type Contact = {
  id: number;
  name: string;
  phone: string;
  relation: Relation;
  notes: string | null;
  lastCalledAt: number | null;
  createdAt: number;
};

export type ContactInput = {
  name: string;
  phone: string;
  relation: Relation;
  notes?: string | null;
};
