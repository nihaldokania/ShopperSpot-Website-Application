import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { heroSlides } from '../data/heroSlides'
import '../styles/HeroSlider.css'

function HeroSlider() {
  const [currentSlide, setCurrentSlide] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length)
    }, 5000)

    return () => clearInterval(timer)
  }, [])

  const goToSlide = (index) => {
    setCurrentSlide(index)
  }

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % heroSlides.length)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + heroSlides.length) % heroSlides.length)
  }

  return (
    <div className="hero-slider">
      {heroSlides.map((slide, index) => (
        <div
          key={slide.id}
          className={`slide ${index === currentSlide ? 'active' : ''}`}
          style={{ backgroundImage: `url(${slide.image})` }}
        >
          <div className="slide-overlay"></div>
          <div className="slide-content">
            <h1 className="slide-title">{slide.title}</h1>
            <p className="slide-subtitle">{slide.subtitle}</p>
            <Link to={slide.buttonLink} className="slide-button">
              {slide.buttonText}
            </Link>
          </div>
        </div>
      ))}

      {/* Navigation Arrows */}
      <button className="slider-arrow prev" onClick={prevSlide}>
        ‹
      </button>
      <button className="slider-arrow next" onClick={nextSlide}>
        ›
      </button>

      {/* Dots Navigation */}
      <div className="slider-dots">
        {heroSlides.map((_, index) => (
          <button
            key={index}
            className={`dot ${index === currentSlide ? 'active' : ''}`}
            onClick={() => goToSlide(index)}
          />
        ))}
      </div>
    </div>
  )
}

export default HeroSlider