import { useState } from "react";
export default function Attendance() {
    let [state, setState] = useState(0);
    let [storage, setStorage] = useState([])
    function updateState() {

        setState(state + 1);

    }
    function updateStorage() {

        // storage.push(state);
        setStorage([...storage, state])
        // setStorage(storage);
        setState(0);


    }
    return (
        <div>
            <h1>
                {state}
            </h1>
            <div><button onClick={updateState}>Add</button>
                <button onClick={updateStorage}>Submit</button>
                <p>Previous Records:{storage.map((e) => {
                    return `${e} -`;
                })}</p>
            </div>
        </div>
    )
}