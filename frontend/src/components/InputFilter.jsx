
function InputFilter() {
  return (
    <div>
      <select className="border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-orange-400">
            <option value="">Category</option>
            <option value="bread">Bread</option>
            <option value="pastries">Pastries</option>
            <option value="cakes">Cakes</option>
            <option value="cookies">Cookies</option>
        </select>    
    </div>
  );
}

export default InputFilter;
