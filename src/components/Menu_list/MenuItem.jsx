import React from "react";

const MenuItem = (prop) => {

  let { data: { menu_name, menu_image } } = prop;

  return (
    <div className="menu-item">
      <div className="menu-image">
        <img src={menu_image} alt={menu_name} />
      </div>

      <h2>{menu_name}</h2>
    </div>
  );
};

export default MenuItem;

