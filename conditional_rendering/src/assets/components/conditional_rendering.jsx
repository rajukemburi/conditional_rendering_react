import { Component } from "react";




// 1.using if / else statements 


export class Flight extends Component {
    constructor() {
        super();
        this.state = { flightLanded: true }
    }
    flightFlying = () => {
        this.setState({ flightLanded: false })
    }


    flightLand = () => {
        this.setState({ flightLanded: true })
    }

    render() {
        if (this.state.flightLanded) {
            return <div>
                <h2>Flight is Landed....!!!</h2>
                <button onClick={this.flightFlying} style={{padding:"3px 6px",borderRadius:"8px"}}>Fly</button>
            </div>
        } else {
            return <div>
                <h2>Flight is flying...!!!</h2>
                <button onClick={this.flightLand} style={{padding:"3px 6px",borderRadius:"8px"}}>Land</button>
            </div>
        }
    }
}








// 2.using Ternary operation


export class Bus extends Component {
    constructor() {
        super();
        this.state = { BusStarted: true }
    }

    Bus_Start = () => {
        this.setState({ BusStarted: false })
    }

    Bus_Stop = () => {
        this.setState({ BusStarted: true })
    }
    render() {
        return (
            <div>
                {this.state.BusStarted ? <h2>Bus is Moving...!!!</h2> : <h2>Bus is Stopped...!!!</h2>}
                {this.state.BusStarted ? <button onClick={this.Bus_Start} style={{padding:"3px 6px",borderRadius:"8px"}}>stop</button> : <button onClick={this.Bus_Stop} style={{padding:"3px 6px",borderRadius:"8px"}}>Start</button>}
            </div>
        )
    }
}










// 3.using AND operator

export class Bike extends Component {
    constructor() {
        super();
        this.state = { BikeStarted: true }
    }
    Stop = () => {
        this.setState({ BikeStarted: false })
    }

    Start = () => {
        this.setState({ BikeStarted: true })
    }
    render() {
        return <div>
            {this.state.BikeStarted && <h2>Bike is started...!!!</h2>}
            {this.state.BikeStarted == false && <h2>Bike is stopped...!!!</h2>}
            <div style={{padding:"3px",display:"flex",gap:"10px"}}>
                <button onClick={this.Stop} style={{padding:"3px 6px",borderRadius:"8px"}}>Stop</button>
                <button onClick={this.Start} style={{padding:"3px 6px",borderRadius:"8px"}}>start</button>
            </div>

        </div>
    }
}
