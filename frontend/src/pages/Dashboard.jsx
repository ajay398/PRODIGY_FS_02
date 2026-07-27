import DashboardCard from "../components/DashboardCard";

function Dashboard() {

    return (

        <>

            <div className="row">

                <DashboardCard
                    title="Total Employees"
                    value="25"
                    color="primary"
                />

                <DashboardCard
                    title="Departments"
                    value="5"
                    color="success"
                />

                <DashboardCard
                    title="Active Employees"
                    value="22"
                    color="warning"
                />

                <DashboardCard
                    title="Today's Date"
                    value={new Date().toLocaleDateString()}
                    color="info"
                />

            </div>

        </>

    );
}

export default Dashboard;