import './Register.css';
import { useState } from 'react';
import { __userapiurl } from '../../Api_url';
import axios from 'axios';

function Register() {
    const [name, setName] = useState();
    const [email, setEmail] = useState();
    const [password, setPassword] = useState();
    const [mobile, setMobile] = useState();
    const [address, setAddress] = useState();
    const [city, setCity] = useState();
    const [gender, setGender] = useState();
    const [output, setOutput] = useState();
    const [errors, setErrors] = useState({
        name: '',
        email: '',
        password: '',
        mobile: '',
        address: '',
        city: '',
        gender: ''
    });

    const handleSubmit = () => {
        // Reset errors before validation
        setErrors({
            name: '',
            email: '',
            password: '',
            mobile: '',
            address: '',
            city: '',
            gender: ''
        });

        let formValid = true;

        // Validation checks
        if (!name) {
            setErrors((prevErrors) => ({ ...prevErrors, name: 'Name is required' }));
            formValid = false;
        }
        if (!email) {
            setErrors((prevErrors) => ({ ...prevErrors, email: 'Email is required' }));
            formValid = false;
        }
        if (!password) {
            setErrors((prevErrors) => ({ ...prevErrors, password: 'Password is required' }));
            formValid = false;
        }
        if (!mobile) {
            setErrors((prevErrors) => ({ ...prevErrors, mobile: 'Mobile is required' }));
            formValid = false;
        }
        if (!address) {
            setErrors((prevErrors) => ({ ...prevErrors, address: 'Address is required' }));
            formValid = false;
        }
        if (!city) {
            setErrors((prevErrors) => ({ ...prevErrors, city: 'City is required' }));
            formValid = false;
        }
        if (!gender) {
            setErrors((prevErrors) => ({ ...prevErrors, gender: 'Gender is required' }));
            formValid = false;
        }

        if (formValid) {
            var userDetails = { "name": name, "email": email, "password": password, "mobile": mobile, "address": address, "city": city, "gender": gender };
            axios.post(__userapiurl + 'save', userDetails).then((response) => {
                setOutput("User registered successfully....");
                setName("");
                setEmail("");
                setPassword("");
                setMobile("");
                setAddress("");
                setCity("");
                setGender("");
            }).catch((error) => {
                console.log(error);
            });
        } else {
            setOutput("Please fill in all the required fields.");
        }
    };

    return (
        <>
            {/* content Start */}
            <div class="container-xxl py-5">
                <div class="container">
                    <div class="row g-5 align-items-center">
                        <div class="col-lg-12 wow fadeIn" data-wow-delay="0.5s">
                            <font color="blue">{output}</font>
                            <h1 class="mb-4">Register Here!!!</h1>
                            <form>
                                <div class="form-group">
                                    <label for="name">Name:</label>
                                    <input type="text" class="form-control" placeholder="Enter Name" value={name} onChange={e => setName(e.target.value)} />
                                    <small class="text-danger">{errors.name}</small>
                                </div>
                                <br />
                                <div class="form-group">
                                    <label for="email">Email address:</label>
                                    <input type="email" class="form-control" placeholder="Enter Email" value={email} onChange={e => setEmail(e.target.value)} />
                                    <small class="text-danger">{errors.email}</small>
                                </div>
                                <br />
                                <div class="form-group">
                                    <label for="pwd">Password:</label>
                                    <input type="password" class="form-control" placeholder="Enter Password" value={password} onChange={e => setPassword(e.target.value)} />
                                    <small class="text-danger">{errors.password}</small>
                                </div>
                                <br />
                                <div class="form-group">
                                    <label for="mobile">Mobile:</label>
                                    <input type="text" class="form-control" placeholder="Enter Mobile" value={mobile} onChange={e => setMobile(e.target.value)} />
                                    <small class="text-danger">{errors.mobile}</small>
                                </div>
                                <br />

                                <div class="form-group">
                                    <label for="address">Address:</label>
                                    <textarea rows="5" class="form-control" placeholder="Enter Address" value={address} onChange={e => setAddress(e.target.value)} ></textarea>
                                    <small class="text-danger">{errors.address}</small>
                                </div>
                                <br />

                                <div class="form-group">
                                    <label for="city">City:</label>
                                    <select class="form-control" value={city} onChange={e => setCity(e.target.value)} >
                                        <option>Select City</option>
                                        <option>Indore</option>
                                        <option>Bhopal</option>
                                        <option>Ujjain</option>
                                    </select>
                                    <small class="text-danger">{errors.city}</small>
                                </div>
                                <br />

                                <div class="form-group">
                                    <label for="gender">Gender:</label>
                                    &nbsp;&nbsp;
                                    Male <input type="radio" name="gender" value="male" onChange={e => setGender(e.target.value)} />
                                    &nbsp;&nbsp;
                                    Female <input type="radio" name="gender" value="female" onChange={e => setGender(e.target.value)} />
                                    <small class="text-danger">{errors.gender}</small>
                                </div>
                                <br />

                                <button type="button" class="btn btn-success" style={{ backgroundColor: 'brown', color: 'white' }} onClick={handleSubmit}>Submit</button>

                            </form>
                        </div>
                    </div>
                </div>
            </div>
            {/* content End */}
        </>
    );
}

export default Register;
