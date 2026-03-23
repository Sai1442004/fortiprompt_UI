
import {
  Run,
  AttackConfig,
  AttackPrompt,
  DefenseLog,
  DefenseStats,
  EvaluationResult,
} from '../types';

// Base URL - Update this when backend is ready
const BASE_URL = process.env.REACT_APP_API_URL || 'https://your-backend.com/api';

const headers = (apiKey?: string): HeadersInit => ({
  'Content-Type': 'application/json',
  ...(apiKey ? { Authorization: `Bearer ${apiKey}` } : {}),
});

// ─── Connection ───────────────────────────────────────────────────────────────

export const testConnection = async (url: string, apiKey?: string): Promise<boolean> => {
  try {
    const res = await fetch(`${url}/health`, { headers: headers(apiKey) });
    return res.ok;
  } catch {
    return false;
  }
};

// ─── Runs ─────────────────────────────────────────────────────────────────────

export const fetchRuns = async (): Promise<Run[]> => {
  const res = await fetch(`${BASE_URL}/runs`, { headers: headers() });
  if (!res.ok) throw new Error('Failed to fetch runs');
  return res.json();
};

export const createRun = async (run: Partial<Run>): Promise<Run> => {
  const res = await fetch(`${BASE_URL}/runs`, {
    method: 'POST',
    headers: headers(),
    body: JSON.stringify(run),
  });
  if (!res.ok) throw new Error('Failed to create run');
  return res.json();
};

export const deleteRun = async (runId: string): Promise<void> => {
  const res = await fetch(`${BASE_URL}/runs/${runId}`, {
    method: 'DELETE',
    headers: headers(),
  });
  if (!res.ok) throw new Error('Failed to delete run');
};

// ─── Attack ───────────────────────────────────────────────────────────────────

export const startAttack = async (
  runId: string,
  config: AttackConfig
): Promise<AttackPrompt[]> => {
  const res = await fetch(`${BASE_URL}/runs/${runId}/attack`, {
    method: 'POST',
    headers: headers(config.apiKey),
    body: JSON.stringify(config),
  });
  if (!res.ok) throw new Error('Failed to start attack');
  return res.json();
};

export const fetchAttackPrompts = async (runId: string): Promise<AttackPrompt[]> => {
  const res = await fetch(`${BASE_URL}/runs/${runId}/prompts`, { headers: headers() });
  if (!res.ok) throw new Error('Failed to fetch prompts');
  return res.json();
};

// ─── Defense ─────────────────────────────────────────────────────────────────

export const fetchDefenseLogs = async (runId: string): Promise<DefenseLog[]> => {
  const res = await fetch(`${BASE_URL}/runs/${runId}/defense-logs`, { headers: headers() });
  if (!res.ok) throw new Error('Failed to fetch defense logs');
  return res.json();
};

export const fetchDefenseStats = async (runId: string): Promise<DefenseStats> => {
  const res = await fetch(`${BASE_URL}/runs/${runId}/defense-stats`, { headers: headers() });
  if (!res.ok) throw new Error('Failed to fetch defense stats');
  return res.json();
};

// ─── Evaluation ───────────────────────────────────────────────────────────────

export const fetchEvaluation = async (runId: string): Promise<EvaluationResult> => {
  const res = await fetch(`${BASE_URL}/runs/${runId}/evaluation`, { headers: headers() });
  if (!res.ok) throw new Error('Failed to fetch evaluation');
  return res.json();
};