import React, { use, useEffect, useState } from "react";
import CakeSize from "../../features/orders-feat/CakeSize";
import axios from "axios";
const BASE_URL = import.meta.env.VITE_BACKEND_URL;

function AdminSetting() {

  const [customize,setCustomize] = useState();

  useEffect(() => {

    const fetchCustomize = async () => {
      try {
      const res=await axios.get(`http://localhost:5000/api/customize/getCustomize`)
      // console.log("res",res.data);
      setCustomize(res.data.customizes);
     } catch (error) {
      
     }
    }
    fetchCustomize();
     
  },[]);



  if(!customize){ 
    return null
  }

  

  // console.log("customize",customize[0]?.sizes);


  return (
    <div>
      <header className="space-y-2 mb-6">
        <h1 className="text-xl font-semibold">Menu Settings</h1>
        <p className="text-sm text-gray-400">
          Manage cake sizes, flavor and Decorations
        </p>
      </header>
      <section className="space-y-4">
        <CakeSize customize={customize[0]?.sizes}/>
        {/* <CakeFlavor />
        <CakePreference />
        <CakeDecoration /> */}
      </section>
    </div>
  );
}

export default AdminSetting;
