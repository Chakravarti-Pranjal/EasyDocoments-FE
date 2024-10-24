import React from "react";
import { DragDropContext, Droppable, Draggable } from "react-beautiful-dnd";
import { Document, Page } from "react-pdf";
import { analytics, logEvent } from "../Firebase";
import { useEffect } from "react";

const DraggablePage = ({ fileDataURL, pages, setPages }) => {
  const handleOnDragEnd = (result) => {
    const { destination, source } = result;

    if (!destination || destination.index === source.index) return;

    const reorderedPages = Array.from(pages);
    const [removed] = reorderedPages.splice(source.index, 1);
    reorderedPages.splice(destination.index, 0, removed);

    setPages(reorderedPages);
  };

  useEffect(() => {
    // Track a page view event
    logEvent(analytics, "Draggble.web"); // Correct usage of logEvent
  }, []);
  return (
    <DragDropContext onDragEnd={handleOnDragEnd}>
      <Droppable droppableId="droppable" direction="horizontal">
        {(provided) => (
          <div
            ref={provided.innerRef}
            {...provided.droppableProps}
            className="text-center"
          >
            <Document file={fileDataURL}>
              {pages.map((pageNumber, index) => (
                <Draggable
                  key={pageNumber}
                  draggableId={pageNumber.toString()}
                  index={index}
                >
                  {(provided) => (
                    <div
                      ref={provided.innerRef}
                      {...provided.draggableProps}
                      {...provided.dragHandleProps}
                      className="m-3 p-0 border-2 border-white bg-white inline-block rounded-md cursor-pointer shadow-lg overflow-hidden w-[250px] h-[300px] relative "
                    >
                      <div className="flex items-center justify-center w-full h-full">
                        <Page pageNumber={pageNumber} width={190} />
                      </div>
                      <div className="absolute bottom-1 w-full text-center text-sm">
                        {pageNumber}
                      </div>
                    </div>
                  )}
                </Draggable>
              ))}
            </Document>
            {provided.placeholder}
          </div>
        )}
      </Droppable>
    </DragDropContext>
  );
};

export default DraggablePage;
