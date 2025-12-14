import type { ListingProps, ListingItem } from '../types/listing';

const Listing = ({ items = [] }: ListingProps) => {
  const formatTitle = (title: string): string => {
    if (title.length > 50) {
      return title.substring(0, 50) + '…';
    }
    return title;
  };

  const formatPrice = (price: string, currencyCode: string): string => {
    const priceValue = parseFloat(price).toFixed(2);
    
    switch (currencyCode) {
      case 'USD':
        return `$${priceValue}`;
      case 'EUR':
        return `€${priceValue}`;
      case 'GBP':
        return `£${priceValue}`;
      default:
        return `${currencyCode} ${priceValue}`;
    }
  };

  const getStockClass = (quantity: number): string => {
    if (quantity <= 10) {
      return 'stock-low';
    } else if (quantity > 10 && quantity <= 20) {
      return 'stock-medium';
    } else {
      return 'stock-high';
    }
  };

  return (
    <div className="container">
      <div className="product-grid">
        {items
          .filter((item) => item.MainImage && item.MainImage.url_570xN)
          .map((item: ListingItem) => (
            <div key={item.listing_id} className="product-card">
              {item.is_digital && <span className="digital-badge">Digital</span>}
              <img
                src={item.MainImage.url_570xN}
                alt={item.title}
                className="product-image"
              />
              <div className="product-info">
                <h3 className="product-title">{formatTitle(item.title)}</h3>
                <div className="price-container">
                  <div className="product-price">
                    {formatPrice(item.price, item.currency_code)}
                  </div>
                  <span className={`stock-badge ${getStockClass(item.quantity)}`}>
                    {item.quantity} left
                  </span>
                </div>
              </div>
            </div>
          ))}
      </div>
    </div>
  );
};

export default Listing;
