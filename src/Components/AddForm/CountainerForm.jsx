import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addContainerRequest, updateContainerRequest } from "../../Redux/Action_File/ContainerAction";
import FormFields from "./FormFields";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";



const ContainerForm = ({ onClose, editItem }) => {
  const dispatch = useDispatch();
  const { loading, error } = useSelector((state) => state.container);

  const [formData, setFormData] = useState({
    containerNo: "",
    containerType: "",
    productType: "", // containerGroupId
    currentLocation: "", // port ID
    currentDepot: "", // depot ID
    grade: "",
    maxGrossWeight: "",
    tareWeight: "",
    principal: "",
    containerStatus: "",
    note: "",
    yom: "",
  });

  useEffect(() => {
    if (editItem) {
      setFormData({
        containerNo: editItem.containerNo || "",
        containerType: editItem.containerType || "",
        productType: editItem.containerGroupId || "",
        currentLocation: editItem.currentLocation || "",
        currentDepot: editItem.currentDepot || "",
        grade: editItem.grade || "",
        maxGrossWeight: editItem.maxGrossWeight || "",
        tareWeight: editItem.tareWeight || "",
        principal: editItem.principal || "",
        containerStatus: editItem.containerStatus || "",
        note: editItem.notes || "",
        yom: editItem.yom || "",
      });
    }
  }, [editItem]);

  const handleSubmit = (e) => {
    e.preventDefault();
    

     const payload = {
    containerNo: formData.containerNo,
    containerType: formData.containerType,
    containerGroupId: formData.productType,
    currentLocation: formData.currentLocation,
    currentDepot: formData.currentDepot,
    grade: formData.grade,
    maxGrossWeight: Number(formData.maxGrossWeight),
    tareWeight: Number(formData.tareWeight),
    principal: formData.principal,
    containerStatus: formData.containerStatus.toUpperCase(),
    notes: formData.note || "",
    yom: formData.yom || "",
    
  };
  if (editItem) {
    dispatch(updateContainerRequest({ id: editItem.id, ...payload }));
    toast.info("Container updated successfully!");
  } else {
    dispatch(addContainerRequest(payload));
    toast.success("Container added successfully!");
  }


    // Close after toast
      setTimeout(() => {
    onClose();
  }, 2000);
  };

  return (
    <div className="modal-backdrop">
      <div className="modal-container">
        <h3>{editItem ? "Edit Container" : "Add Container"}</h3>
        <form onSubmit={handleSubmit}>
          <FormFields formData={formData} setFormData={setFormData} />
          <div className="button-group " style={{display:'flex', justifyContent:'center',gap:'10px',}}>
            <button  className="btn btn-danger" type="button" onClick={onClose} disabled={loading}>
              Cancel
            </button>
            <button className="btn btn-info  text-center" type="submit" disabled={loading}>
              {editItem ? "Update" : "Submit"}
            </button>
          </div>
        </form>

        {/* {toastMsg && (
          <Toasting
            message={toastMsg}
            type={toastType}
            onClose={() => setToastMsg("")}
          />
        )} */}
        {/* {error && <p className="text-red-500 mt-2">{error}</p>} */}
         
    <ToastContainer position="top-right" autoClose={3000}  theme="colored"  hideProgressBar={false}/>
      </div>
      
    </div>
  );
};

export default ContainerForm;