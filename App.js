import React, { useState } from "react";
// import ExampleUseEffect from "./ExampleUseEffect";
import FetchDataExample from "./FetchDataExample";
// import CleanupFunctionDemo from "./CleanupFunctionDemo";
// import MouseMoveEvent from "./MouseMoveEvent";

function App() {
  const [showComponent, setShowComponent] = useState(true);
  return (
    <div>
      <label htmlFor="showComponent">show component</label>
      <input
        type="checkbox"
        name="showComponent"
        id="showComponent"
        checked={showComponent}
        onChange={() => setShowComponent(!showComponent)}
      />
      {/* <ExampleUseEffect /> */}
      {showComponent && <FetchDataExample />}
      {/* <CleanupFunctionDemo /> */}

      {/* {showComponent && <MouseMoveEvent />} */}
    </div>
  );
}
export default App;
