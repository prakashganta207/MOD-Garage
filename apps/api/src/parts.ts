import { TransformSchema, type FittedPart } from '@modgarage/shared';
import type { Db } from './db.js';
import type { Prisma } from './generated/prisma/client.js';

const fitmentInclude = {
  part: { include: { brand: true, category: true, assets: { orderBy: { mountNode: 'asc' } } } },
} satisfies Prisma.FitmentInclude;

type FitmentRow = Prisma.FitmentGetPayload<{ include: typeof fitmentInclude }>;

function toFittedPart({ part, fitType, notes }: FitmentRow): FittedPart {
  return {
    ...part,
    assets: part.assets.map(({ transformJson, ...asset }) => ({
      ...asset,
      transform: TransformSchema.parse(transformJson),
    })),
    fitment: { fitType, notes },
  };
}

/** Parts that fit a variant, in category order and then by price. */
export async function findFittedParts(
  db: Db,
  variantId: string,
  where: Prisma.PartWhereInput = {},
): Promise<FittedPart[]> {
  const rows = await db.fitment.findMany({
    where: { variantId, part: where },
    include: fitmentInclude,
    orderBy: [
      { part: { category: { sortOrder: 'asc' } } },
      { part: { priceInr: 'asc' } },
      { partId: 'asc' },
    ],
  });
  return rows.map(toFittedPart);
}
