import React from 'react'

export default function Titulo({ titulo, children }) {
  return (
    <React.Fragment>
      <center className='mt-4'>
        <h1>
          {titulo}
        </h1>
      </center>
      {children}
    </React.Fragment>
  )
}
