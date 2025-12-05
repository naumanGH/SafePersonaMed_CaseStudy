export interface DrugLists {
  gt: string[];
  pred: string[];
  correct: string[];
  missed: string[];
  extra: string[];
}

export interface Metrics {
  jaccard: number;
  complexity: number;
}

export interface SafetyInteraction {
  drug_1: string;
  drug_2: string;
  severity: string;
}

export interface Pillars {
  vulnerability: number;
  guidance_top: string[];
  guidance_score: number;
}

export interface PatientCase {
  id: number;
  status: string;
  metrics: Metrics;
  lists: DrugLists;
  safety: SafetyInteraction[];
  pillars: Pillars;
}