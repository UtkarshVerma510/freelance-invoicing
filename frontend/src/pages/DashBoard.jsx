import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext"
import axiosInstance from "../api/axiosInstance";

export default function DashBoard(){
    const { user,setUser, loading } = useAuth();
    const navigate  = useNavigate();

    const handleLogout = async () =>{
        try {
            await axiosInstance.post("/users/logout");
            setUser(null);
            navigate("/login");
        } catch (error) {
            console.log(error.response.data);
        }
    }




    if(loading) return <p>Loading...</p>


    return (<>
        <p>{user.username}, Welcome to DashBoard! </p>
        <button onClick={handleLogout}>Logout</button>
        {user.role==="freelancer" &&(
            <>
                <Link to="/proposals/new">Create Proposal</Link>
                <Link to="/proposals/sent">My Proposal</Link>
            </>
        )}
        {user.role === "client" && <Link to="/proposals/received">Received proposals</Link>}
        </>
    )
}