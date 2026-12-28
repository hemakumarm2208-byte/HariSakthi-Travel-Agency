import { Outlet } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import FloatingContact from '../components/FloatingContact'
import Chatbot from '../components/Chatbot'

export default function CustomerLayout() {
  return (
    <>
      <Navbar />

      <main>
        <Outlet />
      </main>

      <Footer />

      <FloatingContact />

      <Chatbot />
    </>
  )
}