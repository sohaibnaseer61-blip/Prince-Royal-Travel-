<?php
/**
 * Theme Footer Template
 *
 * @package Prince_Royal_Travel
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

$pr_company   = get_theme_mod( 'pr_company_name', 'Prince Royal Travel Rental LLC' );
$pr_tagline   = get_theme_mod( 'pr_tagline', 'Travel More... Live Better...' );
$pr_location  = get_theme_mod( 'pr_location', 'Yerevan, Armenia' );
$pr_phone     = get_theme_mod( 'pr_whatsapp_number', '+374 93 365598' );
$pr_email     = get_theme_mod( 'pr_contact_email', 'Mrtasleem786@gmail.com' );
$pr_wa_digits = preg_replace( '/\D+/', '', $pr_phone );
$pr_tiktok    = get_theme_mod( 'pr_tiktok_url', 'https://www.tiktok.com/@mr.prince.khokhar' );
$pr_youtube   = get_theme_mod( 'pr_youtube_url', 'https://youtube.com/@princeroyaltravel' );
$pr_facebook  = get_theme_mod( 'pr_facebook_url', 'https://www.facebook.com/' );
?>

<footer class="pr-site-footer">
	<div class="pr-container pr-footer-grid">
		<div class="pr-footer-col">
			<h3 class="pr-footer-brand"><?php echo esc_html( $pr_company ); ?></h3>
			<p class="pr-footer-tagline"><?php echo esc_html( $pr_tagline ); ?></p>
			<p class="pr-footer-text">
				Luxury car rental, Zvartnots Airport (EVN) transfers, Armenia sightseeing tours, holiday packages, Halal concierge, and Armenia Business Setup headquartered in <?php echo esc_html( $pr_location ); ?>.
			</p>
			<div class="pr-footer-socials">
				<?php if ( $pr_tiktok ) : ?>
					<a href="<?php echo esc_url( $pr_tiktok ); ?>" target="_blank" rel="noopener noreferrer">TikTok</a>
				<?php endif; ?>
				<?php if ( $pr_youtube ) : ?>
					<a href="<?php echo esc_url( $pr_youtube ); ?>" target="_blank" rel="noopener noreferrer">YouTube</a>
				<?php endif; ?>
				<?php if ( $pr_facebook ) : ?>
					<a href="<?php echo esc_url( $pr_facebook ); ?>" target="_blank" rel="noopener noreferrer">Facebook</a>
				<?php endif; ?>
			</div>
		</div>

		<div class="pr-footer-col">
			<h4>Main Pages</h4>
			<?php
			if ( has_nav_menu( 'footer' ) ) {
				wp_nav_menu(
					array(
						'theme_location' => 'footer',
						'container'      => false,
						'menu_class'     => 'pr-footer-links',
						'depth'          => 1,
					)
				);
			} else {
				?>
				<ul class="pr-footer-links">
					<li><a href="<?php echo esc_url( home_url( '/' ) ); ?>">Home</a></li>
					<li><a href="<?php echo esc_url( home_url( '/car-rental/' ) ); ?>">Rental Car Services</a></li>
					<li><a href="<?php echo esc_url( home_url( '/armenia-tours/' ) ); ?>">Armenia Travel &amp; Tours</a></li>
					<li><a href="<?php echo esc_url( home_url( '/armenia-tour-packages/' ) ); ?>">Armenia Tour Packages</a></li>
					<li><a href="<?php echo esc_url( home_url( '/halal-food-business/' ) ); ?>">Halal &amp; Business Setup</a></li>
				</ul>
				<?php
			}
			?>
		</div>

		<div class="pr-footer-col">
			<h4>Yerevan Reservations</h4>
			<ul class="pr-footer-links">
				<li><?php echo esc_html( $pr_location ); ?></li>
				<li><a href="tel:+<?php echo esc_attr( $pr_wa_digits ); ?>"><?php echo esc_html( $pr_phone ); ?></a></li>
				<li><a href="mailto:<?php echo esc_attr( $pr_email ); ?>"><?php echo esc_html( $pr_email ); ?></a></li>
				<li>Currencies: USD · AMD · EUR · GBP</li>
			</ul>
		</div>
	</div>

	<div class="pr-footer-bottom">
		<div class="pr-container pr-footer-bottom-inner">
			<span>&copy; <?php echo esc_html( gmdate( 'Y' ) ); ?> <?php echo esc_html( $pr_company ); ?></span>
			<span><?php echo esc_html( $pr_location ); ?></span>
		</div>
	</div>
</footer>

<a
	class="pr-floating-wa"
	href="https://wa.me/<?php echo esc_attr( $pr_wa_digits ); ?>"
	target="_blank"
	rel="noopener noreferrer"
	aria-label="WhatsApp Prince Royal Travel"
>
	WhatsApp Us
</a>

<?php wp_footer(); ?>
</body>
</html>
