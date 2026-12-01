<?php
/**
 * WordPress Theme Customizer Settings for Prince Royal Travel Rental LLC.
 *
 * @package Prince_Royal_Travel
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * Register brand settings in WordPress Appearance > Customize.
 *
 * @param WP_Customize_Manager $wp_customize Customizer instance.
 */
function pr_customize_register( $wp_customize ) {
	$wp_customize->add_section(
		'pr_brand_section',
		array(
			'title'    => __( 'Prince Royal Brand & Contacts', 'prince-royal-travel' ),
			'priority' => 25,
		)
	);

	$fields = array(
		'pr_company_name'       => array( 'label' => 'Company Name', 'default' => 'Prince Royal Travel Rental LLC', 'type' => 'text' ),
		'pr_tagline'            => array( 'label' => 'Tagline', 'default' => 'Travel More... Live Better...', 'type' => 'text' ),
		'pr_location'           => array( 'label' => 'Headquarters Location', 'default' => 'Yerevan, Armenia', 'type' => 'text' ),
		'pr_whatsapp_number'    => array( 'label' => 'WhatsApp & Phone Number', 'default' => '+374 93 365598', 'type' => 'text' ),
		'pr_contact_email'      => array( 'label' => 'Reservation Notification Email', 'default' => 'Mrtasleem786@gmail.com', 'type' => 'email' ),
		'pr_tiktok_url'         => array( 'label' => 'TikTok URL', 'default' => 'https://www.tiktok.com/@mr.prince.khokhar', 'type' => 'url' ),
		'pr_youtube_url'        => array( 'label' => 'YouTube URL', 'default' => 'https://youtube.com/@princeroyaltravel', 'type' => 'url' ),
		'pr_facebook_url'       => array( 'label' => 'Facebook URL', 'default' => 'https://www.facebook.com/', 'type' => 'url' ),
		'pr_google_maps_api_key'=> array( 'label' => 'Google Maps Platform API Key', 'default' => '', 'type' => 'text' ),
	);

	foreach ( $fields as $setting_id => $meta ) {
		$sanitize_cb = 'sanitize_text_field';
		if ( 'email' === $meta['type'] ) {
			$sanitize_cb = 'sanitize_email';
		} elseif ( 'url' === $meta['type'] ) {
			$sanitize_cb = 'esc_url_raw';
		}

		$wp_customize->add_setting(
			$setting_id,
			array(
				'default'           => $meta['default'],
				'sanitize_callback' => $sanitize_cb,
			)
		);

		$wp_customize->add_control(
			$setting_id,
			array(
				'label'   => __( $meta['label'], 'prince-royal-travel' ),
				'section' => 'pr_brand_section',
				'type'    => $meta['type'],
			)
		);
	}
}
add_action( 'customize_register', 'pr_customize_register' );
