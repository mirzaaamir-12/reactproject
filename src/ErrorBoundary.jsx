import { Component } from "react";

class ErrorBoundary extends React.Component {

    constructor(props) {
        super(props); //accesing property of base class
        this.stats = {hasError: false}; // initially it false
        //because not getting any error
    }

    componentDidCatch(error, info) // error -- actual error, info--error-detail 
    {
        this.setState({hasError: true}); // it call automatically when child component getting error
    }
    render() {
        if(this.state.hasError) // 
        {

        }
    }
}

