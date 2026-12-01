import { vi, type Mock } from 'vitest';
import type { PrismaService } from '../../src/prisma/prisma.service.js';

type ModelMock = {
  findUnique: Mock;
  findFirst: Mock;
  findMany: Mock;
  create: Mock;
  update: Mock;
  updateMany: Mock;
};

type PrismaModelsMock = {
  user: ModelMock;
  refreshToken: ModelMock;
  pullRequestReview: ModelMock;
};

const createModelMock = (): ModelMock => ({
  findUnique: vi.fn(),
  findFirst: vi.fn(),
  findMany: vi.fn(),
  create: vi.fn(),
  update: vi.fn(),
  updateMany: vi.fn(),
});

/** Мок PrismaService для unit-тестів: кожен метод моделі — окремий vi.fn() */
export function createPrismaMock(): {
  mock: PrismaModelsMock;
  prisma: PrismaService;
} {
  const mock: PrismaModelsMock = {
    user: createModelMock(),
    refreshToken: createModelMock(),
    pullRequestReview: createModelMock(),
  };

  return {
    mock,
    prisma: mock as unknown as PrismaService,
  };
}

export type PrismaMock = PrismaModelsMock;
