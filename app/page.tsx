"use client";

import { CodeOutput } from "@/components/ui/code-output";
import { ConvertButton } from "@/components/ui/convert_button";
import { IconPreview } from "@/components/ui/icon-preview";
import { SvgInput } from "@/components/ui/SvgInput";
import { generateComponent } from "@/lib/generate-component";
import { generateIcon } from "@/lib/generate-icon";
import { useState } from "react";
import { Nubank } from "social-icons";




export default function Home() {
const [svg, setSvg] = useState("");
const [code, setCode] = useState("");

async function handleConvert() {
  const generated = await generateIcon(svg);

  setCode(generated);
  console.log("Generated code:", generated);
}

  return (
    <>
    
      <h1 className="mb-8 text-3xl font-bold">
        SVG → React Icon Generator
      </h1>

      <div className="mb-4">
        <Nubank size={70} variant="brand" className="text-emerald-500" />
        <ConvertButton onClick={handleConvert} />
      </div>

      <div className="grid grid-cols-2 gap-6">
        <SvgInput
          value={svg}
          onChange={setSvg}
        />

        <CodeOutput code={code} />
      </div>

      <div className="mt-8">
        <IconPreview svg={svg} />
      </div>
    </>
  );
}