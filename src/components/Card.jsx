import React from "react";

const Card = () => {
  return (
    <div>
      {/* Navbar */}
      <nav style={styles.navbar}>
        <h2 style={styles.logo}>MyWebsite</h2>
        <ul style={styles.navLinks}>
          <li>Home</li>
          <li>About</li>
          <li>Contact</li>
        </ul>
      </nav>

      {/* Banner */}
      <div style={styles.banner}>
        <img
          src="https://images.unsplash.com/photo-1511707171634-5f897ff02aa9"
          alt="Banner"
          style={styles.bannerImage}
        />
        <div style={styles.bannerText}>
        </div>
      </div>

      {/* Cards Section */}
      <div style={styles.cardContainer}>
        <div style={styles.card}>
          <img
            src="https://incredideals.co/cdn/shop/files/IMG-18071641_m_jpeg_1.png?v=1758021301"
            alt="Card 1"
            style={styles.image}
          />
          <h3>Iphone 17 Pro Max</h3>
          <p> Description......</p>
        </div>

        <div style={styles.card}>
          <img
            src="https://image01-in.oneplus.net/media/202511/06/f96761005541e8715f92bda23561aa89.png"
            alt="Card 2"
            style={styles.image}
          />
          <h3>Oneplus 15</h3>
          <p> Description......</p>
        </div>

        <div style={styles.card}>
          <img
            src="https://img-prd-pim.poorvika.com/cdn-cgi/image/width=500,height=500,quality=75/product/Google-pixel-10-5g-frost-12gb-256gb-Front-Back-View.png"
            alt="Card 3"
            style={styles.image}
          />
          <h3>Google Pixel 10</h3>
          <p> Description.....</p>
        </div>
      </div>
    </div>
  );
};

const styles = {
  navbar: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "15px 40px",
    backgroundColor: "#1e293b",
    color: "white",
  },
  logo: {
    margin: 0,
  },
  navLinks: {
    listStyle: "none",
    display: "flex",
    gap: "20px",
    margin: 0,
    cursor: "pointer",
  },

  /* Banner styles */
  banner: {
    position: "relative",
    width: "100%",
    height: "300px",
    overflow: "hidden",
  },
  bannerImage: {
    width: "100%",
    height: "100%",
    objectFit: "cover",
  },
 

  cardContainer: {
    display: "flex",
    justifyContent: "center",
    gap: "20px",
    marginTop: "40px",
  },
  card: {
    width: "250px",
    padding: "15px",
    borderRadius: "10px",
    border: "1px solid #ccc",
    textAlign: "center",
  },
  image: {
    height: "50%",
    width: "70%",
    borderRadius: "8px",
  },
};

export default Card;
