import { useState } from "react"
import axiosInstance from "../api/axiosInstance";
import { useNavigate } from "react-router-dom";

export default function CreateProposal(){
    const [clientEmail, setClientEmail] = useState("");
    const [title, setTitle] = useState("");
    const [price, setPrice] = useState("");
    const [description, setDescription] = useState("");
    const [timeline, setTimeline] = useState("");
    const [client, setClient] = useState(null);
    const [error, setError] = useState("")

    const navigate  = useNavigate();
    const handleEmail = (e)=>{
        setClientEmail(e.target.value);
        
    }
    const handleFindClient= async ()=>{
        try {
            setError("")
            const res = await axiosInstance.get("/users/find-client", {params: { email: clientEmail}})
            setClient(res.data.client);
        } catch (err) {
            setClient(null);
            setError(err.response?.data?.message|| "Something went wrong");
        }

    }
    const handleSubmit=async (e)=>{
        e.preventDefault();
        try {
            setError("")
            await axiosInstance.post("/proposals/create",{
                title,
                description, 
                price, 
                timeline, 
                clientId: client._id
            })
            navigate("/dashboard")
        } catch (err) {
            setError(err.response?.data?.message || "Something went wrong")
        }
    }


    return (<>
        <h1>Create Proposal</h1>
        <label htmlFor="clientEmail">Enter Client Email: </label>
        <input type="email" id="clientEmail" value={clientEmail} onChange={handleEmail} />

        <button type="button" onClick={handleFindClient}>FindClient</button>
        {client && <p>Send to: {client.username}</p>}
        {error && <p>{error}</p>}
        
        {client && (
                <form onSubmit={handleSubmit}>
                    <label htmlFor="title">Title: </label>
                    <input type="text" id="title" value={title}
                        onChange={(e) => setTitle(e.target.value)} />

                    <label htmlFor="description">Description: </label>
                    <input type="text" id="description" value={description}
                        onChange={(e) => setDescription(e.target.value)} />

                    <label htmlFor="price">Price: </label>
                    <input type="number" id="price" value={price}
                        onChange={(e) => setPrice(e.target.value)} />

                    <label htmlFor="timeline">Timeline: </label>
                    <input type="text" id="timeline" value={timeline}
                        onChange={(e) => setTimeline(e.target.value)} />

                    <button type="submit">Send proposal</button>
                </form>
        )}


    
    
    </>
    
)
}