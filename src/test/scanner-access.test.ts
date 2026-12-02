import { describe, expect, it } from 'vitest';
import { getScannerAccess } from '@/lib/scanner-access';

describe('scanner access', () => {
  it('lets visitors run the market scanner without an account', () => {
    expect(getScannerAccess(null).canRunScan).toBe(true);
  });

  it('keeps saved strategies, favorites, and price alerts account-only', () => {
    const access = getScannerAccess(null);

    expect(access.canSaveStrategies).toBe(false);
    expect(access.canUseFavorites).toBe(false);
    expect(access.canCreatePriceAlerts).toBe(false);
  });

  it('keeps scanner access and enables personal tools for signed-in users', () => {
    expect(getScannerAccess('user-123')).toEqual({
      canRunScan: true,
      canSaveStrategies: true,
      canUseFavorites: true,
      canCreatePriceAlerts: true,
    });
  });
});