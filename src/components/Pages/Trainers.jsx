import React from 'react'
import TrainersCard1 from '../component/TrainersCard1'
import TrainersCard2 from '../component/TrainersCard2'
import TrainersCard3 from '../component/TrainersCard3'


function Trainers() {
  return (
    <section className="trainers" id="trainers">
    <div className="trainers-container">
      <h1>OUR BEST TRAINERS</h1>
      <p className="description">Meet our team of expert trainers who are here to help you achieve your fitness goals and transform your body.
        Health is a journey.</p>
      <aside className="card">
        {/* animation-card-1 */} 
        <TrainersCard1 /> 
        {/* animation-card-2 */}
        <TrainersCard2 />
        {/* animation-card-3  */}
        <TrainersCard3 />
      </aside>
    </div>
  </section>
  )
}

export default Trainers