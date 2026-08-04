import React from 'react'

const Products = () => {
    return (
        <>
    <section className="products-banner">
        <div className="products-banner-content">
            <div className="container text-center">
                    <h4>All Our Products</h4>
            </div>
        </div>
    </section>
    <section className="product-section body-section">
        <div className="product-content body-section-content">
            <div className="container">
                <h2 className="section-title">Our<span className="section-title">Products</span></h2> 
                <ul className="product-category-list">
                    <li><a href=""></a>All</li>
                    <li><a href=""></a>Fresh Vegetables</li>
                    <li><a href=""></a>Frest Fruits</li>
                    <li><a href=""></a>Diary Products</li>
                    <li><a href=""></a>Meats</li>
                </ul>
                <div className="feature-box-container product-box-container owl-carousel owl-theme">
                    <div className="product-box feature-box">
                        <img src="./assets/images/product-1.png" />
                        <h2>Oranges</h2>
                        <p>Upto 45% Off</p>
                        <a href="" className="button add-cart-button">Add To Cart</a>
                    </div>
                    <div className="product-box feature-box">
                        <img src="./assets/images/product-2.png" />
                        <h2>Onions</h2>
                        <p>Upto 45% Off</p>
                        <a href="" className="button add-cart-button">Add To Cart</a>
                    </div>
                    <div className="product-box feature-box">
                        <img src="./assets/images/product-3.png" />
                        <h2>Beef</h2>
                        <p>Upto 45% Off</p>
                        <a href="" className="button add-cart-button">Add To Cart</a>
                    </div>
                    <div className="product-box feature-box">
                        <img src="./assets/images/product-4.png" />
                        <h2>Cabbage</h2>
                        <p>Upto 45% Off</p>
                        <a href="" className="button add-cart-button">Add To Cart</a>
                    </div>
                    <div className="product-box feature-box">
                        <img src="./assets/images/product-5.png" />
                        <h2>Potatoes</h2>
                        <p>Upto 45% Off</p>
                        <a href="" className="button add-cart-button">Add To Cart</a>
                    </div>
                    <div className="product-box feature-box">
                        <img src="./assets/images/product-6.png" />
                        <h2>Avocadoes</h2>
                        <p>Upto 45% Off</p>
                        <a href="" className="button add-cart-button">Add To Cart</a>
                    </div>
                    <div className="product-box feature-box">
                        <img src="./assets/images/product-7.png" />
                        <h2>Carrots</h2>
                        <p>Upto 45% Off</p>
                        <a href="" className="button add-cart-button">Add To Cart</a>
                    </div>
                    <div className="product-box feature-box">
                        <img src="./assets/images/product-8.png" />
                        <h2>Lemons</h2>
                        <p>Upto 45% Off</p>
                        <a href="" className="button add-cart-button">Add To Cart</a>
                    </div>
                    <div className="product-box feature-box">
                        <img src="./assets/images/product-9.png" />
                        <h2>Watermelon</h2>
                        <p>Upto 45% Off</p>
                        <a href="" className="button add-cart-button">Add To Cart</a>
                    </div>
                    <div className="product-box feature-box">
                        <img src="./assets/images/product-10.png" />
                        <h2>Onions</h2>
                        <p>Upto 45% Off</p>
                        <a href="" className="button add-cart-button">Add To Cart</a>
                    </div>
                    <div className="product-box feature-box">
                        <img src="./assets/images/product-11.png" />
                        <h2>Chicken</h2>
                        <p>Upto 45% Off</p>
                        <a href="" className="button add-cart-button">Add To Cart</a>
                    </div>
                </div>
            </div>
        </div>
    </section>
    </>
    )
}

export default Products