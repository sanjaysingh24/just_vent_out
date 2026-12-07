"use client"
import { store } from '../../store/store'
import React from 'react'
import { Provider } from 'react-redux'

const Reactprovider = ({children}) => {
  return (
    <Provider store={store}>
 {children}
    </Provider>
  )
}

export default Reactprovider
