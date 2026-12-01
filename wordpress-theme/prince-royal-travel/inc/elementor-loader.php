<?php
/**
 * Elementor Category & 8 Modular PHP Widgets Loader.
 *
 * @package Prince_Royal_Travel
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * Register custom Elementor widget category.
 *
 * @param \Elementor\Elements_Manager $elements_manager Elementor elements manager.
 */
function pr_register_elementor_category( $elements_manager ) {
	$elements_manager->add_category(
		'prince-royal-travel',
		array(
			'title' => esc_html__( 'Prince Royal Travel', 'prince-royal-travel' ),
			'icon'  => 'fa fa-car',
		)
	);
}
add_action( 'elementor/elements/categories_registered', 'pr_register_elementor_category' );

/**
 * Load & register all 8 modular Prince Royal Elementor widgets when Elementor is active.
 *
 * @param \Elementor\Widgets_Manager $widgets_manager Elementor widget manager.
 */
function pr_register_elementor_widgets( $widgets_manager ) {
	$widget_files = array(
		'class-pr-hero-widget.php'                 => '\Prince_Royal_Hero_Widget',
		'class-pr-services-widget.php'             => '\Prince_Royal_Services_Widget',
		'class-pr-fleet-widget.php'                => '\Prince_Royal_Fleet_Widget',
		'class-pr-armenia-destinations-widget.php' => '\Prince_Royal_Armenia_Destinations_Widget',
		'class-pr-tour-packages-widget.php'        => '\Prince_Royal_Tour_Packages_Widget',
		'class-pr-halal-business-widget.php'       => '\Prince_Royal_Halal_Business_Widget',
		'class-pr-booking-currency-widget.php'     => '\Prince_Royal_Booking_Currency_Widget',
		'class-pr-yerevan-map-widget.php'          => '\Prince_Royal_Yerevan_Map_Widget',
	);

	foreach ( $widget_files as $file => $class_name ) {
		$path = PR_THEME_DIR . '/inc/widgets/' . $file;
		if ( file_exists( $path ) ) {
			require_once $path;
			if ( class_exists( $class_name ) ) {
				$widgets_manager->register( new $class_name() );
			}
		}
	}
}
add_action( 'elementor/widgets/register', 'pr_register_elementor_widgets' );
