import './App.css';
import Home from './components/Home';
import { createBrowserRouter, RouterProvider } from "react-router-dom";

const router = createBrowserRouter([
  { path: "/", element: <Home /> },
]);

export default function App() {
  return <RouterProvider router={router} />;
}
