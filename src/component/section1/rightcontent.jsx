import React from 'react'
import Rightcard from './rightcard'
const cardsData = [
  {
    id: 1,
    img: "https://plus.unsplash.com/premium_photo-1661688791119-418b28a3ca60?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTd8fG9mZmljZSUyMHdvcmtlcnxlbnwwfHwwfHx8MA%3D%3D",
    description: "Explore new ideas and expand your creativity with unique concepts.",
    tag: "Recommended"
  },
  {
    id: 2,
    img: "https://images.unsplash.com/photo-1507206130118-b5907f817163?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTZ8fG9mZmljZSUyMHdvcmtlcnxlbnwwfHwwfHx8MA%3D%3D",
    description: "Discover something fresh and exciting every single day.",
    tag: "Trending"
  },
  {
    id: 3,
    img: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjZ8fG9mZmljZSUyMHdvcmtlcnxlbnwwfHwwfHx8MA%3D%3D",
    description: "Handpicked content just for you to enjoy and learn from.",
    tag: "For You"
  },
  {
    id: 4,
    img: "https://plus.unsplash.com/premium_photo-1682141308411-29d7662447cb?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mjl8fG9mZmljZSUyMHdvcmtlcnxlbnwwfHwwfHx8MA%3D%3D",
    description: "Boost your productivity with these powerful ideas.",
    tag: "Top Picks"
  },
  {
    id: 5,
    img: "https://images.unsplash.com/photo-1590650153855-d9e808231d41?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MzJ8fG9mZmljZSUyMHdvcmtlcnxlbnwwfHwwfHx8MA%3D%3D",
    description: "Dive into creative visuals and inspiring stories.",
    tag: "Featured"
  },
  {
    id: 6,
    img: "https://images.unsplash.com/photo-1590650516494-0c8e4a4dd67e?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mzl8fG9mZmljZSUyMHdvcmtlcnxlbnwwfHwwfHx8MA%3D%3D",
    description: "Upgrade your skills with curated content.",
    tag: "Curated"
  },
  {
    id: 7,
    img: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MzF8fG9mZmljZSUyMHdvcmtlcnxlbnwwfHwwfHx8MA%3D%3D",
    description: "Find hidden gems and interesting discoveries.",
    tag: "Discover"
  },
  {
    id: 8,
    img: "https://media.istockphoto.com/id/1150096021/photo/smiling-mature-manager-sitting-at-creative-office.webp?a=1&b=1&s=612x612&w=0&k=20&c=EeyO5sFhpLAVxaUqbzZdQDRCLU4negYbSGYO6UJwc1Q=",
    description: "Content tailored to match your interests.",
    tag: "Personalized"
  },
  {
    id: 9,
    img: "https://media.istockphoto.com/id/1475088044/photo/cheerful-mid-adult-woman-along-with-her-coworkers-working-on-a-laptop-in-an-office-cubicle.webp?a=1&b=1&s=612x612&w=0&k=20&c=DIwXqGOcHUM5JmC7shLjt8d-gHN_fl_ErV1Hi3n0tJg=",
    description: "Explore popular and trending ideas worldwide.",
    tag: "Popular"
  },
  {
    id: 10,
    img: "https://plus.unsplash.com/premium_photo-1683120771579-c3e6cef11ac8?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MzN8fG9mZmljZSUyMHdvcmtlcnxlbnwwfHwwfHx8MA%3D%3D",
    description: "Fresh content to keep you inspired daily.",
    tag: "New"
  }
];
function Rightcontent() {
  return (
    <div className="h-full w-full overflow-x-auto mt-8">
  <div className="flex gap-4 w-max">
    
    {cardsData.map((elem) => (
      <Rightcard
        key={elem.id}
        src={elem.img}
        des={elem.description}
        tag={elem.tag}
        id={elem.id}
      />
    ))}

  </div>
</div>
  )
}

export default Rightcontent
