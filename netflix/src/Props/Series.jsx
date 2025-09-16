import React from 'react'
import SeriesData from '../api/SeriesData.json'
import { Property } from './Property'

export const Series = () => {
  return (
    <ul className="flex flex-wrap justify-start items-stretch mt-12 px-5">
      {SeriesData.map(currElem => (
        <Property key={currElem.id} currElem={currElem} />
      ))}
    </ul>
  )
}
