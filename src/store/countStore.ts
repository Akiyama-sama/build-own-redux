import { createStore } from "./store";
type stateType = number;
type CountAction = {
	type: string;
	payload?: number;
};

const countReducer = (state: stateType = 0, action: CountAction) => {
	switch (action.type) {
		case "INCREMENT":
			return state + (action.payload || 1);
		case "DECREMENT":
			return state - (action.payload || 1);
		default:
			return state;
	}
};

export const countStore = createStore(countReducer);
