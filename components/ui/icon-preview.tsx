interface IconPreviewProps {
  svg: string;
}

export function IconPreview({
  svg,
}: IconPreviewProps) {
  return (
    <div
      className="
        flex
        min-h-[200px]
        items-center
        justify-center
        rounded-xl
        border
      "
      dangerouslySetInnerHTML={{
        __html: svg,
      }}
    />
  );
}