import React, { useState } from "react";
import { useDraggable } from "@dnd-kit/core";

const ResizableDraggableImage = ({
  image,
  pageIndex,
  imageIndex,
  imagePositions,
  imageSize,
  onDelete,
}) => {
  const { attributes, listeners, setNodeRef, transform } = useDraggable({
    id: `image-${pageIndex}-${imageIndex}`,
  });

  const [size, setSize] = useState(imageSize);

  const handleResize = (event) => {
    const newWidth = Math.max(size.width + event.movementX, 50);
    const newHeight = Math.max(size.height + event.movementY, 50);
    setSize({ width: newWidth, height: newHeight });
  };

  const deleteImage = () => {
    onDelete(pageIndex, imageIndex);
  };

  const style = {
    position: "absolute",
    top: `${imagePositions[pageIndex][imageIndex]?.y}px`,
    left: `${imagePositions[pageIndex][imageIndex]?.x}px`,
    transform: `translate(${transform?.x ?? 0}px, ${transform?.y ?? 0}px)`,
    width: `${size.width}px`,
    height: `${size.height}px`,
    cursor: "move",
  };

  return (
    <div ref={setNodeRef} style={style} {...listeners} {...attributes}>
      <div
        className="relative"
        style={{ width: `${size.width}px`, height: `${size.height}px` }}
      >
        <img
          src={image.src}
          alt={`Signature ${imageIndex}`}
          style={{ width: "100%", height: "100%" }}
        />
        <button
          onClick={deleteImage}
          className="absolute top-0 right-0 bg-red-500 text-white rounded-full px-2 py-1"
          style={{ fontSize: "10px" }}
        >
          Delete
        </button>
        <div
          className="resize-handle absolute bottom-0 right-0 bg-blue-500"
          style={{
            width: "10px",
            height: "10px",
            cursor: "nwse-resize",
          }}
          onMouseDown={(e) => {
            e.preventDefault();
            window.addEventListener("mousemove", handleResize);
            window.addEventListener("mouseup", () => {
              window.removeEventListener("mousemove", handleResize);
            });
          }}
        />
      </div>
    </div>
  );
};

export default ResizableDraggableImage;
