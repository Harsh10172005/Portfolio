import React, { useState } from 'react';
import { PROJECTS } from '../data/projects';

export default function Work() {
  const [filter, setFilter] = useState('all');

  const filteredProjects = PROJECTS.filter((p) => {
    if (filter === 'all') return true;
    return p.category.includes(filter);
  });

  return (
    <>
      <div className="mouse-pos-list-image no-select">
        <div className="mouse-pos-list-image-bounce overlay">
          <div className="float-image-wrap">
            {PROJECTS.map((p, idx) => (
              <li key={p.id} className="mouse-pos-list-image-inner" data-project={p.id} data-index={idx}>
                <div
                  className="overlay overlay-image"
                  style={{
                    backgroundImage: `url(${p.svg})`,
                    backgroundPosition: 'center center',
                    backgroundRepeat: 'no-repeat',
                    backgroundSize: 'cover',
                    backgroundColor: p.bgColor
                  }}
                ></div>
              </li>
            ))}
          </div>
        </div>
      </div>
      <div className="mouse-pos-list-btn no-select"></div>
      <div className="mouse-pos-list-span no-select"><p>View</p></div>

      <div className="main-wrap" id="work">
        <header className="section default-header work-header">
          <div className="container medium">
            <div className="row">
              <div className="flex-col once-in">
                <h1><span>Creating next level </span><span>digital products</span></h1>
              </div>
            </div>
          </div>
        </header>

        <section className="section work-filters">
          <div className="container once-in">
            <div className="filter-row">
              <div className="toggle-row">
                <div
                  className={`btn btn-normal all-btn ${filter === 'all' ? 'active' : ''}`}
                  onClick={() => setFilter('all')}
                >
                  <div className="btn-click magnetic" data-strength="25" data-strength-text="15">
                    <div className="btn-fill"></div>
                    <span className="btn-text">
                      <span className="btn-text-inner change">All</span>
                    </span>
                  </div>
                </div>
                <div
                  className={`btn btn-normal design-btn ${filter === 'design' ? 'active' : ''}`}
                  onClick={() => setFilter('design')}
                >
                  <div className="btn-click magnetic" data-strength="25" data-strength-text="15">
                    <div className="btn-fill"></div>
                    <span className="btn-text">
                      <span className="btn-text-inner change">
                        Design<div className="count-nr">1</div>
                      </span>
                    </span>
                  </div>
                </div>
                <div
                  className={`btn btn-normal development-btn ${filter === 'development' ? 'active' : ''}`}
                  onClick={() => setFilter('development')}
                >
                  <div className="btn-click magnetic" data-strength="25" data-strength-text="15">
                    <div className="btn-fill"></div>
                    <span className="btn-text">
                      <span className="btn-text-inner change">
                        Development<div className="count-nr">3</div>
                      </span>
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="section-wrap section-wrap-work once-in">
          {/* VIEW A: List Rows */}
          <section className="section work-grid small-work-grid grid-fade grid-rows-part visible grid-fade-in">
            <div className="container">
              <div className="grid-sub-title">
                <div className="flex-col"><h5>Project</h5></div>
                <div className="flex-col"><h5>Location</h5></div>
                <div className="flex-col"><h5>Services</h5></div>
                <div className="flex-col"><h5>Year</h5></div>
              </div>
              <ul className="work-items mouse-pos-list-image-wrap all-active">
                {filteredProjects.map((p, idx) => (
                  <li
                    key={p.id}
                    className={`visible hover-row ${p.category.join(' ')}`}
                    data-project={p.id}
                    data-index={idx}
                  >
                    <a href={p.link} target="_blank" rel="noopener noreferrer">
                      <div className="stripe animate"></div>
                      <div className="row">
                        <div className="flex-col">
                          <h4><span>{p.title}</span></h4>
                        </div>
                        <div className="flex-col">
                          <p>{p.location}</p>
                        </div>
                        <div className="flex-col">
                          <p>{p.services}</p>
                        </div>
                        <div className="flex-col">
                          <p>{p.year}</p>
                        </div>
                      </div>
                    </a>
                  </li>
                ))}
                <div className="stripe last animate"></div>
              </ul>
            </div>
          </section>

        </section>

        {/* Archive Section */}
        <section className="section center-grid-btn center-grid-btn-archive">
          <div className="container">
            <div className="grid-after-btn">
              <div className="btn btn-normal btn-dark">
                <a
                  href="https://github.com/Harsh10172005?tab=repositories"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-click magnetic"
                  data-strength="25"
                  data-strength-text="15"
                >
                  <div className="btn-fill"></div>
                  <span className="btn-text">
                    <span className="btn-text-inner change">
                      Archive
                    </span>
                  </span>
                </a>
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
