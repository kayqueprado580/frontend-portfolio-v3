const Footer = () => {
    const currentYear = new Date().getFullYear();
  
    return (
      <footer className="text-center">
        <small>© Copyright - Kayque Prado - 2021 - {currentYear}</small>
      </footer>
    );
  };
  
  export default Footer;