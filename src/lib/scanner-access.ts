export interface ScannerAccess {
  canRunScan: true;
  canSaveStrategies: boolean;
  canUseFavorites: boolean;
  canCreatePriceAlerts: boolean;
}

export function getScannerAccess(userId?: string | null): ScannerAccess {
  const hasAccount = Boolean(userId);

  return {
    canRunScan: true,
    canSaveStrategies: hasAccount,
    canUseFavorites: hasAccount,
    canCreatePriceAlerts: hasAccount,
  };
}