import './App.css'
import Block from './components/Block/Block'
import List from './components/List/List'
import { useState } from 'react'

function App() {
	let [currentCounter1, setCurrentCounter1] = useState(4)
	let [currentBorder, setCurrentborder] = useState('solid black 5px')
	let [defaultBorder] = useState('solid black 5px')
	let [currentColor, setCurrentColor] = useState('green')

	const increment = () => {
		let newCounter = currentCounter1 - currentCounter1 * 2
		setCurrentCounter1(newCounter)
	}
	const increment1 = () =>{
		if (currentBorder == defaultBorder){
			setCurrentborder('dashed black 5px')
		}
		else{
			setCurrentborder('solid black 5px')
		}
	}
	const incment2 = () =>{
		let newColor = prompt('введите цыет')
		setCurrentColor(newColor)
	}
		
	return (
		<div>
			<h1>Hello from React!</h1>
			<div className='blocks'>
				<Block
					backgroundColor={'red'}
					counter={currentCounter1}
					onClick={increment}
					border={defaultBorder}
				/>
				<Block 
					backgroundColor={'aqua'} 
					border={currentBorder}
					onClick={increment1}

				/>
				<Block 
					backgroundColor={currentColor}
					border={defaultBorder}
					onClick={incment2}
				/>
			</div>

			<List />
		</div>
	)
}

export default App
