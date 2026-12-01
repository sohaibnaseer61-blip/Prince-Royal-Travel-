<?php
/**
 * Elementor Widget 2: Core Travel & Mobility Services Grid.
 *
 * @package Prince_Royal_Travel
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

class Prince_Royal_Services_Widget extends \Elementor\Widget_Base {
	public function get_name() {
		return 'pr_services_widget';
	}

	public function get_title() {
		return esc_html__( 'Prince Royal Services Grid', 'prince-royal-travel' );
	}

	public function get_icon() {
		return 'eicon-posts-grid';
	}

	public function get_categories() {
		return array( 'prince-royal-travel' );
	}

	protected function register_controls() {
		$this->start_controls_section(
			'section_services',
			array( 'label' => esc_html__( 'Services Showcase', 'prince-royal-travel' ) )
		);

		$this->add_control(
			'heading',
			array(
				'label'   => esc_html__( 'Section Heading', 'prince-royal-travel' ),
				'type'    => \Elementor\Controls_Manager::TEXT,
				'default' => 'Travel, Car Rental & Concierge Services',
			)
		);

		$repeater = new \Elementor\Repeater();
		$repeater->add_control( 'title', array( 'label' => 'Service Title', 'type' => \Elementor\Controls_Manager::TEXT, 'default' => 'Rental Car Services' ) );
		$repeater->add_control( 'category', array( 'label' => 'Badge', 'type' => \Elementor\Controls_Manager::TEXT, 'default' => 'Yerevan & EVN' ) );
		$repeater->add_control( 'summary', array( 'label' => 'Description', 'type' => \Elementor\Controls_Manager::TEXTAREA, 'default' => 'Chauffeur-driven and self-drive cars for city, mountain, and executive travel.' ) );
		$repeater->add_control( 'link', array( 'label' => 'Target URL', 'type' => \Elementor\Controls_Manager::URL, 'default' => array( 'url' => '/car-rental/' ) ) );
		$repeater->add_control( 'photo', array( 'label' => 'Card Image', 'type' => \Elementor\Controls_Manager::MEDIA ) );

		$this->add_control(
			'services_list',
			array(
				'label'       => esc_html__( 'Service Cards', 'prince-royal-travel' ),
				'type'        => \Elementor\Controls_Manager::REPEATER,
				'fields'      => $repeater->get_controls(),
				'title_field' => '{{{ title }}}',
				'default'     => array(
					array(
						'title'    => 'Rental Car Services',
						'category' => 'Self-Drive & Chauffeur',
						'summary'  => 'Luxury sedans, economy vehicles, 4x4 SUVs, VIP vans, and monthly corporate rentals.',
						'link'     => array( 'url' => '/car-rental/' ),
					),
					array(
						'title'    => 'Armenia Travel & Tours',
						'category' => 'Sightseeing & EVN Pickup',
						'summary'  => 'Private day excursions to Sevan, Garni, Geghard, Dilijan, Tsaghkadzor & Tatev plus Zvartnots EVN airport transfers.',
						'link'     => array( 'url' => '/armenia-tours/' ),
					),
					array(
						'title'    => 'Armenia Tour Packages',
						'category' => 'Holiday & Family',
						'summary'  => 'Multi-day holiday, couple, family, and custom international travel packages coordinated in Yerevan.',
						'link'     => array( 'url' => '/armenia-tour-packages/' ),
					),
					array(
						'title'    => 'Halal Food & Business Setup',
						'category' => 'Concierge & Corporate',
						'summary'  => 'Verified Halal dining coordination alongside Armenia company registration and investor hospitality.',
						'link'     => array( 'url' => '/halal-food-business/' ),
					),
				),
			)
		);

		$this->end_controls_section();
	}

	protected function render() {
		$s = $this->get_settings_for_display();
		?>
		<section class="pr-section pr-section-grey">
			<div class="pr-container">
				<span class="pr-eyebrow">Prince Royal Services</span>
				<h2><?php echo esc_html( $s['heading'] ); ?></h2>
				<div class="pr-grid" style="margin-top: 2rem;">
					<?php foreach ( $s['services_list'] as $item ) : ?>
						<?php $href = ! empty( $item['link']['url'] ) ? esc_url( $item['link']['url'] ) : '#'; ?>
						<article class="pr-card">
							<?php if ( ! empty( $item['photo']['url'] ) ) : ?>
								<div class="pr-card-media">
									<img src="<?php echo esc_url( $item['photo']['url'] ); ?>" alt="<?php echo esc_attr( $item['title'] ); ?>" loading="lazy" />
									<span class="pr-badge"><?php echo esc_html( $item['category'] ); ?></span>
								</div>
							<?php endif; ?>
							<div class="pr-card-body">
								<?php if ( empty( $item['photo']['url'] ) ) : ?>
									<span class="pr-eyebrow"><?php echo esc_html( $item['category'] ); ?></span>
								<?php endif; ?>
								<h3><?php echo esc_html( $item['title'] ); ?></h3>
								<p><?php echo esc_html( $item['summary'] ); ?></p>
								<div style="margin-top: auto; padding-top: 0.5rem;">
									<a class="pr-btn pr-btn-navy" href="<?php echo esc_url( $href ); ?>">Explore Service</a>
								</div>
							</div>
						</article>
					<?php endforeach; ?>
				</div>
			</div>
		</section>
		<?php
	}
}
