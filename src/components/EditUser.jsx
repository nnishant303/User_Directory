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
      {/* Backdrop */}
      <div
        onClick={onCancel}
        className="fixed inset-0 backdrop-blur-sm z-40"
      ></div>

      {/* Modal */}
      <div
        className={`fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-50 
        w-11/12 sm:w-3/4 md:w-2/3 lg:w-2/5 max-h-[95vh] overflow-y-auto
        p-3 sm:p-6 md:p-8 rounded-3xl shadow-lg border backdrop-blur-md
        ${
          theme === "dark"
            ? "bg-gray-800 border-gray-700 text-white"
            : "bg-white border-gray-300 text-gray-800"
        }`}
      >
        <h2 className="text-xl sm:text-2xl md:text-3xl font-bold mb-4 sm:mb-6 text-center">
          Edit User
        </h2>

        <div className="grid grid-cols-2 gap-2 sm:gap-4">
          {[
            "name",
            "username",
            "email",
            "phone",
            "website",
            "companyName",
            "city",
          ].map((field) => (
            <div className="flex flex-col" key={field}>
              <label className="font-medium mb-1 text-xs sm:text-sm md:text-base">
                {field === "companyName"
                  ? "Company Name"
                  : field.charAt(0).toUpperCase() + field.slice(1)}
              </label>
              <input
                type="text"
                name={field}
                value={formData[field]}
                onChange={handleChange}
                className={`border rounded-lg px-2 sm:px-3 py-1 sm:py-2 text-xs sm:text-sm md:text-base focus:outline-none focus:ring-2 focus:ring-indigo-500
                ${
                  theme === "dark"
                    ? "border-gray-600 bg-gray-700 text-white"
                    : "border-gray-400 bg-white text-gray-800"
                }`}
              />
            </div>
          ))}
        </div>

        <div className="flex justify-between mt-10 sm:mt-6 gap-2">
          <button
            onClick={handleRemoveAll}
            className="flex-1 bg-red-100 text-red-600 font-semibold px-2 sm:px-4 py-1 sm:py-2 rounded-xl hover:bg-red-200 transition text-xs sm:text-sm md:text-base"
          >
            Remove All
          </button>

          <button
            onClick={onCancel}
            className={`flex-1 px-2 sm:px-4 py-1 sm:py-2 rounded-xl font-semibold text-xs sm:text-sm md:text-base transition
      ${
        theme === "dark"
          ? "bg-gray-700 text-white hover:bg-gray-600"
          : "bg-gray-100 text-gray-800 hover:bg-gray-200"
      }`}
          >
            Cancel
          </button>

          <button
            onClick={handleSave}
            className="flex-1 bg-green-100 text-green-700 font-semibold px-2 sm:px-4 py-1 sm:py-2 rounded-xl hover:bg-green-200 transition text-xs sm:text-sm md:text-base"
          >
            Save
          </button>
        </div>
      </div>
    </>
  );
};

export default EditUser;
