import React from 'react'
// import MinistryHeader from './Components/Header/MinistryHeader'
import { Outlet } from 'react-router-dom'

function Layout2(){
  return(
    <>
    <MinistryHeader/>
    <Outlet/>
    </>
  )
}
export default Layout2
