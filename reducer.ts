import type { ImmerReducer } from "use-immer";

export const initialState = {
  imageUri: '',
  isLoading: false,
  predictions: [],
};

export interface Prediction {
  className: string;
  probability: number;
};

interface StateProps {
  imageUri: string;
  isLoading: boolean;
  predictions: Prediction[];
}

type ActionTypes =
| { type: 'SET_LOADING', value: any}
| { type: 'CHANGE_IMAGE', value: any}
| { type: 'SET_RESULTS', value: any};

export const reducer: ImmerReducer<StateProps, ActionTypes> = (draft, action) => {
  switch (action.type) {
    case "CHANGE_IMAGE":
      draft.imageUri = action.value;
      break;
    case "SET_LOADING":
      draft.isLoading = action.value;
      break;
    case "SET_RESULTS":
      draft.predictions = action.value;
      break;
    default:
      break;
  }
};
