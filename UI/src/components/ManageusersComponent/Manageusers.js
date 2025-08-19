import './Manageusers.css';
import { useState, useEffect } from 'react';
import axios from 'axios';
import { __userapiurl } from '../../Api_url';
import { useNavigate } from 'react-router-dom';

function Manageusers() {
  const navigate = useNavigate();
  const [userDetails, setUserDetails] = useState([]);

  useEffect(() => {
    const condition_obj = { "role": "user" };
    axios.get(__userapiurl + "fetch", {
      params: { condition_obj: condition_obj }
    }).then((response) => {
      setUserDetails(response.data);
    }).catch((error) => {
      console.log(error);
    });
  }, );

  const changestatususer = (_id, s) => {
    let update_details;
    if (s === "verify") {
      update_details = { "condition_obj": { "_id": _id }, "content_obj": { "status": 1 } };
      axios.patch(__userapiurl + "update", update_details).then((response) => {
        alert("User verified successfully....");
        navigate("/manageusers");
      });
    } else if (s === "block") {
      update_details = { "condition_obj": { "_id": _id }, "content_obj": { "status": 0 } };
      axios.patch(__userapiurl + "update", update_details).then((response) => {
        alert("User blocked successfully....");
        navigate("/manageusers");
      });
    } else {
      const delete_details = { "data": { "_id": _id } };
      axios.delete(__userapiurl + "delete", delete_details).then((response) => {
        alert("User deleted successfully....");
        navigate("/manageusers");
      });
    }
  };

  return (
    <>
      {/* content Start */}
      <div className="container-xxl py-5">
        <div className="container">
          <div className="row g-5 align-items-center">
            <div className="col-lg-12 wow fadeIn" data-wow-delay="0.5s">
              <h1 className="mb-4">View & Manage Users</h1>

              <table className="table table-bordered" cellPadding={10}>
                <thead>
                  <tr>
                    <th>RegID</th>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Mobile</th>
                    <th>Address</th>
                    <th>City</th>
                    <th>Gender</th>
                    <th>Info</th>
                    <th>Status</th>
                    <th>Action</th>
                  </tr>
                </thead>

                <tbody>
                  {userDetails.map((row) => (
                    <tr key={row._id}>
                      <td>{row._id}</td>
                      <td>{row.name}</td>
                      <td>{row.email}</td>
                      <td>{row.mobile}</td>
                      <td>{row.address}</td>
                      <td>{row.city}</td>
                      <td>{row.gender}</td>
                      <td>{row.info}</td>
                      <td>{row.status === 1 ? <span className="text-success">Verified</span> : <span className="text-warning">Blocked</span>}</td>
                      <td>
                        {/* Change Status Button */}
                        {row.status === 1 ? (
                          <button 
                            onClick={() => changestatususer(row._id, 'block')} 
                            className="btn btn-warning btn-sm">
                            Change Status
                          </button>
                        ) : (
                          <button 
                            onClick={() => changestatususer(row._id, 'verify')} 
                            className="btn btn-success btn-sm">
                            Change Status
                          </button>
                        )}
                        <br />
                        {/* Delete Button */}
                        <button 
                          onClick={() => changestatususer(row._id, 'delete')} 
                          className="btn btn-danger btn-sm mt-2">
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>

            </div>
          </div>
        </div>
      </div>
      {/* content End */}
    </>
  );
}

export default Manageusers;
