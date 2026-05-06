import "./Footer.css";

const Footer = () => {
  return (
    <footer>
      <div className="footer">
        <div className="imagens">
          <label>
            <img src="https://raw.githubusercontent.com/devicons/devicon/master/icons/react/react-original.svg" />
            React
          </label>

          <label>
            <img src="https://raw.githubusercontent.com/devicons/devicon/master/icons/javascript/javascript-original.svg" />
            JavaScript
          </label>

          <label>
            <img src="https://raw.githubusercontent.com/devicons/devicon/master/icons/css3/css3-original.svg" />
            CSS
          </label>

          <label>
            <img src="https://raw.githubusercontent.com/devicons/devicon/master/icons/nodejs/nodejs-original.svg" />
            Node.js
          </label>

          <label>
            <img src="https://raw.githubusercontent.com/devicons/devicon/master/icons/express/express-original.svg" />
            Express
          </label>

          <label>
            <img src="https://raw.githubusercontent.com/devicons/devicon/master/icons/mysql/mysql-original.svg" />
            MySQL
          </label>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
