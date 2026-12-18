import {todayYear} from "../utils/dateUtils";
function Footer(){
    return (
        <footer className="footer-fixed">
            © {todayYear()} Ivyvet Center
        </footer>
    );
}

export default Footer;