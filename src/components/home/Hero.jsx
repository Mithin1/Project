import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { stats, whatsappLink } from "../../data/site";
import Icon from "../Icon";
import WhatsAppIcon from "../WhatsAppIcon";
import "../../styles/hero.css";

export default function Hero() {
  return (
    <section className="ug-hero" aria-label="Udupi Gardenia">
      <div className="ug-bg" aria-hidden="true">
        <div className="ug-plate">
          <img src="/images/hero.webp" alt="" />
        </div>
        <div className="ug-rings" />
      </div>

      <div className="ug-frame">
        <div className="ug-inner">
          <p className="ug-kicker">
            <span className="ug-dot" aria-hidden="true" />
            100% pure vegetarian · Open daily 6 AM – 10:30 PM
          </p>
          <h1 className="ug-title">
            Experience the authentic
            <br className="ug-br" /> <em>taste of Udupi</em>
          </h1>
          <p className="ug-lead">
            Delicious vegetarian food, traditional South Indian flavours and wholesome
            meals. Batter ground daily, ghee roasted to order — welcome to Udupi Gardenia,
            JP Nagar 8th Phase.
          </p>
          <div className="ug-actions">
            <Link className="ug-btn ug-btn--solid" to="/menu">
              Explore the menu
              <ArrowRight size={16} />
            </Link>
            <a
              className="ug-btn ug-btn--ghost"
              href={whatsappLink}
              target="_blank"
              rel="noreferrer"
            >
              <WhatsAppIcon size={16} />
              Order on WhatsApp
            </a>
          </div>
        </div>

        <div className="ug-logos">
          {stats.map((stat) => (
            <div className="ug-logo ug-logo--stack" key={stat.value}>
              <Icon name={stat.icon} size={20} />
              <b>{stat.value}</b>
              <span>{stat.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
