import React, { useState, useEffect } from "react";
import axios from "axios";

export const Office = () => {
    const [data, setData] = useState("Office");

    const getData = async () => {
        const result = await axios.get("http://localhost:5050/api/office");
        setData(result.data)
    }

    useEffect(() => {
        getData();
    }, []);

    return (
        <div>
            <button>{data}</button>
        </div>
    )
}