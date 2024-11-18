import React from 'react';
/* import DocViewer, { DocViewerRenderers } from "@cyntler/react-doc-viewer";
import "@cyntler/react-doc-viewer/dist/index.css"; */

/* It appears there is a problem with the @cyntler/react-doc-viewer lib for rendering .docx docs, giving me issues relating to
webpack errors during build - import/export not to be used outside a module. I am commenting this for now so
I can continue development elsewhere and addres this later
*/
function DOCViewer({file}) {

 /*  const {uri, type} = file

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
  ); */

  return null; /* only returning null to preventing breaking the ui and import structure. */
}

export default DOCViewer;
