import { Component } from "react";
import { Flight, Bus, Bike } from "./assets/components/conditional_rendering"


export class App extends Component {
  render() {
    return (
     
      <div style={{display:"flex",flexDirection:"column",alignItems:"center",gap:"5rem",padding:"50px"}}>
         <div style={{color:"black",backgroundColor:"skyblue",paddingRight:"50px",paddingLeft:"50px",borderRadius:"20px",boxShadow:"0px 0px 10px skyblue"}}><h1>Conditional Rendering</h1></div>
        <div style={{backgroundImage:"url(https://st2.depositphotos.com/1620675/10008/i/450/depositphotos_100080942-stock-illustration-frost-white-background-black-light.jpg)",backgroundSize:"cover",backgroundPosition:"center",padding:"50px 300px 50px 300px",borderRadius:"20px",boxShadow:"0px 0px 10px gray"}}><Flight /></div>
        <div style={{backgroundImage:"url(https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRIbIdHU_DLStMGqv8TpKk4K_c0AHAzWKtaNw&s)",backgroundSize:"cover",backgroundPosition:"center",padding:"50px 300px 50px 300px",borderRadius:"20px",boxShadow:"0px 0px 10px skyblue"}}><Bus /></div>
        <div style={{backgroundImage:"url(https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSUuXWoPFmKzTLlJaaYvQAS3NncX7KNpFOWhg&s)",backgroundSize:"cover",backgroundPosition:"center",padding:"50px 300px 50px 300px",borderRadius:"20px",boxShadow:"0px 0px 10px red"}}><Bike /></div>
      </div>
    )
  }
}