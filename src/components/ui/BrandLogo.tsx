import React from "react";

type BrandLogoProps = {
  className?: string;
  blueColor?: string;
  orangeColor?: string;
  showSubtitle?: boolean;
  alt?: string;
};

export const BrandLogo: React.FC<BrandLogoProps> = ({
  className = "h-8 w-auto",
  alt = "HY POWER ELECTRICAL SERVICES GROUP Logo",
}) => {
  return (
    <img
      src="https://storage.googleapis.com/webild/users/user_3NIjr7f6ow6R1mwczvLPjnCo4mM/uploaded-1797248709828-5h78cbyz.png"
      alt={alt}
      className={`object-contain ${className}`}
    />
  );
};

export default BrandLogo;
