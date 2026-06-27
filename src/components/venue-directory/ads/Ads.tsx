import React from "react";

type Props = React.HTMLAttributes<HTMLDivElement>;

const Ads = ({ className, ...rest }: Props) => {
  return (
    <div className={className} {...rest}>
      Ads
    </div>
  );
};

export default Ads;
