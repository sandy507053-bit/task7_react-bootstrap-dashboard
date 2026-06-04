import "bootstrap/dist/css/bootstrap.min.css";

import AddStudent from "./components/AddStudent";
import StudentTable from "./components/StudentTable";

function App() {

  return (

    <div className="container mt-5">

      <h1>
        Student Dashboard
      </h1>

      <div className="row mt-4">

        <div className="col-md-4">

          <div className="card bg-primary text-white p-3">

            <h2>120</h2>

            <p>Students</p>

          </div>

        </div>

        <div className="col-md-4">

          <div className="card bg-success text-white p-3">

            <h2>15</h2>

            <p>Teachers</p>

          </div>

        </div>

        <div className="col-md-4">

          <div className="card bg-danger text-white p-3">

            <h2>8</h2>

            <p>Departments</p>

          </div>

        </div>

      </div>

      <br />

      <AddStudent />

      <br />
      <br />

      <StudentTable />

    </div>

  );

}

export default App;
