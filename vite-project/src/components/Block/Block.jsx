import './Block.css'

function Block({ backgroundColor, counter, onClick, border, backgroundImg }) {
	return (
		<div
			style={{ 
				backgroundColor: backgroundColor,
				border: border, 
				backgroundImage: backgroundImg,
			}}
			className='block'
			onClick={onClick}
		>
			{counter}
		</div>
	)
}

export default Block
