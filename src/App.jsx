 import "./App.css";
 import {useState} from "react";
 
 function App(){

  const [name,setName] = useState("")
  const [gender , setGender] = useState("")
  const [language ,setLanguage] = useState([])
  const [city,setCity] = useState("")

  function handleCheckBoxChange(option){
    if(language.includes(option)){
      const newlanguage = language.filter(lang => lang !=="option");
      setLanguage(newlanguage);
    }else{
      setLanguage([...language,option]);
    }
  }

  return (

    <div>
      <h1>Form Handling</h1>
        <div>
      <input type="text" placeholder="Enter the name" onChange={(e)=>{
       setName(e.target.value);

      }}
      value={name}
      />
       <br/><br/>

      <button>Save</button>&nbsp;&nbsp;

      <button type="button" onClick={()=>{
        setName("");
      }}>Reset</button>

      <h1>Hello {name}</h1>
      
      <hr/>

      <h1>Radio button</h1>
      <p>Select Your Gender:</p>
    
      <input 
      type="radio" 
      name="gender"
      onClick={()=>{
        setGender("female");
      }}
      checked={gender === "female"}
      />
      Female<br/>

      <input 
      type="radio"
      name="gender"
       onClick={()=>{
        setGender("male");
      }}
      checked={gender === "male"}
      
      />Male<br/>


      <input 
      type="radio"
      name="gender"
       onClick={()=>{
       setGender("other")
        }
      }
      checked={gender !="female" && gender!= "male"}
       
      />Other


      <p>Selected Gender:{gender}</p>

      <hr/>
      <h1>Checkbox</h1>
      <p>Select Languages:</p>  

      <input type="checkbox" onClick={()=>{
        handleCheckBoxChange("English")
      }}/>English<br/>

      <input type="checkbox" onClick={()=>{
      handleCheckBoxChange("Hindi")
      }}/>Hindi<br/>


      <input type="checkbox" onClick={()=>{
       handleCheckBoxChange("Marathi")
      }}/>Marathi


      <p>{language}</p>

      <hr/>

      <h1>Select</h1>

      <p>Select City:</p>

      <select onChange={(e)=>{
        setCity(e.target.value);

      }}
      value={city}

      >
        <option value="">Select Language:</option>
        <option value="JS">Javascript</option>
        <option value="python">Python</option>
        <option value="C">C Programming</option>
      </select>

      <p>Selected City:{city}</p>
      </div>
    </div>
  );
}

export default App;