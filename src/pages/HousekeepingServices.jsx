import React from 'react';
import './HousekeepingServices.css';
import housekeepingHero from '../assets/housekeeping_hero.png';
import tileScrubbing from '../assets/tile_scrubbing.png';
import kitchenCleaning from '../assets/kitchen_cleaning.png';
import windowCleaning from '../assets/window_cleaning.png';
import bathroomCleaning from '../assets/bathroom_cleaning.png';

const CleaningServices = () => {
  return (
    <div className="cleaning-services-page">
      {/* Hero Section */}
      <section className="cleaning-hero" style={{ backgroundImage: `url(${housekeepingHero})` }}>
        <div className="hero-overlay">
          <div className="container">
            <h1>HOUSEKEEPING & DEEP CLEANING SERVICES IN NANDYAL, KURNOOL</h1>
            <p>We provide the best cleaning services for home, office, construction sites, and more! We can take on any job at any time. All equipment are included at no extra charge. Please call us today for a FREE ESTIMATE.</p>
          </div>
        </div>
      </section>

      {/* Housekeeping Section */}
      <section className="cleaning-section">
        <div className="container">
          <div className="section-grid">
            <div className="section-image">
              <img src={housekeepingHero} alt="Housekeeping Service" />
            </div>
            <div className="section-content">
              <h2>HOUSEKEEPING SERVICE</h2>
              <p>We provide Housekeeping Services who perform any combination of any cleaning duties to maintain private households or commercial establishments, such as hotels, restaurants, resorts, warehouses, hospitals in a clean and orderly manner. Duties include making replenishing linens, cleaning rooms, halls, walls, cleaning service surface, pipe cleaning, and vacuuming.</p>
              <ul>
                <li>Sweeps, sanitizes, and/or polish floors, using brooms, mops, and/or powered scrubbing and Pressure jet machines.</li>
                <li>Clean rooms, hallways, lobbies, lounges, restrooms, corridors, elevators, stairways, locker rooms and other work areas so that health standards are met.</li>
                <li>Clean rugs, carpets, upholstered furniture, and/or draperies, using vacuum cleaners and/or shampooers.</li>
                <li>Wash windows, walls, ceilings, and woodwork, waxing and polishing as necessary.</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Tile Scrubbing Section */}
      <section className="cleaning-section alternate">
        <div className="container">
          <div className="section-grid reverse">
            <div className="section-image">
              <img src={tileScrubbing} alt="Tile Scrubbing" />
            </div>
            <div className="section-content">
              <h2>TILE SCRUBBING AND POLISHING SERVICES</h2>
              <p>We Provide Tile Scrubbing and Polishing Services in NANDYAL (Urban & rural) we are using heavy-duty mechanical devices like industrial tile scrubber, which rotates nearly 200 to 750 spins per minute. Our professional cleaning team also uses their experience and some industry-specified chemical compounds to polish the tile results. In Nandyal, we are the only local player who is providing tile cleaning and polishing services at affordable rates.</p>
              <p>We understand the every entry have different needs and different budget for their cleaning requirements... So we are always ready to customize our services and provide a flexible cleaning service.</p>
              <p>We are not just like any other housekeeping provider, we are providing deep cleaning services in many famous malls, education institutions and worship places of NANDYAL.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Kitchen Cleaning Section */}
      <section className="cleaning-section">
        <div className="container">
          <div className="section-grid">
            <div className="section-image">
              <img src={kitchenCleaning} alt="Kitchen Cleaning" />
            </div>
            <div className="section-content">
              <h2>KITCHEN AREA DEEP CLEAN SERVICE.</h2>
              <p>We provide Kitchen Area Deep Clean Services in NANDYAL (Urban & rural). We understand the importance of cleanliness in kitchen area, especially if you are running a restaurant or food part then it is the most important part result... So we designed a complete solution for kitchen area deep needs... We cover all the parts of the kitchen including bad order removal and perfect floor...</p>
              <p>In addition, we also apply specialized pest control solutions too. Simply a must for commercial kitchens of any size, the kitchen deep cleaning, we will ensure that your kitchen facilities adhere to vital industry hygiene standards. This provides a safe environment for your employees to work in and the added reassurance that the food you serve to your customers is hygienic and safe for consumption.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Window Cleaning Section */}
      <section className="cleaning-section alternate">
        <div className="container">
          <div className="section-grid reverse">
            <div className="section-image">
              <img src={windowCleaning} alt="Window Cleaning" />
            </div>
            <div className="section-content">
              <h2>FACADE AND WINDOW CLEANING SERVICE</h2>
              <p>We Provide Facade and Window cleaning service in NANDYAL (Urban & rural). When the dust and grime become too much of a visual impediment and home owners suddenly scrounge up a roll of paper towels and a bottle of glass cleaner in a half-hearted attempt to remedy the situation. Unfortunately, glass improperly cleaned results in unsightly streaks and smears that can actually look worse than if the window had just been left untouched.</p>
              <p>Our services can accommodate an Interior, Exterior, or Combined cleaning of windows. As service most window types and the limited ones we do not service, we can provide a referral list. Our window cleaning process will include removal of screens as needed and these can be washed as requested for additional cost. We use a hand mixed formula to wash your windows using proper applicator and squeegee cleaning and followed up with a soft lint-free towel. Window tracks are wiped out for a basic removal of loose debris and rough corners today.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Bathroom Cleaning Section */}
      <section className="cleaning-section">
        <div className="container">
          <div className="section-grid">
            <div className="section-image">
              <img src={bathroomCleaning} alt="Bathroom Cleaning" />
            </div>
            <div className="section-content">
              <h2>TOILET AND BATHROOM CLEANING SERVICES</h2>
              <p>Bathroom is one of the most important places of all. The bathroom is a space which is renovated correctly and will add some value to your home. Every home requires a hygienic, comfortable, yet reliable bathroom today... We will provide you premium bathroom cleaning services along with toiletries, soaps, and fresheners. If you really want to impress others, you must treat your washroom seriously as the rest of your business.</p>
              <p>Our cleaning services provide a comprehensive range of bathroom hygiene products combined with periodic hygiene services designed in order to meet your needs. Whole cleaning also provides you with air fresheners, if you use it will make your bathroom smell fresh. It minimizes and controls unpleasant odors. We have huge range of air fresheners to control fragrance dispersing to suit your preference.</p>
              <p>Our toilet and bathroom cleaning services in NANDYAL (Urban & rural) will take care of the grime and will efficiently restore the shine of your bathroom and will help to maintain the optimum sanitary conditions of your bathroom. We will do extra rinse and flush so that there will be no detergent left after bathroom cleaning and all the areas will be sanitized.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default CleaningServices;
