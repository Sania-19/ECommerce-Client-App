import React from 'react'
import StaticNav from './StaticNav'
import DynamicNav from './DynamicNav'

const Header = () => {
  return (
    <div>
      <StaticNav />
      <DynamicNav />
    </div>
  )
}

export default Header
