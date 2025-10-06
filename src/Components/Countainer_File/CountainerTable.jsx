
// import React, { useEffect, useState } from "react";
// import { useDispatch, useSelector } from "react-redux";
// import {  fetchContainerRequest } from "../../Redux/Action_File/ContainerAction";
// import Dropdown from "react-bootstrap/Dropdown";
// import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
// import { faUserCircle } from "@fortawesome/free-solid-svg-icons";
// import { useNavigate } from "react-router-dom";
// import "bootstrap/dist/css/bootstrap.min.css";


// const ContainerList = () => {
//   const dispatch = useDispatch();
//   const navigate = useNavigate();
//   const {items = [], loading,error} = useSelector((state) => state.container)
//   const [searchTerm, setSearchTerm] = useState("");

//   useEffect(() => {
//     dispatch(fetchContainerRequest());
//   }, [dispatch]);

//   // const filteredContainers = containers.filter((item) =>
//   //   item.containerNo?.toLowerCase().includes(searchTerm.toLowerCase())
//   // );

//   const handleLogout = () => {
//     localStorage.removeItem("token");
//     navigate("/");
//   };

//   const handleView = (item) => console.log("View:", item);
//   const handleEdit = (item) => navigate(`/edit/${item.id}`);

//   return (
//     <div className="table-responsive p-3">
//       {/* Topbar */}
//       <div className="d-flex justify-content-between align-items-center mb-3">
//         <h2>HASTIN</h2>
//         <Dropdown align="end">
//           <Dropdown.Toggle variant="white" className="icon-toggle" title="Logout">
//             <FontAwesomeIcon icon={faUserCircle} size="lg" />
//           </Dropdown.Toggle>
//           <Dropdown.Menu>
//             <Dropdown.Item onClick={handleLogout} className="logout-btn">
//               Logout
//             </Dropdown.Item>
//           </Dropdown.Menu>
//         </Dropdown>
//       </div>

//       {/* Vendor Header */}
//       <div className="d-flex justify-content-between align-items-center mb-2">
//         <button
//           onClick={() => navigate("/vendorcreate")}
//           className="btn btn-primary"
//         >
//           + New Container
//         </button>

//         <input
//           type="text"
//           placeholder="Search by Container"
//           className="form-control w-auto"
//           value={searchTerm}
//           onChange={(e) => setSearchTerm(e.target.value)}
//         />
//       </div>

//       {/* Loading / Error */}
//       {loading && <p className="text-center">Loading...</p>}
//       {error && <p className="text-danger text-center">{error}</p>}

//       {/* Table */}
//       <table className="table table-bordered table-hover">
//         <thead className="table">
//           <tr>
//             <th>Container No</th>
//             <th>Size</th>
//             <th>Status</th>
//             <th>Depot</th>
//             <th>Location</th>
//             <th>Shipp/Cons</th>
//             <th>Pickup</th>
//             <th>Depot In</th>
//             <th>VSL/VOY</th>
//             <th>SOB</th>
//             <th>ATA</th>
//             <th>Tarewt</th>
//             <th>Maxwt</th>
//             <th>Type</th>
//             <th>Actions</th>
//           </tr>
//         </thead>
//         <tbody>
//           {filteredContainers.length > 0 ? (
//             filteredContainers.map((item) => (
//               <tr key={item.id}>
//                 <td>{item.containerNo}</td>
//                 <td>{item.productType}</td>
//                 <td>
//                   <span
//                     className={`badge ${
//                       item.status === "PICKED"
//                         ? "bg-primary"
//                         : item.status === "AVAILABLE"
//                         ? "bg-success"
//                         : item.status === "IN_TRANSIT"
//                         ? "bg-danger"
//                         : "bg-info"
//                     }`}
//                   >
//                     {item.status}
//                   </span>
//                 </td>
//                 <td>{item.currentDepo || "-"}</td>
//                 <td>{item.currentLocation || "-"}</td>
//                 <td>{item.shipperConsignee || "-"}</td>
//                 <td>{item.pickUpDate || "-"}</td>
//                 <td>{item.depotInDate || "-"}</td>
//                 <td>{item.vesselVoyage || "-"}</td>
//                 <td>{item.sobDate || "-"}</td>
//                 <td>{item.ataDate || "-"}</td>
//                 <td>{item.tareWeight || "-"}</td>
//                 <td>{item.maxGrossWeight || "-"}</td>
//                 <td>{item.containerType || "-"}</td>
//                 <td>
//                   <button className="btn btn-info btn-sm me-2" onClick={() => handleView(item)}>
//                     View
//                   </button>
//                   <button className="btn btn-warning btn-sm" onClick={() => handleEdit(item)}>
//                     Edit
//                   </button>
//                 </td>
//               </tr>
//             ))
//           ) : (
//             !loading && (
//               <tr>
//                 <td colSpan="15" className="text-center">
//                   No records found
//                 </td>
//               </tr>
//             )
//           )}
//         </tbody>
//       </table>
//     </div>
//   );
// };

// export default ContainerList;


import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchContainerRequest,
  deleteContainerRequest,
} from "../../Redux/Action_File/ContainerAction";
import CountainerForm from "./CountainerForm";
import "./CountainerTable.css";

const CountainerList = () => {
  const dispatch = useDispatch();
  const { items = [], loading, error } = useSelector((state) => state.container);

  const [showForm, setShowForm] = useState(false);
  const [editItem, setEditItem] = useState(null);

  useEffect(() => {
    dispatch(fetchContainerRequest());
  }, [dispatch]);


  return (
    <div className="inventory-container">
      <h2 className="inventory-title">Container</h2>
      <button
        onClick={() => {
          setEditItem(null);
          setShowForm(true);
        }}
        className="add-container-btn"
      >
        + Add Container
      </button>

      {loading && <p>Loading...</p>}
      {error && <p className="text-red-500">{error.message}</p>}

      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th>Container No</th>
              <th>Container Type</th>
              <th>Product Type</th>
              <th>Location</th>
              <th>Principal</th>
              <th>Gross Weight</th>
              <th>Grade</th>
              <th>Note</th>
              <th>Hire Date</th>
              <th>Hire Location</th>
              <th>Actions</th>
            </tr>
          </thead>
         <tbody>
 {items.length > 0 ? (
  items.map((inv) => (
    <tr key={inv.id}>
      <td>{inv.containerNo}</td>
      <td>{inv.containerType}</td>
      <td>{inv.productType}</td>
      <td>{inv.currentLocation}</td>
      <td>{inv.principal}</td>
      <td>{inv.maxGrossWeight}</td>
      <td>{inv.grade}</td>
      <td>{inv.note}</td>
      <td>{inv.onHireDate}</td>
      <td>{inv.onHireLocation}</td>  
       
      <td>
        <button  className="btn btn-primary" onClick={() => { setEditItem(inv); setShowForm(true); }}>Edit</button>
        <button  className="btn btn-danger" onClick={() => dispatch(deleteContainerRequest(inv.id))}>Delete</button>
      </td>
    </tr>
  ))
) : (
  <tr>
    <td colSpan="11" style={{ textAlign: "center" }}>No containers found</td>
  </tr>
)}

</tbody>

        </table>
      </div>

      {showForm && (
        <CountainerForm onClose={() => setShowForm(false)} editItem={editItem} />
      )}
    </div>
  );
};

export default CountainerList;