import React, { useState, useEffect } from "react";
import axios from "axios";

export const Market = () => {
    const [data, setData] = useState("Market")

    const getData = async () => {
        const result = await axios.get("http://localhost:5050/api/market");
        setData(result.data)
    }

    useEffect(() => {
        getData();
    }, [])

    return (
        <div>
            <h1>{data}</h1>
        </div>
    )
}

