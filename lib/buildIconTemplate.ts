export function buildIconTemplate(svgCode: string) {
  // remove import do SVGR
  let code = svgCode.replace(
    /import type { SVGProps } from "react";?/g,
    ""
  );

  // remove o componente gerado pelo SVGR
  code = code.replace(
    /const GeneratedIcon = \(props: SVGProps<SVGSVGElement>\) => \(/,
    ""
  );

  // remove export default
  code = code.replace(
    /export default GeneratedIcon;?/g,
    ""
  );

  // remove fechamento do arrow function
  code = code.trim();

  if (code.endsWith(");")) {
    code = code.slice(0, -2);
  }

  // substitui tamanho fixo
  code = code.replace(
    /width="[^"]*"/g,
    "width={size}"
  );

  code = code.replace(
    /height="[^"]*"/g,
    "height={size}"
  );

  // adiciona className no svg
  code = code.replace(
    /<svg/,
    `<svg className={className}`
  );

  // troca fills fixos
  code = code.replace(
    /fill="#[A-Fa-f0-9]{3,8}"/g,
    "fill={fillColor}"
  );

  return `
import type { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
  variant?: "default" | "brand" | "outline";
}

export function GeneratedIcon({
  size = 24,
  color,
  className,
  variant = "default",
  ...props
}: IconProps) {
  const fillColor =
    variant === "brand"
      ? "#0F0F0F"
      : variant === "outline"
      ? "none"
      : color || "currentColor";

  return (
    ${code}
  );
}
`;
}