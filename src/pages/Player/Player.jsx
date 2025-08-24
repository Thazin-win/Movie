import React, { useEffect, useState } from 'react'
import './Player.css'
import back_arrow_icon from '../../assets/back_arrow_icon.png'
import { useNavigate, useParams } from 'react-router-dom'

const Player = () => {
  const {id} = useParams();
  const navigate = useNavigate();
 const [apiData, setApiData] = useState({
  name: "",
  key: "",
  published_at: "",
  type: ""
 })
  const options = {
    method: 'GET',
    headers: {
      accept: 'application/json',
      Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiIzY2VlM2NlNTExYmRjNTIzNzg0ODhjMTU4MDg1MGI3ZCIsIm5iZiI6MTczOTM2MjU4OC4xNzcsInN1YiI6IjY3YWM5MTFjNWMwZTY3ZTU2YmJiNTU4NSIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.BtWJEdhCryAvxsJIiDEGk-7Kl7O02NFWEGolC8k2WwE'
    }
  };
  useEffect(() => {
    fetch(`https://api.themoviedb.org/3/movie/${id}/videos?language=en-US`, options)
    .then(res => res.json())
    .then(res => setApiData(res.results[0]))
    .catch(err => console.error(err));
  },[])

  return (
    <div className='player'>
      <img src={back_arrow_icon}  alt='' onClick={() => {navigate(-2)}} />
      <iframe
       width='90%'
       height='90%'
       frameBorder='0'
       allowFullScreen
       title='trailer'
       src={`https://www.youtube.com/embed/${apiData.key}`}
      >

      </iframe>
      <div className="player-info">
        <p>{apiData.published_at.slice(0, 10)}</p>
        <p>{apiData.name}</p>
        <p>{apiData.type}</p>
      </div>
    </div>
  )
}

export default Player