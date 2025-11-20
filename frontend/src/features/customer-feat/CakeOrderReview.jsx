import React, { useEffect, useState } from "react";
// import BasicDatePicker from "../../components/BasicDatePicker";

const CakeOrderReview = ({
  onBack,
  cakeDetail,
  totalPrice,
  formSubmit,
  price,
}) => {
  const [deliveryDate, setDeliveryDate] = useState("");
  const [deliveryTime, setDeliveryTime] = useState("");
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    house: "",
    street: "",
    city: "",
    zipCode: "",
  });

  const [loading, setLoading] = useState(false);

  //   console.log(form, deliveryDate, deliveryTime);

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: "" }); // clear specific error
  };

  const validateForm = () => {
    const newErrors = {};

    if (!form.name.trim()) newErrors.firstName = "Name is required";
    if (!form.email.trim()) newErrors.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      newErrors.email = "Invalid email format";

    if (!form.phone.trim()) newErrors.phone = "Phone number is required";
    else if (!/^[0-9]{10}$/.test(form.phone))
      newErrors.phone = "Phone number must be 10 digits";

    if (!form.house.trim()) newErrors.house = "House number is required";
    if (!form.street.trim()) newErrors.street = "Street is required";
    if (!form.city.trim()) newErrors.city = "City is required";
    if (!form.zipCode.trim()) newErrors.zipCode = "Zip code is required";

    if (!deliveryDate) newErrors.deliveryDate = "Select delivery date";
    if (!deliveryTime) newErrors.deliveryTime = "Select delivery time";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handlePlaceOrder = () => {
    if (!validateForm()) return;

    setLoading(true);
    setTimeout(() => {
      setLoading(false);
    }, 10000);

    const customer = {
      name: form.name,
      email: form.email,
      phone: form.phone,
      deliveryAt: deliveryDate,
      deliveryTime: deliveryTime,
    };

    const address = {
      house: form.house,
      street: form.street,
      city: form.city,
      zipcode: form.zipCode,
    };
    // console.log(customer, address);

    formSubmit(customer, address);
  };

  return (
    <div className="max-w-7xl my-10 md:my-0 mx-auto px-4 sm:px-6 lg:px-8 pb-10">
      {/* Header */}
      <div className="text-center mb-8 sm:mb-12">
        <h2 className="text-3xl sm:text-4xl font-bold text-gray-800 mb-2 sm:mb-4">
          Review & Checkout
        </h2>
        <p className="text-sm sm:text-lg text-gray-600 max-w-xl mx-auto">
          Review your custom cake order and complete your purchase.
        </p>
      </div>

      {/* Two Columns */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-12">
        {/* Left Column */}
        <div className="space-y-6 sm:space-y-8">
          {/* Order Summary */}
          <div className="bg-white rounded-2xl p-6 sm:p-8 border border-gray-100">
            <h3 className="text-xl sm:text-2xl font-semibold text-gray-800 mb-4 sm:mb-6">
              Order Summary
            </h3>
            <div className="space-y-3 sm:space-y-4">
              {["size", "flavor", "preference", "decoration"].map(
                (key, idx) => (
                  <div
                    key={key}
                    className="flex justify-between items-center py-2 sm:py-3 border-b border-gray-100"
                  >
                    <div>
                      <span className="font-medium text-gray-800 capitalize">
                        {key}:
                      </span>
                      <span className="ml-2 text-gray-600">
                        {cakeDetail?.[key]}
                      </span>
                    </div>
                    <span className="font-semibold text-gray-800">
                      ${price[idx]}
                    </span>
                  </div>
                )
              )}
              <div className="flex justify-between items-center pt-3 sm:pt-4">
                <span className="text-lg sm:text-xl font-bold text-gray-800">
                  Total:
                </span>
                <span className="text-xl sm:text-2xl font-bold text-amber-800">
                  ${totalPrice}
                </span>
              </div>
            </div>
          </div>

          {/* Delivery Options */}
          <div className="bg-white rounded-2xl p-6 sm:p-8 border border-gray-100">
            <h3 className="text-xl sm:text-2xl font-semibold text-gray-800 mb-4 sm:mb-6">
              Delivery Options
            </h3>
            <div className="space-y-4 sm:space-y-6">
              <div>
                {/* <label className="block text-sm sm:text-base font-medium text-gray-700 mb-1 sm:mb-2">
                  Delivery Date
                </label> */}
                {/* <BasicDatePicker
                  deliveryDate={deliveryDate}
                  setDeliveryDate={setDeliveryDate}
                  errors={errors}
                /> */}
                <input
                  className="border-2 p-2 border-gray-400"
                  type="date"
                  value={deliveryDate}
                  onChange={(e) => setDeliveryDate(e.target.value)}
                />

                {errors.deliveryDate && (
                  <p className="text-red-500 text-xs sm:text-sm mt-1">
                    {errors.deliveryDate}
                  </p>
                )}
              </div>
              <div>
                <label className="block text-sm sm:text-base font-medium text-gray-700 mb-1 sm:mb-2">
                  Delivery Time
                </label>
                <select
                  value={deliveryTime}
                  onChange={(e) => setDeliveryTime(e.target.value)}
                  className={`w-full px-3 sm:px-4 py-2 sm:py-3 border ${
                    errors.deliveryTime ? "border-red-500" : "border-gray-300"
                  } rounded-lg focus:ring-2 focus:ring-amber-800 text-sm sm:text-base`}
                >
                  <option value="">Select time</option>
                  <option value="9:00 AM-11:00 AM">9:00 AM - 11:00 AM</option>
                  <option value="11:00 AM-1:00 PM">11:00 AM - 1:00 PM</option>
                  <option value="1:00 PM-3:00 PM">1:00 PM - 3:00 PM</option>
                  <option value="3:00 PM-5:00 PM">3:00 PM - 5:00 PM</option>
                  <option value="5:00 PM-7:00 PM">5:00 PM - 7:00 PM</option>
                </select>
                {errors.deliveryTime && (
                  <p className="text-red-500 text-xs sm:text-sm mt-1">
                    {errors.deliveryTime}
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Right Column */}
        <div className="space-y-6 sm:space-y-8">
          {/* Customer Info */}
          <div className="bg-white rounded-2xl p-6 sm:p-8 border border-gray-100">
            <h3 className="text-xl sm:text-2xl font-semibold text-gray-800 mb-4 sm:mb-6">
              Customer Information
            </h3>

            <div className="space-y-3 sm:space-y-4">
              {[
                { label: "Name", name: "name", placeholder: "John" },
                {
                  label: "Email",
                  name: "email",
                  placeholder: "john@email.com",
                },
                { label: "Phone", name: "phone", placeholder: "9876543210" },
                { label: "House No.", name: "house", placeholder: "12A" },
                { label: "Street", name: "street", placeholder: "Main Street" },
                { label: "City", name: "city", placeholder: "Chennai" },
                { label: "Zip Code", name: "zipCode", placeholder: "600001" },
              ].map((f) => (
                <div key={f.name}>
                  <label className="block text-sm sm:text-base font-medium text-gray-700 mb-1 sm:mb-2">
                    {f.label}
                  </label>
                  <input
                    type="text"
                    name={f.name}
                    value={form[f.name]}
                    onChange={handleChange}
                    placeholder={f.placeholder}
                    className={`w-full px-3 sm:px-4 py-2 sm:py-3 border ${
                      errors[f.name] ? "border-red-500" : "border-gray-300"
                    } rounded-lg focus:ring-2 focus:ring-amber-800 focus:border-transparent text-sm sm:text-base`}
                  />
                  {errors[f.name] && (
                    <p className="text-red-500 text-xs sm:text-sm mt-1">
                      {errors[f.name]}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row justify-between gap-3">
            <button
              onClick={onBack}
              className="w-full sm:w-auto px-6 py-2 border border-gray-300 text-gray-700 font-medium rounded-md hover:bg-gray-50 transition-colors"
            >
              Back to Decoration
            </button>
            <button
              onClick={handlePlaceOrder}
              className="w-full sm:w-auto px-8 py-2 bg-amber-800 text-white font-semibold rounded-md hover:bg-amber-900 transition-colors text-md"
            >
              {loading ? <Loader /> : `Place Order - $${totalPrice}`}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

function Loader() {
  return (
    <div className="flex items-center justify-center px-8 ">
      <div className="h-5 w-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
    </div>
  );
}

export default CakeOrderReview;
