import { useState } from "react";
import { imageUrl } from "../../api/tmdb";
import Modal from "../Modal";
import SectionTitle from "../SectionTitle";

const Gallery = ({ images }) => {
  const [selected, setSelected] = useState("");

  if (!images?.length) return null;

  return (
    <section>
      <SectionTitle>Gallery</SectionTitle>
      <div className="mt-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
        {images.slice(0, 8).map((image) => (
          <button
            key={image.file_path}
            type="button"
            aria-label="Open image"
            onClick={() => setSelected(image.file_path)}
            className="cursor-pointer overflow-hidden rounded-xl border border-line transition-all hover:border-gold"
          >
            <img
              src={imageUrl(image.file_path, "w500")}
              alt=""
              loading="lazy"
              className="aspect-video w-full object-cover transition-all duration-500 hover:scale-110"
            />
          </button>
        ))}
      </div>

      {selected && (
        <Modal label="Image preview" onClose={() => setSelected("")}>
          <img
            src={imageUrl(selected, "original")}
            alt=""
            className="max-h-[80vh] w-full object-contain"
          />
        </Modal>
      )}
    </section>
  );
};

export default Gallery;
