import { useState } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import HeritageStory from './components/HeritageStory'
import StaysTariff from './components/StaysTariff'
import MalnadDining from './components/MalnadDining'
import Experiences from './components/Experiences'
import Gallery from './components/Gallery'
import BookingCalculator from './components/BookingCalculator'
import LocationAccess from './components/LocationAccess'
import Footer from './components/Footer'
import { ROOM_CATEGORIES } from './data/homestayData'
import { getDefaultStayDates } from './utils/bookingUtils'

export default function App() {
  const { todayIso, checkIn, checkOut } = getDefaultStayDates()

  const [bookingDraft, setBookingDraft] = useState({
    checkIn,
    checkOut,
    adults: 2,
    children: 0,
    roomPreference: ROOM_CATEGORIES[0].name,
    pricingPlan: 'standard',
    notes: '',
  })

  const handleQuickInquiry = ({ checkIn: nextIn, checkOut: nextOut, adults, children }) => {
    setBookingDraft((prev) => ({
      ...prev,
      checkIn: nextIn,
      checkOut: nextOut,
      adults,
      children,
      pricingPlan: adults === 2 && children === 0 ? prev.pricingPlan : 'standard',
    }))
  }

  const handleSelectRoom = (roomName) => {
    setBookingDraft((prev) => ({
      ...prev,
      roomPreference: roomName,
    }))
  }

  return (
    <div className="min-h-screen flex flex-col bg-mist text-coffee">
      <Navbar />
      <main className="flex-1">
        <Hero
          bookingDraft={bookingDraft}
          todayIso={todayIso}
          onQuickInquiry={handleQuickInquiry}
        />
        <HeritageStory />
        <StaysTariff onSelectRoom={handleSelectRoom} />
        <MalnadDining />
        <Experiences />
        <Gallery />
        <BookingCalculator
          bookingDraft={bookingDraft}
          setBookingDraft={setBookingDraft}
          todayIso={todayIso}
        />
        <LocationAccess />
      </main>
      <Footer />
    </div>
  )
}
