import React, { useState, useEffect, useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";

const EditUser = ({ userToEdit, updateUser, onCancel }) => {
  const { theme } = useContext(ThemeContext);

  const [formData, setFormData] = useState({
    name: "",
    username: "",
    email: "",
    phone: "",
    website: "",
    companyName: "",
    city: "",
  });

  useEffect(() => {
    if (userToEdit) {
      setFormData({
        name: userToEdit.name || "",
        username: userToEdit.username || "",
        email: userToEdit.email || "",
        phone: userToEdit.phone || "",
        website: userToEdit.website || "",
        companyName: userToEdit.company?.name || "",
        city: userToEdit.address?.city || "",
      });
    }
  }, [userToEdit]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSave = () => {
    const updatedUser = {
      ...userToEdit,
      name: formData.name,
      username: formData.username,
      email: formData.email,
      phone: formData.phone,
      website: formData.website,
      company: { name: formData.companyName },
      address: { city: formData.city },
    };
    updateUser(updatedUser);
  };

  const handleRemoveAll = () => {
    setFormData({
      name: "",
      username: "",
      email: "",
      phone: "",
      website: "",
      companyName: "",
      city: "",
    });
  };

  if (!userToEdit) return null;

  return (
    <>
      <div onClick={onCancel} className="fixed inset-0 backdrop-blur-sm z-40"></div>

      <div
        className={`fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-50 
        w-11/12 sm:w-3/4 md:w-2/3 lg:w-2/5 max-h-[90vh] overflow-y-auto
        p-4 sm:p-6 md:p-8 rounded-3xl shadow-lg border backdrop-blur-md
        ${theme === "dark" ? "bg-gray-800 border-gray-700 text-white" : "bg-white border-gray-300 text-gray-800"}`}
      >
        <h2 className="text-2xl sm:text-3xl font-bold mb-6 text-center">
          Edit User
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
          {["name","username","email","phone","website","companyName","city"].map((field) => (
            <div className="flex flex-col" key={field}>
              <label className="font-medium mb-1 text-sm sm:text-base">
                {field === "companyName" ? "Company Name" : field.charAt(0).toUpperCase() + field.slice(1)}
              </label>
              <input
                type="text"
                name={field}
                value={formData[field]}
                onChange={handleChange}
                className={`border rounded-xl px-3 sm:px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm sm:text-base ${
                  theme === "dark"
                    ? "border-gray-600 bg-gray-700 text-white"
                    : "border-gray-400 bg-white text-gray-800"
                }`}
              />
            </div>
          ))}
        </div>

        <div className="flex flex-col sm:flex-row justify-between mt-6 gap-3">
          <button
            onClick={handleRemoveAll}
            className="bg-red-100 text-red-600 font-semibold px-6 py-2 rounded-xl hover:bg-red-200 transition text-sm sm:text-base"
          >
            Remove All
          </button>

          <div className="flex flex-col sm:flex-row gap-3">
            <button
              onClick={onCancel}
              className={`px-6 py-2 rounded-xl font-semibold text-sm sm:text-base transition ${
                theme === "dark"
                  ? "bg-gray-700 text-white hover:bg-gray-600"
                  : "bg-gray-100 text-gray-800 hover:bg-gray-200"
              }`}
            >
              Cancel
            </button>
            <button
              onClick={handleSave}
              className="bg-green-100 text-green-700 font-semibold px-6 py-2 rounded-xl hover:bg-green-200 transition text-sm sm:text-base"
            >
              Save
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default EditUser;
