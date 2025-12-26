import React from 'react';
import { Link } from 'react-router-dom';

const GalleryItem = ({ src, alt }) => (
  <div className="col-md-4 mb-4">
    <div className="card shadow-sm border-0">
      <img src={src} className="card-img-top" alt={alt} style={{ height: 220, objectFit: 'cover' }} />
    </div>
  </div>
);

export default function Home() {
  return (
    <div>
      {/* Hero */}
      <section className="py-5 bg-white text-dark rounded-3 shadow-sm">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-md-6">
              <h1 className="display-5 fw-bold text-primary">Compassionate Care, Advanced Medicine</h1>
              <p className="lead text-muted">We provide patient-centered care with modern facilities and experienced clinicians. Book an appointment or manage patients through our portal.</p>
              <p>
                <Link to="/dashboard" className="btn btn-primary btn-lg me-2">Open Dashboard</Link>
                <a href="#services" className="btn btn-outline-primary btn-lg">Learn More</a>
              </p>
            </div>
            <div className="col-md-6 text-center">
              <img src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?q=80&w=1000&auto=format&fit=crop" alt="Healthcare team" style={{ maxHeight: 320 }} />
            </div>
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section id="services" className="mt-5">
        <h2 className="h3 mb-4 text-primary">Our Facilities & Care</h2>
        <div className="row">
          <GalleryItem src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?q=80&w=1000&auto=format&fit=crop" alt="clinic" />
          <GalleryItem src="https://images.unsplash.com/photo-1622253692010-333f2da6031d?q=80&w=1000&auto=format&fit=crop" alt="doctor" />
          <GalleryItem src="https://images.unsplash.com/photo-1551076805-e1869033e561?q=80&w=1000&auto=format&fit=crop" alt="surgery" />
        </div>
      </section>

      {/* Testimonials */}
      <section className="mt-5">
        <h2 className="h3 mb-4 text-primary">What Patients Say</h2>
        <div className="row">
          <div className="col-md-4 mb-3">
            <div className="card shadow-sm border-0">
              <div className="card-body">
                <p className="card-text">"The doctors were attentive and the staff efficient. Excellent care from start to finish."</p>
                <div className="small text-muted">— Jane D.</div>
              </div>
            </div>
          </div>

          <div className="col-md-4 mb-3">
            <div className="card shadow-sm border-0">
              <div className="card-body">
                <p className="card-text">"Clean facilities and clear communication. I felt safe and informed throughout my visit."</p>
                <div className="small text-muted">— Mark W.</div>
              </div>
            </div>
          </div>

          <div className="col-md-4 mb-3">
            <div className="card shadow-sm border-0">
              <div className="card-body">
                <p className="card-text">"Quick diagnosis and friendly professionals. Highly recommend."</p>
                <div className="small text-muted">— Aisha K.</div>
              </div>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}