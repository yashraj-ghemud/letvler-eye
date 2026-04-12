import { Routes, Route, Navigate } from 'react-router-dom'
import Landing from './components/landing/Landing'
import Dashboard from './components/dashboard/Dashboard'
import SpeedReading from './components/modules/SpeedReading/SpeedReading'
import FocusLock from './components/modules/FocusLock/FocusLock'
import PeripheralExpand from './components/modules/PeripheralExpand/PeripheralExpand'
import ColorSharp from './components/modules/ColorSharp/ColorSharp'
import VisualMemory from './components/modules/VisualMemory/VisualMemory'
import EyeFlex from './components/modules/EyeFlex/EyeFlex'

function AppRouter() {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/module/speed-reading" element={<SpeedReading />} />
      <Route path="/module/focus-lock" element={<FocusLock />} />
      <Route path="/module/peripheral-expand" element={<PeripheralExpand />} />
      <Route path="/module/color-sharp" element={<ColorSharp />} />
      <Route path="/module/visual-memory" element={<VisualMemory />} />
      <Route path="/module/eye-flex" element={<EyeFlex />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}

export default AppRouter
