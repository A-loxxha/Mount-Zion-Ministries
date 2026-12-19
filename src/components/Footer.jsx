export default function Footer(){
    const year = new Date().getFullYear()

    return(

        <footer className="site-footer">
            <div className="container">
                <div className="row gy-4 align-items-start">

                <div className="col-md-5">
                    <a href="#" className="footer-brand">Zion</a>
                    <p className="footer-text mt-3 mb-0">
                    Mt Zioneers, Add somthn
                    </p>
                </div>

                <div className="col-6 col-md-3 offset-md-1">
                    <h6 className="footer-heading">Explore</h6>
                    <ul className="list-unstyled mb-0">
                        <li><a href="#">Home</a></li>
                        <li><a href="#">Sermons</a></li>
                        <li><a href="#">About</a></li>
                        <li><a href="#">I'm New</a></li>
                        <li><a href="">Offering and Tithing</a></li>
                    </ul>
                </div>

                <div className="col-6 col-md-3">
                    <h6 className="footer-heading">Connect</h6>
                    <ul className="list-unstyled mb-0">
                    <li><a href="#">YouTube</a></li>
                    <li><a href="#">Facebook</a></li>
                    </ul>
                </div>

                </div>

                <div className="footer-bottom d-flex flex-column flex-sm-row justify-content-between gap-2">
                <span>&copy; {year} Zion. All rights reserved.</span>
                <span>
                    <a href="#">Privacy</a>
                    <a href="#" className="ms-3">Terms</a>
                </span>
                </div>
            </div>
            </footer>
    )
}