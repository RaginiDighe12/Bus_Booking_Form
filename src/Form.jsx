import {useState ,useEffect } from "react";



function Form(){
    const [name,setName] = useState("");
  


    useEffect(()=>{
        const storedName=localStorage.getItem("name");
        if(storedName){
        setName(storedName);
        }
    },[]);


    useEffect(()=>{
        if (name.trim()){
            localStorage.setItem("name",name);
        }
    },[name]);

    return (
        <div>
           <h1>Form Handling</h1>

           <h2>Hello {name}</h2>

           <input type="text" value={name} onChange={(e)=>{
            setName(e.target.value);

           
       
           }}/>
        </div>
    );
}

export default Form;