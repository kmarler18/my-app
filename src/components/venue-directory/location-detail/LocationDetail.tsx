import React from "react";
import type { Location } from "../../../types/Location.ts";

type MyProps = {
  selectedLocation: Location | undefined;
};

type Props = MyProps & React.HTMLAttributes<HTMLDivElement>;

const LocationDetail = ({ selectedLocation, className, ...rest }: Props) => {
  return (
    <div className={className} {...rest}>
      <h3>Location Details</h3>

      {selectedLocation ? (
        <>
          <div className="mb-3">
            <img
              className="img-fluid d-block w-100 h-auto"
              src={selectedLocation?.banner_img}
              alt="location banner"
            />
          </div>

          <div className="row mb-3 align-items-center">
            <div className="col-12 col-lg-6">
              <img
                className="img-fluid d-block w-100 h-auto"
                src={selectedLocation?.logo_img}
                alt="location banner"
              />
            </div>
            <div className="col-12 col-lg-6">
              <h2>{selectedLocation?.name}</h2>
            </div>
          </div>

          <div>
            <ul className="list-unstyled d-flex flex-column gap-3">
              <li>
                <strong>Description: </strong>
                {selectedLocation?.description}
              </li>
              <li>
                <strong>Hours: </strong>
                {selectedLocation?.hours}
              </li>
              <li>
                <strong>Hours: </strong>
                {selectedLocation?.hours}
              </li>
              <li>
                <strong>Address: </strong>
                {selectedLocation?.address1}
                {selectedLocation?.address2 && (
                  <>
                    <br />
                    {selectedLocation.address2}
                  </>
                )}
                <br />
                {selectedLocation?.city}, {selectedLocation?.state},{" "}
                {selectedLocation?.zip}
              </li>
              <li>
                <strong>Phone: </strong>
                {selectedLocation?.phone}
              </li>
            </ul>
          </div>
        </>
      ) : (
        "Please select a location from the left pane to see its details."
      )}
    </div>
  );
};

export default LocationDetail;
