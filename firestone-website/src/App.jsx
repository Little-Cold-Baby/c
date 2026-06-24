import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import FeaturedVideos from './components/FeaturedVideos';
import DomeGallery from './components/DomeGallery';
import FooterContact from './components/FooterContact';

export default function App() {
  return (
    <main className="relative bg-[#0a0a0a]">
      <Navbar />
      <HeroSection />
      <AboutSection />
      <FeaturedVideos />
      <section className="relative section-padding">
        <div className="container-wide mb-8 md:mb-12">
          <p className="text-gold text-xs tracking-[0.3em] mb-4">PORTFOLIO</p>
          <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold tracking-tight">
            作品<span className="text-white/20">集</span>
          </h2>
        </div>
        <div style={{ width: '100%', height: '70vh', height: '70dvh', position: 'relative' }}>
          <DomeGallery
            fit={0.55}
            images={[
              { src: '/images/portfolio/0U7A8154-opq3387650402.jpg', alt: '作品' },
              { src: '/images/portfolio/0U7A8201-opq3387772522.jpg', alt: '作品' },
              { src: '/images/portfolio/1A3A9967-opq3351561224.jpg', alt: '作品' },
              { src: '/images/portfolio/1A3A9978-opq3351539458.jpg', alt: '作品' },
              { src: '/images/portfolio/AD0_0847-opq3688388091.jpg', alt: '作品' },
              { src: '/images/portfolio/AD0_6916-opq3729919436.jpg', alt: '作品' },
              { src: '/images/portfolio/AD0_7059-opq3730265941.jpg', alt: '作品' },
              { src: '/images/portfolio/AD0_7582-opq3731376357.jpg', alt: '作品' },
              { src: '/images/portfolio/AD0_7851-opq3731529201.jpg', alt: '作品' },
              { src: '/images/portfolio/AD0_7944-opq3731589553.jpg', alt: '作品' },
              { src: '/images/portfolio/AD0_8630.jpg', alt: '作品' },
              { src: '/images/portfolio/AD0_8768-opq3685233047.jpg', alt: '作品' },
              { src: '/images/portfolio/AD0_9530-opq3685516221.jpg', alt: '作品' },
              { src: '/images/portfolio/AD0_9589-opq3685614232.jpg', alt: '作品' },
              { src: '/images/portfolio/DSC00028.jpg', alt: '作品' },
              { src: '/images/portfolio/DSC00561.jpg', alt: '作品' },
              { src: '/images/portfolio/DSC00569.jpg', alt: '作品' },
              { src: '/images/portfolio/DSC00755.jpg', alt: '作品' },
              { src: '/images/portfolio/DSC00806.jpg', alt: '作品' },
              { src: '/images/portfolio/DSC02417.jpg', alt: '作品' },
              { src: '/images/portfolio/DSC03119.jpg', alt: '作品' },
              { src: '/images/portfolio/DSC04046.JPG', alt: '作品' },
              { src: '/images/portfolio/DSC04284.JPG', alt: '作品' },
              { src: '/images/portfolio/DSC06897.jpg', alt: '作品' },
              { src: '/images/portfolio/DSC07645.jpg', alt: '作品' },
              { src: '/images/portfolio/DSC07772.jpg', alt: '作品' },
              { src: '/images/portfolio/DSC07820.jpg', alt: '作品' },
              { src: '/images/portfolio/DSC08648-opq4053329331 (1).jpg', alt: '作品' },
              { src: '/images/portfolio/DSC09391-opq4054246378.jpg', alt: '作品' },
              { src: '/images/portfolio/DSC09842.jpg', alt: '作品' },
              { src: '/images/portfolio/DSC09852.jpg', alt: '作品' },
              { src: '/images/portfolio/DSC_0122.jpg', alt: '作品' },
              { src: '/images/portfolio/DSC_8379.jpg', alt: '作品' },
              { src: '/images/portfolio/GONG2250-opq3522393755.jpg', alt: '作品' },
              { src: '/images/portfolio/GONG2361-opq3522475273.jpg', alt: '作品' },
              { src: '/images/portfolio/IMG_6237.JPG', alt: '作品' },
              { src: '/images/portfolio/IMG_6249.JPG', alt: '作品' },
              { src: '/images/portfolio/M4_00090.jpg', alt: '作品' },
              { src: '/images/portfolio/M4_02039-opq4124951298.jpg', alt: '作品' },
              { src: '/images/portfolio/M4_02158-opq4125271680.jpg', alt: '作品' },
              { src: '/images/portfolio/M4_02188-opq4125293787.jpg', alt: '作品' },
              { src: '/images/portfolio/M4_06307-opq4059452740.jpg', alt: '作品' },
              { src: '/images/portfolio/M4_08245.jpg', alt: '作品' },
              { src: '/images/portfolio/M4_08380.jpg', alt: '作品' },
              { src: '/images/portfolio/M4_08383.jpg', alt: '作品' },
              { src: '/images/portfolio/M4_08621.jpg', alt: '作品' },
              { src: '/images/portfolio/M4_08627.jpg', alt: '作品' },
              { src: '/images/portfolio/M4_08847.jpg', alt: '作品' },
              { src: '/images/portfolio/M4_08871.jpg', alt: '作品' },
              { src: '/images/portfolio/M4_09863.jpg', alt: '作品' },
              { src: '/images/portfolio/M4_09998.jpg', alt: '作品' },
              { src: '/images/portfolio/WechatIMG346-opq4054568406.jpg', alt: '作品' },
              { src: '/images/portfolio/XYR01674.jpg', alt: '作品' },
              { src: '/images/portfolio/XYR01965.jpg', alt: '作品' },
              { src: '/images/portfolio/XYR02563.jpg', alt: '作品' },
              { src: '/images/portfolio/ZJS_1451-opq3597477802.jpg', alt: '作品' },
              { src: '/images/portfolio/ZJS_1464-opq3597537291.jpg', alt: '作品' },
              { src: '/images/portfolio/ZJS_2047-opq3598078840.jpg', alt: '作品' },
              { src: '/images/portfolio/ZJS_2091-opq3598098132.jpg', alt: '作品' },
              { src: '/images/portfolio/ZJS_2412-opq3598090050.jpg', alt: '作品' },
              { src: '/images/portfolio/ZJS_3048-opq3599334775.jpg', alt: '作品' },
              { src: '/images/portfolio/_LZP7128-opq3388409999.jpg', alt: '作品' },
              { src: '/images/portfolio/db70af1cca3c9984183ef1337752792f.jpg', alt: '作品' },
              { src: '/images/portfolio/x.JPG', alt: '作品' },
              { src: '/images/portfolio/人像.JPG', alt: '作品' },
            ]}
            overlayBlurColor="#0a0a0a"
            grayscale={false}
            imageBorderRadius="10px"
            openedImageBorderRadius="14px"
            openedImageWidth="380px"
            openedImageHeight="500px"
          />
        </div>
      </section>
      <FooterContact />
    </main>
  );
}
