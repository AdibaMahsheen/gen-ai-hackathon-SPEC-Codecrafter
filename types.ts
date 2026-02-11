
export enum ProjectType {
  RESIDENTIAL = 'Residential',
  COMMERCIAL = 'Commercial',
  INDUSTRIAL = 'Industrial',
  INFRASTRUCTURE = 'Infrastructure'
}

export interface ProjectInputs {
  projectName: string;
  type: ProjectType;
  areaSize: number;
  budget: number;
  deadlineMonths: number;
  location?: string;
  notes?: string;
}

export interface MaterialRequirement {
  name: string;
  quantity: string;
  estimatedCost: number;
}

export interface TimelineMilestone {
  phase: string;
  durationWeeks: number;
  description: string;
}

export interface RiskFactor {
  title: string;
  severity: 'low' | 'medium' | 'high';
  mitigation: string;
}

export interface PlanningResult {
  projectName: string;
  estimatedTotalCost: number;
  confidenceScore: number;
  materials: MaterialRequirement[];
  timeline: TimelineMilestone[];
  risks: RiskFactor[];
  summary: string;
}
