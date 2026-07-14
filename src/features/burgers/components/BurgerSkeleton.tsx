import "./style/BurgerSkeleton.css";

export default function BurgerSkeleton() {
  return (
    <div className="burger-card burger-card--skeleton">
      <div className="burger-card__image skeleton"></div>

      <div className="burger-card__content">
        <div className="skeleton skeleton-title"></div>
        <div className="skeleton skeleton-price"></div>

        <div className="burger-card__actions">
          <div className="skeleton skeleton-button"></div>
          <div className="skeleton skeleton-button"></div>
        </div>
      </div>
    </div>
  );
}