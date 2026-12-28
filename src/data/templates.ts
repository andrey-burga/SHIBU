import type { TemplateDefinition } from '../types/shibui';
import { CATALOG_PART_A } from './catalogPartA';
import { CATALOG_PART_B } from './catalogPartB';

/**
 * SHIBUI v1.3.0 — Curated Organic Editorial Catalog (14 templates).
 * Exactly 2 templates per category (1 Free + 1 Pro), mixing 4:5 and 9:16 formats.
 */
export const SHIBUI_TEMPLATES: TemplateDefinition[] = [
  ...CATALOG_PART_A,
  ...CATALOG_PART_B,
];
