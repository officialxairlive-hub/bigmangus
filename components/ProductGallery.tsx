"use client";

import { useState } from "react";
import Image from "next/image";
import s from "@/styles/storefront.module.css";

interface ProductGalleryProps {
  primaryImage: string;
  name: string;
  brand: string;
  gallery?: string[];
}

export default function ProductGallery({
  primaryImage,
  name,
  brand,
  gallery,
}: ProductGalleryProps) {
  const images = gallery && gallery.length > 0 ? gallery : [primaryImage];
  const [selected, setSelected] = useState(primaryImage);

  return (
    <div className={s.pdpGalleryWrap}>
      <div className={s.pdpShot}>
        <Image
          src={selected}
          alt={`${brand} ${name}`}
          width={1400}
          height={1050}
          sizes="(max-width: 900px) 92vw, 560px"
          className={s.pdpImg}
          priority
        />
      </div>

      {images.length > 1 && (
        <div className={s.pdpThumbs}>
          {images.map((img, idx) => {
            const isCur = selected === img;
            return (
              <button
                key={img + idx}
                type="button"
                className={`${s.pdpThumbBtn} ${isCur ? s.pdpThumbBtnActive : ""}`}
                onClick={() => setSelected(img)}
                aria-label={`View angle ${idx + 1}`}
              >
                <Image
                  src={img}
                  alt={`${name} thumbnail ${idx + 1}`}
                  width={100}
                  height={100}
                  className={s.pdpThumbImg}
                />
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
