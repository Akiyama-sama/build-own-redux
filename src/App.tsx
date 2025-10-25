import { useEffect, useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import { countStore } from "./store/countStore";

function App() {
	const { getState, dispatch, subscribe } = countStore;

	const [count, setCount] = useState(getState());

	useEffect(() => {
		const unsubscribe = subscribe(() => {
			setCount(getState());
			console.log("订阅了这个组件");
		});
		return () => unsubscribe();
	}, []);
	return (
		<>
			<div>
				<a href="https://vite.dev" target="_blank">
					<img src={viteLogo} className="logo" alt="Vite logo" />
				</a>
				<a href="https://react.dev" target="_blank">
					<img
						src={reactLogo}
						className="logo react"
						alt="React logo"
					/>
				</a>
			</div>
			<h1>Vite + React</h1>
			<div className="card">
				<button onClick={() => dispatch({ type: "INCREMENT" })}>
					count is {count}
				</button>
				<p>
					Edit <code>src/App.tsx</code> and save to test HMR
				</p>
			</div>
			<p className="read-the-docs">
				Click on the Vite and React logos to learn more
			</p>
		</>
	);
}

export default App;
