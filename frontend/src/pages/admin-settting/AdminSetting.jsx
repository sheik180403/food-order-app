import React, { useState } from "react";
import CakeSize from "../../features/orders-feat/CakeSize";
import CakeFlavor from "../../features/orders-feat/CakeFlavor";
import CakeDecoration from "../../features/orders-feat/CakeDecoration"; 

function AdminSetting() {

  const [isEditing, setIsEditing] = useState(false);

  return (
    <div>
      <header className="space-y-2 mb-6">
        <h1 className="text-xl font-semibold">Menu Settings</h1>
        <p className="text-sm text-gray-400">
          Manage cake sizes, flavor and Decorations
        </p>
      </header>
      <section className="space-y-4">
        <CakeSize />
        <CakeFlavor />
        <CakeDecoration />
      </section>
    </div>
  );
}

export default AdminSetting;
