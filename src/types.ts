export interface StyleOption {
  id: string;
  name: string;
  description: string;
  icon: string;
  emoji: string;
}

export interface ColorOption {
  id: string;
  name: string;
  description: string;
  bgColor: string;
  borderColor: string;
}

export interface BackgroundOption {
  id: string;
  name: string;
  description: string;
  bgColor: string;
}

export interface AppState {
  selectedStyle: string;
  selectedColor: string;
  selectedBackground: string;
  customDetails: string;
  generatedPrompt: string | null;
}
