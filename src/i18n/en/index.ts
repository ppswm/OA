import header from './header';
import buttons from './buttons';
import home from './home';
import search from './search';
import companyPages from './pages/company';
import contactPages from './pages/contact';
import applicationsPages from './pages/applications';
import newsPages from './pages/news'; 
import productsPages from './pages/products';

export default {
  header,
  buttons,
  home,
  search,
  pages: {
    company: companyPages,
    news: newsPages, 
    contact: contactPages,
    applications: applicationsPages,
    products: productsPages
  }
}; 