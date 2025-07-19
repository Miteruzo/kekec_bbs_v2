import { useEffect, useState } from 'react'
import { BrowserRouter, Link, Routes, Route, Navigate } from 'react-router-dom'

import bgmSrc from '@/assets/music.mp3'
import ThreadListPage from '@/pages/threads/ThreadListPage'
// import ThreadDetailPage from '@/pages/threads/ThreadDetailPage'

export default () => {
  const [playing, setPlaying] = useState (false)

  useEffect (() => {
    const bgm = new Audio (bgmSrc)
    bgm.loop = true

    const playBGM = async () => {
      if (!(playing))
	{
	  try
	  {
	    await bgm.play ()
	    bgm.loop = true

	    setPlaying (true)
	  }
	  catch
	  {
	    setPlaying (false)
	  }
	}
    }

    setInterval (playBGM, 1000)
    document.addEventListener ('click', playBGM)
    document.addEventListener ('touchstart', playBGM)
  }, [])


  return (
      <BrowserRouter>
	<h1 className="text-center my-7">
	  <Link to="/"
		className="text-7xl text-transparent whitespace-nowrap
			   bg-[linear-gradient(90deg,#ff0000,#ff8800,#ffff00,#00ff00,#00ffff,#0000ff,#ff00ff,#ff0000)]
			   bg-clip-text [transform:skewX(-13.5deg)]
			   inline-block bg-[length:200%_100%] animate-rainbow-scroll drop-shadow-[0_0_6px_black]
			   font-serif">
	    クソ掲示板
	  </Link>
	</h1>
	<Routes>
	  <Route path="/" element={<Navigate to="/threads" replace />} />
	  <Route path="/threads" element={<ThreadListPage />} />
	  {/* <Route path="/threads/:id" element={<ThreadDetailPage />} /> */}
	</Routes>
      </BrowserRouter>)
}
