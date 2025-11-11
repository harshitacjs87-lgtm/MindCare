import { useNavigate } from "react-router-dom";
import "./Dashboard.css";

function Dashboard(){
    const navigate = useNavigate();

const handleNext = () => {
    navigate("/affirmation");
}

return (
    <div className="dashboard-container">
        <h1>Welcome to your Dashboard😊</h1>
        <p>You have successfully logged in!</p>
        <form><button onClick={handleNext}>Next</button></form>

    </div>
    );
}

export default Dashboard;