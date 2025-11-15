// import * as React from "react";
// import TextField from "@mui/material/TextField";
// import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
// import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
// // import { DatePicker } from "@mui/x-date-pickers/DatePicker";
// import dayjs from "dayjs";

// export default function BasicDatePicker({
//   deliveryDate,
//   setDeliveryDate,
//   errors,
// }) {
//   return (
//     <LocalizationProvider dateAdapter={AdapterDayjs}>
//       <DatePicker
//         label="Delivery Date"
//         value={deliveryDate ? dayjs(deliveryDate) : null} // controlled value
//         onChange={(newValue) => {
//           if (newValue) setDeliveryDate(newValue.format("YYYY-MM-DD")); // store as string
//         }}
//         minDate={dayjs()} // today or future only
//         renderInput={(params) => (
//           <TextField
//             {...params}
//             fullWidth
//             className={`w-full px-4 py-3 rounded-lg text-sm ${
//               errors?.deliveryDate ? "border-red-500" : "border-gray-300"
//             }`}
//             error={!!errors?.deliveryDate}
//             helperText={errors?.deliveryDate ? "Please select a date" : ""}
//           />
//         )}
//       />
//     </LocalizationProvider>
//   );
// }
