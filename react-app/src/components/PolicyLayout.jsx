import React from 'react';
import Header from './Header';
import Footer from './Footer';

const PolicyLayout = ({ title, children }) => {
  return (
    <div className="policy-page">
      <Header />
      <main className="py-5 mt-5">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-lg-10">
              <div className="card shadow-sm">
                <div className="card-header bg-white py-4">
                  <div className="text-center mb-4">
                    <a href="/" className="d-block">
                      <img
                        src="/assets/img/logos/141.png"
                        alt="Ramesh Traders Logo"
                        className="img-fluid"
                        style={{ height: '100px' }}
                      />
                    </a>
                  </div>
                  <h1 className="text-center h3 mb-0">{title}</h1>
                </div>
                <div className="card-body p-5">
                  {children}
                  <div className="text-center mt-5">
                    <a href="/" className="btn btn-primary">Back to Home</a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default PolicyLayout;
