<?php
/**
 * Elementor Widget 4: Armenia Landmarks (Yerevan, Sevan, Garni, Geghard, Dilijan, Tsaghkadzor, Tatev).
 *
 * @package Prince_Royal_Travel
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

class Prince_Royal_Armenia_Destinations_Widget extends \Elementor\Widget_Base {
	public function get_name() {
		return 'pr_armenia_destinations_widget';
	}

	public function get_title() {
		return esc_html__( 'Armenia Sightseeing Destinations', 'prince-royal-travel' );
	}

	public function get_icon() {
		return 'eicon-map-pin';
	}

	public function get_categories() {
		return array( 'prince-royal-travel' );
	}

	protected function register_controls() {
		$this->start_controls_section(
			'section_dests',
			array( 'label' => esc_html__( 'Armenia Sightseeing Highlights', 'prince-royal-travel' ) )
		);

		$this->add_control(
			'heading',
			array(
				'label'   => esc_html__( 'Section Title', 'prince-royal-travel' ),
				'type'    => \Elementor\Controls_Manager::TEXT,
				'default' => 'Armenia Sightseeing Destinations',
			)
		);

		$repeater = new \Elementor\Repeater();
		$repeater->add_control( 'title', array( 'label' => 'Destination Name', 'type' => \Elementor\Controls_Manager::TEXT, 'default' => 'Yerevan' ) );
		$repeater->add_control( 'region', array( 'label' => 'Region / Highlight', 'type' => \Elementor\Controls_Manager::TEXT, 'default' => 'Capital City' ) );
		$repeater->add_control( 'description', array( 'label' => 'Description', 'type' => \Elementor\Controls_Manager::TEXTAREA ) );
		$repeater->add_control( 'photo', array( 'label' => 'Destination Photo', 'type' => \Elementor\Controls_Manager::MEDIA ) );

		$this->add_control(
			'destinations',
			array(
				'label'       => esc_html__( 'Destinations List', 'prince-royal-travel' ),
				'type'        => \Elementor\Controls_Manager::REPEATER,
				'fields'      => $repeater->get_controls(),
				'title_field' => '{{{ title }}}',
				'default'     => array(
					array( 'title' => 'Yerevan', 'region' => 'Capital & Republic Square', 'description' => 'Cascade Complex, Republic Square, Mother Armenia, and luxury city transfers.' ),
					array( 'title' => 'Lake Sevan', 'region' => 'Gegharkunik Highlands', 'description' => 'High-altitude alpine lake, Sevanavank Monastery peninsula, and lakeside dining.' ),
					array( 'title' => 'Garni Temple', 'region' => 'Azat River Gorge', 'description' => '1st-century Greco-Roman colonnaded temple overlooking dramatic basalt canyon cliffs.' ),
					array( 'title' => 'Geghard Monastery', 'region' => 'UNESCO World Heritage', 'description' => 'Medieval rock-carved monastery chambers nestled inside the upper Azat valley.' ),
					array( 'title' => 'Dilijan', 'region' => 'Tavush Forest Resort', 'description' => 'Lush national park forests, Parz Lake, and historic Old Dilijan craft streets.' ),
					array( 'title' => 'Tsaghkadzor', 'region' => 'All-Season Mountain Resort', 'description' => 'Teghenis cable car views, winter skiing, and crisp highland retreats.' ),
					array( 'title' => 'Tatev Monastery', 'region' => 'Syunik Southern Route', 'description' => 'Wings of Tatev aerial tramway and 9th-century fortress complex.' ),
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
				<span class="pr-eyebrow">Armenia Travel &amp; Tours</span>
				<h2><?php echo esc_html( $s['heading'] ); ?></h2>
				<div class="pr-grid" style="margin-top:2rem;">
					<?php foreach ( $s['destinations'] as $d ) : ?>
						<article class="pr-card">
							<?php if ( ! empty( $d['photo']['url'] ) ) : ?>
								<div class="pr-card-media">
									<img src="<?php echo esc_url( $d['photo']['url'] ); ?>" alt="<?php echo esc_attr( $d['title'] ); ?>" loading="lazy" />
									<span class="pr-badge"><?php echo esc_html( $d['region'] ); ?></span>
								</div>
							<?php endif; ?>
							<div class="pr-card-body">
								<?php if ( empty( $d['photo']['url'] ) ) : ?>
									<span class="pr-eyebrow"><?php echo esc_html( $d['region'] ); ?></span>
								<?php endif; ?>
								<h3><?php echo esc_html( $d['title'] ); ?></h3>
								<p style="font-size:0.9rem; color:#4b5563;"><?php echo esc_html( $d['description'] ); ?></p>
							</div>
						</article>
					<?php endforeach; ?>
				</div>
			</div>
		</section>
		<?php
	}
}
