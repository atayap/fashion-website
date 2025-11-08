// src/pages/About.js
import React from 'react';
import './About.css';
import about from './about/about-us.png'

const About = () => {
  return (
    <div className="about">
      <div className="container">
        <h1 className="about-title">ABOUT</h1>
        
        <div className="about-content">
          
          {/* Bagian teks (kiri) */}
          <div className="about-text">
            <p>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed diam nonummy nibh euismod 
              tincidunt ut laoreet dolore magna aliquam erat volutpat. Ut wisi enim ad minim veniam, 
              quis nostrud exerci tation ullamcorper suscipit lobortis nisl.
            </p>
            <p>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed diam nonummy nibh euismod 
              tincidunt ut laoreet dolore magna aliquam erat volutpat. Lorem ipsum dolor sit amet, 
              consectetuer adipiscing elit, sed diam nonummy nibh euismod tincidunt ut laoreet dolore 
              magna aliquam erat volutpat.
            </p>
            <p>     
                Ut wisi enim ad minim veniam, quis nostrud exerci tation ullamcorper
                suscipit lobortis ni lorem ipsumsl lorem ipsum dolor sit amet consectetuer adipiscing elit, sed diam nonummy nibh euismod
                tincidunt ut laoreet dolore magna aliquam erat volutpat lorem ipsum dolor sit amet consectetuer adipiscing elit, sed diam nonummy nibh euismod
                tincidunt ut laoreet dolore magna aliquam erat volutpat Lorem ipsum dolor sit amet, consectetuer adipiscing elit, sed diam nonummy nibh euismod tincidunt ut laoreet dolore
                magna aliquam erat volutpat
            </p>
            <p> 
                Duis autem vel eum iriure dolor in hendrerit in vulputate velit esse
                molestie consequat, vel illum dolore eu feugiat nulla facilisis at vero eros et accumsan et iusto odio dignissim qui blandit praesent luptatum zzril delenit augue duis dolore te feugait nulla facilisi nam liber tempor cum soluta nobis eleifend option congue nihil imperdiet doming id quod mazim placerat facer possim assum. Typi non habent claritatem insitam; est usus legentis in iis qui facit eorum claritatem.
                Investigationes demonstraverunt lectores legere me lius quod ii legunt saepius.

            </p>
          </div>
          
          {/* Bagian gambar (kanan) - ukuran 500x800px */}
          <div className="about-image">
            <img 
              src={about} 
              alt="About Us" 
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover' // Penting untuk crop yang tepat
              }}
            />
          </div>
          
        </div>
      </div>
    </div>
  );
};

export default About;