<?php
/**
 * Prince Royal Travel Rental LLC functions and definitions.
 *
 * @package Prince_Royal_Travel
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

define( 'PR_THEME_VERSION', '2.0.0' );
define( 'PR_THEME_DIR', get_template_directory() );
define( 'PR_THEME_URI', get_template_directory_uri() );

/**
 * Theme setup: supports, navigation menus (exact 5 main pages), and image sizes.
 */
function pr_theme_setup() {
	load_theme_textdomain( 'prince-royal-travel', PR_THEME_DIR . '/languages' );
	add_theme_support( 'title-tag' );
	add_theme_support( 'post-thumbnails' );
	add_theme_support( 'html5', array( 'search-form', 'gallery', 'caption', 'style', 'script' ) );
	add_theme_support(
		'custom-logo',
		array(
			'height'      => 180,
			'width'       => 180,
			'flex-height' => true,
			'flex-width'  => true,
		)
	);

	register_nav_menus(
		array(
			'primary' => esc_html__( 'Primary 5-Page Header Menu', 'prince-royal-travel' ),
			'footer'  => esc_html__( 'Footer Navigation Menu', 'prince-royal-travel' ),
		)
	);
}
add_action( 'after_setup_theme', 'pr_theme_setup' );

/**
 * Enqueue Google Fonts, core theme CSS, and booking/currency JS.
 */
function pr_enqueue_assets() {
	wp_enqueue_style(
		'pr-google-fonts',
		'https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,600;0,700;1,600&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap',
		array(),
		null
	);

	wp_enqueue_style(
		'pr-theme-main',
		PR_THEME_URI . '/assets/css/theme-main.css',
		array( 'pr-google-fonts' ),
		PR_THEME_VERSION
	);

	wp_enqueue_script(
		'pr-theme-main',
		PR_THEME_URI . '/assets/js/theme-main.js',
		array(),
		PR_THEME_VERSION,
		true
	);

	wp_localize_script(
		'pr-theme-main',
		'prTravelConfig',
		array(
			'restUrl'        => esc_url_raw( rest_url( 'prince-royal/v1/inquiry' ) ),
			'nonce'          => wp_create_nonce( 'wp_rest' ),
			'whatsappDigits' => preg_replace( '/\D+/', '', get_theme_mod( 'pr_whatsapp_number', '+374 93 365598' ) ),
			'contactEmail'   => sanitize_email( get_theme_mod( 'pr_contact_email', 'Mrtasleem786@gmail.com' ) ),
			'mapsApiKey'     => sanitize_text_field( get_theme_mod( 'pr_google_maps_api_key', '' ) ),
			'currencies'     => array(
				'USD' => array( 'symbol' => '$', 'rate' => 1.0 ),
				'AMD' => array( 'symbol' => '֏', 'rate' => 390.0 ),
				'EUR' => array( 'symbol' => '€', 'rate' => 0.92 ),
				'GBP' => array( 'symbol' => '£', 'rate' => 0.79 ),
			),
		)
	);
}
add_action( 'wp_enqueue_scripts', 'pr_enqueue_assets' );

/**
 * Load Customizer and Elementor modular widget integrations.
 */
require_once PR_THEME_DIR . '/inc/customizer.php';
require_once PR_THEME_DIR . '/inc/elementor-loader.php';

/**
 * Register REST API route to handle booking & tour inquiries cleanly with sanitization & email delivery.
 */
function pr_register_rest_routes() {
	register_rest_route(
		'prince-royal/v1',
		'/inquiry',
		array(
			'methods'             => 'POST',
			'permission_callback' => '__return_true',
			'callback'            => 'pr_handle_rest_inquiry',
		)
	);
}
add_action( 'rest_api_init', 'pr_register_rest_routes' );

/**
 * Process incoming booking / tour / business inquiries securely.
 *
 * @param WP_REST_Request $request REST request payload.
 * @return WP_REST_Response
 */
function pr_handle_rest_inquiry( WP_REST_Request $request ) {
	$nonce = $request->get_header( 'X-WP-Nonce' );
	if ( empty( $nonce ) || ! wp_verify_nonce( $nonce, 'wp_rest' ) ) {
		return new WP_REST_Response( array( 'error' => 'Security verification failed.' ), 403 );
	}

	$params = $request->get_json_params();
	if ( ! is_array( $params ) ) {
		return new WP_REST_Response( array( 'error' => 'Invalid request format.' ), 400 );
	}

	// Honeypot check
	if ( ! empty( $params['websiteUrl'] ) ) {
		return new WP_REST_Response( array( 'error' => 'Blocked automated submission.' ), 400 );
	}

	$full_name        = sanitize_text_field( $params['fullName'] ?? '' );
	$contact          = sanitize_text_field( $params['contact'] ?? '' );
	$service_type     = sanitize_text_field( $params['serviceType'] ?? 'Car Rental & Travel' );
	$pickup_location  = sanitize_text_field( $params['pickupLocation'] ?? 'Yerevan / Airport EVN' );
	$destination      = sanitize_text_field( $params['destination'] ?? 'Armenia' );
	$pickup_date      = sanitize_text_field( $params['pickupDate'] ?? '' );
	$pickup_time      = sanitize_text_field( $params['pickupTime'] ?? '10:00' );
	$return_date      = sanitize_text_field( $params['returnDate'] ?? $pickup_date );
	$currency         = strtoupper( sanitize_text_field( $params['currency'] ?? 'USD' ) );
	$payment_method   = sanitize_text_field( $params['paymentMethod'] ?? 'Pay on Arrival (Yerevan Desk)' );
	$notes            = sanitize_textarea_field( $params['notes'] ?? '' );

	if ( strlen( $full_name ) < 2 || strlen( $contact ) < 4 ) {
		return new WP_REST_Response(
			array( 'error' => 'Please enter your full name and phone or email contact.' ),
			400
		);
	}

	if ( ! in_array( $currency, array( 'USD', 'AMD', 'EUR', 'GBP' ), true ) ) {
		$currency = 'USD';
	}

	$recipient = sanitize_email( get_theme_mod( 'pr_contact_email', 'Mrtasleem786@gmail.com' ) );
	if ( empty( $recipient ) ) {
		$recipient = sanitize_email( get_option( 'admin_email' ) );
	}

	$ref_code = 'PRT-WP-' . strtoupper( substr( wp_generate_password( 6, false, false ), 0, 6 ) );
	$subject  = sprintf( '[%s] New Travel / Rental Request — %s', $ref_code, $service_type );
	$body     = sprintf(
		"Reference: %s\nCustomer: %s\nContact: %s\nService: %s\nPickup: %s on %s at %s\nDestination: %s\nReturn Date: %s\nPreferred Currency: %s\nPayment Preference: %s\n\nNotes:\n%s",
		$ref_code,
		$full_name,
		$contact,
		$service_type,
		$pickup_location,
		$pickup_date,
		$pickup_time,
		$destination,
		$return_date,
		$currency,
		$payment_method,
		$notes
	);

	$mail_sent = wp_mail( $recipient, $subject, $body );

	return new WP_REST_Response(
		array(
			'success'       => true,
			'referenceCode' => $ref_code,
			'mailSent'      => (bool) $mail_sent,
			'message'       => 'Inquiry received. Our Yerevan team will confirm shortly.',
		),
		201
	);
}
