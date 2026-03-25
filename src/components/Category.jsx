// import React from 'react';
import p23_img from '../Assets/product_23.png';
import p30_img from '../Assets/product_30.png';
import Beauty_1 from '../Assets/Beauty_1.avif';
import hero_image from '../Assets/hero_image.png';
import p26_img from '../Assets/product_26.png'

const categories = [
  { title: 'Men', imgurl: p23_img },
  { title: 'Women', imgurl: hero_image },
  { title: 'Kids', imgurl: p26_img },
  { title: 'Home & Beauty', imgurl: Beauty_1 },
];

const Category = () => {

  return (
    <section aria-labelledby="category-heading" className="container mx-auto mb-5">
      <h2 id="category-heading" className="sr-only">Shop by category</h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
        {categories.map(({ title, imgurl }) => (
          <a
            key={title}
            href={`/category/${encodeURIComponent(title.toLowerCase().replace(/\s+/g, '-'))}`}
            className="group relative block overflow-hidden rounded-lg shadow-md transform transition-transform duration-300 hover:scale-[1.02] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
            aria-label={`View all ${title} products`}
          >
            <div className="aspect-[4/4] w-full bg-gray-100">
              <img
                src={imgurl}
                alt={`${title} category`}
                className="h-full w-full object-contain"
                
              />
            </div>

            <div className="absolute top-3 left-4">
              <h3 className="text-gray-600 text-xl font-bold drop-shadow-sm">
                {title}
              </h3>
            </div>

            <div className="absolute bottom-3 left-2"  >
              <span className="text-gray-100 font-semibold group-hover:text-red-500">
                View All →
              </span>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
};

export default Category;
