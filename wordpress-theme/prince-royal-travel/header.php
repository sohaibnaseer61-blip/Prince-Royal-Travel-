<?php
/**
 * Theme Header Template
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
?>
<!doctype html>
<html <?php language_attributes(); ?>>
<head>
	<meta charset="<?php bloginfo( 'charset' ); ?>">
	<meta name="viewport" content="width=device-width, initial-scale=1">
	<?php wp_head(); ?>
</head>
<body <?php body_class( 'pr-body' ); ?>>
<?php wp_body_open(); ?>

<header class="pr-site-header">
	<div class="pr-top-strip">
		<div class="pr-container pr-top-strip-inner">
			<div class="pr-strip-meta">
				<span><?php echo esc_html( $pr_location ); ?></span>
				<span aria-hidden="true">·</span>
				<a href="tel:+<?php echo esc_attr( $pr_wa_digits ); ?>"><?php echo esc_html( $pr_phone ); ?></a>
				<span aria-hidden="true">·</span>
				<a href="mailto:<?php echo esc_attr( $pr_email ); ?>"><?php echo esc_html( $pr_email ); ?></a>
			</div>
			<div class="pr-strip-right">
				<label for="pr-header-currency" class="screen-reader-text">Currency</label>
				<select id="pr-header-currency" class="pr-currency-select" data-pr-currency-switch>
					<option value="USD">USD ($)</option>
					<option value="AMD">AMD (֏)</option>
					<option value="EUR">EUR (€)</option>
					<option value="GBP">GBP (£)</option>
				</select>
			</div>
		</div>
	</div>

	<div class="pr-main-nav-wrap">
		<div class="pr-container pr-main-nav-inner">
			<a class="pr-brand-link" href="<?php echo esc_url( home_url( '/' ) ); ?>">
				<?php
				if ( has_custom_logo() ) {
					the_custom_logo();
				}
				?>
				<span class="pr-brand-text">
					<strong><?php echo esc_html( $pr_company ); ?></strong>
					<small><?php echo esc_html( $pr_tagline ); ?></small>
				</span>
			</a>

			<nav class="pr-primary-nav" aria-label="<?php esc_attr_e( 'Primary Navigation', 'prince-royal-travel' ); ?>">
				<?php
				if ( has_nav_menu( 'primary' ) ) {
					wp_nav_menu(
						array(
							'theme_location' => 'primary',
							'container'      => false,
							'menu_class'     => 'pr-nav-list',
							'depth'          => 1,
						)
					);
				} else {
					?>
					<ul class="pr-nav-list">
						<li><a href="<?php echo esc_url( home_url( '/' ) ); ?>">Home</a></li>
						<li><a href="<?php echo esc_url( home_url( '/car-rental/' ) ); ?>">Rental Car Services</a></li>
						<li><a href="<?php echo esc_url( home_url( '/armenia-tours/' ) ); ?>">Armenia Travel &amp; Tours</a></li>
						<li><a href="<?php echo esc_url( home_url( '/armenia-tour-packages/' ) ); ?>">Armenia Tour Packages</a></li>
						<li><a href="<?php echo esc_url( home_url( '/halal-food-business/' ) ); ?>">Halal &amp; Business</a></li>
					</ul>
					<?php
				}
				?>
			</nav>

			<div class="pr-header-cta">
				<a
					class="pr-btn pr-btn-gold"
					href="https://wa.me/<?php echo esc_attr( $pr_wa_digits ); ?>"
					target="_blank"
					rel="noopener noreferrer"
				>
					WhatsApp Booking
				</a>
				<button type="button" class="pr-mobile-toggle" aria-label="Toggle Menu" data-pr-mobile-toggle>
					<span></span><span></span><span></span>
				</button>
			</div>
		</div>
	</div>
</header>
