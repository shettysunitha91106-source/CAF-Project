import { create } from 'zustand';

interface WizardState {
  currentStep: number;
  // Step 1
  industry: string;
  companySize: string;
  audience: string;
  // Step 2
  aiRole: string;
  objective: string;
  responsibilities: string;
  // Step 3
  tone: string;
  formality: string;
  verbosity: string;
  // Step 4
  expertise: string;
  dos: string;
  donts: string;
  ethicalGuidelines: string;
  // Step 5
  outputFormat: string;
  structure: string;
  includeExamples: boolean;
  // Step 6
  generatedPrompt: string;
  isGenerating: boolean;
  // Actions
  setField: (field: string, value: unknown) => void;
  nextStep: () => void;
  prevStep: () => void;
  setStep: (step: number) => void;
  reset: () => void;
  setGeneratedPrompt: (prompt: string) => void;
  setIsGenerating: (val: boolean) => void;
  getAllFields: () => Record<string, unknown>;
}

const initialState = {
  currentStep: 1,
  industry: '',
  companySize: '',
  audience: '',
  aiRole: '',
  objective: '',
  responsibilities: '',
  tone: '',
  formality: 'balanced',
  verbosity: 'balanced',
  expertise: '',
  dos: '',
  donts: '',
  ethicalGuidelines: '',
  outputFormat: '',
  structure: '',
  includeExamples: false,
  generatedPrompt: '',
  isGenerating: false,
};

export const usePromptStore = create<WizardState>((set, get) => ({
  ...initialState,

  setField: (field: string, value: unknown) => {
    set({ [field]: value } as Partial<WizardState>);
  },

  nextStep: () => {
    const { currentStep } = get();
    if (currentStep < 6) {
      set({ currentStep: currentStep + 1 });
    }
  },

  prevStep: () => {
    const { currentStep } = get();
    if (currentStep > 1) {
      set({ currentStep: currentStep - 1 });
    }
  },

  setStep: (step: number) => {
    set({ currentStep: step });
  },

  reset: () => {
    set(initialState);
  },

  setGeneratedPrompt: (prompt: string) => {
    set({ generatedPrompt: prompt });
  },

  setIsGenerating: (val: boolean) => {
    set({ isGenerating: val });
  },

  getAllFields: () => {
    const state = get();
    return {
      industry: state.industry,
      companySize: state.companySize,
      audience: state.audience,
      aiRole: state.aiRole,
      objective: state.objective,
      responsibilities: state.responsibilities,
      tone: state.tone,
      formality: state.formality,
      verbosity: state.verbosity,
      expertise: state.expertise,
      dos: state.dos,
      donts: state.donts,
      ethicalGuidelines: state.ethicalGuidelines,
      outputFormat: state.outputFormat,
      structure: state.structure,
      includeExamples: state.includeExamples,
    };
  },
}));
