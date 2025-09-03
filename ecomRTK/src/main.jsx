import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { BrowserRouter } from "react-router-dom";
// import { MyProvider } from "./context/MyContext";
import { Provider } from "react-redux";
import { store } from "./reduxtoolkit-store/store.js";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      {/* <MyProvider> */}
        <Provider store={store}>
          <App />
        </Provider>
      {/* </MyProvider> */}
    </BrowserRouter>
  </StrictMode>
);
