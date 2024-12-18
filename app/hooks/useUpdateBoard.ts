import { useEffect } from 'react';
import { doc, updateDoc } from 'firebase/firestore';
import {firestore} from "@/firebase"
import { useSpinner } from "@/app/context/SpinnerContext";

const useUpdateBoard = (boardId, data) => {
    const { showSpinner, hideSpinner } = useSpinner();
    
    console.log("CORRECT DATA: ", data)
    console.log(typeof data)

  useEffect(() => {
    const updateBoard = async () => {
      if (!boardId || !data || !data.columnOrder || !data.columns || !data.jobs) {
        console.warn('Invalid data structure or missing boardId');
        return;
      }

      try {
        showSpinner()
        console.log('Updating board with data:', data);
        const boardDocRef = doc(firestore, 'boards', boardId);
        await updateDoc(boardDocRef, {
          boardMappings: data
        });
        hideSpinner()
        console.log('Board updated successfully');
      } catch (err) {
        console.error('Error updating board:', err);
        hideSpinner()
      }
      
    };

    // Debounce or throttle updates to avoid rapid consecutive writes
    const timeoutId = setTimeout(updateBoard, 500);

    return () => clearTimeout(timeoutId);
  }, [boardId, data]);
};

export default useUpdateBoard;