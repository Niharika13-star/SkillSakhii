// import React from 'react'

// export default function About(props) {
//   return (
//     <div>
//             <div className="container mt-5 my-5">
            
//             <div className="row align-items-center">
//                 <div className="col-md-6">
//                     <img src={props.img} className="img-fluid rounded" alt="About Us"/>
//                 </div>
//                 <div className="col-md-6">
//                     <h2>{props.heading}</h2>
//                     <p>
//                     {props.content}  
//                     </p>
//                 </div>
//             </div>
//         </div>

//     </div>
//   )
// }


// import React from 'react';

// export default function About(props) {
//   return (
//     <div className="py-4" style={{ background: 'linear-gradient(to right, #f8f9fa, #e9ecef)' }}>
//       <div className="container my-4">
//         <div className="row align-items-center shadow-sm rounded-4 p-3 bg-white">
//           <div className="col-md-6 mb-3 mb-md-0">
//             <div className="about-img-wrapper">
//               <img
//                 src={props.img}
//                 className="img-fluid rounded-4"
//                 alt="About Us"
//               />
//             </div>
//           </div>

//           <div className="col-md-6">
//             <h2 className="fw-bold mb-2 text-primary">{props.heading}</h2>
//             <p className="text-muted" style={{ fontSize: '1.05rem', lineHeight: '1.6' }}>
//               {props.content}
//             </p>
//           </div>
//         </div>
//       </div>

//       {/* Image zoom on hover */}
//       <style jsx>{`
//         .about-img-wrapper img {
//           transition: transform 0.3s ease;
//         }
//         .about-img-wrapper img:hover {
//           transform: scale(1.03);
//         }
//       `}</style>
//     </div>
//   );
// }

// import React from 'react';

// const aboutContent = [
//   {
//     img: "about-us1.jpg",
//     heading: "Why SkillSakhi?",
//     content: "Because every woman deserves a nest of opportunities! SKillSakhi empowers lower and middle-class women by connecting them to jobs based on their passions and skills such as sewing, tutoring, cooking, and more."
//   },
//   {
//     img: "about-us2.jpg",
//     heading: "What problem does it solve?",
//     content: "SkillSakhi bridges the gap between skilled women and job opportunities. Many talented women remain unemployed due to lack of awareness or resources. We provide a platform that brings jobs to them!"
//   },
//   {
//     img: "about-us2.png",
//     heading: "How does it work?",
//     content: "Users register and fill in their skills and interests. Our platform then matches them with job listings tailored to their preferences and location. No technical experience required—just talent and passion!"
//   },
//   {
//     img: "about-us3.webp",
//     heading: "Who is it for?",
//     content: "This platform is dedicated to women from modest backgrounds looking for flexible, skill-based, or home-based job opportunities—enabling financial independence and self-worth."
//   }
// ];

// export default function About() {
//   return (
//     <div className="py-4" style={{ background: 'linear-gradient(to right, #f8f9fa, #e9ecef)' }}>
//       <div className="container my-4">
//         {aboutContent.map((section, index) => (
//           <div
//             key={index}
//             className="row align-items-center shadow-sm rounded-4 p-3 bg-white mb-4"
//           >
//             <div className={`col-md-6 mb-3 mb-md-0 ${index % 2 === 1 ? 'order-md-2' : ''}`}>
//               <div className="about-img-wrapper">
//                 <img
//                   src={section.img}
//                   className="img-fluid rounded-4"
//                   alt={`About Section ${index + 1}`}
//                 />
//               </div>
//             </div>

//             <div className="col-md-6">
//               <h2 className="fw-bold mb-2 text-primary">{section.heading}</h2>
//               <p
//                 className="text-muted"
//                 style={{ fontSize: '1.05rem', lineHeight: '1.6' }}
//               >
//                 {section.content}
//               </p>
//             </div>
//           </div>
//         ))}
//       </div>

//       <style jsx>{`
//         .about-img-wrapper img {
//           transition: transform 0.3s ease;
//         }
//         .about-img-wrapper img:hover {
//           transform: scale(1.03);
//         }
//       `}</style>
//     </div>
//   );
// }

import React from 'react';

const aboutContent = [
  {
    img: "about-us1.jpg",
    heading: "Why SkillSakhi?",
    content:
      "Because every woman deserves a nest of opportunities! SkillSakhi empowers lower and middle-class women by connecting them to jobs based on their passions and skills such as sewing, tutoring, cooking, and more.",
  },
  {
    img: "about-us2.jpg",
    heading: "What problem does it solve?",
    content:
      "SkillSakhi bridges the gap between skilled women and job opportunities. Many talented women remain unemployed due to lack of awareness or resources. We provide a platform that brings jobs to them!",
  },
  {
    img: "about-us2.png",
    heading: "How does it work?",
    content:
      "Users register and fill in their skills and interests. Our platform then matches them with job listings tailored to their preferences and location. No technical experience required—just talent and passion!",
  },
  {
    img: "about-us3.webp",
    heading: "Who is it for?",
    content:
      "This platform is dedicated to women from modest backgrounds looking for flexible, skill-based, or home-based job opportunities—enabling financial independence and self-worth.",
  },
];

export default function About() {
  return (
    <div
      className="py-5"
      style={{ background: 'linear-gradient(to right, #f8f9fa, #e9ecef)' }}
    >
      <div className="container">
        {aboutContent.map((section, index) => (
          <div
            key={index}
            className="row align-items-center shadow-lg rounded-4 p-4 mb-5 bg-white"
          >
            {/* Image Section */}
            <div
              className={`col-12 col-md-6 mb-4 mb-md-0 ${
                index % 2 === 1 ? 'order-md-2' : ''
              } text-center`}
            >
              <img
                src={section.img}
                className="img-fluid rounded-4 about-img"
                alt={`About section ${index + 1}`}
                style={{ maxHeight: '300px', objectFit: 'cover' }}
              />
            </div>

            {/* Text Section */}
            <div className="col-12 col-md-6 text-center text-md-start">
              <h3 className="fw-bold text-primary mb-3">{section.heading}</h3>
              <p
                className="text-muted"
                style={{ fontSize: '1.1rem', lineHeight: '1.6' }}
              >
                {section.content}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Hover Effect Style */}
      <style jsx>{`
        .about-img {
          transition: transform 0.3s ease;
        }
        .about-img:hover {
          transform: scale(1.03);
        }
      `}</style>
    </div>
  );
}
