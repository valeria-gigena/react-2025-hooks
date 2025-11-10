import confetti from "canvas-confetti";

export interface ScrambleWordsState {
    words: string[];
    currentWord: string;
    scrambledWord: string;
    guess: string;
    points: number;
    errorCounter: number;
    maxAllowErrors: number;
    skipCounter: number;
    maxSkips: number;
    isGameOver: boolean;
    totalWord: number;
}

export type ScrambleWordsAction =
    | { type: 'setGuess'; payload: { guess: string } }
    | { type: 'checkAnswer' }
    | { type: 'startGame', payload: ScrambleWordsState }
    | { type: 'skipWord' };

const GAME_WORDS = [
    'REACT',
    'JAVASCRIPT',
    'TYPESCRIPT',
    'HTML',
    'ANGULAR',
    'SOLID',
    'NODE',
    'VUEJS',
    'SVELTE',
    'EXPRESS',
    'MONGODB',
    'POSTGRES',
    'DOCKER',
    'KUBERNETES',
    'WEBPACK',
    'VITE',
    'TAILWIND',
];

const shuffleArray = (array: string[]) => {
    return array.sort(() => Math.random() - 0.5);
};

const scrambleWord = (word: string = '') => {
    return word
        .split('')
        .sort(() => Math.random() - 0.5)
        .join('');
};

export const getScrambleInitialState = (): ScrambleWordsState => ({
    words: shuffleArray(GAME_WORDS),
    currentWord: GAME_WORDS[0],
    scrambledWord: scrambleWord(GAME_WORDS[0]),
    guess: '',
    points: 0,
    errorCounter: 0,
    maxAllowErrors: 3,
    skipCounter: 0,
    maxSkips: 3,
    isGameOver: false,
    totalWord: GAME_WORDS.length,
});

export const scrambleWordsReducer = (state: ScrambleWordsState, action: ScrambleWordsAction): ScrambleWordsState => {
    switch (action.type) {
        case 'startGame':
            return  action.payload ;
        case 'setGuess':
            return { ...state, guess: action.payload.guess };
        case 'checkAnswer':
            if (state.guess === state.currentWord) {
                confetti();
                return {
                    ...state,
                    points: state.points + 1,
                    words: state.words.slice(1),
                    currentWord: state.words[0],
                    scrambledWord: scrambleWord(state.words[0]),
                    guess: '',
                };
            } else {
                return {
                    ...state,
                    guess: '',
                    errorCounter: state.errorCounter + 1,
                    isGameOver: state.errorCounter + 1 >= state.maxAllowErrors ? true : state.isGameOver,
                };
            }
        case 'skipWord':
            if (state.skipCounter < state.maxSkips) {
                return {
                    ...state,
                    skipCounter: state.skipCounter + 1,
                    words: state.words.slice(1),
                    currentWord: state.words[0],
                    scrambledWord: scrambleWord(state.words[0]),
                    guess: '',
                };
            } else {
                return state; // No changes if max skips reached
            }
        default:
            return state;
    }
};