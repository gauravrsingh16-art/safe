import { RiskAssessment, ZoneType } from '@/types';

export interface RiskInputContext {
  zoneType: ZoneType;
  zoneName?: string;
  hourOfDay?: number;
  hasActiveSOS?: boolean;
  recentAlertCount?: number;
}

/**
 * AI Tourist Risk Analysis Engine (Prototype & Production Wrapper)
 * Evaluates multi-factor risk scores (0-100) and provides dynamic explanatory insights.
 * Formatted to mirror TensorFlow / PyTorch risk prediction microservice output.
 */
export function calculateAIRiskAssessment(context: RiskInputContext): RiskAssessment {
  let score = 15; // Base safe score
  const factors: string[] = [];
  const hour = context.hourOfDay ?? new Date().getHours();

  // 1. Geo-fence zone severity factor
  if (context.zoneType === 'RED') {
    score += 65;
    factors.push(`Inside High-Risk Geo-Fence Zone: "${context.zoneName || 'Red Safety Zone'}" (+65)`);
  } else if (context.zoneType === 'WARNING') {
    score += 35;
    factors.push(`Approaching Caution Geo-Fence Zone: "${context.zoneName || 'Warning Area'}" (+35)`);
  } else {
    factors.push('Currently inside verified Safe Geo-Fence Area (-10)');
  }

  // 2. Time-of-day contextual factor (higher risk at night: 22:00 - 05:00)
  if (hour >= 22 || hour < 5) {
    score += 15;
    factors.push('Late Night Hours (22:00 - 05:00) Increased Exposure (+15)');
  }

  // 3. Active Emergency / Panic Signals
  if (context.hasActiveSOS) {
    score += 20;
    factors.push('Manual SOS Distress Signal Triggered (+20)');
  }

  // 4. Historical alert frequency
  if (context.recentAlertCount && context.recentAlertCount > 0) {
    const alertFactor = Math.min(context.recentAlertCount * 5, 15);
    score += alertFactor;
    factors.push(`Recent Zone Violations (${context.recentAlertCount} events) (+${alertFactor})`);
  }

  // Cap score between 0 and 100
  const finalScore = Math.max(0, Math.min(100, score));

  let level: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL' = 'LOW';
  let explanation = 'Tourist is in a verified low-risk environment with clear access to emergency services.';

  if (finalScore >= 75) {
    level = 'CRITICAL';
    explanation = `CRITICAL RISK DETECTED (${finalScore}/100): Tourist is inside high-threat zone "${context.zoneName || 'Red Zone'}". Immediate authority monitoring and evacuation advised.`;
  } else if (finalScore >= 50) {
    level = 'HIGH';
    explanation = `ELEVATED RISK LEVEL (${finalScore}/100): Heightened exposure due to zone proximity and environmental factors. Monitoring active.`;
  } else if (finalScore >= 30) {
    level = 'MEDIUM';
    explanation = `MODERATE RISK (${finalScore}/100): Approaching caution boundaries. Keep safety notifications active.`;
  }

  return {
    score: finalScore,
    level,
    factors,
    explanation,
    timestamp: new Date().toISOString(),
  };
}
