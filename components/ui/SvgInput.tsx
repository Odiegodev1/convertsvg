interface SvgInputProps {
  value: string;
  onChange: (value: string) => void;
}

export function SvgInput({
  value,
  onChange,
}: SvgInputProps) {
  return (
    <textarea
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder="Cole seu SVG aqui..."
      className="
        h-[500px]
        w-full
        rounded-xl
        border
        p-4
        font-mono
        text-sm
        resize-none
      "
    />
  );
}