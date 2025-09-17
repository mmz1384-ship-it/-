
export enum Difficulty {
  Easy = 'آسان',
  Medium = 'متوسط',
  Hard = 'سخت',
}

export interface Question {
  id: number;
  question: string;
  options: string[];
  correctAnswer: string;
  difficulty: Difficulty;
}

export enum GameState {
  Welcome,
  Playing,
  Finished,
}
