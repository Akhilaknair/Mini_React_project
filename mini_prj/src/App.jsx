import React from 'react'
import Card from './components/Card'


const jobOpenings = [
  {
    brandLogo: "https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg",
    companyName: "Google",
    datePosted: "2 days ago",
    roleName: "Frontend Developer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$180/hr",
    location: "Bangalore, India"
  },
  {
    brandLogo: "https://upload.wikimedia.org/wikipedia/commons/4/44/Microsoft_logo.svg",
    companyName: "Microsoft",
    datePosted: "5 days ago",
    roleName: "UI/UX Designer",
    tag1: "Part Time",
    tag2: "Junior Level",
    pay: "$120/hr",
    location: "Hyderabad, India"
  },
  {
    brandLogo: "https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg",
    companyName: "Amazon",
    datePosted: "1 week ago",
    roleName: "React Developer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$200/hr",
    location: "Mumbai, India"
  },
  {
    brandLogo: "data:image/png;base64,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",
    companyName: "Meta",
    datePosted: "3 days ago",
    roleName: "Product Designer",
    tag1: "Remote",
    tag2: "Mid Level",
    pay: "$170/hr",
    location: "Delhi, India"
  },
  {
    brandLogo: "https://upload.wikimedia.org/wikipedia/commons/f/fa/Apple_logo_black.svg",
    companyName: "Apple",
    datePosted: "6 days ago",
    roleName: "iOS Developer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$220/hr",
    location: "Pune, India"
  },
  {
    brandLogo: "https://upload.wikimedia.org/wikipedia/commons/0/08/Netflix_2015_logo.svg",
    companyName: "Netflix",
    datePosted: "4 days ago",
    roleName: "Backend Engineer",
    tag1: "Contract",
    tag2: "Senior Level",
    pay: "$210/hr",
    location: "Chennai, India"
  },
  {
    brandLogo: "data:image/jpeg;base64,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",
    companyName: "Adobe",
    datePosted: "1 day ago",
    roleName: "Graphic Designer",
    tag1: "Part Time",
    tag2: "Junior Level",
    pay: "$110/hr",
    location: "Noida, India"
  },
  {
    brandLogo: "https://upload.wikimedia.org/wikipedia/commons/b/bd/Tesla_Motors.svg",
    companyName: "Tesla",
    datePosted: "2 weeks ago",
    roleName: "Software Engineer",
    tag1: "Full Time",
    tag2: "Mid Level",
    pay: "$190/hr",
    location: "Ahmedabad, India"
  },
  {
    brandLogo: "https://upload.wikimedia.org/wikipedia/commons/1/19/Spotify_logo_without_text.svg",
    companyName: "Spotify",
    datePosted: "5 hours ago",
    roleName: "Mobile App Developer",
    tag1: "Remote",
    tag2: "Senior Level",
    pay: "$160/hr",
    location: "Kolkata, India"
  },
  {
    brandLogo: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAOoAAACUCAMAAACqYkXNAAAAhFBMVEUAcsn///8AbMfg6PX5+/1ikNPv9PpqlNUAb8gAYsSCq9wAacYAZMWDo9oGxv3E1u6/zupFf823y+mnweUAXsN5ndiMseAGy/9YkNNWidEFs/AEoOQErOwAWsIFuPTY5PPO3fBFiNAGv/gDmeAqeMsDkNuWuOJ2o9owfs1lnNiRrd4ucclDU4nIAAAEgUlEQVR4nO3bbXuaOhwG8DQgDSQ9yINMtjFwh4Gs3//7jadAQOzRc80S2vvuiyokwE9E/gQlT58m5J7GhnZ5FNXcCapV+NF6FPWZEq1Cd6CCCiqoWgVUUEEFFdS1AiqooIIK6loBFVRQQQV1rYAKKqiggrpWQAUVVFBBXSugggoqqKCuFVBBBRVUUB8WxrtcWe/7UeU3kNnDqKfIaXNctr4bNf/+80eTn//ett2sz+1SFvVr3turUhn5+qXLt9s23Iu75LdTnX7N/urUf9rcSKWuaTUxDzcf8dul9os5cFBBBfVdqT++fBIqId++t/n66+NTaV+23VYUbJp6Xz4u9aICHKnLS1moGPWhctGFKU/aPcZEaJOciEQomz9Qn8Om3QTGw6TuyBN7OlkbKi2LqEkR19uXO+3jyKmbCOFkbQ1oBKdk6DJQ/aZpeR5QLBSOazTNDddhoYLVhmrv++kvnDDP7B4bnIrCHPuksZhTu3bDdZnI1Rmm641vBU2p/UoN20unvYL+IFymsjyYrybI5Wo0p57TebeAsKtUerxoXs+L+RaolnvZ7ze9RqXPi78Wt3Z8A9TFLffYMpWervwu3ojpVqhWmqrPfX5BtRqqPUrNNMsU955tg5pWXp2dP04RKjVoBsaak41dDD3K2DufvbiQSzEjsQVqQGgzWkb5YTjpVHxSGHaDaYzI+ZHoBtgo9WSjrDnv6k4NhvNiIgf82hG/ixrYlru9GiGUy4m/ufbU1BsbJXKikVxSGevnBupSqTwt+/Ve15yqbpWQB6O5QOVl18WMBaV8+Ev6kiKtP4T1plqlcolGT7LrAlX0b1XDOZSHNt2/wBpWpjn1pLRhVHYNL6lh/7wbHVYim+lONXL1Msx+gyqyt9fm6H6sGuxWKv8vqvZ79a9Ro+3uVT4/ViXVXMxHosoKwvKDxRx1LyGuU8X8DRx1daEVh2IpdLtUW1JfuqXQ01K1VBdR44l5s1RZ3QZyZn+wmqVQtp4FxVBEb5UqAnkhUyXt4Cgv5XLLpO/EwvrSxkxtum0qd4btSoOiuV5NhmtxN0/s+vBMiN++HFZub5rKzuroitWUuLmy7Mz33XHDo8sBF0bynLBNUMcTaduuHXApnq7EdPiMynLH96tJ2akvlR6VofBuxJArgzKTdAOqE2oRlWXh8E1Q6w+mcVkdlb0GCn9cUUTnw2jsWDruvowmu1VfKuGjtR/yZuTlcnw0e+7vUs2oQeoVky89rXzP5i0qI6UczB9uZFBvdsAazlm+Swfq3iY0cM5VVKzzBuZF5jbJ2g9Tv33s+tObiWk3NZNFAnuNC7fZj9Zwe4qx1+EFqAvi3ev4YrEqzdoUom4WuG40u23/7vdX26NOlq6TFuRyKuMiTJIknIyd2Qk5VlV1tid3ZOsZQrlry/v/a1D/Zhjl/O6voG6T+r8CKqigggrqWgEVVFBBBXWtgAoqqKCCulZABRVUUEFdK6CCCiqooK4VUEEFFVRQ1wqooIIKKqhrBVRQQf301J2gWoUfH0V9MrTLPVt/F3Xb+QMPoKD4YTWqDgAAAABJRU5ErkJggg==",
    companyName: "Intel",
    datePosted: "3 weeks ago",
    roleName: "DevOps Engineer",
    tag1: "Full Time",
    tag2: "Junior Level",
    pay: "$140/hr",
    location: "Gurgaon, India"
  }
];


const App = () => {
  return (
    <div className='parent'>
       {
           jobOpenings.map(function(elem){
                return <Card pay={elem.pay} loc={elem.location} company={elem.companyName} t2={elem.tag2} t1={elem.tag1} role={elem.roleName} image={elem.brandLogo} date={elem.datePosted}/>
           })
       }
    </div>
  )
}

export default App
