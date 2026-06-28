import React, { useState, useEffect } from "react";
import Locations from "./locations/Locations";
import LocationDetail from "./location-detail/LocationDetail";
import Ads from "./ads/Ads";
import axios from "axios";
import type { ApiResponse } from "../../types/ApiResponse";
import type { Location } from "../../types/Location";

const VenueDirectory = () => {
  const [apiResponse, setApiResponse] = useState<ApiResponse | undefined>();
  const [selectedLocation, setSelectedLocation] = useState<
    Location | undefined
  >();

  useEffect(() => {
    axios
      .get<ApiResponse>("https://testapi.io/api/ndenlinger/roveiq")
      .then((res) => {
        setApiResponse(res.data);
      });
  }, []);

  return (
    <div className="container-xl mt-4">
      <div className="row">
        <Locations
          locations={apiResponse?.data.locations}
          selectedLocation={selectedLocation}
          setSelectedLocation={setSelectedLocation}
          className="col-12 col-md-3"
        ></Locations>
        <LocationDetail
          selectedLocation={selectedLocation}
          className="col-12 col-md-5"
        ></LocationDetail>
        <Ads
          schedules={apiResponse?.data.schedules}
          className="col-12 col-md-4"
        ></Ads>
      </div>
    </div>
  );
};

export default VenueDirectory;
