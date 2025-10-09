import React, { useState, useEffect } from "react";
import { containerApi } from "../../API/axiosInstance";
import "./Form.css"
import { ToastContainer } from "react-bootstrap";

const FormFields = ({ formData, setFormData }) => {
    const [containerGroups, setContainerGroups] = useState([]);
    const [ports, setPorts] = useState([]);
    const [depots, setDepots] = useState([]);
    const [errors, setErrors] = useState({});
    const [touched, setTouched] = useState({});

    useEffect(() => {
        // Fetch container groups and ports
        containerApi.get("https://hastin-container.com/staging/api/container-group/get").then(res => setContainerGroups(res?.data?.data || []));
        containerApi.get("https://hastin-container.com/staging/api/port/all").then(res => setPorts(res?.data?.data || []));
    }, []);

    useEffect(() => {
        if (!formData.currentLocation) return;
        // Fetch depots for current location
        containerApi.get(`https://hastin-container.com/staging/api/depot/fetch/${formData.currentLocation}`)
            .then(res => setDepots(res?.data?.data || []))
            .catch(() => setDepots([]));
    }, [formData.currentLocation]);

    const handleChange = e => {
        const { name, value } = e.target;

        // setFormData({ ...formData, [name]: value });

        if (name === "containerType") {
            setFormData({ ...formData, containerType: value, principal: "HASTIN CONTAINER LINE PTE LTD." });
        } else if (name === "productType") {
            setFormData({ ...formData, productType: value });
            containerApi.get(`https://hastin-container.com/staging/api/container-group/get/${value}`)
                .then(res => {
                    const g = res?.data?.data;
                    if (g) setFormData(prev => ({
                        ...prev,
                        tareWeight: g.tareWeight || 0,
                        maxGrossWeight: g.maxPayloadPerContainer || 0,
                    }));
                });
        }

        else {
            setFormData({ ...formData, [name]: value });
        }
    };



    return (
        <div className="form-fields ">
            <div className=" d-flex gap-3">
                <div className="col-6">
                    <input name="containerNo" value={formData.containerNo} onChange={handleChange}
                        placeholder="Container No"
                        className={`form-control ${errors.containerNo ? "is-invalid" : ""}`}
                        required
                    />
                </div>
                <div className="col-6">
                    <select name="containerType" value={formData.containerType} onChange={handleChange}
                        className={`form-control ${errors.containerNo ? "is-invalid" : ""}`} >
                        <option value="">Select Type</option>
                        <option value="Owned">Owned</option>
                        <option value="Leased">Leased</option>
                    </select>
                </div>
            </div>
            <div className=" d-flex gap-3 mt-3">
                <div className="col-6">
                    <select name="productType" value={formData.productType} onChange={handleChange} required>
                        <option value="">Select Product</option>
                        {containerGroups.map(g => <option key={g.id} value={g.id}>{g.name}</option>)}
                    </select>
                </div>
                <div className="col-6">
                    <select name="currentLocation" value={formData.currentLocation} onChange={handleChange} required>
                        <option value="">Select Location</option>
                        {ports.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
                    </select>
                </div>
            </div>
            <div className="d-flex gap-3 mt-3">
                <div className="col-6">
                    <select name="currentDepot" value={formData.currentDepot} onChange={handleChange} required>
                        <option value="">Select Depot</option>
                        {depots.map(d => <option key={d.depotId} value={d.depotId}>{d.name}</option>)}
                    </select>
                </div>
                <div className="col-6">
                     <input name="principal" value={formData.principal} readOnly placeholder="Principal" />
                </div>
            </div>

            <div className="d-flex gap-3 mt-3">
                <div className="col-6">
                    <input name="yom" value={formData.yom} onChange={handleChange} type="month" className="change" />
                </div>
                <div className="col-6">
                    <select name="containerStatus" value={formData.containerStatus} onChange={handleChange} required>
                        <option value="">Select Status</option>
                        <option value="AVAILABLE">AVAILABLE</option>
                        <option value="PICKED">PICKED</option>
                        <option value="IN-TRANSIT">IN-TRANSIT</option>
                        <option value="CFS-IN">CFS-IN</option>
                        <option value="CFS-OUT">CFS-OUT</option>
                    </select>
                </div>
            </div>
            <div className="d-flex gap-3 mt-3" >
                <div className="col-6">
                   
                    <input name="maxGrossWeight" value={formData.maxGrossWeight} readOnly placeholder="Max Gross Weight" />
                </div>
                <div className="col-6">
                    <input name="tareWeight" value={formData.tareWeight} readOnly placeholder="Tare Weight" />
                </div>
            </div>
            <div className="d-flex gap-3 mt-3">
                <div className="col-6">
                    <input name="grade" value={formData.grade} onChange={handleChange} placeholder="Grade" />
                    
                </div>
                <div className="col-6">
                    <input name="note" value={formData.note} onChange={handleChange} placeholder="Notes" />
                </div>
            </div>
        </div>


    )
};

export default FormFields;