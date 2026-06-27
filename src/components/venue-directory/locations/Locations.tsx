import React from "react";
import type { Location } from "../../../types/Location.ts";

type MyProps = {
  locations: Array<Location> | undefined;
  setSelectedLocation: React.Dispatch<
    React.SetStateAction<Location | undefined>
  >;
};

type Props = MyProps & React.HTMLAttributes<HTMLDivElement>;

const Locations = ({
  locations,
  setSelectedLocation,
  className,
  ...rest
}: Props) => {
  return (
    <div className={className} {...rest}>
      <h3>Locations</h3>
      <ul>
        {locations?.map((loc) => (
          <li key={loc.id} className="mb-3">
            <button
              className="btn btn-unstyled"
              onClick={() => setSelectedLocation(loc)}
            >
              {loc.name}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Locations;
