import React from "react";
import Locations from "./locations/Locations";
import LocationDetail from "./location-detail/LocationDetail";
import Ads from "./ads/Ads";

const VenueDirectory = () => {
  return (
    <div className="container-xl">
      <div className="row">
        <Locations className="col-12 col-md-3"></Locations>
        <LocationDetail className="col-12 col-md-5"></LocationDetail>
        <Ads className="col-12 col-md-4"></Ads>
      </div>
    </div>
  );
};

export default VenueDirectory;
