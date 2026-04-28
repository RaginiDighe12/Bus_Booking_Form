import {useState , useEffect} from "react";

function SimplePractice() {

    const [count , setCount] = useState(0);
    const items = ["Apple" , "Banana" ,"Mango"];
    const [name ,setName] = useState("");

    useEffect(() => {console.log("components loaded")},[])

    useEffect(()=> {
        console.log("Items are arrange in list format");
    },[items])
  return (
    <div>
      <p>Count:{count}</p>
      <button onClick={() => setCount(count+1)}>Increase</button>
      <button onClick={() => setCount(count-1)}>Decrease</button>
      <button onClick={() => setCount(count*2)}>Extra</button>
      <button onClick={() => setCount(0)}>Reset</button>

      <ul>
        {items.map((item) => (
            <li>{item}</li>
        ))}
      </ul>

      <input value={name} onChange={(e) => setName(e.target.value)}/>
      
    </div>

   
  );
}

export default SimplePractice;
