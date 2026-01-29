import {
  createBrowserRouter,
  RouterProvider,
} from "react-router-dom";
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
// import { Layout } from './Layout.jsx'
import {QrGenerator} from './QrGenerator.jsx'
import {QrScanner} from './QrScanner.jsx'
import {Navigation} from './Navigation.jsx'
import {Layout} from './Layout.jsx'
import { BrowserRouter } from "react-router-dom";




createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <Layout />
  </BrowserRouter>

)
