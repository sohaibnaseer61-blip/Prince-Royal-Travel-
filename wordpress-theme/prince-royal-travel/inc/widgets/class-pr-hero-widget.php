<?php
/**
 * Elementor Widget 1: Prince Royal Luxury Hero Banner.
 *
 * @package Prince_Royal_Travel
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

class Prince_Royal_Hero_Widget extends \Elementor\Widget_Base {
	public function get_name() {
		return 'pr_hero_widget';
	}

	public function get_title() {
		return esc_html__( 'Prince Royal Hero Banner', 'prince-royal-travel' );
	}

	public function get_icon() {
		return 'eicon-banner';
	}

	public function get_categories() {
		return array( 'prince-royal-travel' );
	}

	protected function register_controls() {
		$this->start_controls_section(
			'section_content',
			array(
				'label' => esc_html__( 'Hero Content', 'prince-royal-travel' ),
			)
		);

		$this->add_control(
			'eyebrow',
			array(
				'label'   => esc_html__( 'Location Tagline', 'prince-royal-travel' ),
				'type'    => \Elementor\Controls_Manager::TEXT,
				'default' => 'Yerevan, Armenia · Travel More... Live Better...',
			)
		);

		$this->add_control(
			'headline',
			array(
				'label'   => esc_html__( 'Main Headline', 'prince-royal-travel' ),
				'type'    => \Elementor\Controls_Manager::TEXT,
				'default' => 'Travel More... Live Better...',
			)
		);

		$this->add_control(
			'description',
			array(
				'label'   => esc_html__( 'Hero Description', 'prince-royal-travel' ),
				'type'    => \Elementor\Controls_Manager::TEXTAREA,
				'default' => 'Chauffeur & self-drive luxury car rentals, Zvartnots Airport (EVN) transfers, private Armenia sightseeing tours, Halal dining hospitality, and Armenia Business Setup.',
			)
		);

		$this->add_control(
			'bg_image',
			array(
				'label'   => esc_html__( 'Hero Background Photo', 'prince-royal-travel' ),
				'type'    => \Elementor\Controls_Manager::MEDIA,
				'default' => array(
					'url' => '',
				),
			)
		);

		$this->add_control(
			'primary_cta_label',
			array(
				'label'   => esc_html__( 'Primary Button Label', 'prince-royal-travel' ),
				'type'    => \Elementor\Controls_Manager::TEXT,
				'default' => 'Book Rental or Tour',
			)
		);

		$this->add_control(
			'primary_cta_url',
			array(
				'label'   => esc_html__( 'Primary Button URL', 'prince-royal-travel' ),
				'type'    => \Elementor\Controls_Manager::URL,
				'default' => array( 'url' => '#pr-booking-section' ),
			)
		);

		$this->end_controls_section();
	}

	protected function render() {
		$s            = $this->get_settings_for_display();
		$bg_url       = ! empty( $s['bg_image']['url'] ) ? esc_url( $s['bg_image']['url'] ) : '';
		$cta_url      = ! empty( $s['primary_cta_url']['url'] ) ? esc_url( $s['primary_cta_url']['url'] ) : '#pr-booking-section';
		$wa_digits    = preg_replace( '/\D+/', '', get_theme_mod( 'pr_whatsapp_number', '+374 93 365598' ) );
		$bg_style     = $bg_url ? ' style="background-image:url(\'' . $bg_url . '\')"' : '';
		?>
		<section class="pr-hero"<?php echo $bg_style; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>>
			<div class="pr-hero-scrim" aria-hidden="true"></div>
			<div class="pr-container pr-hero-content">
				<span class="pr-eyebrow"><?php echo esc_html( $s['eyebrow'] ); ?></span>
				<h1><?php echo esc_html( $s['headline'] ); ?></h1>
				<p><?php echo esc_html( $s['description'] ); ?></p>
				<div class="pr-actions">
					<a class="pr-btn pr-btn-gold" href="<?php echo esc_url( $cta_url ); ?>">
						<?php echo esc_html( $s['primary_cta_label'] ); ?>
					</a>
					<a
						class="pr-btn pr-btn-glass"
						href="https://wa.me/<?php echo esc_attr( $wa_digits ); ?>"
						target="_blank"
						rel="noopener noreferrer"
					>
						WhatsApp +374 93 365598
					</a>
				</div>
			</div>
		</section>
		<?php
	}
}
