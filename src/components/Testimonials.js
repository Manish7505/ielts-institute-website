import React, { useState, useEffect } from 'react';

const Testimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);

  const testimonials = [
    {
      name: "Sarah Johnson",
      role: "Medical Student",
      bandScore: "8.5",
      image: "SJ",
      content: "The AI-powered speaking practice was a game-changer for me. I improved from 6.5 to 8.5 in just 3 months. The personalized feedback helped me identify and fix my pronunciation issues quickly.",
      rating: 5,
      improvement: "+2.0",
      duration: "3 months",
      video: false
    },
    {
      name: "Ahmed Hassan",
      role: "Software Engineer",
      bandScore: "7.5",
      image: "AH",
      content: "The mock tests were incredibly accurate to the real exam. I felt confident on test day because I had practiced with identical question types. The detailed score reports helped me focus on my weak areas.",
      rating: 5,
      improvement: "+1.5",
      duration: "2 months",
      video: false
    },
    {
      name: "Maria Rodriguez",
      role: "Business Analyst",
      bandScore: "8.0",
      image: "MR",
      content: "The expert guidance from certified instructors made all the difference. They provided strategies I never knew existed. The writing feedback was particularly helpful - I improved my task response significantly.",
      rating: 5,
      improvement: "+1.5",
      duration: "4 months",
      hasImage: true,
      video: true
    },
    {
      name: "David Chen",
      role: "PhD Student",
      bandScore: "9.0",
      image: "DC",
      content: "I achieved a perfect 9.0 band score! The comprehensive study materials and personalized coaching were exceptional. The AI feedback was incredibly detailed and helped me perfect my speaking skills.",
      rating: 5,
      improvement: "+2.5",
      duration: "6 months",
      video: true
    },
    {
      name: "Emma Thompson",
      role: "Marketing Manager",
      bandScore: "7.0",
      image: "ET",
      content: "As a working professional, the flexible schedule and mobile app were perfect. I could practice during my commute and lunch breaks. The progress tracking kept me motivated throughout my journey.",
      rating: 5,
      improvement: "+1.0",
      duration: "5 months",
      video: false
    }
  ];

  // Auto-play carousel
  useEffect(() => {
    if (isPlaying) {
      const interval = setInterval(() => {
        setCurrentIndex((prevIndex) => 
          prevIndex === testimonials.length - 1 ? 0 : prevIndex + 1
        );
      }, 5000);
      return () => clearInterval(interval);
    }
  }, [isPlaying, testimonials.length]);

  const goToSlide = (index) => {
    setCurrentIndex(index);
    setIsPlaying(false);
  };

  const nextSlide = () => {
    setCurrentIndex(currentIndex === testimonials.length - 1 ? 0 : currentIndex + 1);
    setIsPlaying(false);
  };

  const prevSlide = () => {
    setCurrentIndex(currentIndex === 0 ? testimonials.length - 1 : currentIndex - 1);
    setIsPlaying(false);
  };

  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, index) => (
      <svg
        key={index}
        className={`w-5 h-5 ${index < rating ? 'text-yellow-400' : 'text-gray-300'}`}
        fill="currentColor"
        viewBox="0 0 20 20"
      >
        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
      </svg>
    ));
  };

  return (
    <section id="testimonials" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            What Our Students
            <span className="text-gradient"> Say</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Don't just take our word for it. Here's what our successful students have to say about their IELTS journey with us.
          </p>
        </div>

        {/* Testimonials Carousel */}
        <div className="relative max-w-6xl mx-auto">
          {/* Main Testimonial Display */}
          <div className="relative overflow-hidden rounded-2xl bg-white shadow-2xl">
            <div 
              className="flex transition-transform duration-500 ease-in-out"
              style={{ transform: `translateX(-${currentIndex * 100}%)` }}
            >
              {testimonials.map((testimonial, index) => (
                <div key={index} className="w-full flex-shrink-0 p-8 md:p-12">
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
                    {/* Left Side - Content */}
                    <div className="space-y-6">
                      {/* Header */}
                      <div className="flex items-center space-x-4">
                        {testimonial.hasImage ? (
                          <div className="w-16 h-16 rounded-full overflow-hidden ring-4 ring-primary-200 shadow-lg">
                            <img 
                              src="/hero-student.png" 
                              alt={testimonial.name}
                              className="w-full h-full object-cover"
                            />
                          </div>
                        ) : (
                          <div className="w-16 h-16 bg-gradient-to-r from-primary-600 to-secondary-600 rounded-full flex items-center justify-center text-white font-bold text-xl">
                            {testimonial.image}
                          </div>
                        )}
                        <div>
                          <h4 className="text-xl font-bold text-gray-900">{testimonial.name}</h4>
                          <p className="text-gray-600">{testimonial.role}</p>
                        </div>
                      </div>

                      {/* Rating */}
                      <div className="flex items-center space-x-1">
                        {renderStars(testimonial.rating)}
                        <span className="ml-2 text-sm text-gray-600">({testimonial.rating}/5)</span>
                      </div>

                      {/* Content */}
                      <blockquote className="text-lg text-gray-700 leading-relaxed italic">
                        "{testimonial.content}"
                      </blockquote>

                      {/* Stats */}
                      <div className="grid grid-cols-3 gap-4 pt-4">
                        <div className="text-center">
                          <div className="text-2xl font-bold text-primary-600">{testimonial.bandScore}</div>
                          <div className="text-xs text-gray-600">Final Score</div>
                        </div>
                        <div className="text-center">
                          <div className="text-2xl font-bold text-green-600">{testimonial.improvement}</div>
                          <div className="text-xs text-gray-600">Improvement</div>
                        </div>
                        <div className="text-center">
                          <div className="text-2xl font-bold text-blue-600">{testimonial.duration}</div>
                          <div className="text-xs text-gray-600">Study Time</div>
                        </div>
                      </div>
                    </div>

                    {/* Right Side - Visual */}
                    <div className="relative">
                      <div className="bg-gradient-to-br from-primary-50 to-secondary-50 rounded-2xl p-8 text-center">
                        <div className="w-32 h-32 mx-auto mb-6 bg-gradient-to-r from-primary-600 to-secondary-600 rounded-full flex items-center justify-center text-white text-4xl font-bold">
                          {testimonial.bandScore}
                        </div>
                        <h3 className="text-xl font-bold text-gray-900 mb-2">Band Score Achieved</h3>
                        <p className="text-gray-600 mb-4">After {testimonial.duration} of dedicated study</p>
                        
                        {/* Video Testimonial Button */}
                        {testimonial.video && (
                          <button className="bg-white text-primary-600 px-6 py-2 rounded-lg font-semibold hover:shadow-lg transition-all duration-300 flex items-center space-x-2 mx-auto">
                            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                              <path d="M8 5v10l8-5-8-5z" />
                            </svg>
                            <span>Watch Video</span>
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Navigation Arrows */}
            <button
              onClick={prevSlide}
              className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white/90 hover:bg-white text-gray-600 hover:text-primary-600 p-3 rounded-full shadow-lg transition-all duration-300"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <button
              onClick={nextSlide}
              className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white/90 hover:bg-white text-gray-600 hover:text-primary-600 p-3 rounded-full shadow-lg transition-all duration-300"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>

            {/* Play/Pause Button */}
            <button
              onClick={() => setIsPlaying(!isPlaying)}
              className="absolute top-4 right-4 bg-white/90 hover:bg-white text-gray-600 hover:text-primary-600 p-2 rounded-full shadow-lg transition-all duration-300"
            >
              {isPlaying ? (
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zM7 8a1 1 0 012 0v4a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v4a1 1 0 102 0V8a1 1 0 00-1-1z" clipRule="evenodd" />
                </svg>
              ) : (
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" />
                </svg>
              )}
            </button>
          </div>

          {/* Dots Indicator */}
          <div className="flex justify-center space-x-2 mt-8">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  index === currentIndex 
                    ? 'bg-primary-600 scale-125' 
                    : 'bg-gray-300 hover:bg-gray-400'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Stats Section */}
        <div className="mt-20 bg-white rounded-3xl p-8 md:p-12 shadow-xl">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold text-primary-600 mb-2">10,000+</div>
              <div className="text-gray-600">Students Trained</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-primary-600 mb-2">98%</div>
              <div className="text-gray-600">Success Rate</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-primary-600 mb-2">7.5</div>
              <div className="text-gray-600">Average Band Score</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-primary-600 mb-2">50+</div>
              <div className="text-gray-600">Countries</div>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="mt-16 text-center">
          <h3 className="text-3xl font-bold text-gray-900 mb-4">
            Ready to Join Our Success Stories?
          </h3>
          <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
            Start your IELTS preparation journey today and become one of our success stories.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="btn-primary text-lg px-8 py-4">
              Start Free Trial
            </button>
            <button className="btn-secondary text-lg px-8 py-4">
              View All Testimonials
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
