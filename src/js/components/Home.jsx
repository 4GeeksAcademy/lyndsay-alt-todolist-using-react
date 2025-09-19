import React, { useState } from "react";



const Home = () => {
	const [inputValue, setInputValue] = useState("");
	const [toDoList, setToDoList] = useState([]);

	const addTask = (e) => {
		e.preventDefault();
		const value = inputValue.trim();
		if (!value) return;
		setToDoList((prev) => [...prev, value]);
		setInputValue("");
	};

	const removeTask = (index) => {
		setToDoList((prev) => prev.filter((_, i) => i !== index));
	};

	return (
		<div className="container">
			<h1>My To-Do List</h1>

			<form onSubmit={addTask}>
				<input
					type="text"
					placeholder="Add a new task..."
					value={inputValue}
					onChange={(e) => setInputValue(e.target.value)}
				/>
			</form>

			<ul>
				{toDoList.map((item, index) => (
					<li key={index}>
						{item} <i className="fa-solid fa-trash-can" onClick={() => removeTask(index)}></i>
					</li>
				))}
			</ul>

			<div>{toDoList.length} Tasks</div>
		</div>
	);
};

export default Home;