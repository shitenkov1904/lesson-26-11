import './li.css'

function List({ backgroundColor, counter, onClick, border, backgroundImg }) {
	return (
		<div
			style={{ 
				backgroundColor: backgroundColor,
				border: border, 
				backgroundImage: backgroundImg,
			}}
			className='li'
			onClick={onClick}
		>
			{counter}
		</div>
	)
}

export default List
