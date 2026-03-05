// src/app/router.jsx
import React from "react";
import Inicio from "./pages/Inicio";
import Ejercicio2 from "./pages/Ejercicio2";
import Ejercicio3 from "./pages/Ejercicio3";
import Ejercicio4 from "./pages/Ejercicio4";
import Ejercicio5 from "./pages/Ejercicio5";
import Luces from "./pages/Luces";
import Lab1 from "./pages/lab/Lab1";
import Lab2 from "./pages/lab/Lab2";
import Lab3 from "./pages/lab/Lab3";
import Lab4 from "./pages/lab/Lab4";
import Lab5 from "./pages/lab/Lab5";
import Lab6 from "./pages/lab/Lab6";

const routes = [
  { path: "/", element: <Inicio />, index: true },
  // Practicas 1
  { path: "ejercicio2", element: <Ejercicio2 /> },
  { path: "ejercicio3", element: <Ejercicio3 /> },
  { path: "ejercicio4", element: <Ejercicio4 /> },
  { path: "ejercicio5", element: <Ejercicio5 /> },
  { path: "luces", element: <Luces />},

  { path: "lab/ejercicio1", element: <Lab1 /> },
  { path: "lab/ejercicio2", element: <Lab2 /> },
  { path: "lab/ejercicio3", element: <Lab3 /> },
  { path: "lab/ejercicio4", element: <Lab4 /> },
  { path: "lab/ejercicio5", element: <Lab5 /> },
  { path: "lab/ejercicio6", element: <Lab6 /> },
];

export default routes;
