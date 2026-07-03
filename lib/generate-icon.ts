"use server";

import OpenAI from "openai";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function generateIcon(svg: string) {
  const prompt = `
Converta o SVG abaixo para um componente React TypeScript.

REGRAS:

- Retorne apenas código TSX.
- Não use markdown.
- O componente deve se chamar GeneratedIcon.
- Utilize exatamente este padrão:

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
      ? BRAND_COLOR
      : variant === "outline"
      ? "transparent"
      : color || " ";

  return (...)
}

REGRAS IMPORTANTES:

- Preserve todos os paths.
- Preserve gradients.
- Preserve masks.
- Preserve clipPaths.
- Use width={size}
- Use height={size}
- Adicione className={className}
- Substitua fills fixos pelo fillColor sempre que possível.
- Preserve strokes quando necessário.
- Detecte automaticamente a cor principal da marca e utilize no BRAND_COLOR.

SVG:

${svg}
`;

  const response = await openai.responses.create({
    model: "gpt-5",
    input: prompt,
  });

  return response.output_text;
}