<?php
/**
 * Elementor Widget 5: Armenia & International Tour Packages Grid.
 *
 * @package Prince_Royal_Travel
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

class Prince_Royal_Tour_Packages_Widget extends \Elementor\Widget_Base {
	public function get_name() {
		return 'pr_tour_packages_widget';
	}

	public function get_title() {
		return esc_html__( 'Armenia Tour Packages Grid', 'prince-royal-travel' );
	}

	public function get_icon() {
		return 'eicon-gallery-grid';
	}

	public function get_categories() {
		return array( 'prince-royal-travel' );
	}

	protected function register_controls() {
		$this->start_controls_section(
			'section_packages',
			array( 'label' => esc_html__( 'Tour Packages', 'prince-royal-travel' ) )
		);

		$this->add_control(
			'heading',
			array(
				'label'   => esc_html__( 'Section Title', 'prince-royal-travel' ),
				'type'    => \Elementor\Controls_Manager::TEXT,
				'default' => 'Armenia Holiday, Family, Couple & Custom Packages',
			)
		);

		$repeater = new \Elementor\Repeater();
		$repeater->add_control( 'title', array( 'label' => 'Package Title', 'type' => \Elementor\Controls_Manager::TEXT, 'default' => 'Classic Armenia Explorer' ) );
		$repeater->add_control( 'category', array( 'label' => 'Package Type', 'type' => \Elementor\Controls_Manager::TEXT, 'default' => 'Holiday Package' ) );
		$repeater->add_control( 'duration', array( 'label' => 'Duration', 'type' => \Elementor\Controls_Manager::TEXT, 'default' => '5 Days / 4 Nights (Editable)' ) );
		$repeater->add_control( 'price_placeholder', array( 'label' => 'Quote Placeholder', 'type' => \Elementor\Controls_Manager::TEXT, 'default' => 'Custom Quote · USD / AMD / EUR / GBP' ) );
		$repeater->add_control( 'highlights', array( 'label' => 'Itinerary Highlights', 'type' => \Elementor\Controls_Manager::TEXTAREA, 'default' => 'EVN airport pickup, Yerevan city tour, Garni & Geghard, Lake Sevan, private chauffeur.' ) );
		$repeater->add_control( 'photo', array( 'label' => 'Cover Image', 'type' => \Elementor\Controls_Manager::MEDIA ) );

		$this->add_control(
			'packages',
			array(
				'label'       => esc_html__( 'Packages List', 'prince-royal-travel' ),
				'type'        => \Elementor\Controls_Manager::REPEATER,
				'fields'      => $repeater->get_controls(),
				'title_field' => '{{{ title }}}',
				'default'     => array(
					array(
						'title'             => 'Armenia Family Discovery',
						'category'          => 'Family Package',
						'duration'          => 'Flexible Days',
						'price_placeholder' => 'Custom Family Quote',
						'highlights'        => 'Spacious 4x4 SUV or VIP minivan, Yerevan highlights, Lake Sevan, Dilijan forest walk, Halal dining stops.',
					),
					array(
						'title'             => 'Couple & Honeymoon Retreat',
						'category'          => 'Couple & Honeymoon',
						'duration'          => 'Flexible Nights',
						'price_placeholder' => 'Custom Luxury Quote',
						'highlights'        => 'Private luxury sedan chauffeur, Tsaghkadzor alpine views, boutique stay assistance.',
					),
					array(
						'title'             => 'Worldwide Custom Outbound',
						'category'          => 'Worldwide Packages',
						'duration'          => 'Custom Itinerary',
						'price_placeholder' => 'Tailored Quote Request',
						'highlights'        => 'Flight coordination, hotel bookings, tourist visa advisory, and private ground transfers.',
					),
				),
			)
		);

		$this->end_controls_section();
	}

	protected function render() {
		$s = $this->get_settings_for_display();
		?>
		<section class="pr-section">
			<div class="pr-container">
				<span class="pr-eyebrow">Curated Holidays</span>
				<h2><?php echo esc_html( $s['heading'] ); ?></h2>
				<div class="pr-grid" style="margin-top:2rem;">
					<?php foreach ( $s['packages'] as $pkg ) : ?>
						<article class="pr-card">
							<?php if ( ! empty( $pkg['photo']['url'] ) ) : ?>
								<div class="pr-card-media">
									<img src="<?php echo esc_url( $pkg['photo']['url'] ); ?>" alt="<?php echo esc_attr( $pkg['title'] ); ?>" loading="lazy" />
									<span class="pr-badge"><?php echo esc_html( $pkg['category'] ); ?></span>
								</div>
							<?php endif; ?>
							<div class="pr-card-body">
								<span class="pr-eyebrow"><?php echo esc_html( $pkg['duration'] ); ?></span>
								<h3><?php echo esc_html( $pkg['title'] ); ?></h3>
								<p style="font-size:0.9rem; color:#4b5563;"><?php echo esc_html( $pkg['highlights'] ); ?></p>
								<p style="font-size:0.82rem; font-weight:700; color:#071B3A; margin-top:auto;">
									<?php echo esc_html( $pkg['price_placeholder'] ); ?>
								</p>
								<a class="pr-btn pr-btn-gold" href="#pr-booking-section">Request Package Quote</a>
							</div>
						</article>
					<?php endforeach; ?>
				</div>
			</div>
		</section>
		<?php
	}
}
