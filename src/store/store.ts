interface Action {
	type: string;
	[key: string]: any;
}

type Reducer<S> = (state: S | undefined, action: Action) => S;
type Listener = () => void;

export function createStore<S>(reducer: Reducer<S>) {
	let currentState: S = reducer(undefined, { type: "INIT" });
	const listeners: Listener[] = [];

	function getState(): S {
		return currentState;
	}
	function dispatch(action: Action) {
		const newState = reducer(currentState, action);
		currentState = newState;
		listeners.forEach((listener) => listener());
	}
	function subscribe(listener: Listener) {
		listeners.push(listener);
		return () => {
			const index = listeners.indexOf(listener);
			if (index !== -1) {
				listeners.splice(index, 1);
			}
		};
	}
	return {
		getState,
		dispatch,
		subscribe,
	};
}
