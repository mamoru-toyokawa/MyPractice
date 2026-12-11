import { useState } from "react";

function December72026() {
    const [status, setStatus] = useState("idle");
    const [item, setItem] = useState([]);
    const [err, setErr] = useState(null);

    async function fetchData() {
        setStatus("loading");
        setErr(null);

        try {
            const response = await fetch("http://localhost:3000/api/items"); // This represents the HTTP response, containing status, headers and body //
            
            if(!response.ok){
                throw new Error("HTTP request failed");
            }

            const data = await response.json();

            setStatus("success");
            setItem(data.items);
            console.log(data);
        } 
        catch(error) {
            setStatus("error");
            setErr(error.message);
            console.log("Error", error);
        }
    }

    async function errCase() {
        const response = await fetch("http://localhost:3000/api/http-error");

        if(!response.ok){
            setStatus("error");
            console.log("The error is correctly detected");
            return;
        }

        console.log("Something went unintentionally");
        return;
    }

    return (
        <>
        <button
            onClick={fetchData}
        >BtnA</button>

        <button
            onClick={errCase}
        >BtnB</button>        
        <p>
            {status === "idle" ? "Ready-to-send-a-request" :
            status === "loading"? "Communication is in process" :
            status === "success" ? "The data is fetched" :
            status === "error" ? "An error occured" : ""}
        </p>
        </>
    )
}

export default December72026;