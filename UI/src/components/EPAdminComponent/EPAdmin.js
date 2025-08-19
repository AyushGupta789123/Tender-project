import './EPAdmin.css';
import { useState, useEffect } from 'react';
import axios from 'axios';
import { __userapiurl } from '../../Api_url';
import { useNavigate } from 'react-router-dom';

function EPAdmin() {
    const [name, setName] = useState();
    const [email, setEmail] = useState();
    const [mobile, setMobile] = useState();
    const [address, setAddress] = useState();
    const [city, setCity] = useState();
    const [gender, setGender] = useState();
    const [output, setOutput] = useState();

    useEffect(() => {
        const condition_obj = { "email": localStorage.getItem("email") };
        axios.get(__userapiurl + "fetch", {
            params: { condition_obj: condition_obj }
        }).then((response) => {
            const users = response.data[0];
            setName(users.name);
            setEmail(users.email);
            setMobile(users.mobile);
            setAddress(users.address);
            setCity(users.city);
            setGender(users.gender);
        }).catch((error) => {
            console.log(error);
            setOutput("An error occurred while fetching the data.");
        });
    }, []);

    const handleSubmit = () => {
        if (!name || !email || !mobile || !address || !city || !gender) {
            setOutput("Please fill all fields before submitting.");
            return;
        }

        const update_details = {
            "condition_obj": { "email": email },
            "content_obj": { "name": name, "mobile": mobile, "address": address, "city": city, "gender": gender }
        };

        axios.patch(__userapiurl + "update", update_details).then((response) => {
            setOutput("Profile edited successfully.");
            alert("Profile edited successfully.");
        }).catch((e) => {
            console.log(e);
            setOutput("An error occurred while updating the profile.");
        });
    };

    return (
        <>
            {/* content Start */}
            <div className="container-xxl py-5">
                <div className="container">
                    <div className="row g-5 align-items-center">
                        <div className="col-lg-12 wow fadeIn" data-wow-delay="0.5s">
                            <font color="blue">{output}</font>
                            <h1 className="mb-4">Edit Profile Here!!!</h1>
                            <form>
                                <div className="form-group">
                                    <label htmlFor="name">Name:</label>
                                    <input type="text" className="form-control" placeholder="Enter Name" value={name} onChange={e => setName(e.target.value)} />
                                </div>
                                <br />
                                <div className="form-group">
                                    <label htmlFor="email">Email address:</label>
                                    <input type="email" className="form-control" value={email} readOnly />
                                </div>
                                <br />
                                <div className="form-group">
                                    <label htmlFor="mobile">Mobile:</label>
                                    <input type="text" className="form-control" placeholder="Enter Mobile" value={mobile} onChange={e => setMobile(e.target.value)} />
                                </div>
                                <br />
                                <div className="form-group">
                                    <label htmlFor="address">Address:</label>
                                    <textarea rows="5" className="form-control" placeholder="Enter Address" value={address} onChange={e => setAddress(e.target.value)} ></textarea>
                                </div>
                                <br />
                                <div className="form-group">
                                    <label htmlFor="city">City:</label>
                                    <select className="form-control" value={city} onChange={e => setCity(e.target.value)} >
                                        <option>Select City</option>
                                        <option>Indore</option>
                                        <option>Bhopal</option>
                                        <option>Ujjain</option>
                                    </select>
                                </div>
                                <br />
                                <div className="form-group">
                                    <label htmlFor="gender">Gender:</label>
                                    &nbsp;&nbsp;
                                    Male <input type="radio" name="gender" value="male" onChange={e => setGender(e.target.value)} />
                                    &nbsp;&nbsp;
                                    Female <input type="radio" name="gender" value="female" onChange={e => setGender(e.target.value)} />
                                </div>
                                <br />
                                <button type="button" className="btn btn-success" style={{ backgroundColor: 'brown', color: 'white' }} onClick={handleSubmit}>Submit</button>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
            {/* content End */}
        </>
    );
}

export default EPAdmin;
