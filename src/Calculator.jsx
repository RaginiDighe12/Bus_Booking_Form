import {useState ,useEffect} from "react";
import ImageHealthy from "./assets/healthy.png";
import ImageSkinny from "./assets/thin.png";
import ImageFatty from "./assets/overweight.png";


function Calculator(){

    const [bmi, setBmi] =useState("");
    const [weight , setWeight]= useState("");
    const [height , setHeight] = useState("");
    const [bmiImage , setBmiImage] = useState("ImageHealthy");

    const calculateBMI = () =>{
        const  heightInMeter = height/100;
        const bmiValue = weight/(heightInMeter * heightInMeter);
        setBmi(bmiValue.toFixed(2));

    };

    useEffect(()=>{
        calculateBMI()
    },[weight,height]);

   useEffect(()=>{
    if (bmi<18.5){
        setBmiImage(ImageSkinny);
    }
    else if(bmi >=18.5 && bmi < 25){
        setBmiImage(ImageHealthy);
    }
    else{
        setBmiImage(ImageFatty);
    }
   },[bmiImage])

    return(

        <div>
            <h1>BMI calculator</h1>

            <input type="text" placeholder="Enter your height in Cm:" value={height} onChange={(e)=>{
                setHeight(e.target.value);
            }}/>
            <br/><br/>
            <input type="text" placeholder="Enter your weight in Kg:" value={weight} onChange={(e)=>{
                setWeight(e.target.value);
            }}/>

            <p>BMI={bmi}</p>
            <img src={bmiImage} height={"100px"}/>
        </div>
    );
}
export default Calculator;