import "./App.css";
import Block from "./components/Block/Block";
import List from "./components/List/li";
import { useState } from "react";

function App() {
  let [currentCounter1, setCurrentCounter1] = useState(67);
  let [currentCounter2, setCurrentCounter2] = useState(76);
  let [currentBorder] = useState("solid black 5px");
  let [defaultBorder] = useState("solid black 5px");
  let [currentColor] = useState("green");
  let [currentUrl, setCurrentUrl] = useState('url(https://avatars.mds.yandex.net/i?id=c052950c47b3ccf41640c3f0a1b4a14c95ceaa90-5693613-images-thumbs&n=13)')
 
	function increment(){
		setCurrentUrl(`url(${prompt('url')})`)
	}
	function increment1(){
		currentCounter1 !== '' ? setCurrentCounter1('') : setCurrentCounter1(67)
	}
		function increment2(){
		currentCounter2 !== '' ? setCurrentCounter2('') : setCurrentCounter2(76)
	}
  return (
    <div className="main">
		<div className="list">
			<List
			border={defaultBorder}
			backgroundColor={'lightcoral'}
			counter={'какой-то текст 1'}
			/>
			<List
			 border={defaultBorder}
			 backgroundColor={currentColor}
			 counter={'какой-то текст 2'}
			/>
						<List
			 border={defaultBorder}
			 backgroundColor={'white'}
			 counter={'какой-то текст 3'}
			/>
		</div>
      <div className="blocks">
        <div className="b1">
          <Block
            backgroundColor={"red"}
            counter={currentCounter1}
            border={defaultBorder}
			onClick={increment1}
          />
        </div>
        <div className="b2">
          <Block
            backgroundImg={currentUrl}
            border={currentBorder}
			onClick={increment}
          />
        </div>
        <div className="b3">
          <Block 
		  backgroundColor={currentColor} 
		  border={defaultBorder} 
		  counter={currentCounter2}
		  onClick={increment2}
		  />
        </div>
      </div>
    </div>
  );
}

export default App;
