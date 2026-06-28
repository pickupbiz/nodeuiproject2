import React, { useState, useEffect } from "react";
import axios from "axios";

export const Common = () => {
    const [data, setData] = useState("Super work....");

    const getData = async () => {
        const res = await axios.get("http://localhost:5050/api/")
        setData(res.data);
    }

    useEffect(() => {
        getData();
    })
    return (
        <div>
            <h1>{data}</h1>
        </div>
    )
}