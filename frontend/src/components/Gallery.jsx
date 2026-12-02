// Gallery Component - Grid of images with popup preview modal trigger

import React, { useState } from 'react';
import Modal from './Modal';

const Gallery = ({ images = [] }) => {
  const [selectedImage, setSelectedImage] = useState(null);

  if (!images.length) return null;

  return (
    <div>
      <div className="row g-2">
        {/* Main Large Image */}
        <div className="col-md-8">
          <img
            src={images[0]}
            alt="Main PG View"
            className="w-100 rounded-4 object-fit-cover cursor-pointer shadow-sm"
            style={{ height: '380px' }}
            onClick={() => setSelectedImage(images[0])}
          />
        </div>

        {/* Thumbnail Stack */}
        <div className="col-md-4 d-flex flex-column gap-2">
          {images.slice(1, 3).map((img, idx) => (
            <div key={idx} className="position-relative overflow-hidden rounded-4">
              <img
                src={img}
                alt={`Thumbnail ${idx + 2}`}
                className="w-100 object-fit-cover cursor-pointer shadow-sm"
                style={{ height: '186px' }}
                onClick={() => setSelectedImage(img)}
              />
              {idx === 1 && images.length > 3 && (
                <div
                  className="position-absolute top-0 start-0 w-100 h-100 bg-dark bg-opacity-60 text-white d-flex align-items-center justify-content-center fw-bold fs-5 cursor-pointer rounded-4"
                  onClick={() => setSelectedImage(img)}
                >
                  +{images.length - 3} More Photos
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Enlarged Photo Preview Modal */}
      {selectedImage && (
        <Modal
          isOpen={!!selectedImage}
          onClose={() => setSelectedImage(null)}
          title="Image Full Preview"
          size="lg"
        >
          <div className="text-center">
            <img src={selectedImage} alt="Enlarged view" className="img-fluid rounded-3 max-h-70vh object-fit-contain" />
          </div>
        </Modal>
      )}
    </div>
  );
};

export default Gallery;
