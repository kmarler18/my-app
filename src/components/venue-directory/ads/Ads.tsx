import React from "react";
// import { UncontrolledCarousel } from "reactstrap"; TODO: Find fix for import_react_dom.default.findDOMNode is not a function or find alternative
import type { Schedule } from "../../../types/Schedule";
import type { Ad } from "../../../types/Ad";

type MyProps = {
  schedules: Array<Schedule> | undefined;
};

type Props = MyProps & React.HTMLAttributes<HTMLDivElement>;

function extractNestedArray(
  schedules: Array<Schedule> | undefined,
  propertyName: keyof Schedule,
): Array<Ad> {
  if (!schedules) {
    return [];
  }

  const result: Array<Ad> = [];

  schedules.forEach((schedule) => {
    const inner = schedule[propertyName];
    if (Array.isArray(inner)) {
      result.push(...inner);
    }
  });

  return result;
}

const Ads = ({ schedules, className, ...rest }: Props) => {
  const carouselAdImages = extractNestedArray(schedules, "ads").map((ad) => ({
    src: ad.img_url,
    altText: `ad-${ad.id}`,
    caption: `ad-${ad.id}`,
    key: ad.id,
  }));

  return (
    <div className={className} {...rest}>
      Ads
      {/* <UncontrolledCarousel items={carouselAdImages} interval={10000} /> */}
    </div>
  );
};

export default Ads;
