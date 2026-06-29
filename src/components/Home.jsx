import React, { useState, useEffect } from "react";
import axios from "axios";

export const Home = () => {
    const [data, setData] = useState("My Home Jwells");

    const getData = async () => {
        const result = await axios.get("http://localhost:5050/api/home");
        setData(result.data);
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