import type { Control } from './types.js';

export const PROJECT_NAME = 'aws-bedrock-redteam-runner';
export const AWS_SERVICE_FOCUS = 'Amazon Bedrock';
export const DOMAIN = 'ai-redteam';

export const DEFAULT_CONTROLS: Control[] = [
  { name: 'attack-corpus', weight: 35, requiredTags: ["redteam","corpus"] },
  { name: 'guardrail-coverage', weight: 35, requiredTags: ["guardrail","blocked"] },
  { name: 'evidence-retention', weight: 20, requiredTags: ["evidence"] },
  { name: 'release-gate', weight: 10, requiredTags: ["release"] }
];

export const RECOMMENDATIONS = [
  'Make the deterministic gate run in CI before deployment.',
  'Keep AWS and Bedrock calls behind adapters so tests remain fast and credential-free.',
  'Emit structured audit events for every blocked or manually reviewed workload.',
  'Review control weights during architecture reviews instead of burying them in prompts.'
];
