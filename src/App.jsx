import { useState } from 'react'
import './App.css'
import { usePassWord } from './components/password';
function App() {
  const [length,setLength]=useState(5);
  const [checkBoxData,setCheckBoxData]=useState([
    {title:"upperCase Letter", state:false},
    {title:"lowerCase Letter", state:true},
    {title:"numbers",state:false},
    {title:"Special character", state:false}
  ])
  const handleCheck=(index)=>{
    const updateCheckBox=[...checkBoxData];
    updateCheckBox[index].state=!updateCheckBox[index].state;
    setCheckBoxData(updateCheckBox);
  }
  const handleLength=(e)=>{
    setLength(e.target.value);
  }

  const [password,generatePassword,handleCopy]=usePassWord();
  return (
    <div className='container'>
      <header>
        <div>{password}</div>
        {(password!=="")&&<button onClick={handleCopy}>Copy</button> }
      </header>
      <div className='range'>
        <input type="range" value={length} name="length"
         max={25} min={5} onChange={handleLength} />
        <div>Length: {length}</div>
      </div>
      <div className='checkboxcontainer'>
        {checkBoxData.map((checkBox, index)=>{
          return (<div key={index}>
            <input type="checkbox" name={checkBox.title} checked={checkBox.state} onChange={()=>handleCheck(index)} />
            <label>{checkBox.title}</label>
          </div>)
        })}
      </div>
      <div>
        <button className='submit' onClick={()=>generatePassword(length,checkBoxData)}>Generate Password</button>
      </div>
    </div>
  )
}

export default App
