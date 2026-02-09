
export type Category = 'Data Structures' | 'Algorithms';

export interface DryRunStep {
  array: number[];
  highlights: number[];
  swappedIndices: number[];
  description: string;
  lineNumber: number;
}

export interface Complexity {
  time: string;
  space: string;
}

export interface Algorithm {
  id: string;
  name: string;
  category: Category;
  problem: string;
  explanation: string;
  pythonCode: string;
  complexity: Complexity;
  videoUrl?: string;
  generateSteps: (input: number[]) => DryRunStep[];
}

export interface AppState {
  selectedAlgorithmId: string;
  currentTab: 'explanation' | 'code' | 'dry-run' | 'complexity';
}
