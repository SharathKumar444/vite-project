import React from "react";

const Child = React.memo(({ increment }) => {

  console.log("Child Component Rendered");

  return (
    <button className="btn" onClick={increment}>
      Increase Counter
    </button>
  );
});

export default Child;