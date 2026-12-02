import { useState, useEffect } from "react";
import axiosInstance from "../api/axiosInstance";

export default function ReceivedProposals() {
    const [proposals, setProposals] = useState([]);
    const [error, setError] = useState("");

    const fetchProposals = async () => {
        try {
            const res = await axiosInstance.get("/proposals/recievedProposals");
            setProposals(res.data.recievedProposals);
        } catch (err) {
            setError(err.response?.data?.message || "Something went wrong");
        }
    };

    useEffect(() => {
        fetchProposals();
    }, []);

    const handleRespond = async (id, status) => {
        try {
            setError("");
            await axiosInstance.patch(`/proposals/${id}/responds`, { status });
            fetchProposals();
        } catch (err) {
            setError(err.response?.data?.message || "Something went wrong");
        }
    };

    return (
        <>
            <h1>Received Proposals</h1>
            {error && <p>{error}</p>}
            {proposals.length === 0 && <p>No proposals yet</p>}

            {proposals.map((p) => (
                <div key={p._id}>
                    <h3>{p.title}</h3>
                    <p>From: {p.freelancerId.username}</p>
                    <p>Price: {p.price}</p>
                    <p>Timeline: {p.timeline}</p>
                    <p>Status: {p.status}</p>

                    {p.status === "PENDING" && (
                        <>
                            <button onClick={() => handleRespond(p._id, "ACCEPTED")}>Accept</button>
                            <button onClick={() => handleRespond(p._id, "REJECTED")}>Reject</button>
                        </>
                    )}
                </div>
            ))}
        </>
    );
}