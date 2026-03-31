import './App.css'

function App() {
  // Dữ liệu mẫu danh sách sản phẩm
  const products = [
    { id: 1, name: "iPhone 15 Pro Max", price: "29.990.000đ", img: "https://vcdn-sohoa.vnecdn.net/2023/09/13/iphone-15-pro-max-natural-titanium-1-2679-1694562444.jpg" },
    { id: 2, name: "Macbook Pro M3", price: "45.500.000đ", img: "https://store.storeimages.cdn-apple.com/8756/as-images.apple.com/is/mbp14-spacegray-select-202310?wid=904&hei=840&fmt=jpeg&qlt=90&.v=1697311054290" },
    { id: 3, name: "Apple Watch Ultra 2", price: "21.490.000đ", img: "https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/MT2G3_VW_34FR+watch-49-ultra-ocean-blue_VW_34FR_WF_CO?wid=750&hei=712&trim=1%2C0&fmt=p-jpg&qlt=95&.v=1694507270905" },
    { id: 4, name: "AirPods Pro Gen 2", price: "5.990.000đ", img: "https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/MTJV3?wid=1144&hei=1144&fmt=jpeg&qlt=95&.v=1694014871985" },
  ];

  return (
    <div className="ecommerce-page">
      {/* 1. Thanh Menu */}
      <nav className="navbar">
        <div className="logo">TECH-MART</div>
        <div className="search-bar">
          <input type="text" placeholder="Tìm kiếm sản phẩm..." />
        </div>
        <ul className="nav-links">
          <li>Trang chủ</li>
          <li>Sản phẩm</li>
          <li>Giỏ hàng (0)</li>
          <li>Đăng nhập</li>
        </ul>
      </nav>

      {/* 2. Banner chính */}
      <header className="hero">
        <div className="hero-content">
          <h1>SĂN SALE CỰC KHỦNG</h1>
          <p>Giảm giá lên đến 50% cho tất cả dòng máy Apple chính hãng.</p>
          <button className="btn-primary">Mua Ngay</button>
        </div>
      </header>

      {/* 3. Danh sách sản phẩm*/}
      <main className="container">
        <h2 className="section-title">Sản Phẩm Nổi Bật</h2>
        <div className="product-grid">
          {products.map(product => (
            <div key={product.id} className="product-card">
              <div className="product-img">
                <img src={product.img} alt={product.name} />
              </div>
              <div className="product-info">
                <h3>{product.name}</h3>
                <p className="price">{product.price}</p>
                <button className="btn-add-cart">Thêm vào giỏ</button>
              </div>
            </div>
          ))}
        </div>
      </main>

      {/* 4.Footer */}
      <footer className="footer">
        <div className="footer-content">
          <p>© 2024 Tech-Mart E-commerce. Designed by Khong Phu Cuong</p>
          <div className="socials">
            <span>Facebook</span> | <span>Instagram</span> | <span>Zalo</span>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App