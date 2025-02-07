import { useState, useEffect } from "react";
import { DragDropContext, Droppable, Draggable } from "react-beautiful-dnd";
import { fetchResumeSectionsOrder, updateUserSectionsOrder } from "./db";
import { useSearchParams } from "next/navigation";
import useUser from "../hooks/useUser";
import { useResumeBuilder } from "../context/ResumeBuilderContext";
import useIsMobile from "../hooks/useIsMobile";

export const useDraggableSections = (sectionsArray) => {
  const searchParams = useSearchParams();
  const { user } = useUser();
  const { resumePageId } = useResumeBuilder();
  const resumeId = searchParams.get("resumeId");
  const userId = user?.uid;
  const [sections, setSections] = useState(
    sectionsArray.map(({ id, Component }) => ({
      id,
      component: <Component />, // Render component dynamically
      key: id,
    }))
  );

  // Fetch the section order when the component mounts
  useEffect(() => {
    const fetchOrder = async () => {
      if (!resumeId) return;
      try {
        const fetchedOrder = await fetchResumeSectionsOrder(userId, resumeId);

        if (Array.isArray(fetchedOrder)) {
          const orderedSections = fetchedOrder
            .map((id) => sectionsArray.find((section) => section.id === id))
            .filter(Boolean) // Remove undefined values
            .map(({ id, Component }) => ({
              id,
              component: <Component />, // Ensure proper rendering
              key: id,
            }));

          setSections(orderedSections);
        }
      } catch (error) {
        console.error("Error fetching section order:", error);
      }
    };

    fetchOrder();
  }, [resumeId, resumePageId]);

  useEffect(() => {
    if (userId && resumeId && sections.length) {
      const newOrder = sections.map((section) => section.id);
      updateUserSectionsOrder(userId, resumeId, newOrder);
    }
  }, [sections, userId, resumeId]); // Triggers only when sections change

  const handleDragEnd = (result) => {
    if (!result.destination) return;

    const newSections = [...sections];
    const [movedItem] = newSections.splice(result.source.index, 1);
    newSections.splice(result.destination.index, 0, movedItem);

    setSections(newSections);
  };

  return { sections, setSections, handleDragEnd };
};

// Reusable Draggable Component
export const DraggableSections = ({ sections, handleDragEnd }) => {
  const isMobile = useIsMobile();
  return (
    <DragDropContext onDragEnd={handleDragEnd}>
      <Droppable droppableId="sections">
        {(provided) => (
          <div
            ref={provided.innerRef}
            {...provided.droppableProps}
            className="flex flex-col"
          >
            {sections.map((section, index) => (
              <Draggable
                key={section.id}
                draggableId={section.id}
                index={index}
              >
                {(provided, snapshot) => (
                  <div
                    ref={provided.innerRef}
                    {...provided.draggableProps}
                    {...provided.dragHandleProps}
                    className="relative w-full"
                    style={{
                      ...provided.draggableProps.style,
                      ...(isMobile && { width: snapshot.isDragging ? "670px" : "670px" }), // Apply width only if isMobile is true
                      maxHeight: snapshot.isDragging && isMobile ? "340px" : "100%",
                    }}
                  >
                    {section.component}
                  </div>
                )}
              </Draggable>
            ))}
            {provided.placeholder}
          </div>
        )}
      </Droppable>
    </DragDropContext>
  );
};
