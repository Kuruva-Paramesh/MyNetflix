import Mov1 from "../../assets/images/mov1.jpg";
import Mov2 from "../../assets/images/mov2.jpg";
import Mov3 from "../../assets/images/mov3.jpg";
import Mov4 from "../../assets/images/mov4.jpg";
import Mov5 from "../../assets/images/mov5.jpg";
import Mov6 from "../../assets/images/mov6.jpg";
import Mov7 from "../../assets/images/mov7.jpg";
import Mov8 from "../../assets/images/mov8.jpg";
import Mov9 from "../../assets/images/mov9.jpg";
import Mov10 from "../../assets/images/mov10.jpg";
import "./movies.css";
import {useState} from "react";


function Movies() {
 const [count,setName]=useState(0);
     var x=[Mov1,Mov2,Mov3,Mov4,Mov5,Mov6,Mov7,Mov8,Mov9,Mov10]
     
     
  return (
     <><h1 className="head2">Trending Now</h1>
    <div className="card">
       
        <button className="btn" onClick={()=> {if(count>0) setName(count-5)}}>&lt;</button>
        
      <div className="card1">
           <img src={x[count]} alt="mov1-poster" />
      </div>
 <div className="card1">
           <img src={x[count+1]} alt="mov1-poster" />
      </div>      
 <div className="card1">
           <img src={x[count+2]} alt="mov1-poster" />
      </div>     
 <div className="card1">
           <img src={x[count+3]} alt="mov1-poster" />
      </div>      
 <div className="card1">
           <img src={x[count+4]} alt="mov1-poster" />
      </div>  
<button className="btn" onClick={()=>{ if(count<x.length-5) setName(count+5);}} > &gt;</button>    
    </div></>
  );
}

export default Movies;