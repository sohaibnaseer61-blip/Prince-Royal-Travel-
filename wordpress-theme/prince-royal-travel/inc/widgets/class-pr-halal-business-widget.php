<?php
/**
 * Elementor Widget 6: Halal Food Concierge & Armenia Business Setup Split Section.
 *
 * @package Prince_Royal_Travel
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

class Prince_Royal_Halal_Business_Widget extends \Elementor\Widget_Base {
	public function get_name() {
		return 'pr_halal_business_widget';
	}

	public function get_title() {
		return esc_html__( 'Halal Food & Business Setup', 'prince-royal-travel' );
	}

	public function get_icon() {
		return 'eicon-info-box';
	}

	public function get_categories() {
		return array( 'prince-royal-travel' );
	}

	protected function register_controls() {
		$this->start_controls_section(
			'section_halal_biz',
			array( 'label' => esc_html__( 'Halal Food & Business Setup', 'prince-royal-travel' ) )
		);

		$this->add_control(
			'halal_title',
			array(
				'label'   => esc_html__( 'Halal Services Heading', 'prince-royal-travel' ),
				'type'    => \Elementor\Controls_Manager::TEXT,
				'default' => 'Halal Food Concierge Across Yerevan & Armenia',
			)
		);

		$this->add_control(
			'halal_text',
			array(
				'label'   => esc_html__( 'Halal Services Copy', 'prince-royal-travel' ),
				'type'    => \Elementor\Controls_Manager::TEXTAREA,
				'default' => 'Dedicated Halal restaurant guidance, family meal planning along tourist routes (Sevan, Garni, Dilijan), and Muslim-friendly hospitality support coordinated with your private driver.',
			)
		);

		$this->add_control(
			'halal_photo',
			array(
				'label' => esc_html__( 'Halal Dining Photo', 'prince-royal-travel' ),
				'type'  => \Elementor\Controls_Manager::MEDIA,
			)
		);

		$this->add_control(
			'biz_title',
			array(
				'label'   => esc_html__( 'Business Setup Heading', 'prince-royal-travel' ),
				'type'    => \Elementor\Controls_Manager::TEXT,
				'default' => 'Company Formation & Business Setup in Armenia',
			)
		);

		$this->add_control(
			'biz_text',
			array(
				'label'   => esc_html__( 'Business Setup Copy', 'prince-royal-travel' ),
				'type'    => \Elementor\Controls_Manager::TEXTAREA,
				'default' => 'Local market orientation, LLC setup coordination support, executive airport transfers, and bilingual logistics in Yerevan for visiting entrepreneurs and corporate investors.',
			)
		);

		$this->add_control(
			'biz_photo',
			array(
				'label' => esc_html__( 'Business Advisory Photo', 'prince-royal-travel' ),
				'type'  => \Elementor\Controls_Manager::MEDIA,
			)
		);

		$this->end_controls_section();
	}

	protected function render() {
		$s = $this->get_settings_for_display();
		?>
		<section class="pr-section pr-section-navy">
			<div class="pr-container pr-grid-2">
				<article class="pr-card" style="background:#0D254D; border-color:rgba(201,162,74,0.35); color:#fff;">
					<?php if ( ! empty( $s['halal_photo']['url'] ) ) : ?>
						<div class="pr-card-media">
							<img src="<?php echo esc_url( $s['halal_photo']['url'] ); ?>" alt="<?php echo esc_attr( $s['halal_title'] ); ?>" loading="lazy" />
						</div>
					<?php endif; ?>
					<div class="pr-card-body">
						<span class="pr-eyebrow">Muslim-Friendly Hospitality</span>
						<h3 style="color:#fff;"><?php echo esc_html( $s['halal_title'] ); ?></h3>
						<p style="color:rgba(255,255,255,0.85);"><?php echo esc_html( $s['halal_text'] ); ?></p>
						<a class="pr-btn pr-btn-gold" href="#pr-booking-section">Request Halal Meal Routing</a>
					</div>
				</article>

				<article class="pr-card" style="background:#0D254D; border-color:rgba(201,162,74,0.35); color:#fff;">
					<?php if ( ! empty( $s['biz_photo']['url'] ) ) : ?>
						<div class="pr-card-media">
							<img src="<?php echo esc_url( $s['biz_photo']['url'] ); ?>" alt="<?php echo esc_attr( $s['biz_title'] ); ?>" loading="lazy" />
						</div>
					<?php endif; ?>
					<div class="pr-card-body">
						<span class="pr-eyebrow">Yerevan Corporate Advisory</span>
						<h3 style="color:#fff;"><?php echo esc_html( $s['biz_title'] ); ?></h3>
						<p style="color:rgba(255,255,255,0.85);"><?php echo esc_html( $s['biz_text'] ); ?></p>
						<a class="pr-btn pr-btn-gold" href="#pr-booking-section">Schedule Business Consultation</a>
					</div>
				</article>
			</div>
		</section>
		<?php
	}
}
