'use server';

import { transform } from "@svgr/core";
import jsx from "@svgr/plugin-jsx";
import { buildIconTemplate } from "./buildIconTemplate";

export async function generateComponent(svg: string) {
  const component = await transform(
    svg,
    {
      typescript: true,
      jsxRuntime: "automatic",
      plugins: [jsx],
    },
    {
      componentName: "GeneratedIcon",
    }
  );

  return buildIconTemplate(component);
}