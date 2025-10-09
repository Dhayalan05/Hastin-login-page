


import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchContainerRequest,
  updateContainerRequest,
  addContainerRequest,
} from "../../Redux/Action_File/ContainerAction";
import CountainerForm from '../AddForm/CountainerForm'
import "./CountainerTable.css";
import Dropdown from "react-bootstrap/Dropdown";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faUserCircle } from "@fortawesome/free-solid-svg-icons";
import { useNavigate } from "react-router-dom";



const CountainerList = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { items = [], loading, error } = useSelector((state) => state.container);

  const [showForm, setShowForm] = useState(false);
  const [editItem, setEditItem] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  
  useEffect(() => {
    dispatch(fetchContainerRequest());
  }, [dispatch]);

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  const handleFormSubmit = (formData) => {
    if (editItem) {
      dispatch(updateContainerRequest({ id: editItem.id, ...formData }));
    } else {
      dispatch(addContainerRequest(formData));
    }
    setShowForm(false);
  };

  
  


  return (
    <div className="inventory-container">

      <div className="d-flex justify-content-between align-items-center mb-3">
        <h2>HASTIN</h2>
        <Dropdown align="end">
          <Dropdown.Toggle variant="white" className="icon-toggle" title="Logout">
            <FontAwesomeIcon icon={faUserCircle} size="lg" />
          </Dropdown.Toggle>
          <Dropdown.Menu>
            <Dropdown.Item onClick={handleLogout} className="logout-btn">
              Logout
            </Dropdown.Item>
          </Dropdown.Menu>
        </Dropdown>
      </div>

      <div className="d-flex justify-content-between align-items-center mb-2">
        <button
          onClick={() => {
            setEditItem(null);
            setShowForm(true);
          }}
          className="btn btn-primary"
        >
           Add Container
        </button>


        <input
          type="text"
          placeholder="Search by Container"
          className="form-control w-auto"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      {/* {loading && <p>Loading...</p>}
      {error && <p className="text-red-500">{error}</p>} */}

      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th>Container No</th>
              <th> Type</th>
              <th>Product Type</th>
              <th>Location</th>
              <th>Principal</th>
              <th>Gross Weight</th>
              <th>Grade</th>
         
              <th>Yom</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {items.length > 0 ? (
              items.map((inv) => (
                <tr key={inv.id}>
                  <td>{inv.containerNo}</td>
                  <td>{inv.containerType}</td>
               <td>{inv.productTypeName || inv.productType}</td>
                  <td>{inv.currentLocationName || inv.currentLocation}</td>
                  <td>{inv.principal}</td>
                  <td>{inv.maxGrossWeight}</td>
                  <td>{inv.grade}</td>
                
                  <td>{inv.yom}</td>

                  <td>
                    <button className="btn btn-primary" onClick={() => { setEditItem(inv); setShowForm(true); }}>Edit</button>
                    {/* <button  className="btn btn-danger" onClick={() => dispatch(deleteContainerRequest(inv.id))}>Delete</button> */}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                {/* <td colSpan="11" style={{ textAlign: "center" }}>No containers found</td> */}
              </tr>
            )}

          </tbody>
        </table>
      </div>
      {showForm && (
        <CountainerForm
          editItem={editItem}
          onSubmit={handleFormSubmit}
          onClose={() => setShowForm(false)}
        />
      )}

    

    </div>
  );
};



export default CountainerList;