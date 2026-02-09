
export enum MigrationStepStatus {
  NOT_STARTED = 'NOT_STARTED',
  IN_PROGRESS = 'IN_PROGRESS',
  COMPLETED = 'COMPLETED'
}

export interface MigrationStep {
  id: string;
  title: string;
  description: string;
  category: 'Data Prep' | 'Modeling' | 'Visualization' | 'Governance';
  status: MigrationStepStatus;
}

export interface AnalysisResult {
  complexity: 'Low' | 'Medium' | 'High';
  recommendations: string[];
  suggestedSchema: {
    factTables: string[];
    dimensionTables: string[];
  };
  powerQuerySteps: string[];
}

export interface FormulaConversion {
  excel: string;
  dax: string;
  explanation: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}
