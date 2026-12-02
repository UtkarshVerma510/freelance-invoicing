import { useState, useEffect } from "react";
import axiosInstance from "../api/axiosInstance";

export default function MyProposals() {
    const [proposals, setProposals] = useState([]);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchProposals = async () => {
            try {
                const res = await axiosInstance.get("/proposals/my-proposals");
                setProposals(res.data.proposals);
            } catch (err) {
                setError(err.response?.data?.message || "Something went wrong");
            }
        };
        fetchProposals();
    }, []);

    return (
        <>
            <h1>My Proposals</h1>
            {error && <p>{error}</p>}
            {proposals.length === 0 && <p>No proposals yet</p>}

            {proposals.map((p) => (
                <div key={p._id}>
                    <h3>{p.title}</h3>
                    <p>To: {p.clientId.username}</p>
                    <p>Price: {p.price}</p>
                    <p>Timeline: {p.timeline}</p>
                    <p>Status: {p.status}</p>
                </div>
            ))}
        </>
    );
}