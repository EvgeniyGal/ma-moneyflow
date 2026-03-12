/**
 * Hook for unusual spending notification (task 4.5).
 * Backend stub: POST /notifications/unusual-spending or similar can be called
 * when client detects or receives an alert. This is a client-side trigger placeholder.
 */
import { useCallback } from 'react';

export function useUnusualSpendingAlert() {
  const checkAndNotify = useCallback(async () => {
    // TODO: call backend endpoint or compare local analytics to thresholds
    return null;
  }, []);
  return { checkAndNotify };
}
