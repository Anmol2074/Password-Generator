import { useCallback, useState, useEffect, useRef } from 'react'




function App() {
  const [length, setLength] = useState(7)
  const [numberAllowed, setNumberAllowed] = useState(false)
  const [charAllowed, setCharAllowed] = useState(false)
  const [password, setPassword] = useState("")

//useRef Hook
const passwordRef = useRef(null)

  const passwordGenerator = useCallback(() => {
let pass = ""
let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"

if(numberAllowed) str += "0123456789"
if(charAllowed) str +="!@#$%^&*()_+-=[]{}|;:',.<>?/`~"

for (let i = 1; i <= length; i++) {
  let char = Math.floor(Math.random() * str.length +1)
  pass += str.charAt(char)
  
}

setPassword(pass)

  },[length, numberAllowed, charAllowed, setPassword])
  
const copyPasswordToClipboard = useCallback(() => {
  passwordRef.current?.select()
  window.navigator.clipboard.writeText(password)
}, [password])

useEffect(() => {passwordGenerator()}, [length,numberAllowed, charAllowed, passwordGenerator])

return (
  <div className="min-h-screen flex justify-center items-center 
bg-gradient-to-br from-black via-blue-950 to-black">

    <div className="w-full max-w-md shadow-md rounded-lg px-4 py-6 bg-gray-800">
      <h1 className="text-white text-center my-4 text-3xl">Password Generator</h1>

      <div className="flex shadow overflow-hidden mb-4 rounded-lg">
        <input
          type="text"
          value={password}
          className="outline-none w-full py-2 px-3"
          placeholder="password"
          readOnly
          ref={passwordRef}
        />
        <button 
          onClick={copyPasswordToClipboard} 
          className="outline-none bg-blue-900 text-white px-4 py-2 ml-2 
           hover:bg-blue-700 active:scale-95 transition-all duration-200 rounded-lg">
          Copy</button>

          <button
  onClick={passwordGenerator}
  className="outline-none bg-green-700 text-white px-4 py-2 ml-2
  hover:bg-green-600 active:scale-95 transition-all duration-200 rounded-lg">
  Refresh
</button>


      </div>
     <div className='flex text-sm gap-x-2 text-white'>

        <div className='flex items-center gap-x-1'>
          
          
          
          
          {/* <input type="range"
          min={6}
          max={100}
          value={length}
          className='cursor-pointer'
          onChange={(e) => {setLength(e.target.value)}} 
          /> */}
          
          <input
  type="range"
  min={6}
  max={100}
  value={length}
  className="cursor-pointer accent-blue-500 hover:accent-blue-400"
  onChange={(e) => setLength(e.target.value)}
/>

          
          
          
          <label>Length: {length} </label>
        </div>
        <div className='flex items-center gap-x-1'>
          {/* <input type="checkbox"
          defaultChecked={numberAllowed}
          id="numberInput"
          onChange={() => {
            setNumberAllowed((prev) => !prev);
          }} 
          /> */}

<input
  type="checkbox"
  defaultChecked={numberAllowed}
  id="numberInput"
  className="cursor-pointer accent-blue-500 hover:accent-blue-400"
  onChange={() => setNumberAllowed((prev) => !prev)}
/>


          <label>Numbers</label>

          {/* <input type="checkbox"
          defaultChecked={charAllowed}
          id="characterInput"
          onChange={() => {
            setCharAllowed((prev) => !prev);
          }} 
          /> */}

<input
  type="checkbox"
  defaultChecked={charAllowed}
  id="characterInput"
  className="cursor-pointer accent-blue-500 hover:accent-blue-400"
  onChange={() => setCharAllowed((prev) => !prev)}
/>





          <label>Characters</label>
        </div>
        
      </div>
    </div>
  </div>
);


}
export default App
