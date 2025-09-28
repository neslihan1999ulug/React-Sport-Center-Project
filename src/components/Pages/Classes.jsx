import React from 'react'
import { useState } from 'react'
import ClassesInfo from '../component/ClassesInfo'

function Classes() {
const categories = [
  {
    id: 1,
    title1: "Why are your Yoga?",
    desc1: `Lorem ipsum dolor sit amet, consectetur adipisicing elit. Esse enim alias debitis ducimus tenetur? Veniam autem fugiat necessitatibus cupiditate! Obcaecati dolores repellendus possimus quidem quo!`,
    title2: "When comes Yoga Your Time.",
    desc2: `Saturday-Sunday: 08:00am - 10:00am
          Monday-Tuesday: 10:00am - 12:00pm
          Wednesday-Friday: 03:00pm - 06:00pm`,
    category: "Yoga",
    img:
      "/images/yoga.jpg",
  },
  {
     id: 2,
    title1: "Why are your Group?",
    desc1: `Lorem ipsum dolor sit amet, dolores repellendus possimus quidem quo! consectetur adipisicing elit. Veniam autem fugiat necessitatibus cupiditate! Obcaecati Esse enim alias debitis ducimus tenetur? `,
    title2: "When comes Group Your Time.",
    desc2: `Saturday-Sunday: 08:00am - 10:00am
          Monday-Tuesday: 10:00am - 12:00pm
          Wednesday-Friday: 03:00pm - 06:00pm`,
    category: "Group",
    img:
      "/images/group.webp",
  },
  {
     id: 3,
    title1: "Why are your Solo?",
    desc1: `Lorem ipsum dolor sit amet,Veniam autem fugiat necessitatibus cupiditate! Obcaecati dolores repellendus possimus quidem quo! consectetur adipisicing elit. Esse enim alias debitis ducimus tenetur? `,
    title2: "When comes Solo Your Time.",
    desc2: `Saturday-Sunday: 08:00am - 10:00am
          Monday-Tuesday: 10:00am - 12:00pm
          Wednesday-Friday: 03:00pm - 06:00pm`,
    category: "Solo",
    img:
      "/images/solo.jpg",
  },
  {
     id: 4,
    title1: "Why are your Stretching?",
    desc1: `Lorem ipsum dolor sit amet, consectetur adipisicing elit. Esse enim alias debitis ducimus tenetur? Veniam autem fugiat necessitatibus cupiditate! Obcaecati dolores repellendus possimus quidem quo!`,
    title2: "When comes Stretching Your Time.",
    desc2: `Saturday-Sunday: 08:00am - 10:00am
          Monday-Tuesday: 10:00am - 12:00pm
          Wednesday-Friday: 03:00pm - 06:00pm`,
    category: "Stretching",
    img:
      "/images/stret.webp",
  },

];


    const buttons = ["Yoga", "Group", "Solo", "Stretching"];
    const [activeCategory, setActiveCategory] = useState("Yoga");
    const filteredCategories = categories.filter((item) => item.category === activeCategory);


  return (
    <section className="classes" id="classes">
      <div className="classes-container">
        <ClassesInfo />
        <div className="classes-btn">
          {buttons.map((cat, idx) => (
            <button 
              key={cat} 
              className={`classes-btn-category ${activeCategory === cat ? 'active' : ''}`}
              onClick={() => setActiveCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>
        <div className="classes-choosen">
          {filteredCategories.map((item) => (
            <div className="class-change" key={item.id}>
              <div>
                <h2>{item.title1}</h2>
                <p>{item.desc1}</p>
                <h2>{item.title2}</h2>
                <pre>{item.desc2}</pre>
              </div>
              <div>
                <img src={item.img} alt={`${item.category}-image`} />
              </div>
            </div>
          ))}
        </div>
      </div>
  </section>
  )
}

export default Classes