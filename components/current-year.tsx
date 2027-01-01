"use client"

import { useEffect, useState } from "react"

export function CurrentYear() {
  const [year, setYear] = useState(2027)

  useEffect(() => {
    setYear(new Date().getFullYear())
  }, [])

  return <>{year}</>
}
