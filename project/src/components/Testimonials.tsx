import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Star, Quote } from 'lucide-react';

// // const Testimonials = () => {
//   const [currentTestimonial, setCurrentTestimonial] = useState(0);

// //   const testimonials = [
//     // {
//     //   name: 'Sarah Johnson',
//     //   company: 'TechStart Solutions',
//     //   role: 'CEO',
//     //   content:
//         // 'Tek Digitals transformed our online presence completely. Our website traffic increased by 300% and lead generation by 250% within six months.',
//     //   rating: 5,
//     //   image:
//         // 'https://images.pexels.com/photos/733872/pexels-photo-733872.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&dpr=1',
//     // },
//     // {
//     //   name: 'Michael Chen',
//     //   company: 'Growth Ventures',
//     //   role: 'Marketing Director',
//     //   content:
//         // 'The strategic approach and attention to detail from Tek Digitals exceeded our expectations. They truly understand what drives results.',
//     //   rating: 5,
//     //   image:
//         // 'https://images.pexels.com/photos/1043471/pexels-photo-1043471.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&dpr=1',
//     // },
//     // {
//     //   name: 'Emma Rod/riguez',
//     //   company: 'Innovative Designs',
//     //   role: 'Founder',
//     //   content:
//         // 'Working with Tek/ Digitals was game-changing. Their creative campaigns helped us reach new markets and achieve record-breaking sales.',
//     //   rating: 5,
//     //   image:
//         // 'https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&dpr=1',
//     // },
// //   ];

// //   const nextTestimonial = () => {
//     // setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
// //   };

// //   const prevTestimonial = () => {
//     // setCurrentTestimonial(
//     //   (prev) => (prev - 1 + testimonials.length) % testimonials.length
//     // );
// //   };

// //   const currentTest = testimonials[currentTestimonial];

// //   return (
//     <section className="py-20 bg-white text-black">
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//         {/* Heading */}
//         <div className="text-center mb-16">
//           <h2 className="text-4xl font-bold mb-4" style={{ color: 'firebrick' }}>
//             Why choose Tek Digitals as your Marketing partner?
//           </h2>
//           <p className="text-xl text-black max-w-3xl mx-auto">
//             When you partner with our agency, our team of digital and marketing experts takes a marketing approach to elevate your message and your brand. By building and growing relationships online, you will see increased traffic with qualified and truly engaged leads.
//           </p>
//         </div>

//         {/* Testimonial Card */}
//         <div className="max-w-4xl mx-auto">
//           <div className="rounded-3xl shadow-xl p-8 md:p-12 relative overflow-hidden bg-white border border-gray-200">
//             {/* Background Quote Icon */}
//             <Quote className="absolute top-6 right-6 h-12 w-12 text-gray-300" />

//             <div className="text-center">
//               {/* Stars */}
//               <div className="flex justify-center mb-6">
//                 {/* {[...Array(currentTest.rating)].map((_, i) => ( */}
//                   {/* <Star key={i} className="h-6 w-6 text-yellow-400 fill-current" /> */}
//                 {/* ))} */}
//               </div>

//               {/* Quote */}
//               <blockquote className="text-2xl md:text-3xl font-medium leading-relaxed mb-8 text-black">
//                 {/* "{currentTest.content}" */}
//               </blockquote>

//               {/* Client Info */}
//               <div className="flex items-center justify-center space-x-4">
//                 <img
//                 //   src={currentTest.image}
//                 //   alt={currentTest.name}
//                   className="w-16 h-16 rounded-full object-cover"
//                 />
//                 <div className="text-left">
//                   <div className="font-semibold text-lg" style={{ color: 'firebrick' }}>
//                     {/* {currentTest.name} */}
//                   </div>
//                   <div className="font-medium" style={{ color: 'steelblue' }}>
//                     {/* {currentTest.role} */}
//                   </div>
//                   {/* <div className="text-black">{currentTest.company}</div> */}
//                 </div>
//               </div>
//             </div>

//             {/* Navigation Arrows */}
//             <button
//             //   onClick={prevTestimonial}
//             //   className="absolute left-4 top-1/2 transform -translate-y-1/2 p-3 rounded-full shadow-lg transition-all duration-300"
//             //   style={{ backgroundColor: 'steelblue', color: 'white' }}
//             >
//               <ChevronLeft className="h-6 w-6" />
//             </button>

//             <button
//             //   onClick={nextTestimonial}
//               className="absolute right-4 top-1/2 transform -translate-y-1/2 p-3 rounded-full shadow-lg transition-all duration-300"
//               style={{ backgroundColor: 'steelblue', color: 'white' }}
//             >
//               <ChevronRight className="h-6 w-6" />
//             </button>
//           </div>

//           {/* Dots Indicator */}
//           <div className="flex justify-center space-x-3 mt-8">
//             {/* {testimonials.map((_, index) => ( */}
//               <button
//                 // {/* key={index} */}
//                 // {/* onClick={() => setCurrentTestim/onial(index)} */}
//                 // {/* className={`w-3 h-3 rounded-full transition-all duration-300 ${ */}
//                 //   {/* index === currentTestimonial ? 'w-8' : '' */}
//                 // {/* }`} */}
//                 style={{
//                 //   backgroundColor:
//                     // index === currentTestimonial ? 'steelblue' : 'gray',
//                 }}
//               />
//             {/* ))} */}
//           </div>
//         </div>
//       </div>
//     </section>
// //   );
// // };

// export default Testimonials;
