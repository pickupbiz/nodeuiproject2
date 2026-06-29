import React, { useState, useEffect } from "react";
import axios from "axios";

export const Multiplication = () => {
    const [a, setA] = useState(0);
    const [b, setB] = useState(0);
    const [data, setData] = useState(0);

    const handleSubmit = async () => {
        const result = await axios.get(`http://localhost:5050/api/mul?a=${a}&b=${b}`);
        setData(result.data);
    }
    return (
        <div>
            Enter First Number : <input type="text" value={a} onChange={e => setA(e.target.value)} />
            <br />
            Enter Second Number : <input type="text" value={b} onChange={e => setB(e.target.value)} />
            <button onClick={handleSubmit}>Submit</button>
            <h1>{a} X {b} = {data}</h1>
        </div>
    )
}
