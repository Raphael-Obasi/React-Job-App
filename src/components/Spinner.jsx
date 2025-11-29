import React from "react";
import { ClipLoader } from "react-spinners";

const override = {
  display: "block",
  margin: "100px auto",
};

const Spinner = ({ loading }) => {
  return (
    <ClipLoader
      size={150}
      color="#4338ca"
      loading={loading}
      cssOverride={override}
    />
  );
};

export default Spinner;
