import { useState } from 'react'
import './App.css'

function App() {
  const [message,setMessage] = useState("");
  const [inputtext,setInputtext] = useState("")

  const HF = async () => {
    const response = await fetch(
		"https://router.huggingface.co/v1/chat/completions",
		{
			headers: {
				Authorization: `Bearer ${import.meta.env.VITE_HF_TOKEN}`,
				"Content-Type": "application/json",
			},
			method: "POST",
			body: JSON.stringify({ 
    messages: [
        {
            role: "user",
            content: inputtext,
        },
    ],
    model: "meta-llama/Llama-3.2-1B-Instruct:novita",
}),
		}
	);
	const result = await response.json();
	  // console.log(result.choices[0].message.content);
    setMessage(result.choices[0].message.content);

  }

  return (
    <>
      <h1>How Can I Help You Today</h1>
      <input onChange={(e) => setInputtext(e.target.value)} type='text' placeholder='type your question here..'></input>
      <button onClick={HF}>Click Here</button>
      <h3>{message}</h3>

      
    </>
  )
}

export default App



// //example. of USESTATE

// // const money =120;
// const [money,setMoney]=useState(120);
// setMoney = 400
// console.log(money)
