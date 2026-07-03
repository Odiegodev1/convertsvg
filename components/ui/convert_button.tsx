interface ConvertButtonProps {
  onClick: () => void;
}

export function ConvertButton({
  onClick,
}: ConvertButtonProps) {
  return (
    <button
      onClick={onClick}
      className="
        rounded-lg
        bg-blue-600
        px-4
        py-2
        text-white
      "
    >
      Converter SVG
    </button>
  );
}