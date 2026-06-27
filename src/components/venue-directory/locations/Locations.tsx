import React from "react";

type Props = React.HTMLAttributes<HTMLDivElement>;

const Locations = ({ className, ...rest }: Props) => {
  return (
    <div className={className} {...rest}>
      Locations
    </div>
  );
};

export default Locations;
