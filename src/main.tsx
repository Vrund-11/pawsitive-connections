import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "./index.css";
import { seedMockDataOnce } from "./lib/seedMockData";

seedMockDataOnce();

createRoot(document.getElementById("root")!).render(<App />);
