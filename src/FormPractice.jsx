import {useState , useEffect} from "react";

function FormPractice() {

    const [name ,setName] = useState("");
    const [email , setEmail] = useState("");
    const [password , setPassword] = useState("");


   const handleSubmit = (e)=>{
    e.preventDefault();

    const formData = {
        name,
        email,
        password,
    };


    localStorage.setItem("form",JSON.stringify(formData));
    alert("Data Saved Successfully");
}

    useEffect(()=>{
        const storedValue = JSON.parse(localStorage.getItem("formData"));
        if (storedValue){
            setName(storedValue.name);
            setEmail(storedValue.email);
            setPassword(storedValue.password);
        }
    },[]);

  return (
    <div>
      <h1>Practice of form handling</h1>

      <p>Hello {name}</p>

      <form onSubmit={handleSubmit}>

      <input type="text" placeholder="Enter your name" value={name} onChange={(e)=>{
        setName(e.target.value);
      }}/>
      <br/> <br/> <br/>

      <input type="email" placeholder="Enter your Email:" value={email} onChange={(e)=>{
        setEmail(e.target.value);
      }}/>
        <br/> <br/> <br/>

      <input type="password" placeholder="Enter your password" value={password} onChange={(e)=>{
        setPassword(e.target.value);
      }}/>
       <br/> <br/> <br/>
       <button onClick="Submit">Submit</button>
       </form>

    </div>
  );
}

export default FormPractice;
