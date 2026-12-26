import type { Db } from '../../src/db.js';
import { generations, makes, models, variantGroups, variants } from './bikes.js';
import { installers } from './installers.js';
import { brands, categories, type SeedPart } from './parts.js';

const NO_OFFSET = { position: [0, 0, 0], rotation: [0, 0, 0], scale: [1, 1, 1] };

function fitmentRows(part: SeedPart) {
  return Object.entries(part.fits).flatMap(([group, fit]) => {
    const [fitType, notes] = typeof fit === 'string' ? [fit, null] : fit;
    return variantGroups[group as keyof typeof variantGroups].map((variantId) => ({
      partId: part.id,
      variantId,
      fitType,
      notes,
    }));
  });
}

/**
 * Loads the sample data. Safe to run again: ids are fixed, so rows are updated
 * in place, and saved builds and leads are left alone.
 */
export async function seedDatabase(db: Db): Promise<void> {
  await db.$transaction(
    async (tx) => {
      for (const row of makes) {
        await tx.make.upsert({ where: { id: row.id }, create: row, update: row });
      }
      for (const row of models) {
        await tx.model.upsert({ where: { id: row.id }, create: row, update: row });
      }
      for (const row of generations) {
        await tx.generation.upsert({ where: { id: row.id }, create: row, update: row });
      }
      for (const row of variants) {
        await tx.variant.upsert({ where: { id: row.id }, create: row, update: row });
      }
      for (const row of brands) {
        await tx.brand.upsert({ where: { id: row.id }, create: row, update: row });
      }
      for (const row of installers) {
        await tx.installer.upsert({ where: { id: row.id }, create: row, update: row });
      }

      for (const [sortOrder, category] of categories.entries()) {
        const { slug, name, mountNode } = category;
        const row = { id: slug, slug, name, mountNode, sortOrder };
        await tx.category.upsert({ where: { id: slug }, create: row, update: row });

        for (const part of category.parts) {
          const { fits, blurb, ...fields } = part;
          const partRow = {
            ...fields,
            categoryId: slug,
            sku: `SAMPLE-${part.id.toUpperCase()}`,
            description: `${blurb} Sample data, not a real product.`,
          };
          await tx.part.upsert({ where: { id: part.id }, create: partRow, update: partRow });
        }
      }

      const parts = categories.flatMap((category) => category.parts);
      const partId = { in: parts.map((part) => part.id) };

      await tx.fitment.deleteMany({ where: { partId } });
      await tx.fitment.createMany({ data: parts.flatMap(fitmentRows) });

      await tx.asset3D.deleteMany({ where: { partId } });
      await tx.asset3D.createMany({
        data: categories.flatMap(({ mountNode, assetNodes, parts }) => {
          const nodes = assetNodes ?? (mountNode ? [mountNode] : []);
          return parts.flatMap((part) =>
            nodes.map((node) => ({
              id: `${part.id}--${node}`,
              partId: part.id,
              mountNode: node,
              transformJson: NO_OFFSET,
            })),
          );
        }),
      });
    },
    { timeout: 60_000 },
  );
}
