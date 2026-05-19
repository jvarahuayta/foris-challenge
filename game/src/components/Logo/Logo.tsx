import type { ImgHTMLAttributes } from "react";

import logo from "./logo.svg";

export const Logo = ({
  width = "100%",
}: {
  width?: ImgHTMLAttributes<HTMLImageElement>["width"];
}) => <img width={width} src={logo} alt="Logo" />;
