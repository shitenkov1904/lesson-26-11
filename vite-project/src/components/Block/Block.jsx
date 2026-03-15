import './Block.css'

function Block({ backgroundColor, counter, onClick, border }) {
	return (
		<div
			style={{ 
				backgroundColor: backgroundColor,
				border: border 
			}}
			className='block'
			onClick={onClick}
		>
			{counter}
		</div>
	)
}

export default Block
