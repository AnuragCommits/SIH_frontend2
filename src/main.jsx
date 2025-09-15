
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { createBrowserRouter, createRoutesFromElements, Route, RouterProvider } from 'react-router-dom'
import Layout from './Layout.jsx'
import Admin from './Components/Admin/Admin.jsx'
import Home from './Components/Home/Home.jsx'
import About from './Components/About/About.jsx'
import Resources from './Components/Resources/Resources.jsx'
import Contact from './Components/Contact/Contact.jsx'
import PHQ9 from "./Components/Quizes/PHQ9Quiz.jsx"
import GAD7Quiz from './Components/Quizes/GAD7Quiz.jsx'
import GHQQuiz from './Components/Quizes/GHQQuiz.jsx'
import CounsellingForm from './Components/Counselling/CounsellingForm.jsx'
import SDQQuestionnaire from './Components/Quizes/SDQQuestionnaire.jsx'
import Admin2 from './Components/AdminPageAuth/Admin2.jsx'
import LoginPage from './Components/Login/Login.jsx'
import PeerSupportPlatform from './Components/PeerGroup/PeerGroup.jsx'
import StudentAcademicAdmin from './Components/AcademicDetails/AcademicDetails.jsx'
import JKMentorDashboard from './Components/ErpDetails/ErpDetails.jsx'
const router = createBrowserRouter(
  createRoutesFromElements(
    <>
    <Route path='/' element={<Layout/>}>
      <Route path='' element={<Home/>}/>
      <Route path='/about' element={<About/>}/>
      <Route path='/resources' element={<Resources/>}/>
      <Route path='/contact' element={<Contact/>}/>
      <Route path='/about' element={<About/>}/>
      <Route path='/resource' element={<Resources/>}/>
      <Route path='/peersupportgroup' element ={<PeerSupportPlatform/>}/>
    </Route>
      <Route path='/phq9' element={<PHQ9/>}/>
      <Route path='admin' element={<Admin/>}/>
      <Route path='/gad7' element={<GAD7Quiz/>}/>
      <Route path='/ghq' element={<GHQQuiz/>}/>
      <Route path='/assessment' element ={<Resources/>}/>
      <Route path='/counseling' element ={<CounsellingForm/>}/>
      <Route path='/sdq' element ={<SDQQuestionnaire/>}/>
      <Route path='/adminMain' element ={<Admin2/>}/>
      <Route path='/Login' element ={<LoginPage/>}/>
      <Route path='/academicDetails' element ={<StudentAcademicAdmin/>}/>
      <Route path='/erpDetails' element ={<JKMentorDashboard/>}/>

    </>
  )
)
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
