import { Outlet } from "react-router-dom";
import { Header } from "../components/Header/Header";
import { useEffect, useState } from "react";
import { cardArray } from "../contstants";

export const Layout = () => {
  const [searchText, setSearchText] = useState("");
  const [products, setProducts] = useState([]);
  const handelSearch = (event) => {
    setSearchText(event.target.value);
  };

  const handleSearchArray = () => {
    setProducts(
      cardArray.filter(
        (p) => p.title.includes(searchText) || p.price.includes(searchText)
      )
    );
  };

  useEffect(() => {
    setProducts(cardArray);
  }, []);

  return (
    <>
      <Header />
      <div></div>
      <main>
        <section className="search">
          <div className="container">
            <div className="search-box">
              <input type="text" value={searchText} onChange={handelSearch} />
              <button
                className="btn btn-primary search-btn"
                onClick={handleSearchArray}
              >
                <img
                  src="/img/search.svg"
                  className="search-btn__icon"
                  alt=""
                />
                <span className="search-btn__text">Найти</span>
              </button>
            </div>
          </div>
        </section>
      </main>
      <Outlet context={{ products }} />
    </>
  );
};
