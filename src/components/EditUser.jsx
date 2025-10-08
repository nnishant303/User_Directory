import React, { useState, useEffect } from "react";

const EditUser = ({ userToEdit, updateUser, onCancel }) => {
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
      {/* Fully transparent blurred backdrop */}
      <div
        onClick={onCancel}
        className="fixed inset-0 backdrop-blur-sm z-40"
      ></div>

      {/* Modal */}
      <div className="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-50 
        w-11/12 sm:w-3/4 md:w-2/3 lg:w-2/5 max-h-[90vh] overflow-y-auto
        bg-white/95 p-4 sm:p-6 md:p-8 rounded-3xl shadow-lg border border-gray-100 backdrop-blur-md">

        <h2 className="text-2xl sm:text-3xl font-bold mb-6 text-center text-gray-800">
          Edit User
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
          {/* Name */}
          <div className="flex flex-col">
            <label className="text-gray-700 font-medium mb-1 text-sm sm:text-base">Name</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              className="border border-gray-300 rounded-xl px-3 sm:px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm sm:text-base"
            />
          </div>

          {/* Username */}
          <div className="flex flex-col">
            <label className="text-gray-700 font-medium mb-1 text-sm sm:text-base">Username</label>
            <input
              type="text"
              name="username"
              value={formData.username}
              onChange={handleChange}
              className="border border-gray-300 rounded-xl px-3 sm:px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm sm:text-base"
            />
          </div>

          {/* Email */}
          <div className="flex flex-col">
            <label className="text-gray-700 font-medium mb-1 text-sm sm:text-base">Email</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className="border border-gray-300 rounded-xl px-3 sm:px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm sm:text-base"
            />
          </div>

          {/* Phone */}
          <div className="flex flex-col">
            <label className="text-gray-700 font-medium mb-1 text-sm sm:text-base">Phone</label>
            <input
              type="text"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              className="border border-gray-300 rounded-xl px-3 sm:px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm sm:text-base"
            />
          </div>

          {/* Website */}
          <div className="flex flex-col">
            <label className="text-gray-700 font-medium mb-1 text-sm sm:text-base">Website</label>
            <input
              type="text"
              name="website"
              value={formData.website}
              onChange={handleChange}
              className="border border-gray-300 rounded-xl px-3 sm:px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm sm:text-base"
            />
          </div>

          {/* Company Name */}
          <div className="flex flex-col">
            <label className="text-gray-700 font-medium mb-1 text-sm sm:text-base">Company Name</label>
            <input
              type="text"
              name="companyName"
              value={formData.companyName}
              onChange={handleChange}
              className="border border-gray-300 rounded-xl px-3 sm:px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm sm:text-base"
            />
          </div>

          {/* City */}
          <div className="flex flex-col">
            <label className="text-gray-700 font-medium mb-1 text-sm sm:text-base">City</label>
            <input
              type="text"
              name="city"
              value={formData.city}
              onChange={handleChange}
              className="border border-gray-300 rounded-xl px-3 sm:px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm sm:text-base"
            />
          </div>
        </div>

        {/* Buttons */}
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
              className="bg-gray-100 text-gray-700 font-semibold px-6 py-2 rounded-xl hover:bg-gray-200 transition text-sm sm:text-base"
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
