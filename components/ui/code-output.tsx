interface CodeOutputProps {
  code: string;
}

export function CodeOutput({
  code,
}: CodeOutputProps) {
  return (
    <pre
      className="
        h-[500px]
        overflow-auto
        rounded-xl
        border
        p-4
        bg-black
        text-green-400
        text-sm
      "
    >
      <code>{code}</code>
    </pre>
  );
}