import logo from "../assets/alpha.png"

export default function Hero(){
    return(
        <section className="hero">
            <div id="heroCarousel" className="carousel slide carousel-fade"
                data-bs-ride="carousel" data-bs-interval="5000">

            <div className="carousel-indicators">
                <button type="button" data-bs-target="#heroCarousel" data-bs-slide-to="0" className="active" aria-current="true" aria-label="Slide 1"></button>
                <button type="button" data-bs-target="#heroCarousel" data-bs-slide-to="1" aria-label="Slide 2"></button>
                <button type="button" data-bs-target="#heroCarousel" data-bs-slide-to="2" aria-label="Slide 3"></button>
            </div>

            <div className="carousel-inner">
                <div className="carousel-item active">
                <img src="https://picsum.photos/id/1015/1920/1080" alt="Slide 1"/>
                </div>
                <div className="carousel-item">
                <img src="https://picsum.photos/id/1018/1920/1080" alt="Slide 2"/>
                </div>
                <div className="carousel-item">
                <img src="https://picsum.photos/id/1039/1920/1080" alt="Slide 3"/>
                </div>
            </div>

            <button className="carousel-control-prev" type="button" data-bs-target="#heroCarousel" data-bs-slide="prev">
                <span className="carousel-control-prev-icon" aria-hidden="true"></span>
                <span className="visually-hidden">Previous</span>
            </button>
            <button className="carousel-control-next" type="button" data-bs-target="#heroCarousel" data-bs-slide="next">
                <span className="carousel-control-next-icon" aria-hidden="true"></span>
                <span className="visually-hidden">Next</span>
            </button>
            </div>

            <div className="hero-content">
                <div className="container">
                    <h1>Welcome To Mount Zion Ministries</h1>
                    <p className="mt-3 mb-4">Connecting people with God</p>
                </div>
                <img src={logo} alt="" />
            </div>
        </section>
)
}