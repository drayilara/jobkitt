import React from 'react';
import DocViewer, { DocViewerRenderers } from "@cyntler/react-doc-viewer";
import "@cyntler/react-doc-viewer/dist/index.css";

function DOCViewer({file}) {

  const {uri, type} = file

  const document = {
    uri,
    fileType: type,        
  };

  return (
    <DocViewer
      documents={[document]} 
      pluginRenderers={DocViewerRenderers} 
      style={{ width: '100%', height: '100%' }} 
    />
  );
}

export default DOCViewer;
