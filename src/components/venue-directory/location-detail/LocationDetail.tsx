import React from "react";

type Props = React.HTMLAttributes<HTMLDivElement>;

const LocationDetail = ({ className, ...rest }: Props) => {
  return (
    <div className={className} {...rest}>
      <div className="mb-3">Selected Location Image</div>

      <div className="row mb-3">
        <div className="col-12 col-lg-6">Selected Location Logo</div>
        <div className="col-12 col-lg-6">Location Name</div>
      </div>

      <div>Other info</div>
    </div>
  );
};

export default LocationDetail;
