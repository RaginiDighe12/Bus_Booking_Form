import "./formHandling.css";
import {useState,useEffect} from "react";

function FormHandling() {

    const [name , setName] = useState("");
    const [source , setSource]= useState("");
    const [destination , setDestination ] = useState("");
    const [date ,setDate] = useState("");
    const [seat , setSeat] = useState("");

    useEffect(()=>{
        const storedValue=JSON.parse(localStorage.getItem("formData"));
        if(storedValue){
            setName(storedValue.name);
            setSource(storedValue.source);
            setDestination(storedValue.destination);
            setDate(storedValue.date);
            setSeat(storedValue.seat);
        }
    },[]);

    const handleSave= (e)=>{
        e.preventDefault();

    const formData = {
        name,
        source,
        destination,
        date,
        seat
    };

    localStorage.setItem("formData" ,JSON.stringify(formData));
    alert("Data Saved Successfully");
    };

  return (
    <div className="main-container">
      <h1>Form Handling</h1>

      <p>Hello {name}</p>

      <form onSubmit={handleSave}>

      <input type="text"  value={name} placeholder=" Enter your name" className="detailInput" onChange={(e)=>{
        setName(e.target.value);
      }}
      /><br/><br/><br/>

      <input type="text" value={source} placeholder="Enter your source" className="detailInput" onChange={(e)=>{
        setSource(e.target.value);
      }}/><br/><br/><br/>

      <input type="text" value={destination} placeholder="Enter your destination" className="detailInput" onChange={(e)=>{
        setDestination (e.target.value);
      }}/><br/><br/><br/>

      <input type="date" value={date} placeholder="Enter the date of travel" className="detailInput" onChange={(e)=>{
        setDate(e.target.value);
      }}/><br/><br/><br/>

      <input type="number" value={seat} placeholder="Enter the seats" className="detailInput" onChange={(e)=>{
        setSeat(e.target.value);
      }}/><br/><br/><br/>

      <button type="submit">Submit</button>
      </form>
    </div>
  );
}
export default FormHandling;
