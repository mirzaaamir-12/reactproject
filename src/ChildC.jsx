import { useContext } from "react";
import { data, data2 } from "./App";

export default function ChildC() {

    const name = useContext(data);
    const address = useContext(data2);
    return (
        <div className="App">
            <h2>This is C component</h2>
            <p>Name: {name}</p>
            <p>Address: {address}</p>
        </div>
    );
};