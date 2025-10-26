import { PacmanLoader } from "react-spinners";

const override = {
  display: "block",
};

const Spinner = ({ color = "yellow", size = "100px" }) => {
  return (
    <div>
      <PacmanLoader
        color={color}
        size={size}
        cssOverride={override}
        aria-label="Loading..."
      />
    </div>
  );
};

export default Spinner;
