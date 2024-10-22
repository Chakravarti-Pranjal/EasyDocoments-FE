import React, { useState } from "react";
import { useDraggable } from "@dnd-kit/core";
import { ResizableBox } from "react-resizable";
import "react-resizable/css/styles.css";

function DraggableImage({ image, position, size, onRemove}) {
  const [width, setWidth] = useState(size.width || 200);
  const [height, setHeight] = useState(size.height || 200);
  const [isDragging, setIsDragging] = useState(false);

  const { attributes, listeners, setNodeRef } = useDraggable({
    id: "draggable-image",
    disabled: isDragging,
  });
  
    let {key,src} = image

    const onResize = (event, { size }) => {
    
    setWidth(size.width);
    setHeight(size.height);
  };

  return (
    <div
      ref={setNodeRef}
      style={{
        position: "absolute",
        left: `${Math.min(position.x, 400)}px`,
        top: `${position.y}px`,
        cursor: "move",
      }}
      {...listeners}
      {...attributes}
    >
      <div className="relative group">
        <ResizableBox
          width={width}
          height={height}
          minConstraints={[100, 100]}
          maxConstraints={[200, 200]}
          onResize={onResize}
          resizeHandles={["se"]}
          className="hover:border-2 border-blue-400 "
        >
          <img
            src={src}
            alt="Draggable"
            className="w-[100%] h-[100%] object-cover "
          />
        </ResizableBox>

        {/* Cross Icon for Removing Image */}
        <button
                     onPointerDown={(e) => {
                      e.stopPropagation(); // Prevent drag interaction while clicking the button
                      setIsDragging(true); // Disable drag
                    }}
                    onPointerUp={(e) => {
                      e.stopPropagation();  // Prevent drag on pointer release
                      setIsDragging(false); // Re-enable drag after the click
                      onRemove(key);        // Remove image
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
