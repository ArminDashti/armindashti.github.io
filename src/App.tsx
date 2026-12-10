import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'

import { PageShell } from '@/components/layout/PageShell'
import { Contact } from '@/pages/Contact'
import { Cv } from '@/pages/Cv'
import { NotFound } from '@/pages/NotFound'
import { Projects } from '@/pages/Projects'
import { WhoAmI } from '@/pages/WhoAmI'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<PageShell />}>
          {/* Home is the About page; /who-am-i kept as a redirect for old links. */}
          <Route index element={<WhoAmI />} />
          <Route path="who-am-i" element={<Navigate to="/" replace />} />
          <Route path="projects" element={<Projects />} />
          <Route path="cv" element={<Cv />} />
          <Route path="contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
