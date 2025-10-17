import { useState } from "react";

function useValid(initialstate, fn) {
  const [value, setValue] = useState(initialstate);
  const [isEdit, setIsEdit] = useState(true);

  const inputFn = fn(value);

  const handleValue = (e) => {
    setValue(e.target.value);
    setIsEdit(true);
  };

  const handleBlur = () => {
    setIsEdit(false);
  };

  return [value, handleValue, handleBlur, !isEdit && !inputFn];
}

export default useValid;
