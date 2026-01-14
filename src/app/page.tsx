import AiInputCard from '@/components/homeCards/AiInputCard'
import CardCarouselParent from '@/components/homeCards/CardCarouselParent'
import SpecialCard from '@/components/homeCards/SpecialCard'
import TemplateCard from '@/components/homeCards/TemplateCard'
import ThemeChange from '@/components/homeCards/ThemeChange'
import Herocontent from '@/components/landingPage/Herocontent'
import Navbar from '@/components/navbar/Navbar'
import React from 'react'

const page = () => {
  return (
    <div>
      <Navbar/>
      <Herocontent/>
      <CardCarouselParent/>
      <TemplateCard/>
      <SpecialCard/>
      <AiInputCard/>
      <ThemeChange/>
    </div>
  )
}

export default page