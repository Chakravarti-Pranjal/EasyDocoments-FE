import React, { useState, useEffect } from "react";
import { useDraggable } from "@dnd-kit/core";
import { ResizableBox } from "react-resizable";
import "react-resizable/css/styles.css";
import { analytics, logEvent } from "../Firebase";

function DraggableImage({
  image,
  position,
  size,
  pdfWidth,
  pdfHeight,
  onRemove,
  setImageSize,
}) {
  const [width, setWidth] = useState(size.width || 200);
  const [height, setHeight] = useState(size.height || 200);
  const [isDragging, setIsDragging] = useState(false);

  const { attributes, listeners, setNodeRef } = useDraggable({
    id: "draggable-image",
    disabled: isDragging,
  });

  useEffect(() => {
    // Track a page view event
    logEvent(analytics, "homepopup.web"); // Correct usage of logEvent
  }, []);

  const onResize = (event, { size }) => {
    // Ensure the resized image stays within the PDF page boundaries
    const newWidth = Math.min(size.width, pdfWidth - position.x);
    const newHeight = Math.min(size.height, pdfHeight - position.y);
    setImageSize(size);
    setWidth(newWidth);
    setHeight(newHeight);
  };

  // Clamp position so the image stays within the PDF page
  const clampedY = Math.min(Math.max(0, position.y ), pdfHeight - height);
  const clampedX = Math.min(Math.max(0, position.x ), pdfWidth - width);

  console.log("Y : ", clampedY);
  console.log("X : ", clampedX);

  return (
    <div
      ref={setNodeRef}
      style={{
        position: "absolute",
        left: `${clampedX}px`,
        top: `${clampedY}px`,
        cursor: "move",
      }}
      {...listeners}
      {...attributes}
    >
      <div className="relative group">
        <ResizableBox
          width={width}
          height={height}
          minConstraints={[80, 40]}
          maxConstraints={[
            pdfWidth - clampedX, // Restrict maximum width to the remaining space in the PDF
            pdfHeight - clampedY, // Restrict maximum height to the remaining space in the PDF
          ]}
          onResize={onResize}
          resizeHandles={["se", "sw", "nw", "nw"]}
          className="hover:border-2 border-blue-400"
        >
          <img
            src={image.src}
            alt="Draggable"
            className="w-[100%] h-[100%] object-cover"
          />
        </ResizableBox>

        {/* Cross Icon for Removing Image */}
        <button
          onPointerDown={(e) => {
            e.stopPropagation(); // Prevent drag interaction while clicking the button
            setIsDragging(true); // Disable drag
          }}
          onPointerUp={(e) => {
            e.stopPropagation(); // Prevent drag on pointer release
            setIsDragging(false); // Re-enable drag after the click
            onRemove(image.key); // Remove image
          }}
          className="absolute -top-2 -right-2 bg-red-400 text-white rounded-full cursor-pointer border-none w-[3vh] h-[3vh] opacity-0 group-hover:opacity-100 flex items-center justify-center"
        >
          X
        </button>
      </div>
    </div>
  );
}

export default DraggableImage;
