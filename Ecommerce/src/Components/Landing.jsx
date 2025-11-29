import stars from "../assets/black-five-rating-review-stars-png-img-70408169469774841dximozbe-removebg-preview.png";
import { useEffect, useState, useMemo, memo } from "react";
import { Link } from "react-router-dom";
import Loading from "./Loading";
import axios from "axios";

function Landing({ query }) {
  const [sort, setSort] = useState("");
  const [productList, setProductList] = useState([]);
  const [loading, setLoading] = useState(true);

  // Clothing Keywords (MOST RELIABLE)
  const clothingKeywords = [
    "shirt",
    "jeans",
    "dress",
    "shoe",
    "t-shirt",
    "jacket",
    "bag",
    "hoodie",
    "sneaker",
    "coat",
    "skirt",
    "blouse",
    "sweater"
  ];

  useEffect(() => {
    async function fetchAll() {
      try {
        const res = await axios.get("https://dummyjson.com/products?limit=200");
        setProductList(res.data.products);
        setLoading(false);
      } catch {
        setLoading(false);
      }
    }
    fetchAll();
  }, []);

  const sortedData = useMemo(() => {
    // SEARCH FILTER
    let filtered = productList.filter((item) =>
      item.title.toLowerCase().includes(query.toLowerCase())
    );

    // CLOTHING FILTER (SUPER SAFE)
    filtered = filtered.filter((item) =>
      clothingKeywords.some((kw) =>
        item.title.toLowerCase().includes(kw.toLowerCase())
      )
    );

    // SORTING
    if (sort === "price") return [...filtered].sort((a, b) => a.price - b.price);
    if (sort === "price1")
      return [...filtered].sort((a, b) => b.price - a.price);
    if (sort === "name")
      return [...filtered].sort((a, b) => a.title.localeCompare(b.title));

    return filtered;
  }, [productList, query, sort]);

  return (
    <div className="w-full bg-backgrey flex justify-center items-center px-10 flex-grow">
      {!loading ? (
        <div className="w-auto my-10 bg-white rounded-xl shadow-lg pb-10">
          <Sort sort={sort} setSort={setSort} />
          <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 px-5 pb-5">
            {sortedData.map((item) => (
              <Card
                key={item.id}
                img={item.thumbnail}
                name={item.title}
                category={item.category}
                price={item.price}
                id={item.id}
              />
            ))}
          </div>
        </div>
      ) : (
        <Loading />
      )}
    </div>
  );
}

const Card = memo(({ img, name, category, price, id }) => (
  <div className="h-[430px] w-[300px] sm:w-[280px] lg:w-[320px] mt-1 flex flex-col items-center bg-white rounded-xl shadow-[0_0_15px_rgba(128,0,255,0.2)] hover:shadow-[0_0_25px_rgba(128,0,255,0.35)] transition-all duration-300">
    <img src={img} alt="product" className="p-3 h-[80%] w-full rounded-xl" />
    <div className="w-full px-3 flex flex-col">
      <p className="text-[0.8rem] text-gray-400">{category}</p>
      <h1 className="font-semibold text-gray-800">{name}</h1>
      <img className="w-[100px]" src={stars} alt="review" />
      <h1 className="text-[0.9rem] font-bold text-purple-600">${price}</h1>
    </div>
    <Link to={`/products/${id}`} className="w-[80%] flex justify-end mt-2">
      <h1 className="text-[0.9rem] text-purple-500 hover:text-purple-700 underline underline-offset-4">
        View Details
      </h1>
    </Link>
  </div>
));

function Sort({ sort, setSort }) {
  return (
    <div className="h-[60px] pt-2 mt-2 mx-10 flex justify-end">
      <select
        value={sort}
        onChange={(e) => setSort(e.target.value)}
        className="bg-[#f1e8ff] text-purple-700 font-medium h-[80%] w-[180px] rounded-xl p-2 border border-purple-300 shadow-sm outline-none focus:ring-2 focus:ring-purple-400"
      >
        <option value="">Default</option>
        <option value="price">Price: Low → High</option>
        <option value="price1">Price: High → Low</option>
        <option value="name">Name</option>
      </select>
    </div>
  );
}

export default Landing;
