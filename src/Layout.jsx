import {QrGenerator} from './QrGenerator.jsx'
import {QrScanner} from './QrScanner.jsx'
import {Navigation} from './Navigation.jsx'
import { Routes, Route } from "react-router-dom";
import { ScanHistory } from './ScanHistory.jsx'
import { GenerateHistory } from './GenerateHistory.jsx'



const Layout = () => {
  return (
    <div>
      <Navigation />
      <Routes>

        <Route path="/generate" element={<QrGenerator />} />
        <Route path="/scan" element={<QrScanner />} />
        <Route path="/generateHistory" element={<GenerateHistory />} />
        <Route path="/scanHistory" element={<ScanHistory />} />
      </Routes>
    </div>
  )
}

export { Layout };
