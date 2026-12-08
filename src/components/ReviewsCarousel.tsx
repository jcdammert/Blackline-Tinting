import Script from 'next/script'

export default function ReviewsCarousel() {
  return (
    <section className="section reviews-section">
      <Script
        src="https://reputationhub.site/reputation/assets/review-widget.js"
        strategy="afterInteractive"
      />
      <div className="container">
        <iframe
          className="lc_reviews_widget"
          src="https://reputationhub.site/reputation/widgets/review_widget/WW2K840JVLSOPOTKsMfb?widgetId=69fa6ef19e78725069eab04d"
          frameBorder={0}
          scrolling="no"
          style={{ minWidth: '100%', width: '100%', border: 'none' }}
        />
      </div>
    </section>
  )
}
