
import Slider from "react-slick";
import "slick-carousel/slick/slick.css"; 
import "slick-carousel/slick/slick-theme.css";
import marriageSite from '../assets/marriage-site.jpg';
import carSite from '../assets/car-site.jpg';
import cloudSite from '../assets/cloud-site.jpg';
import medicalSite from '../assets/medical-site.jpg';

const works = [
  {
    title: "Marriage Therapy Site",
    img: marriageSite,
    url: "https://yourlink.com"
  },
  {
    title: "X70 Intelligence",
    img: carSite,
    url: "https://yourlink.com"
  },
  {
    title: "Cloud Design Platform",
    img: cloudSite,
    url: "https://yourlink.com"
  },
  {
    title: "Medical Service",
    img: medicalSite,
    url: "https://yourlink.com"
  }
];
  
function Works() {
  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 3, // shows 3 items at a time
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000,
    responsive: [
      {
        breakpoint: 768, // tablet
        settings: {
          slidesToShow: 2,
        },
      },
      {
        breakpoint: 480, // mobile
        settings: {
          slidesToShow: 1,
        },
      },
    ],
  };

  return (
    <section className="px-10 width-section">
      <h2 className="text-xl font-bold mb-4 text-center">Works</h2>
      <Slider {...settings}>
        {works.map((work, i) => (
          <div key={i} className="px-2">
            <a href={work.url} target="_blank" rel="noreferrer" className="focus:outline-none">
            <div className="p-[3px] bg-gradient-to-r from-red-800 via-red-600 to-red-800 rounded-lg hover:shadow-red-600/50 hover:shadow-lg transition-all">
              <img
                src={work.img}
                alt={work.title}
                className="rounded-lg border-2 border-red-500 hover:scale-105 transition w-full h-auto focus:outline-none"
              />
              </div>
            </a>
          </div>
        ))}
      </Slider>
    </section>
  );
}

export default Works;