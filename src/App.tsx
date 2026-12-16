import { Course } from './course/Course'
import { useLayoutEffect } from 'react'
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom'
import { Town } from './town/Town'
import { Story } from './town/Story'
import { Teacher, Family } from './town/Adults'
import { Layout } from './components/Layout'
import { Home } from './pages/Home'
import { Program } from './pages/Program'
import { Generator } from './pages/Generator'
import { Log } from './pages/Log'
import { Safety } from './pages/Safety'
import { CalibrationLab } from './pages/CalibrationLab'
import { PerspectiveLab } from './pages/PerspectiveLab'
import { Community } from './pages/Community'
import { SupportHub } from './pages/SupportHub'

import './week5/week.css'
import './course/play.css'

const routerBasename = import.meta.env.BASE_URL.replace(/\/$/, '')

function ScrollOnPageChange() {
  const { pathname, hash } = useLocation()
  useLayoutEffect(() => {
    if (!hash) window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname, hash])
  return null
}

export default function App() {
  return (
    <BrowserRouter basename={routerBasename || undefined}>
      <ScrollOnPageChange />
      <Routes>
        <Route path="/week/:id/:activity?" element={<Course />} />
        <Route path="/" element={<Town />} />
        <Route path="/learn" element={<Town />} />
        <Route path="/family" element={<Family />} />
        <Route path="/learn/:week" element={<Story />} />
        <Route path="/classroom/:week" element={<Story project />} />
        <Route path="/family/:week" element={<Family />} />
        <Route path="*" element={<Town />} />
        <Route element={<Layout />}>
          <Route path="/teacher" element={<Teacher />} />
          <Route path="/guide" element={<Home />} />
          <Route path="/program" element={<Program />} />
          <Route path="/generator" element={<Generator />} />
          <Route path="/log" element={<Log />} />
          <Route path="/calibration" element={<CalibrationLab />} />
          <Route path="/perspective" element={<PerspectiveLab />} />
          <Route path="/safety" element={<Safety />} />
          <Route path="/support" element={<SupportHub />} />
          <Route path="/community" element={<Community />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
